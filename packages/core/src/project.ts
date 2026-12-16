import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import process from 'node:process'

/** Return true when an environment flag is set and is not `'false'`. */
function isFlagEnabled(value: string | undefined): boolean {
  return value !== undefined && value !== '' && value !== 'false'
}

/**
 * Return true when a manifest config contains a `'uni-app-x'` node.
 *
 * A node marks the project as a uni-app x project in the official manifest format.
 */
export function hasUniAppXNode(config: unknown): boolean {
  if (typeof config !== 'object' || config === null || Array.isArray(config))
    return false
  if (!Object.hasOwn(config, 'uni-app-x'))
    return false
  return (config as Record<string, unknown>)['uni-app-x'] != null
}

/** Read a `manifest.json` file and report whether it contains a `'uni-app-x'` node. */
function manifestFileHasUniAppXNode(file: string): boolean {
  if (!existsSync(file))
    return false
  try {
    return hasUniAppXNode(JSON.parse(readFileSync(file, 'utf-8')))
  }
  catch {
    return false
  }
}

/**
 * Detect whether the project is a uni-app x project.
 *
 * The function checks these sources in order:
 * 1. The manifest config contains a `'uni-app-x'` node.
 * 2. `UNI_APP_X` is not `'false'`, and `UNI_APP_X`, `UNI_APP_X_VAPOR`, or
 *    `UNI_APP_X_DOM2` is enabled.
 * 3. The project root contains `App.uvue`.
 * 4. The existing root or input `manifest.json` contains a `'uni-app-x'` node.
 *
 * `UNI_APP_X` is the compiler flag. HBuilderX sets the vapor flags for vapor
 * builds. An existing `uni-app-x` node keeps a project on the uni-app x path
 * after the first run.
 */
export function isUniAppXProject(cwd: string | undefined, config?: unknown): boolean {
  if (hasUniAppXNode(config))
    return true
  if (process.env.UNI_APP_X === 'false')
    return false
  if (
    isFlagEnabled(process.env.UNI_APP_X)
    || isFlagEnabled(process.env.UNI_APP_X_VAPOR)
    || isFlagEnabled(process.env.UNI_APP_X_DOM2)
  ) {
    return true
  }

  const baseDir = resolve(cwd ?? process.cwd())
  const dirs = new Set<string>([baseDir])
  if (process.env.UNI_INPUT_DIR)
    dirs.add(resolve(baseDir, process.env.UNI_INPUT_DIR))

  for (const dir of dirs) {
    if (existsSync(resolve(dir, 'App.uvue')))
      return true
    if (manifestFileHasUniAppXNode(resolve(dir, 'manifest.json')))
      return true
  }
  return false
}
