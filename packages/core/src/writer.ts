import type { ResolvedOptions } from './types'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import process from 'node:process'
import { normalizePath } from 'vite'
import { debug } from './logger'

/** The output file details that `writeManifestJson` needs. */
export interface OutputSpec {
  /**
   * Base directory for a relative `outDir` and for the `src` fallback.
   * Defaults to `process.cwd()`.
   */
  cwd?: string
  /**
   * Directory that receives `manifest.json`.
   * If this field is not set, the function uses `UNI_INPUT_DIR`.
   * If `UNI_INPUT_DIR` is not set, the function uses `cwd/src`, or `cwd` for a uni-app x project.
   */
  outDir?: string
  /** Indentation for `JSON.stringify`; `0` writes minified JSON. */
  indent: number | string
  eol: '\n' | '\r\n'
  /** Append `eol` after the closing brace. */
  finalNewline: boolean
  /**
   * Write to the project root when `outDir` and `UNI_INPUT_DIR` are not set.
   * Set this field to `true` for a uni-app x project.
   */
  uniAppX?: boolean
}

/** Build an `OutputSpec` from resolved plugin options. */
export function resolveOutputSpec(
  options: Pick<ResolvedOptions, 'cwd' | 'outDir' | 'minify' | 'indent' | 'eol' | 'insertFinalNewline'>,
  uniAppX = false,
): OutputSpec {
  return {
    cwd: options.cwd,
    outDir: options.outDir,
    indent: options.minify
      ? 0
      : options.indent,
    eol: options.eol,
    finalNewline: options.insertFinalNewline,
    uniAppX,
  }
}

/**
 * Return the absolute POSIX path of `manifest.json`.
 * `outDir` has priority over `UNI_INPUT_DIR`.
 * If neither is set, a uni-app x project uses `cwd` and a uni-app project uses `cwd/src`.
 * Relative paths resolve against the spec's `cwd`, not the process directory.
 * The function reads `UNI_INPUT_DIR` on each write.
 * A generator can set the variable late and still write to the correct path.
 */
function resolveManifestJsonPath(spec: OutputSpec): string {
  return normalizePath(
    resolve(
      spec.cwd ?? process.cwd(),
      spec.outDir || process.env.UNI_INPUT_DIR || (spec.uniAppX ? '.' : 'src'),
      'manifest.json',
    ),
  )
}

/**
 * Write the manifest config to `manifest.json`.
 *
 * The function skips the write when the file content is unchanged.
 * This prevents downstream recompiles on each config reload.
 *
 * `config` must be a plain object.
 * An array or a primitive is valid JSON, but uni-app cannot read it as a manifest.
 * The function rejects these values before it replaces a file that may contain a working configuration.
 */
export function writeManifestJson(config: any, spec: OutputSpec): void {
  if (Object.prototype.toString.call(config) !== '[object Object]') {
    const type = Object.prototype.toString.call(config).slice(8, -1).toLowerCase()
    throw new TypeError(`[vite-plugin-uni-manifest] manifest.json must contain a JSON object, refusing to write ${type}.`)
  }
  const path = resolveManifestJsonPath(spec)
  let content = JSON.stringify(config, null, spec.indent)
  // JSON.stringify always emits LF. Convert LF to the requested end-of-line sequence.
  if (spec.eol !== '\n')
    content = content.replaceAll('\n', spec.eol)
  if (spec.finalNewline)
    content += spec.eol
  if (existsSync(path) && readFileSync(path, 'utf-8') === content) {
    debug.writer('content unchanged, skipping write:', path)
    return
  }
  debug.writer('writing', path)
  // The project may not contain the `outDir` directory yet.
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, content)
}
