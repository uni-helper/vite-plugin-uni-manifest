import type { LoadConfigOptions } from 'c12'
import type { UserManifestConfig } from './config'
import type { ResolvedOptions, UserOptions } from './types'
import process from 'node:process'
import { loadConfig, watchConfig } from 'c12'
import { createDefu } from 'defu'
import { enable } from 'obug'
import { loadEnv } from 'vite'
import { defaultManifestConfig, defaultUniAppXManifestConfig } from './defaults'
import { debug } from './logger'
import { hasUniAppXNode, isUniAppXProject } from './project'
import { resolveOutputSpec, writeManifestJson } from './writer'

/**
 * The public interface of the manifest watcher.
 *
 * Callers interact only with this surface — all orchestration
 * (option resolution, config watching, file writing) is hidden
 * behind it.
 */
export interface ManifestWatcher {
  /** Fully resolved options with defaults applied. */
  options: ResolvedOptions
  /** Stop watching config sources and release resources. */
  unwatch: () => Promise<void>
}

/** Write one config with the output spec for its project type. */
function writeConfig(config: UserManifestConfig, options: ResolvedOptions): void {
  writeManifestJson(config, resolveOutputSpec(options, hasUniAppXNode(config)))
}

/** Load the manifest config once and write it to `manifest.json`. */
export async function generateManifest(
  userOptions: UserOptions = {},
  mode = process.env.NODE_ENV,
): Promise<void> {
  const options = prepareOptions(userOptions)
  loadDotenv(options, mode)
  const { config, _configFile } = await loadConfig<UserManifestConfig>(getConfigOptions(options))
  if (!_configFile) {
    debug.config('no manifest.config.* found, leaving manifest.json untouched')
    return
  }
  writeConfig(config, options)
}

/** Merge user options with defaults to produce resolved options. */
function resolveOptions(userOptions: UserOptions): ResolvedOptions {
  return {
    minify: false,
    insertFinalNewline: false,
    indent: 2,
    eol: '\n',
    debug: false,
    dotenv: false,
    replaceArrays: false,
    cwd: process.env.VITE_ROOT_DIR,
    ...userOptions,
  }
}

function prepareOptions(userOptions: UserOptions): ResolvedOptions {
  const options = resolveOptions(userOptions)
  if (options.debug) {
    const suffix = typeof options.debug === 'boolean'
      ? '*'
      : options.debug
    // obug's `enable` writes the namespaces into `process.env.DEBUG`. Keep the
    // caller's value so the plugin does not silence their other debuggers.
    const previousDebug = process.env.DEBUG
    enable(`vite-plugin-uni-manifest:${suffix}`)
    if (previousDebug === undefined)
      delete process.env.DEBUG
    else
      process.env.DEBUG = previousDebug
  }
  debug.options(options)
  return options
}

/**
 * Merger for the `replaceArrays` option.
 * `defu` joins arrays from every source.
 * This merger lets the higher-priority array replace the lower-priority array as a whole.
 */
const replaceArrayMerger = createDefu((object, key, value) => {
  if (Array.isArray(value)) {
    object[key] = value
    return true
  }
  return false
}) as NonNullable<LoadConfigOptions<UserManifestConfig>['merger']>

/**
 * Load the environment files into `process.env`. Then `manifest.config.*` can
 * read these values. The files use the same names that Vite reads.
 *
 * Vite's `loadEnv` only returns the values and filters keys by prefix.
 * The function uses an empty prefix and writes all values to `process.env`.
 */
function loadDotenv(options: ResolvedOptions, mode?: string): void {
  if (!options.dotenv)
    return
  Object.assign(process.env, loadEnv(mode ?? '', options.cwd ?? process.cwd(), ''))
}

function getConfigOptions(options: ResolvedOptions): LoadConfigOptions<UserManifestConfig> {
  return {
    cwd: options.cwd,
    name: 'manifest',
    // c12 calls this function after it loads the main config.
    // The function selects the default config from the config node, environment variables, or project files.
    defaultConfig: ({ configs }) => isUniAppXProject(options.cwd, configs.main)
      ? defaultUniAppXManifestConfig
      : defaultManifestConfig,
    rcFile: false,
    packageJson: false,
    merger: options.replaceArrays ? replaceArrayMerger : undefined,
  }
}

/**
 * Create the manifest watcher, the core module of this plugin.
 *
 * The function resolves options, watches `manifest.config.ts` through c12, and
 * writes each change to `manifest.json`.
 * The first write also creates the file when it is missing.
 * The first write runs only after the config loads successfully, so a broken
 * config file does not leave a placeholder `manifest.json`.
 *
 * If the `debug` option is set, the function enables the matching logger
 * categories through `obug`.
 * `true` enables all categories. A string enables only that category, for
 * example `'writer'`.
 *
 * @example
 * ```ts
 * const watcher = await createManifestWatcher({ minify: true })
 * // later…
 * await watcher.unwatch()
 * ```
 */
export async function createManifestWatcher(
  userOptions: UserOptions = {},
  mode = process.env.NODE_ENV,
): Promise<ManifestWatcher> {
  const options = prepareOptions(userOptions)
  loadDotenv(options, mode)

  const { config, unwatch, _configFile } = await watchConfig<UserManifestConfig>({
    ...getConfigOptions(options),
    onUpdate: ({ newConfig, getDiff }) => {
      if (!newConfig._configFile) {
        debug.config('manifest.config.* is gone, leaving manifest.json untouched')
        return
      }
      const diff = getDiff()
      if (diff.length === 0) {
        debug.config('config changed but produced no diff, skipping write')
        return
      }
      debug.config('config changed', diff)
      writeConfig(newConfig.config, options)
    },
  })
  if (_configFile)
    writeConfig(config, options)
  else
    debug.config('no manifest.config.* found, leaving manifest.json untouched')

  return { options, unwatch }
}
