# 游戏换版维护手册

给接手新版本或客户端热更新的维护者和 agent。**先分清三件事：输入是不是同一版、解析规则是否仍成立、哪些新增内容应当收录。** 自动导出能处理确定的关系，不能替你作后两类判断。安装、打包和发布见[主指南](../README.md)；本手册里的验收不需要上传。

## 哪些地方要留人看

| 时机 | 部分 | 什么情况下要介入 |
| --- | --- | --- |
| 每版核对 | 输入与收录目录 | 确认源提交及历史、客户端本体和热更新、对应的 AssetMap。审目录报告的新增、歧义、系列和稳定页面 ID；非客户端资料（如角色立绘公告）不随导出更新。 |
| 经常需要重新取证，热更新也可能触发 | 地图二进制、索引、原生效果 | 未知块或载荷指纹、找不到唯一根对象、布局断言、遮罩位置异常。不要把“发现了对象”当成“解码正确”。见下节。 |
| 上游改表或新增玩法时 | 源表字段、枚举与任务条件 | 字段锚点缺失或不唯一、嵌套结构变化、出现未映射类型。还有一种不报错的信号：一整类新条目的选项、坐标或关联突然为空。 |
| 有新任务或新素材时，可能静默缺失 | 任务旁白／气泡、精确配图、历史图 | Lua 仍指向上一版时也能导出；普通补图不会替你选择新头像框、奇域装扮、牌手头像或历史背景。要检查覆盖和实际内容。 |
| 通常不需改代码 | 基础快照、genshin-db 查询索引、已支持的地图缓存、普通按名称选图 | 输入正确且规则未变时由程序建立或复用。不要给索引补正文，不要为单个缺图反复跑全站。 |

## 第一步：固定对照，排除用错输入

1. 保留上一版的源提交、快照 ID、校验过的导出和资源清单。要迁移地图引用，先记下旧版 `mapBase`、`maps`、`mapAreaConfigs` 的实际缓存文件；可变的 `prepared.json` 不能代替旧版记录。
2. 为本次本地验收准备独立配置；指定新的 `output.data`，需要冷启动验证时另设 `cache.root`。确认 `resources.root` 含 `StreamingAssets` 和本次使用的 `Persistent`，AssetMap 覆盖实际用到的块，里面的绝对路径仍有效；记录源提交、AssetMap 摘要和 AnimeStudio 版本。不把客户端、报告里的本机路径或凭证提交到仓库。
3. 在核验用终端设置 `WIKI_DATA_CONFIG` 为这份配置的绝对路径（PowerShell：`$env:WIKI_DATA_CONFIG = '…'`），后续生成器和独立检查使用同一份输入。运行 `npm run pipeline -- config`、`npm run pipeline -- doctor`；检查环境变量覆盖、旧 `query.snapshot`、`resources.caches` 人工覆盖、Lua 和图片根目录。**doctor 只证明路径和包可用。** 制作新快照时不要固定旧 ID；得到目标快照后可固定新 ID 做复现。若改了内部包，按主指南重新打包、安装到消费方，别只测试旁边的源码或手改 `node_modules`。

## 地图：按第一条失败证据定位

先 `npm run pipeline -- prepare-maps` 看计划和人工覆盖，再 `npm run pipeline -- prepare-maps --apply` 实际提取、校验并登记缓存。后者不写 Wiki 页面，但会更新所选配置的资源缓存。普通 `npm run gen` 已包含地图准备，不必把这两条当作每次导出的前置步骤。

