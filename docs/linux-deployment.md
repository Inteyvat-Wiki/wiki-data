# Linux 部署测试

本入口部署 Wiki 的完整 Nuxt/Nitro 产物（含 server 子模块），不把 server 仓库误当成独立 npm 服务。
内部端口固定为 `127.0.0.1:4780`，Nginx 对外端口为 `14780`。不修改系统已有 Node，也不发布 npm。

## 构建

使用校验过的官方 Node 24 发行包，给 `scripts/deployment/linux-build.cjs` 传入一个不存在的构建目录和 Wiki、contracts、wiki-data 的完整 Git SHA：

```text
node linux-build.cjs /srv/inteyvat-wiki/releases/NEW_RUN WIKI_SHA CONTRACTS_SHA WIKI_DATA_SHA
```

构建器从组织 GitHub 仓库检出固定提交并初始化 server 子模块；contracts 先安装固定开发依赖，再通过现有 `local_packages.cjs` 构建安装包。
临时只读 registry 仅监听回环，不发布包、不继承 npm 凭证、不使用相邻源码链接。部署副本重新记录自建安装包的 integrity，保留第三方锁定版本，再运行 npm ci、检查和正式构建。
不同源码换行符、构建环境会改变安装包摘要，不能通过关闭 integrity 检查来解决。构建目录保存实际锁文件与 `deployment.json`。

### 不提交代码时验证当前工作区

未提交改动不能通过 Git SHA 重现。可先用 `source_bundle.cjs` 制作独立源码快照，不再手选增量文件或直接递归打包整个 `src`：

```text
node scripts/deployment/source_bundle.cjs --plan WIKI_CHECKOUT --include-submodule server
node scripts/deployment/source_bundle.cjs WIKI_CHECKOUT NEW_WIKI_BUNDLE --include-submodule server
node scripts/deployment/source_bundle.cjs WIKI_DATA_CHECKOUT NEW_DATA_BUNDLE
```

先审阅 `--plan` 的文件和排除项。目标必须是源码目录外的新目录，父目录须存在。快照按各仓库 Git 清单复制实际工作区字节，包含未提交修改和新增源码，跳过已删除文件；默认拒绝子模块，只有显式允许的父仓库 gitlink 才纳入，未检出或嵌套子模块仍报错。`src/data`、项目 assets 和 example 配置保留，`data`、`src/images`、Lua/游戏输入、缓存、依赖、本机配置和常见凭证路径排除；这不是内容级秘密扫描，上传前仍应检查清单。

返回的 `manifestSha256` 应通过可信渠道随测试任务保存。传输整个快照目录后，先运行校验，再把其中 `source/` 复制到新的构建目录：

```text
node source_bundle.cjs --verify RECEIVED_BUNDLE EXPECTED_MANIFEST_SHA256
```

校验拒绝缺失、额外或变化的文件，并核对可执行位；不要把依赖安装进需要保持可复核的快照本体。内部 npm 包仍用同一批 `packages:local` 档案，在新构建目录执行 lock/install、检查和正式构建。源码快照有单文件 64 MiB、合计 256 MiB 的上限，失败的半成品没有完成清单，不覆盖、不自动删除已有目录。本工具不提交、推送、发布或启用线上服务，也不意味着 Windows Sandbox 已验证这些未提交改动。

## 首次启用

运行时放在 `/srv/inteyvat-wiki/runtime/`，应用放在 `/srv/inteyvat-wiki/releases/`。管理员显式执行：

```text
node linux-activate.cjs /srv/inteyvat-wiki/releases/NEW_RUN/wiki /srv/inteyvat-wiki/runtime/NODE_DISTRIBUTION
```

该入口创建无登录权限的专用服务用户、systemd 单元和独立 Nginx 站点，不覆盖同名但内容不同的配置或既有活动版本。
首次生成的上传密钥仅存在 `/etc/inteyvat-wiki/environment`（root:root，0600），不打印、不加入 Git、不传给构建器。
数据基准为 `/var/lib/inteyvat-wiki/data`；发布状态在其同级 `data.publish`，两者都属于持久化存储。
服务为最多 32 个并发落盘任务配置相同大小的 Node 文件 I/O 线程池；仍须等待所有文件与子目录同步、关闭成功后才切换版本，不关闭 fsync 或放宽上传时限。
防火墙是否开放 14780 由部署操作人另行确认；4780 不向公网开放。已有 Nginx 站点不变。

## 通过 SSH 发布

14780 提供未加密的只读站点测试入口，不允许管理接口或写请求。没有正式 TLS 域名之前，不通过该端口发送上传 token。

可以在生成节点用现有上传协议制作数据包：

```text
node scripts/deployment/bundle-export.cjs EXPORT_ROOT NEW_BUNDLE
```

