/**
 * `uni-app-x` 节点标记 uni-app x 项目。该节点包含 uni-app x 独有配置。
 *
 * 详见 <https://doc.dcloud.net.cn/uni-app-x/collocation/manifest.html#manifest-uni-app-x>
 */
export interface UniAppX {
  /**
   * uvue 页面默认 flex 排列方向
   *
   * @default "column"
   */
  'flex-direction'?: 'row' | 'row-reverse' | 'column' | 'column-reverse'

  /**
   * 是否启用蒸汽模式
   *
   * @default false
   */
  'vapor'?: boolean

  /**
   * 样式隔离策略
   *
   * @default "2"
   */
  'styleIsolationVersion'?: '2'

  /**
   * 视图层编译目标
   *
   * @default "bytecode"
   */
  'vapor-render-target'?: 'bytecode' | 'nativecode'

  /**
   * UVUE 文件和 Vue 文件的 `script lang` 默认值
   *
   * 详见 <https://doc.dcloud.net.cn/uni-app-x/collocation/manifest.html#manifest-uni-app-x>
   *
   * @default "ts"
   */
  'vapor-default-script-lang'?: 'ts' | 'js' | 'uts'

  [x: string]: any
}