| 失败位置／症状 | 查哪里 | 接下来怎么验证 |
| --- | --- | --- |
| 索引找不到、零个或多个候选；甚至第一步就报 LevelTag 错 | [原生资源发现](../src/assembly/resources/map-native-plan.js)、[资源索引读取](../src/assembly/resources/resource-index.js) | 多个步骤共享前置发现。核对设计／美术索引的完整资源键、块树、本体与补丁优先关系，以及候选的类型、Source、Offset、字符串 PathID。现有索引入口的块名和对象标识也是已验证的定位条件，不是永久格式。 |
| `worldAreas`、`mapAreaConfigs`、`mapLimitOutlines` 报未知块、字段或几何不对 | [块指纹与分类型注册](../src/assembly/maps/client-map-revisions.js)、[WorldArea](../src/assembly/maps/world-area-binary.js)、[MapArea](../src/assembly/maps/map-area-binary.js)、[SimplePolygon](../src/assembly/maps/limit-outline.js) | 对照同键的新旧**载荷**而非只看整个块的 SHA。若只是重新打包，对本次使用的该类载荷逐项核对后只登记已证明的类型；若布局变了，新增对应解析规则和正反例，以共享的场景／地区 ID、轮廓点和坐标范围做独立核验。不要凭一个多边形的证据放行整块。 |
| `Unsupported LevelTagGroups payload` | [状态组解析器](../src/assembly/maps/level-tag-groups.js) | 这里认的是**载荷 SHA**，即使只增行也会触发。核对共同行的成员、初始值与冷却值、行数和字节是否完整消费；没有对照的新增行要单列，不把未知初始值补零。 |
| 底图正常但分层、遮罩、雾图位置或切换不对 | [图集准备](../src/assembly/resources/map-atlas.js)、[场景效果发现](../src/assembly/resources/map-effect-plan.js)、[原生效果解析](../src/assembly/maps/native-effects.js) | 沿场景、控制器、MapBack、Transform、材质／Sprite 的真实引用核对，包括跨 CAB 的 PPtr。美术索引能定位根包，不等于列出了所有依赖。尤其注意 `MapFairybook` 的最终开放阶段目前绑定已核验的 7.2 美术索引；换索引后需证明应选哪一阶段，不直接改指纹或取最后一个候选。 |

保留失败步骤、第一条底层错误、已选／冲突的完整键和新旧输入身份。**不选第一个同名对象、不把 Int64 PathID 转成 JS number、不借上一版文件冒充成功、不用 `--prepared-only` 验收新解析器。** 证据够了才改对应解析器并保留旧版回归。修正输入或规则后重跑同一入口；可用缓存会复用。不为重试清空缓存；遇遗留锁先确认没有活跃进程，保留上一次有效导出。

