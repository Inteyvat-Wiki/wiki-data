# Inteyvat-Wiki 数据导出与发布指南

本仓库把游戏资料整理为 Wiki 可发布的中英文 JSON 和 PNG。**更新资料在这里操作；部署网站看 [Wiki 部署指南](https://github.com/Inteyvat-Wiki/wiki#readme)，调用网站看 [HTTP API](https://github.com/Inteyvat-Wiki/wiki/blob/HEAD/docs/api.md)。** 导出、上传数据、部署代码是三件独立的事。以下命令均在 wiki-data 根目录运行，除非另有说明。

脚本按职责组织，见[脚本目录](scripts/README.md)；日常操作仍通过下文的 `npm run` 命令执行。

## 1. 准备输入和依赖

| 输入 | 用途 | 是否需要部署在网站服务器 |
| --- | --- | --- |
| 已提交的反混淆游戏数据 Git 仓库及版本历史 | [GenshinData-scripts](https://github.com/Inteyvat-Wiki/GenshinData-scripts) 生成基础快照，[genshin-db](https://github.com/Inteyvat-Wiki/genshin-db) 为指定快照建索引并提供查询 | 否 |
| 同版客户端资源块、对应的 AnimeStudio AssetMap、AnimeStudio 与其所需的 .NET 运行时 | [resource-tools](https://github.com/Inteyvat-Wiki/resource-tools) 按清单提取字节；wiki-data 将图片、Lua 字幕和地图与基础记录组装 | 否 |
| [wiki-contracts](https://github.com/Inteyvat-Wiki/wiki-contracts) | 定义导出结构、上传协议及 API 类型，不带游戏内容 | 网站与生成器各自依赖 npm 包 |
| 发布结果 | `common/` 放共享目录和清单，`zh_hans/`、`en/` 放各语言内容，`images/` 放实际图片 | 是；通过数据上传接口交付 |

准备 Node.js（本仓库要求 ≥22.13），运行客户端提取建议使用已验证的 Windows 环境。完整版本推断需要可回溯的源仓库历史；只有最新文件的压缩包不等价。不要把游戏输入、token、缓存、打包产物或导出数据提交到 Git。

### 安装内部包，不用手搬文件

有与消费方锁文件匹配的 npm 发布包时，直接 `npm ci`。**尚未发布的内部版本**使用仓库自带的本地归档流程；不是 `npm link`，也不会向 npm 发布。交付者只需提供一次打好的归档目录，消费者不需要各包源码相邻。

1. 制作归档的人准备四个组织仓库的源码：`GenshinData-scripts`、`genshin-db`、`resource-tools`、`wiki-contracts`，并准备 contracts 的 TypeScript 开发依赖和构建 resource-tools 帮助程序的 .NET SDK。
2. 在独立的本地 JSON 中指定源码位置（路径相对该 JSON）；这里的配置只用于打包，不是下面的流水线配置：

```json
{"packaging":{"repositories":{
  "@inteyvat-wiki/genshin-data-scripts":"../GenshinData-scripts",
  "@inteyvat-wiki/genshin-db":"../genshin-db",
  "@inteyvat-wiki/resource-tools":"../resource-tools",
  "@inteyvat-wiki/wiki-contracts":"../wiki-contracts"
}}}
```

3. 在 wiki-data 中执行下面的命令。`ARCHIVES` 替换为 `pack` 实际输出的归档目录；已有匹配的归档和锁时，只需 `install`。`lock` 会修改所选消费方的 `package-lock.json`，应审核差异。也可以把 `--consumer .` 换成 Wiki 源码目录，为网站安装所需的内部依赖。

```sh
npm run packages:local -- pack --config ./packaging.local.json
npm run packages:local -- lock --consumer . --archives ARCHIVES
npm run packages:local -- install --consumer . --archives ARCHIVES
npm run packages:local -- verify --consumer . --archives ARCHIVES
```

`install` 默认执行干净安装，会替换该消费方的 `node_modules`。仅日常刷新已锁定的内部包正文时可用 `--incremental`；依赖树或 bin 入口改变仍用干净安装。普通第三方依赖仍需可用的 npm 缓存或网络。

GitHub Actions 的常规检查不安装游戏输入。触发、内部包处理和首次启用顺序见 [CI 说明](docs/ci.md)。

## 2. 配置路径并检查环境

```sh
npm run pipeline -- init
npm run pipeline -- config
npm run pipeline -- doctor
```

`init` 创建而不覆盖 `wiki-data.config.json`。先编辑它，再执行后两条命令。下面是一份配置示例；按实际输入修改，不要原样照搬路径：

```json
{
  "version": 1,
  "source": {"root": "../inputs/game-data", "historyRefs": ["HEAD"], "versions": true},
  "resources": {
    "studio": "../tools/AnimeStudio", "game": "GI",
    "assetMap": "../inputs/client.map", "root": "../inputs/YuanShen_Data",
    "luaRoot": "../inputs/verified-lua", "imageRoots": ["../inputs/png"]
  },
  "cache": {"root": "../cache/inteyvat"},
  "output": {"data": "../export/wiki-data"},
  "upload": {"url": "http://127.0.0.1:4780/api/admin/data"}
}
```

- `--config FILE` 优先于 `WIKI_DATA_CONFIG`，否则读取当前目录下的配置。JSON 中的相对路径相对于配置文件；环境变量可覆盖对应字段。`doctor` 检查包和路径，不会证明资源齐全或开始导出。
- `source.historyRefs` 按实际分支历史配置，`HEAD` 不会补齐浅克隆或其他分支遗漏的历史。正常导出按源数据身份复用或准备快照，查询索引按快照建立。要复现某次结果，可设 `query.snapshot` 为已有基础快照 ID；`query.prepare:false` 只读已有快照。升级时若仍固定旧 ID，不会自动得到新数据。
- 默认缓存位于用户缓存目录，不写 `node_modules`。可分别指定 `cache.exports`、`cache.indexes`、`cache.resources`，或用 `WIKI_DATA_CACHE`、`WIKI_DATA_INDEX_CACHE` 指定前两者。`WIKI_DATA_OUTPUT` 是**生成端输出目录**；`WIKI_DATA_ROOT` 是**网站读取目录**，两者不是同一设置。
- 原始资源块和 AssetMap 必须配套；资源搬家后索引里的绝对路径也要核对。基础快照不读 resource-tools 输出；Lua、地图或图片改变时，应更新对应资源缓存、重新组装导出，不必为此重建基础记录索引。

## 3. 新版本：先更新收录目录

**换游戏版本（含热更新）时，不能只看全量导出是否成功。** 每版要核对收录目录；最容易需要重新验证的是地图二进制布局和索引、上游混淆字段、任务 Lua 与精确选图。普通按名称补图、重建查询索引通常不需手改。接手换版前先看[换版维护手册：风险、定位、验收和交接](docs/version-upgrade.md)。

[手动目录](src/data)决定收录范围、稳定 Wiki ID 和部分栏目顺序。第一次维护请看[导出目录维护说明](src/data/README.md)：如何读预览报告、哪些栏目需要手排或分组，以及什么时候可以提升[版本基线](src/data/version.js)。

```sh
npm run catalogues:update -- --help
npm run catalogues:update -- --prepare --report tmp/catalogues.json
npm run catalogues:update -- --category weapons --apply
```

先预览待追加及待人工判断的条目；`--prepare` 允许准备上游快照，不会写目录，已有合适快照可省略。`--apply` 仅写所选目录，不上传、不提升基线。检查测试项、同系列分组、版本占位、被注释的记录和新增分类；使用源顺序的类别按源顺序维护，手排类别按各自规则追加。确认所有栏目完成后再手改基线。新增但未映射的上游枚举要在生成器显式处理，不应直接透传给网站。

### 地图目录与跨版本引用

地图目录可以在准备资源前预览：已具备版本证据的表数据照常判断，报告会列出缺少的资源和本次未覆盖的部分。跨场景入口归入起点场景的 `places`；目标场景、双语坐标或配图证据不齐的留待确认。没有版本证据的记录不会按当前版本自动收录。

地图标签、遮罩的源 ID 换版时如需迁移已有引用，使用两代各自的输入：

```sh
npm run catalogues:update -- --category maps --config CURRENT.json --map-reference-config PREVIOUS.json --report tmp/map-remaps.json
```

`PREVIOUS.json` 必须固定旧版 `query.snapshot`，并显式指定旧版 `resources.caches.mapBase`、`maps`、`mapAreaConfigs`；不会从当前环境或可变的 `prepared.json` 回填。当前版也必须具备这三项。只有早期已内含地图资源的快照才直接使用 `--map-reference-snapshot OLD_ID [--map-reference-cache DIR]`。先复核报告再加 `--apply`。已选地点的新改名规则提示人工核对 `renameGroups`，不猜测分组。角色立绘文章等非客户端资料继续手动维护。

## 4. 准备客户端资源

准备工作与发布分开；通用 `images`、`lua`、`resources` 命令只有加 `--apply` 才提取。业务资源计划按版本和源数据制作，不存在一个通用的“下载全部并自动激活”命令。`--plan` 由调用者提供；对 `resources`，文件路径相对计划文件，省略 `output`、`destination`、`client`、`snapshotId`，程序分配新工作目录并绑定快照。查看返回的 `work`、`cachePath`、`registered`、缺失项和诊断；可在 `resources.caches` 明确指定已验证的缓存。

| 资源 | 如何准备／激活 |
| --- | --- |
| 任务旁白和气泡 | `npm run pipeline -- lua --plan lua-plan.json`，确认后加 `--apply`。`entries` 给出已核验的 Source、Offset、字符串 PathID、Type、Name。核对提取报告、条目及覆盖率后，将 `resources.luaRoot` 指向**单个已验证批次**的字节码目录。`complete` 只说明本次清单完成，不代表全部任务覆盖；程序不执行 Lua，也不自动切换输入。 |
| 地图 | 正常随 `export all` / `export maps` 自动准备。要单独预览步骤，用 `npm run pipeline -- prepare-maps`；加 `--apply` 后提取，做双语地图预检，但不写 Wiki 数据。底层的 `resources --kind KIND --plan FILE` 仍可用于研究单项。 |
| 精确选图 | `miliastra`、`profileFrames` 使用同版资源索引与图片映射；`tcgPortraits`、`graeaeImages` 生成各自的选图计划。再用 `--kind images`，计划如 `{"cacheFile":"./prepared-selection.json"}`，从选定对象提图。不要用第一个同名对象代替精确匹配。 |
| 历史大地区背景 | `npm run pipeline -- resources --kind regionIntroImages --plan src/assembly/resources/region-intro-images/import-plan.json --apply`，从配套 AssetMap 提取并核对版本。资源目录没有的六张早期背景及枫丹拼接图由 resource-tools 按精确路径提供；wiki-data 不保留原图。见[图片来源记录](src/assembly/resources/region-intro-images/PROVENANCE.md)。 |
| 普通图片 | 已有 PNG 目录放进 `resources.imageRoots`。全量导出只为本次确实缺少的按名称选图项补提，不按输出路径猜图，也不替换要求指定版本的历史图片。 |
| 按完整路径取图 | `npm run pipeline -- resources --kind imagePaths --plan FILE.json --apply`。计划的 `paths` 可包含完整资源路径字符串，或 `{"path":"ART/.../Icon.Sprite","type":"Sprite"}` 这样的限定项。只比较同路径且符合类型的已验证候选：先看像素面积，再看文件大小。结果见 `cachePath` 指向的清单，不会把未选候选加入全站补图缓存。 |

自动地图准备需要同版游戏表、覆盖本体与热更新包的 AnimeStudio AssetMap，以及包含 `StreamingAssets` / `Persistent` 的客户端数据根目录。机器路径只在配置中填写。首次运行从原始资源生成；以后逐步校验和复用。失败时会指出步骤，修正输入后直接重跑，无需删除整个缓存。已明确填写的 `resources.caches` 是人工覆盖：会校验，不会被悄悄替换；希望交回自动维护时删除相应配置项即可。新客户端未识别的布局、指纹或无法唯一定位的对象需要复核[地图解析规则](src/assembly/maps)，不能靠选择第一条候选绕过。

**如何得到 Lua 清单**：用 [resource-tools CLI](https://github.com/Inteyvat-Wiki/resource-tools#readme) 的 `read-asset-map` 导出索引，可按 `TextAsset,MiHoYoBinData` 缩小候选。只把核实属于目标 Lua 的对象按原样放入 `{"entries":[...]}`；类型匹配并不证明内容是 Lua，也不证明覆盖率。若已有本版完整的已核验 Lua 批次，可以直接配置 `resources.luaRoot`，无需重提。精确资源输入和确认报告应和本次版本留存在生成机，不上传到网站。

## 5. 全量导出、补图、验证

配置好上述外部输入并准备好任务 Lua、专用选图等资源后，只运行一次：

```sh
npm run pipeline -- export all
```

`npm run gen` 也是同一入口；原有的 `npm run gen -- OUTPUT` 仍可指定输出目录。

首次解析完整地图图集可能超过 Node 默认堆上限。地图准备入口会按可用内存限额提高堆上限（至多占物理内存或容器限额的一半，最高 12 GiB），不修改系统设置；显式设置的 `--max-old-space-size` 优先。

流水线固定一份源快照，准备地图，再在空暂存目录导出。从本轮的 `common/image-requests.json` 找到实际缺失的普通图片；**只有确实补到图片才在新的空目录再生成一次**。客户端也没有的名字会报告，不会导致无限重跑或产生无效链接。获取图片、验证或第二遍生成失败，都不会发布半成品。仅使用已有缓存、明确不想启动 AnimeStudio 时用 `export all --prepared-only`；未配置完整的本地原生工具链时也沿用已有输入。手动检查任意一批名称仍可使用 `images --manifest FILE`，加 `--apply` 提取。局部导出不触发全站补图。

`export all` 在目标旁的新暂存目录生成并校验，通过后才替换目标，保留旧目录 `previousOutput`。失败时检查报告与暂存目录；只有确认无进程工作时才处理遗留锁。Windows 两次重命名间中断，可将对应上一份完整目录恢复为原目标。输出目录不要指向客户端、仓库根或存储发布版本的目录。

开发时可用 `export characters|weapons|geographies|outfits|npcs|tasks|archives|misc|maps`（一次选一个），或 `npm run gen:assets -- OUTPUT` 只更新静态资源。**局部导出是原地更新，请用独立测试目录**；其请求清单只覆盖此次栏目，不当作全站清单。发布前重新执行全量导出与检查：

```sh
npm run check
npm run check:exports -- OUTPUT
npm run check:maps:export -- OUTPUT
npm run check:task-conditions -- --convert
```

`OUTPUT` 是配置的实际导出目录。前两类导出核验分别检查普通内容和地图。最后一条是换版时的真实快照检查：需要 tasks、npcs、interactions、serenitea、tcg、characters、materials、weapons 分类；核验任务、NPC、尘歌壶和七圣对话的条件与交互。程序会区分未知具名条件和源数据未写类型的跳转。可另外运行 `check:narration`、`check:bubbles` 或 [package.json](package.json) 中对应栏目的回归。

### 如何判断导出能否继续

- 查询不到条目、找不到可选配图是正常结果。图片缺失记入报告，不写入不存在的链接；读写失败（例如权限不足、输出盘已满）则停止导出。
- 快照和查询索引是可重建的缓存。缺失、格式无效或内容校验失败时允许重建；读不到缓存不等于缓存损坏，请先检查路径、权限和磁盘，不要先删除缓存。
- 增加处理器时，只捕获本层确实能处理的错误。补充文件、条目或字段位置时保留原始 `cause`；错误只在最终处理它的边界记录，不在每层重复打印。公共 API 保留预期 HTTP 状态，底层路径等诊断只留在服务端。

## 6. 预览与发布

图鉴和杂项发布的图片只保留已生成的 URL 和必要的展示角色；源资源名、哈希与提取位置用于本地准备和溯源。上传和离线发布包均不包含本地补图清单 `common/image-requests.json` 和 `common/<category>/assets.json`；这些清单仍保留在导出目录，供生成与复核使用。

图鉴、杂项的源 ID 只在 `common/<category>/source_ids.json` 保存一份。服务端用它解析旧链接，并为按源编号筛选的列表附加查询值；中英页面 JSON 和详情都不再保存它。NPC 出生点只导出可跳转的位置，字幕和条件回放使用稳定的不透明标识；原始文件路径、文本哈希、调试诊断及 Lua 调用位置留在上游快照或本地组装工具中。

**本地预览**：在 Wiki 进程设置 `WIKI_DATA_ROOT` 为 `OUTPUT` 的绝对路径，启动 `npm run dev`；不要给该测试目录上传 release 后再期待原地导出可见。检查中英文条目、图片、地图、条件对话。直接读取可变目录时，搜索索引须显式重建，见 [Wiki 部署指南](https://github.com/Inteyvat-Wiki/wiki#readme)。

**发布数据**：在客户端和服务端的私有环境中分别配置同一个 `WIKI_UPLOAD_TOKEN`（32 个随机字节编码为 64 位小写十六进制）。令牌不放进 Git、配置文件、URL 或浏览器。客户端用 HTTPS，或用 SSH 隧道连接回环 HTTP。使用参考 Nginx 配置时，公网 `/api/admin` 被屏蔽；在单独终端建立隧道 `ssh -N -L 14781:127.0.0.1:4780 user@host`，将 `upload.url` 设为 `http://127.0.0.1:14781/api/admin/data`。

```sh
npm run upload
npm run upload -- --apply
```

第一条在本地检查完整快照、计算清单和 releaseId，**不联网**。第二条先查询服务端当前版本，再发送整个双语数据包，不是增量上传。服务端验证成功才切换 release；客户端若断线，不要盲目重试，先用鉴权的 `GET /api/admin/data` 对比 releaseId。409 表示基线已变或发布者占锁。要回到旧数据，使用保留的旧完整导出重新预览、发布；不要手改指针。

**发布后验收**：用 `GET /api/menu`、中英各一条详情、响应中实际的 `/images/…`、`/api/map/scenes` 验证；管理侧核对 releaseId，再等 `GET /api/admin/search` 的 `fresh` 为 true，用同一个词验证全站与页内搜索。上传成功与索引完成是两个状态。数据发布不安装网站代码、不重启服务，也不发布 npm 包。

地图、任务和 NPC 条件以 `wiki-contracts/condition` 的表达式为准，导出器只负责把原始条件转换成该格式。首次部署统一条件版本时，先升级 Wiki（可读取旧地图快照），再发布新版导出；不要把新版地图快照上传给旧服务端。

### 可选：隔离部署验证与离线交付

- Windows Sandbox：以[输入锁模板](scripts/deployment/sandbox-lock.example.json)为起点，填写真实的固定提交、官方工具版本与可信校验和、同版客户端样本和精确资源项。先运行 `node scripts/deployment/sandbox.cjs plan --lock LOCK`；确认后 `start --lock LOCK --runs RUNS`、`exec --run RUN`，完成后 `stop --run RUN`（各子命令使用同一脚本）。`smoke` 只验证样本；`pipeline` 也只验证指定目标，不自动补齐客户端或替你发布。不要把宿主凭证映射进沙箱。
- 不能从生成机直接访问管理接口时，运行 `node scripts/deployment/bundle-export.cjs OUTPUT NEW_BUNDLE`，通过可信通道将包和预期 releaseId 交给部署机；在正确配置的部署机运行 `node scripts/deployment/linux-upload-bundle.cjs BUNDLE EXPECTED_RELEASE_SHA256`，仍经同一鉴权接口发布。网站代码的构建和服务配置见 [Wiki](https://github.com/Inteyvat-Wiki/wiki#readme)。

项目代码与游戏资料的权利不同。见 [LICENSE](LICENSE)、[NOTICES](NOTICES.md) 和[许可溯源记录](docs/license-review.md)。
