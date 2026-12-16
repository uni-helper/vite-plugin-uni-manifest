import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import process from 'node:process'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { hasUniAppXNode, isUniAppXProject } from '../packages/core/src/project'
import { clearUniAppXEnv } from './env'

describe('isUniAppXProject', () => {
  let dir: string
  let restoreEnv: () => void

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'vite-plugin-uni-manifest-project-'))
    restoreEnv = clearUniAppXEnv()
  })

  afterEach(() => {
    rmSync(dir, { recursive: true, force: true })
    restoreEnv()
  })

  it('detects a manifest config node', () => {
    expect(isUniAppXProject(dir, { 'uni-app-x': {} })).toBe(true)
  })

  it('ignores a manifest config without a uni-app-x node', () => {
    expect(isUniAppXProject(dir, { name: 'app' })).toBe(false)
  })

  it.each(['UNI_APP_X', 'UNI_APP_X_VAPOR', 'UNI_APP_X_DOM2'])('detects %s=true', (key) => {
    process.env[key] = 'true'

    expect(isUniAppXProject(dir)).toBe(true)
  })

  it('lets UNI_APP_X=false override project files', () => {
    process.env.UNI_APP_X = 'false'
    writeFileSync(join(dir, 'App.uvue'), '<template><view /></template>\n')

    expect(isUniAppXProject(dir)).toBe(false)
  })

  it('detects App.uvue in the project root', () => {
    writeFileSync(join(dir, 'App.uvue'), '<template><view /></template>\n')

    expect(isUniAppXProject(dir)).toBe(true)
  })

  it('detects an existing manifest.json node', () => {
    writeFileSync(join(dir, 'manifest.json'), JSON.stringify({ 'name': 'x', 'uni-app-x': {} }))

    expect(isUniAppXProject(dir)).toBe(true)
  })

  it('treats an invalid existing manifest.json as a non x project', () => {
    writeFileSync(join(dir, 'manifest.json'), '{')

    expect(isUniAppXProject(dir)).toBe(false)
  })

  it('detects App.uvue in UNI_INPUT_DIR', () => {
    const inputDir = join(dir, 'custom')
    mkdirSync(inputDir)
    writeFileSync(join(inputDir, 'App.uvue'), '<template><view /></template>\n')
    process.env.UNI_INPUT_DIR = inputDir

    expect(isUniAppXProject(dir)).toBe(true)
  })
})

describe('hasUniAppXNode', () => {
  it.each([
    [null, false],
    [[], false],
    ['text', false],
    [{}, false],
    [
      { 'uni-app-x': undefined },
      false,
    ],
    [
      { 'uni-app-x': null },
      false,
    ],
    [
      { 'uni-app-x': {} },
      true,
    ],
  ])('checks %j', (config, expected) => {
    expect(hasUniAppXNode(config)).toBe(expected)
  })
})
