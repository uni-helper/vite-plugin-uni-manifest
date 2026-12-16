# @uni-helper/vite-plugin-uni-manifest

<p align="center">
  <img src="https://cdn.jsdelivr.net/gh/uni-helper/vite-plugin-uni-manifest@main/logo.svg" alt="logo" width="256" height="256"/>
</p>
<p align="center">
  <a href="https://github.com/uni-helper/vite-plugin-uni-manifest/blob/main/LICENSE"><img src="https://img.shields.io/github/license/uni-helper/vite-plugin-uni-manifest?style=for-the-badge&labelColor=005947&color=eee" alt="License"></a>
  <a href="https://github.com/uni-helper/vite-plugin-uni-manifest/stargazers"><img src="https://img.shields.io/github/stars/uni-helper/vite-plugin-uni-manifest?style=for-the-badge&labelColor=005947&color=eee" alt="Stars"></a>
  <a href="https://npmx.dev/package/@uni-helper/vite-plugin-uni-manifest"><img src="https://img.shields.io/npm/v/@uni-helper/vite-plugin-uni-manifest?style=for-the-badge&labelColor=005947&color=eee" alt="NPM Version"></a>
  <a href="https://npmx.dev/package/@uni-helper/vite-plugin-uni-manifest"><img src="https://img.shields.io/npm/dm/@uni-helper/vite-plugin-uni-manifest?style=for-the-badge&labelColor=005947&color=eee" alt="NPM Downloads"></a>
</p>
<p align="center">
  <a href="https://github.com/kejunmao"><img src="https://img.shields.io/badge/Author-KeJun-blue?style=for-the-badge" alt="Author"></a>
  <a href="https://github.com/ModyQyW"><img src="https://img.shields.io/badge/Maintainer-ModyQyW-blue?style=for-the-badge" alt="Maintainer"></a>
</p>

使用 TypeScript 编写 `uni-app` 的 `manifest.json`。插件支持 uni-app x 蒸汽模式（vapor）、TypeScript 和 `.uvue` 文件。