有新增地点、改名或遮罩源 ID 变化时，再按[地图目录与跨版本引用](../README.md#地图目录与跨版本引用)用两代配置比较 `remaps`、`referenceReview`。检查稳定地点 ID、双语关联与条件分组；运行时资源存在不代表应新增一个公开地点或楼层。

地图专项回归入口：`node --test scripts/tests/map_pipeline.test.cjs src/assembly/resources/map-native-plan.test.js src/assembly/resources/map-effect-plan.test.js`。改二进制布局时还要跑解码器同目录的测试，并用当版真实载荷验收。新快照、AssetMap 或解析代码可能生成整套新缓存，不能要求跨版本也显示 `reused`。

## 地图以外：到负责的那一层修

- **源表与版本历史 → GenshinData-scripts。** 在该仓库运行 `node cache/cli.js check-source --source GAME_DATA --history-refs OLD_COMMIT,NEW_COMMIT`（替换为真实路径和 Git 引用）。它只读 Git、不切分支，覆盖地图、尘歌壶、七圣、奇域和杂项的已登记校准，不验证所有提取器。新旧混淆键不同但都唯一通过，不必手填新键；失败时按稳定 ID 比较多条已知值和嵌套形状，增加独立对照，歧义仍报错。版本异常先核对历史分支、源 ID 和占位记录；无证据的版本保留未知，不按当前版本批量补。修改相应上游测试后重新制作快照。genshin-db 只负责查询和索引。
- **收录、枚举与条件 → wiki-data。** 按[目录维护说明](../src/data/README.md)先预览 `additions`、`review`，按栏目应用，保留既有分组、注释和稳定 ID；所有栏目核对完才提升 [version.js](../src/data/version.js)。新枚举在 [ConvertRaw](../src/utils/convert_raw.ts) 或相应转换器显式映射。用 `npm run check:task-conditions -- --convert` 找出未知条件及示例任务，区分条件判断和执行事件。不要让上游键穿透到 Wiki，不用前端特判掩盖解析错误。
- **任务旁白／气泡 → resource-tools 提字节，wiki-data 组装。** 基础快照的 `tasksubtitles` 分片是文本候选，不是 Lua 事件。按[资源准备](../README.md#4-准备客户端资源)为当版制作精确 Lua 清单，在新目录提取，核对报告后将 `resources.luaRoot` 指向同一批字节码。先查是否缺脚本、是否用错批次，再查[字幕解析与规则](../src/assembly/subtitles)。运行 `npm run check:narration`、`npm run check:bubbles`，中英各抽一个旧任务和有证据的新任务，核对触发条件、步骤位置、文本。提取报告的 `complete` 只针对清单；不要执行游戏 Lua 或用文案相似度编造关联。
- **图片 → 先区分普通请求与精确选择。** 全量导出查看 `common/image-requests.json` 的 `missing` 及流水线 `imageRepair`：前者只列本轮未满足的普通名称请求，**不是所有应有配图的清单**。多项新图一起缺先查客户端／索引配套和同名候选；同一索引确认不存在的名字会复用缺失记录，不必清缓存。奇域、头像框、七圣牌手及「灰眸」配图走[专用资源选择](../src/assembly/resources)，按主指南依次验证选图计划、精确对象与实际 PNG；历史大地区图查[来源记录](../src/assembly/resources/region-intro-images/PROVENANCE.md)。普通补图不能替代这些流程。通用提取／报告问题才改 resource-tools，业务关联留在 wiki-data。

## 验收、停止条件与交接

下列命令在 wiki-data 运行；沿用第一步的配置，`OUTPUT` 替换为本次独立输出目录：

```sh
npm run gen
npm run check
npm run check:dataset -- OUTPUT
```

最后一条离线校验数据和地图，不向服务器请求。发布包与上传交由 [wiki-release](https://github.com/Inteyvat-Wiki/wiki-release#readme)。地图改动另跑一次 `prepare-maps --apply` 检查未变步骤为 `reused`；改了自动补图则验证“实际找到才再生成一次”和“确认不存在时不反复提取”两条分支。与旧版比较中英页面 ID／顺序、场景和图层、旧图和缺图差集。新内容不要求计数相等，但增删要能解释。抽看一个旧场景、一个受影响场景的分层、遮罩和条件切换；字幕与精确配图按上节抽验，不以零失效链接代替覆盖检查。

可参考上一次 7.2 本地验收，而**不要把旧数量写成新版通过条件**：中英各 10 个地图场景、342 个楼层，1,704 张被引用的地图 PNG；当时还有 405 个普通图片名未找到，但没有指向不存在文件的图片链接。新索引里如果突然多缺一整类图片，应查选图／索引覆盖；不能把这 405 个名字做成跨版本永久豁免。

**停止而不发布**：输入混版、布局或资源候选仍不唯一、整类内容无故消失、双语页面关系不一致、图片引用失效。记录阻塞点和需要的具体输入；不要靠删除条目、关闭校验、提高目录基线来通过。可选图片在客户端确实缺失且没生成假链接，与上述失败分开报告。未得到授权，不推送、上传、改服务器或发布 npm 包。

给下一位 agent 的交接至少包括：

- **输入**：目标版／补丁、源提交与历史引用、快照 ID、客户端和 AssetMap 身份、用到的工具／内部包版本；日志和报告留本机，不带令牌。
- **判断**：哪一步失败、可复现命令、旧／新样本的稳定 ID 或完整资源键、证明或排除哪种解释，改动属于哪个仓库。
- **结果**：运行过的检查、双语与地图差异、普通缺图和专用资源未覆盖项、目录基线是否已提升，以及哪些仍待人工决定。区分“已本地验证”和“已发布”。
