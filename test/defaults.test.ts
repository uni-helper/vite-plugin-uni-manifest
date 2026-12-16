import { describe, expect, it } from 'vitest'
import { defaultManifestConfig, defaultUniAppXManifestConfig } from '../packages/core/src/defaults'

describe('defaultManifestConfig', () => {
  it('has required fields', () => {
    expect(defaultManifestConfig.name).toBe('')
    expect(defaultManifestConfig.appid).toBe('')
    expect(defaultManifestConfig.description).toBe('')
    expect(defaultManifestConfig.versionName).toBe('1.0.0')
    expect(defaultManifestConfig.versionCode).toBe('100')
    expect(defaultManifestConfig.transformPx).toBe(false)
  })

  it('has app-plus config', () => {
    const appPlus = defaultManifestConfig['app-plus']!
    expect(appPlus).toBeDefined()
    expect(appPlus.usingComponents).toBe(true)
    expect(appPlus.nvueStyleCompiler).toBe('uni-app')
    expect(appPlus.compilerVersion).toBe(3)
  })

  it('has mp-weixin config', () => {
    const mpWeixin = defaultManifestConfig['mp-weixin']!
    expect(mpWeixin).toBeDefined()
    expect(mpWeixin.appid).toBe('')
    expect(mpWeixin.usingComponents).toBe(true)
    expect(mpWeixin.setting!.urlCheck).toBe(false)
  })

  it('has other mini-program configs', () => {
    expect(defaultManifestConfig['mp-alipay']!.usingComponents).toBe(true)
    expect(defaultManifestConfig['mp-baidu']!.usingComponents).toBe(true)
    expect(defaultManifestConfig['mp-toutiao']!.usingComponents).toBe(true)
  })

  it('has vueVersion set to 3', () => {
    expect(defaultManifestConfig.vueVersion).toBe('3')
  })

  it('has uniStatistics disabled by default', () => {
    expect(defaultManifestConfig.uniStatistics!.enable).toBe(false)
  })

  it('does not mark a uni-app project as uni-app x', () => {
    expect('uni-app-x' in defaultManifestConfig).toBe(false)
  })
})

describe('defaultUniAppXManifestConfig', () => {
  it('has the required uni-app x fields', () => {
    expect(defaultUniAppXManifestConfig.name).toBe('')
    expect(defaultUniAppXManifestConfig.appid).toBe('')
    expect(defaultUniAppXManifestConfig.description).toBe('')
    expect(defaultUniAppXManifestConfig.versionName).toBe('1.0.0')
    expect(defaultUniAppXManifestConfig.versionCode).toBe('100')
  })

  it('marks the project as uni-app x and enables vapor mode with TypeScript', () => {
    expect(defaultUniAppXManifestConfig['uni-app-x']).toEqual({
      'vapor': true,
      'vapor-default-script-lang': 'ts',
    })
  })

  it('omits uni-app fields that uni-app x does not use', () => {
    expect('app-plus' in defaultUniAppXManifestConfig).toBe(false)
    expect('mp-weixin' in defaultUniAppXManifestConfig).toBe(false)
    expect('vueVersion' in defaultUniAppXManifestConfig).toBe(false)
  })
})
