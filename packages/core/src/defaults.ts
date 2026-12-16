import type { UserManifestConfig } from './config'

/**
 * Default manifest configuration for a uni-app project.
 * This configuration matches the uni-app preset.
 * See <https://github.com/dcloudio/uni-preset-vue/blob/vite-alpha/src/manifest.json>.
 */
export const defaultManifestConfig: UserManifestConfig = {
  'name': '',
  'appid': '',
  'description': '',
  'versionName': '1.0.0',
  'versionCode': '100',
  'transformPx': false,
  /* 5+App特有相关 */
  'app-plus': {
    usingComponents: true,
    nvueStyleCompiler: 'uni-app',
    compilerVersion: 3,
    splashscreen: {
      alwaysShowBeforeRender: true,
      waiting: true,
      autoclose: true,
      delay: 0,
    },
    /* 模块配置 */
    modules: {},
    /* 应用发布信息 */
    distribute: {
      /* android打包配置 */
      android: {
        permissions: [],
      },
      /* ios打包配置 */
      ios: {},
      /* SDK配置 */
      sdkConfigs: {},
    },
  },
  /* HarmonyOS特有相关 */
  'app-harmony': {
    distribute: {},
  },
  /* HarmonyOS元服务特有相关 */
  'mp-harmony': {
    distribute: {},
  },
  /* 快应用特有相关 */
  'quickapp': {},
  /* 小程序特有相关 */
  'mp-weixin': {
    appid: '',
    setting: {
      urlCheck: false,
    },
    usingComponents: true,
  },
  'mp-alipay': {
    usingComponents: true,
  },
  'mp-baidu': {
    usingComponents: true,
  },
  'mp-toutiao': {
    usingComponents: true,
  },
  'uniStatistics': {
    enable: false,
  },
  'vueVersion': '3',
}

/**
 * Default manifest configuration for a uni-app x project.
 * This configuration enables vapor mode and TypeScript for UVUE files.
 * It does not support VDOM mode or UTS.
 * See <https://doc.dcloud.net.cn/uni-app-x/collocation/manifest.html>.
 */
export const defaultUniAppXManifestConfig: UserManifestConfig = {
  'name': '',
  'appid': '',
  'description': '',
  'versionName': '1.0.0',
  'versionCode': '100',
  'uni-app-x': {
    'vapor': true,
    'vapor-default-script-lang': 'ts',
  },
}