该步骤执行完整栏目和地图验证，并通过现有 `upload_data.cjs` 生成清单、内容和最终尾标；来源在打包期间变化会失败。旁边的 JSON 报告记录预期 releaseId，不包含密钥。
通过 SSH/SCP 传到远程后，由有权读取密钥的管理员执行：

```text
node linux-upload-bundle.cjs BUNDLE EXPECTED_RELEASE_SHA256
```

转发器只访问远程 `127.0.0.1:4780`，先获取当前 releaseId 再提交完整数据包；服务端原有鉴权、流校验、并发检测及原子切换仍全部生效。
读取上传密钥或发出请求之前，转发器先校验包的清单摘要与预期 releaseId、逐文件摘要、总长度及最终尾标。随后使用同一个已打开的文件句柄发送，避免重新按路径打开另一文件；服务端回执也必须匹配版本、文件数及总字节数。
连接中断时先查询服务端状态，不依据客户端报错就认定发布失败或覆盖冲突。传输包和服务器已发布版本不是同一个文件集合，不删除唯一副本。

### 明确允许缺图的测试

正常上传仍要求所有图片引用都有对应文件。只有经确认的缺图部署测试，才给 `bundle-export.cjs` 和 `linux-upload-bundle.cjs` 追加 `--allow-missing-images`。
打包报告会保留 `missingImages`（来源 JSON 与图片路径）和去重后的 `missingImageCount`，不修改 JSON、补占位图或删除原有链接。
服务端同时需要临时环境变量 `WIKI_UPLOAD_ALLOW_MISSING_IMAGES=1`；上传器仅在传入该参数时发送 `x-wiki-allow-missing-images: 1`，单独开启任意一侧都不能放过缺图。
非法路径、损坏 JSON/PNG、校验和、身份验证和原子发布仍严格检查。这是部署工具的显式例外，不接入日常 `npm run upload` 配置。

发布完成后移除临时服务端环境变量并重启，已发布内容仍可读取。验证器追加 `--missing-images-report BUNDLE.json`，逐一确认报告中确实在本地缺失的图片返回 404；其他请求仍须正常成功。
若复用之前已经传输的数据包，应先重新验证完整本地导出并确认清单 releaseId 一致，再生成此次的缺图报告，不凭旧统计跳过检查。

## 范围

现有完整导出作为部署基线，不等于它由本轮沙箱重新生成。沙箱样本、工具下载、全量重建及版本历史的验证范围应分别记录。
本流程不安装 Docker、不新增 GitHub Actions、不将游戏数据上传 GitHub/npm，也不修改其他服务的端口。

生成节点从空缓存开始时，先按[资源准备与导出](data-provider.md#资源准备与导出)准备显式计划：地图引用报告和块目录按计划文件位置解析；计划来源必须与配置一致，不能覆盖另一来源后沿用旧登记身份。Lua 提取只产生候选批次，`complete` 不代表全量覆盖；核验后用配置直接选择单批次输入，历史和失败目录均保留，不自动切换。精确图片提取已直接接入默认图片搜索，不需要复制到源码目录；但默认搜索仍会包含历史批次，不能把它当成按当前游戏版本校验过的图片集合。新版本应使用隔离的资源缓存，图片 provenance/活动版本绑定仍待独立处理。上述准备不由部署、安装或上传命令隐式执行。

回归：`node --test scripts/deployment/linux-deployment.test.cjs`。

发布后可执行只读验证：`node scripts/deployment/verify-public.cjs http://HOST:14780/ EXPORT_ROOT`。
它对比中英全部栏目列表、地图场景、代表性角色/武器/风之翼接口与图片字节，并确认公网管理接口被屏蔽。
需要逐条遍历时，执行 `node scripts/deployment/verify-details.cjs http://HOST:14780/ EXPORT_ROOT`：按所有栏目导出 ID 检查中英详情接口，固定最多 4 个并发，只读且不自动重试，输出统计和失败条目。它检查响应可用性和基本形状，不替代每个字段的语义审查。
这里只核验 HTTP 与导出内容，不替代浏览器中的布局和交互测试。
本机也可用 `npm run check:upload:integration -- --server-entry <Wiki/.output/server/index.mjs> --data <完整导出目录>` 检查实际全量数据的首次发布、图片读取及重复发布。它只在回环地址启动临时服务，使用本轮随机密钥，结束后停止服务，将发布副本和阶段结果保留在本仓库忽略的 `tmp/wiki-upload-integration-*` 中，不修改输入数据或远程站点。完整模式使用与 Linux 服务相同的 32 个文件 I/O 线程，并显式启用有上限的长请求配置。省略 `--data` 仍运行合成夹具及第二版本切换测试，结束后清理自己的小样目录。
对于 `sample-release.cjs` 生成的独立真实样本测试集，验证时追加 `--test-only`；它会核对测试来源标记，允许其他栏目为空，不会将样本判作全量通过。
