import process from 'node:process'

export const UNI_APP_X_ENV_KEYS = [
  'UNI_APP_X',
  'UNI_APP_X_VAPOR',
  'UNI_APP_X_DOM2',
  'UNI_INPUT_DIR',
] as const

/**
 * Clear the uni-app x environment flags.
 *
 * The returned function restores the previous values.
 */
export function clearUniAppXEnv(): () => void {
  const previous = Object.fromEntries(UNI_APP_X_ENV_KEYS.map(key => [key, process.env[key]]))
  for (const key of UNI_APP_X_ENV_KEYS)
    delete process.env[key]
  return () => {
    for (const key of UNI_APP_X_ENV_KEYS) {
      if (previous[key] === undefined)
        delete process.env[key]
      else
        process.env[key] = previous[key]
    }
  }
}