完整文档见 [uni-helper.js.org](https://uni-helper.js.org/vite-plugin-uni-manifest)，另有 [Netlify](https://vite-plugin-uni-manifest.netlify.app) 和 [Cloudflare Pages](https://vite-plugin-uni-manifest.pages.dev) 镜像。

不想看文档？直接问 AI 🤖 <a href="https://deepwiki.com/uni-helper/vite-plugin-uni-manifest"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a>

> **请考虑持续[赞助](https://github.com/ModyQyW/sponsors)以维持该项目的持续健康发展，非常感谢！🙏**

## 安装

```bash
pnpm i -D @uni-helper/vite-plugin-uni-manifest
```

## 使用

```ts
// vite.config.mts
import Uni from '@uni-helper/plugin-uni'
// 或者
// import dcloudioUni from '@dcloudio/vite-plugin-uni'
// const Uni = dcloudioUni.default || dcloudioUni
import UniManifest from '@uni-helper/vite-plugin-uni-manifest'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    UniManifest(), // 需要在 Uni() 之前调用
    Uni(),
  ],
})
```

创建 `manifest.config.(ts|mts|cts|js|cjs|mjs|json)`，然后用 TypeScript 编写你的 `manifest.json`。[👉 manifest.config.ts 示例](../../playground/manifest.config.ts)

```ts
// manifest.config.ts
import { defineManifestConfig } from '@uni-helper/vite-plugin-uni-manifest'

export default defineManifestConfig({
  // 属性参考 manifest.json，理论上一比一对齐
  // 如果发现没有对齐，请提交 issue，谢谢 🙏
  // https://uniapp.dcloud.net.cn/collocation/manifest.html
  name: 'my-project',
})
```

## uni-app x（蒸汽模式）

插件支持 uni-app x 蒸汽模式、TypeScript 和 `.uvue` 文件。插件不支持 VDOM 模式和 UTS。

uni-app x 项目使用项目根目录结构。插件自动识别 uni-app x 项目，并将 `manifest.json` 写入项目根目录。默认配置包含 `uni-app-x` 节点，并设置 `vapor: true` 和 `vapor-default-script-lang: 'ts'`。用户配置优先于默认值。

插件按以下顺序识别 uni-app x 项目：

1. `manifest.config.*` 包含 `uni-app-x` 节点。
2. 环境变量 `UNI_APP_X`、`UNI_APP_X_VAPOR` 或 `UNI_APP_X_DOM2` 已启用，且 `UNI_APP_X` 不是 `false`。
3. 项目根目录或 `UNI_INPUT_DIR` 包含 `App.uvue`。
4. 现有 `manifest.json` 包含 `uni-app-x` 节点。

完整说明见在线文档的 [uni-app x 指南](https://uni-helper.js.org/vite-plugin-uni-manifest/guide/uni-app-x)。

## 插件配置

开发时（`vite dev`，以及 uni-app 小程序那种一直跑着的 `build` + `watch`）插件会监听 manifest 配置，改完自动同步到 `manifest.json`；一次性构建只加载并写入一次，不启动文件监听器。

`UniManifest()` 支持以下选项定义行为：

```ts
interface UserOptions {
  /**
   * 是否压缩生成的 manifest.json
   * @default false
   * @since 0.1.3
   */
  minify?: boolean

  /**
   * 是否在 manifest.json 末尾插入换行
   * @default false
   * @since 0.2.9
   */
  insertFinalNewline?: boolean

  /**
   * 生成的 manifest.json 的缩进
   * 接受空格数量或字符串（如 `'\t'`）
   * 当 `minify` 为 `true` 时被忽略
   * @default 2
   * @since 0.5.2
   */
  indent?: number | string

  /**
   * 生成的 manifest.json 的换行符
   * @default '\n'
   * @since 0.5.2
   */
  eol?: '\n' | '\r\n'

  /**
   * 解析配置的工作目录
   * 插件会从该目录查找 `manifest.config.(ts|mts|cts|js|cjs|mjs|json)` 文件
   * 未设置该环境变量时回退到 `process.cwd()`
   * @default process.env.VITE_ROOT_DIR
   * @since 0.2.12
   */
  cwd?: string

  /**
   * 生成 `manifest.json` 的输出目录。
   * 如果未设置此选项，插件使用 uni-app 的 `UNI_INPUT_DIR`。
   * 如果 `UNI_INPUT_DIR` 也未设置，uni-app 项目写入 `cwd/src`，uni-app x 项目写入 `cwd`。
   * 相对路径以 `cwd` 为基准。`cwd` 与读取配置的目录相同。
   * @default undefined
   * @since 0.5.1
   */
  outDir?: string

  /**
   * 是否启用调试日志
   * 设为 `true` 启用全部类别，指定字符串则只启用单一类别（如 `'writer'`）
   * 可选类别：`options`（选项解析）/ `config`（配置加载与变更检测）/ `writer`（文件写入）
   * 等效于 `DEBUG=vite-plugin-uni-manifest:*` 环境变量
   * @default false
   * @since 0.5.7
   */
  debug?: boolean | DebugType

  /**
   * 是否加载 `.env`、`.env.local`、`.env.{mode}` 与 `.env.{mode}.local`，
   * 让 `manifest.config.*` 能读到里面的变量
   * 用 Vite 的 `loadEnv` 读取，不过滤 `VITE_` 前缀；`mode` 取 Vite 的 mode，
   * 后读的文件覆盖先读的，`process.env` 里已有的值优先
   * @default false
   * @since 0.7.0
   */
  dotenv?: boolean

  /**
   * 数组字段整体覆盖
   * c12 默认用 `defu` 合并，会把各个来源的数组拼在一起，开启后你写的数组会替换默认配置里的同名数组
   * @default false
   * @since 0.7.0
   */
  replaceArrays?: boolean
}
```

两个开关默认都关，行为和之前一致，需要时再打开：

- **`dotenv`**，用 Vite 的 `loadEnv` 读取 `cwd` 下的 `.env`、`.env.local`、`.env.{mode}`、`.env.{mode}.local`，写进 `process.env` 供 `manifest.config.*` 使用（`mode` 是 Vite 的 mode，例如 `development`、`production`，用 `--mode` 可以换成别的）。文件之间后读的覆盖先读的，`process.env` 里已经有的变量不会被文件覆盖；变量名不受 `VITE_` 前缀限制。改完 `.env` 要重启才会生效。
- **`replaceArrays`**，数组字段整体覆盖。c12 默认的合并策略是 `defu`，它会把默认配置里的数组接在你写的数组后面；打开后你用数组写的字段直接替换默认配置里的数组。

`.env` 的读取用 Vite 自己的 `loadEnv`（空前缀），文件和解析规则跟 Vite 完全一致，不再经过 c12。

## FAQ

### 这个插件写入配置晚于 uni-app 读取配置，导致无法正常运行

`@dcloudio/vite-plugin-uni` 在 Vite 的 `config` 钩子里通过 `parseManifestJsonOnce` 读取 `manifest.json`，而本插件在更晚的 `configResolved` 钩子里才写入。

`config` 早于 `configResolved`，所以即便本插件设置了 `enforce: 'pre'`，也只能在 `configResolved` 内部抢先，无法早于 `config` 钩子。`parseManifestJsonOnce` 结果被 `once` 缓存，首次读取后即固定，后续写入对 uni-app 无效。

核心矛盾是时序：必须在 uni-app 进程启动前把 `manifest.json` 生成好。以下按推荐度排序给出方案。

#### 方案一（推荐）：用插件自带的 `prepare()`

`prepare()` 在 Vite 加载配置前先跑一次生成，`manifest.config.*` 的加载和写入与插件内部完全一致，不需要额外依赖。

```ts
// vite.config.mts
import UniManifest from '@uni-helper/vite-plugin-uni-manifest'
import { defineConfig } from 'vite'

export default defineConfig(async () => ({
  plugins: [
    await UniManifest().prepare(),
    // ...其它插件
  ],
}))
```

`defineConfig` 要改成异步工厂。参数、行为和限制见[文档](/docs/api/prepare.md)。

#### 方案二：使用 [@uni-helper/unh](https://uni-helper.cn/unh/auto-generate)

`unh` 在调用 `uni dev/build` 前用 `unconfig` 加载 `manifest.config.ts` 并写盘，再 spawn 子进程，天然解决时序问题。

```jsonc
// package.json
{
  "scripts": {
    "dev": "unh dev",
    "build": "unh build"
  }
}
```

```ts
// unh.config.ts
import { defineConfig } from '@uni-helper/unh'

export default defineConfig({
  autoGenerate: {
    manifest: true, // 在 dev/build 前自动生成 manifest.json
  },
})
```

#### 方案三：自行编写脚本，在 uni 命令前生成

用一个独立脚本加载 `manifest.config.ts`、写入 `src/manifest.json`，再用 `&&` 串联到 `uni` 命令前。脚本在 uni 进程之外运行，与 Vite 钩子时序无关。

```bash
pnpm i -D c12 tsx
```

```ts
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineManifestConfig } from '@uni-helper/vite-plugin-uni-manifest'
// scripts/generate-manifest.ts
import { loadConfig } from 'c12'

// 与本插件内部实现保持一致：c12 + defaultConfig 合并
const defaultManifestConfig = defineManifestConfig({
  // ...参考本插件 defaultManifestConfig，或按需精简
})

const { config } = await loadConfig({
  cwd: process.cwd(),
  name: 'manifest',
  defaultConfig: defaultManifestConfig,
  rcFile: false,
  packageJson: false,
})

// UNI_INPUT_DIR 由 vite-plugin-uni 注入，独立脚本中不可用，这里硬编码默认输入目录
// monorepo 或自定义 input dir 时改为对应路径
const outPath = resolve(process.cwd(), 'src/manifest.json')
writeFileSync(outPath, JSON.stringify(config, null, 2))
```

```jsonc
// package.json
{
  "scripts": {
    "dev:h5": "tsx scripts/generate-manifest.ts && uni",
    "build:mp-weixin": "tsx scripts/generate-manifest.ts && uni build -p mp-weixin"
  }
}
```

> 说明：`manifest.config.ts` 中的热更新监听在本方案下不生效。脚本只生成一次。开发期间修改 `manifest.config.ts` 需重新执行脚本（或重启 dev server）。本插件仍可作为 Vite 插件保留，用于处理 `manifest.config.ts` 的运行时变更；首次启动的正确性由本脚本兜底。

#### 方案四：用 npm `predev`/`prebuild` 钩子

```jsonc
// package.json
{
  "scripts": {
    "predev": "tsx scripts/generate-manifest.ts",
    "prebuild": "tsx scripts/generate-manifest.ts",
    "dev": "uni",
    "build": "uni build"
  }
}
```

> 说明：npm 会在执行 `dev`/`build` 前自动运行同名 `pre*` 脚本。pnpm 10 同样会运行用户自定义的 `predev`/`prebuild`（注意 `enable-pre-post-scripts` 只影响 install 阶段的生命周期脚本，不影响 `run` 时的 `pre*`/`post*`）。比方案三的 `&&` 串联更隐式，开发者可能意识不到 `predev` 被自动触发，排查问题时需额外留意，故排序靠后。

### 修改 `manifest.config.ts` 后，需要重启 dev server 才能生效

Vite 只会因 `vite.config`、`.env` 文件变更而自动重启服务；而 `manifest.json` 不在 Vite 的模块图中（uni-app 直接从磁盘读取它），变更既不会触发 HMR，也不会触发整页刷新。更关键的是，uni-app 只在启动时读取一次 `manifest.json` 并做进程级缓存（见上一节），即便是 `vite build --watch` 触发的重建，使用的仍是旧配置。因此修改配置后请重启 dev server（或重新构建）。

如需自动化，可以用文件监听工具监视生成的 `manifest.json`，在变化时自动重启或重新构建 uni 进程。新进程会重新读取 manifest，不存在缓存问题。

#### 使用 nodemon 自动重启 dev server

```bash
pnpm i -D nodemon
```

```jsonc
// package.json
{
  "scripts": {
    // 只监视生成的 manifest.json，变化时重启 uni dev 进程
    "dev:h5": "nodemon -e json --watch src/manifest.json --exec \"uni\"",
    "dev:mp-weixin": "nodemon -e json --watch src/manifest.json --exec \"uni -p mp-weixin\""
  }
}
```

> 说明：`--watch` 限定只监视 `manifest.json`，其他源码变更仍走 Vite 自身 HMR，不会被 nodemon 重启；`-e json` 确保 `.json` 后缀被 nodemon 识别。若重启过于频繁，可加 `--delay 1` 防抖。nodemon 重启前会先终止旧进程，适合常驻的 dev server。

#### 使用 chokidar-cli 监视重新构建

```bash
pnpm i -D chokidar-cli
```

```jsonc
// package.json
{
  "scripts": {
    // 启动时先构建一次（--initial），之后 manifest.json 每次变化都重新构建
    "build:mp-weixin:watch": "chokidar \"src/manifest.json\" --initial -c \"uni build -p mp-weixin\""
  }
}
```

> 说明：chokidar-cli 的 `-c` 只会在每次事件时执行命令、不会终止之前的进程，因此适合有限的构建命令（每次构建都是新进程，天然规避缓存问题）；常驻 dev server 请用 nodemon。若你的输入目录不是 `src`，请相应调整监视路径；需要防抖时可加 `-d 100`（毫秒）。

### 支持 monorepo 吗？

支持。在 monorepo 场景下，uni-app 应用通常位于某个子包目录（如 `packages/app`）中，而命令可能从仓库根目录执行。此时可以通过两个选项调整本插件的路径解析：

- `cwd`：指定插件查找 `manifest.config.*` 的目录。默认为 `process.env.VITE_ROOT_DIR`（由 `@dcloudio/vite-plugin-uni` 注入），该环境变量不存在时回退到 `process.cwd()`。若配置文件不在默认目录，显式指向应用所在目录即可。
- `outDir`：指定 `manifest.json` 的输出目录。默认写入 uni-app 的输入目录（`UNI_INPUT_DIR`，通常是应用的 `src/`）。相对路径基于 `cwd` 解析。

```ts
// vite.config.mts
import UniManifest from '@uni-helper/vite-plugin-uni-manifest'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    UniManifest({
      cwd: resolve(__dirname, 'packages/app'), // 从该目录查找 manifest.config.ts
      // 如需把 manifest.json 输出到其他位置，再配置 outDir
      // outDir: resolve(__dirname, 'packages/app/src'),
    }),
  ],
})
```

> 注意：uni-app 在运行时会从其默认输入目录读取 `manifest.json`，自定义 `outDir` 后请确保后续流程能正确读取到该文件，否则可能导致 uni-app 无法解析 manifest。

## 参与贡献

请参考仓库根目录的 [CONTRIBUTING.md](../../CONTRIBUTING.md)。

## 架构

插件围绕一个深模块（`watcher.ts`）构建，对外暴露极简 interface，内部吸收所有编排逻辑：

```
index.ts          Vite 插件入口，按命令选择 createManifestWatcher 或 generateManifest
watcher.ts        深模块 — 选项解析 + c12 配置监听 / 一次性加载 + 文件写入
writer.ts         文件 I/O — resolveOutputSpec / writeManifestJson（路径、格式化、幂等写入）
defaults.ts       静态数据 — uni-app 与 uni-app x 的默认 manifest 配置
project.ts        uni-app x 项目识别（配置节点 / 环境变量 / App.uvue / manifest.json）
config.ts         defineManifestConfig 辅助函数 + 类型重导出
logger.ts         分类调试日志（obug）
types.ts          公共类型定义（Options / UserOptions / ResolvedOptions / DebugType）
```

### 模块依赖关系

```shell
index.ts
  └─ watcher.ts（深模块）
       ├─ writer.ts
       ├─ defaults.ts
       └─ logger.ts（writer.ts 同样使用）
```

### 插件生命周期

插件通过 Vite 的生命周期钩子驱动，顺序如下：

1. **`configResolved`**（异步）— 会持续的构建（`serve`，或带 `build.watch` 的 `build`）调用 `createManifestWatcher(userOptions)`：启动 c12 监听 → 执行首次写入（`manifest.json` 不存在时在此创建，配置加载失败则不会写入占位文件）；一次性构建只调用 `generateManifest(userOptions)`，用 c12 `loadConfig` 加载一次后写入，不建监听器。
2. **运行时** — c12 检测到 `manifest.config.ts` 变更 → `onUpdate` 回调 → `writeManifestJson()` 写入文件
3. **结束** — 插件不主动 `unwatch`：`buildEnd` 在每次重建后都会触发，在那里关闭监听会让 watch 期间的改动不再同步，监听器随进程退出释放。

### 关键设计决策

- **深模块设计**：`createManifestWatcher()` 是唯一的核心 interface，选项解析、配置监听、文件写入全部作为 implementation 细节隐藏其后。测试直接通过这一个 interface 验证端到端行为。`generateManifest()` 只服务一次性构建，共用同一套选项解析与 c12 配置。
- **无导入时副作用**：所有文件系统操作（路径解析、文件写入）都在插件生命周期内执行，而非模块导入时。这使得模块可独立测试。
- **输出规格只有一份**：`resolveOutputSpec(options, uniAppX)` 根据已解析的选项生成 `OutputSpec`（目录、缩进、换行符、末尾换行、uni-app x 标记）。它将 `minify` 转换为 `indent: 0`。writer 不重复计算默认值。目录优先级（`outDir` → `UNI_INPUT_DIR` → uni-app x 的 `cwd` 或 uni-app 的 `cwd/src`）在 writer 内部处理。相对路径以 `cwd` 为基准。writer 在每次写入时重新读取环境变量，不缓存。
- **uni-app x 自动识别**：`project.ts` 集中判断项目类型。`c12` 的 `defaultConfig` 是函数，它在主配置加载后按识别结果选择默认配置。最终配置含 `uni-app-x` 节点时，writer 使用项目根目录作为默认输出目录。
- **c12 配置加载**：持续运行时用 `c12` 的 `watchConfig` 实现 `manifest.config.ts` 的监听和热更新，一次性构建用 `loadConfig`，两条路径支持同样的 `.ts`、`.mts`、`.js`、`.json` 等格式，也共用同一份 c12 选项；`replaceArrays` 落到 c12 的 `merger`。
- **没有配置文件就不写**：找不到 `manifest.config.*` 时跳过写入，不会把项目里手写的 `manifest.json` 换成默认值；`outDir` 指向的目录不存在时会先建出来。
- **幂等写入**：`writeManifestJson` 在内容未变化时跳过写入，避免触发下游不必要的重编译。
- **分类调试日志**：通过 `debug` 选项或 `DEBUG=vite-plugin-uni-manifest:*` 环境变量按类别（`options`/`config`/`writer`）输出日志，默认关闭，不影响正常输出。

## 关联项目

- [@uni-helper/manifest-json-schema](https://github.com/uni-helper/vite-plugin-uni-manifest/tree/main/packages/schema) - 为 uni-app 的 manifest.json 提供 schema
- [@uni-helper/uni-manifest-types](https://github.com/uni-helper/vite-plugin-uni-manifest/tree/main/packages/types) - 为 uni-app 的 manifest.json 提供 TypeScript 类型
- [uni-helper/vite-plugin-uni-pages](https://github.com/uni-helper/vite-plugin-uni-pages) - 为 Vite 下的 uni-app 提供基于文件系统的路由
- [uni-helper/vite-plugin-uni-platform](https://github.com/uni-helper/vite-plugin-uni-platform) - 基于文件名 (*.<h5|mp-weixin|app>.*) 的按平台编译插件
- [uni-helper/vite-plugin-uni-platform-modifier](https://github.com/uni-helper/vite-plugin-uni-platform-modifier) - 为属性、指令提供平台修饰符并按需编译
- [uni-helper/vite-plugin-uni-layouts](https://github.com/uni-helper/vite-plugin-uni-layouts) - 为 Vite 下的 uni-app 提供类 nuxt 的 layouts 系统
- [uni-ku/root](https://github.com/uni-ku/root) - 解决 uni-app 无法使用根部组件问题

## 许可证

本项目基于 [MIT](https://github.com/uni-helper/vite-plugin-uni-manifest/blob/main/LICENSE) 许可发布。
