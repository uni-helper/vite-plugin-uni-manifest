# uni-app x

插件支持 uni-app x 蒸汽模式（vapor）、TypeScript 和 `.uvue` 文件。

## 支持范围

- 支持 uni-app x 蒸汽模式。
- 支持 TypeScript 配置和 `.uvue` 文件。
- 不支持 VDOM 模式。
- 不支持 UTS。

## 版本要求

| 能力 | 最低版本 | 说明 |
| --- | --- | --- |
| 蒸汽模式 | HBuilderX 5.0（鸿蒙）、5.11（iOS）、5.21（Android）、5.41（Web） | 详见 [蒸汽模式](https://doc.dcloud.net.cn/uni-app-x/app-vapor.html) |
| `main.ts` / `main.js` | HBuilderX 5.31+ | 蒸汽模式支持 TS 和 JS 入口文件 |

## 项目结构

uni-app x 项目使用项目根目录结构。将 `manifest.json`、`manifest.config.ts`、`vite.config.js` 和 `App.uvue` 放在项目根目录。

```text
project-root/
├─ App.uvue
├─ main.ts
├─ pages/
├─ manifest.json
├─ manifest.config.ts
└─ vite.config.js
```

在 `vite.config.js` 或 `vite.config.ts` 的 `plugins` 数组中注册插件。将插件放在 uni 插件之前。写法与 [安装](/guide/installation) 相同。

## 自动识别

插件按以下顺序检查项目：

1. 如果 `manifest.config.*` 包含 `uni-app-x` 节点，插件判定项目是 uni-app x 项目。
2. 如果 `UNI_APP_X` 的值是 `false`，插件判定项目不是 uni-app x 项目。
3. 如果环境变量 `UNI_APP_X`、`UNI_APP_X_VAPOR` 或 `UNI_APP_X_DOM2` 已设置，且值不是空字符串和 `false`，插件判定项目是 uni-app x 项目。
4. 如果项目根目录或 `UNI_INPUT_DIR` 包含 `App.uvue`，插件判定项目是 uni-app x 项目。
5. 如果项目根目录或 `UNI_INPUT_DIR` 中的 `manifest.json` 包含 `uni-app-x` 节点，插件判定项目是 uni-app x 项目。

如果插件判定项目是 uni-app x 项目，插件执行以下操作：

- 使用 uni-app x 默认配置。默认配置包含 `uni-app-x` 节点，并设置 `vapor: true` 和 `vapor-default-script-lang: 'ts'`。
- 如果未设置 `outDir` 和 `UNI_INPUT_DIR`，插件将 `manifest.json` 写入项目根目录，不写入 `src/`。

可以在 `manifest.config.ts` 中显式写出这些值。例如：

```ts
import { defineManifestConfig } from '@uni-helper/vite-plugin-uni-manifest'

export default defineManifestConfig({
  'name': 'my-app',
  'appid': '',
  'description': '',
  'versionName': '1.0.0',
  'versionCode': '100',
  'uni-app-x': {
    'vapor': true,
    'vapor-default-script-lang': 'ts',
  },
})
```

> 插件只支持蒸汽模式、TypeScript 和 `.uvue` 文件。不要将插件用于 VDOM 模式或 UTS 项目。对于 uni-app x 项目，插件默认写入蒸汽模式和 TypeScript 配置。

## 手动指定项目类型

如果自动识别不适用，显式设置环境变量：

```shell
UNI_APP_X=true UNI_APP_X_VAPOR=true pnpm build
```

也可以在 `manifest.config.ts` 中写入 `'uni-app-x': {}`。插件会补上其余默认值。

## 相关

- [uni-app x 文档](https://doc.dcloud.net.cn/uni-app-x/)
- [蒸汽模式](https://doc.dcloud.net.cn/uni-app-x/app-vapor.html)
- [manifest.json](https://doc.dcloud.net.cn/uni-app-x/collocation/manifest.html)
- [项目结构](https://doc.dcloud.net.cn/uni-app-x/project.html)
- [vite.config.js](https://doc.dcloud.net.cn/uni-app-x/collocation/vite-config.html)
