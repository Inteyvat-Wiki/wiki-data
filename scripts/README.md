# 脚本目录

常规操作从仓库根目录执行 `npm run pipeline`、`npm run gen`、`npm run catalogues:update`、`npm run check` 或 `npm run upload`。参数、资源输入和验收顺序见[导出与发布指南](../README.md)。这里的目录划分是脚本内部组织，不要求调用者记住实现路径。

| 位置 | 职责 |
| --- | --- |
| [`pipeline.cjs`](pipeline.cjs) | 配置检查、导出、资源准备和上传的统一入口。 |
| [`local_packages.cjs`](local_packages.cjs) | 本地打包、锁文件和消费方安装入口，也供部署脚本调用。 |
| [`export/`](export/) | 全量及分栏目入口、快照初始化、地图准备、补图重跑和输出事务。实际内容转换仍在 `src/`。 |
| [`catalogues/`](catalogues/) | 收录目录更新的命令入口；版本和分类规则在 `src/catalogue_updates/`。 |
| [`checks/`](checks/) | 对导出文件、源快照或预览 API 的专项检查；部分需要先准备真实数据。 |
| [`packages/`](packages/) | 内部包的 CI 安装、独立消费方检查和工作区联检。 |
| [`deployment/`](deployment/) | 上传、离线交付、服务部署和沙箱验收，以及对应的部署回归。 |
| [`tests/`](tests/) | 单元回归、类型夹具和共用测试数据。`src/assembly/` 中仍保留靠近解析器的单元测试。 |
| [`maintenance/`](maintenance/) | 不在正式流水线内的手动工具和旧批次导入。普通补图用 `pipeline -- images`，目录更新用 `catalogues:update`。 |

新增脚本时，先判断它是给维护者直接执行的入口，还是只供其他模块复用。不要为同一条流水线再开一个平行入口；测试和临时验收产物也不要放进脚本根目录。

AnimeStudio 的启动、参数、提取 XML 和分批由 `resource-tools` 管理。手动脚本 `maintenance/prepare_misc_images.cjs --work NEW_DIRECTORY` 只为已有的杂项图片清单生成一个 `misc-images-extract-plan.json`；需要执行时，把该文件交给 `resource-tools extract-images --plan ... --output NEW_DIR --studio DIR --game GAME`。如果计划没匹配到条目，就不执行提取。旧图片导入脚本仅用于读取已有的历史批次；平时用主流水线的补图或 `pipeline -- images`。
