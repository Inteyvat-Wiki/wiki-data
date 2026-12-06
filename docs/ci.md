# 常规检查 CI

七个代码仓库的 `Check` 工作流在 PR 上运行，也可由 **Actions → Check → Run workflow** 手动启动。不监听单独的 push，不安排定时任务；同一 PR 的新运行会取消旧运行。使用 GitHub 托管 Ubuntu、Node 24 和只读仓库权限，不用服务器密钥或 npm 发布令牌。

| 仓库 | 常规检查 |
| --- | --- |
| GenshinData-scripts | `npm run test:unit`，不读真实源仓库 |
| genshin-db | `npm run test:types` 和 `npm run test:unit`，检查查询契约并用夹具验证查询与索引 |
| wiki-contracts | 构建两种模块格式、运行时与类型测试、打包预览 |
| resource-tools | 构建 .NET 8 桥接器、运行夹具测试；不启动 AnimeStudio |
| wiki-data | `npm run check`：类型检查、单元和部署脚本回归；不实际部署 |
| Wiki / wiki-server | `npm run check`：Nuxt 类型、前端、搜索和本机接口回归。Wiki 检查提交锁定的 server 子模块，并运行不依赖真实站点的部署测试框架自检；wiki-server 的 PR 用正在检查的 server 版本替换 Wiki 主仓库的子模块内容。 |

[消费方工作流](../.github/workflows/check-consumer.yml)集中维护未发布包的安装。每个 job 只打包它实际需要的组织包，暂时将 runner 检出里的内部包完整性绑定到本次 tarball，再由现有本地只读 registry 执行 `npm ci`。原锁文件在安装后还原；第三方锁项不重新求解。内部包版本或依赖声明与消费方锁不一致时 CI 报错，应更新正常锁文件，不跳过检查。上游包暂取各仓库的 `main`，日志会记录实际提交；跨仓库改动先让提供方进入 `main`，再验收消费方。包发布后可去掉临时打包层，改回普通的 `npm ci`。

**首次启用顺序**：先让兼容的上游源码、Wiki 的 server gitlink 和消费方锁一起可从 GitHub 获取，并将 wiki-data 的公用工作流合入 `main`；再启用 genshin-db、Wiki 和 wiki-server 的调用方工作流。GitHub 中若有组织级 Actions 白名单，需允许这几个组织仓库的引用以及官方 checkout、setup-node、setup-dotnet。首次手动检查通过后再设置 required checks。Wiki/server 检查涉及本机 HTTP 和生成的测试夹具，不访问部署环境。

真实客户端资源提取、全量数据导出、读取真实导出数据的 Wiki `test:misc`、浏览器部署验收、上传和发布都不在常规 CI 中，仍按[导出与发布指南](../README.md)分别执行。
