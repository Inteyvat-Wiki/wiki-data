# 发布锁

`release/lock.json` 是本站发布候选的唯一上游锁，留在 wiki-data。只在准备发布时更新，并用组织内的 PR 提交。发布 PR 最多 300 个变更文件，避免[合并后的路径触发器](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#git-diff-comparisons)漏掉锁文件。不要把信任公钥、验签配置、回执、凭证、生成机文件路径或部署设置写进锁。wiki-data 自身由 PR 的精确 HEAD 标识，不写进锁文件。

## 准备第一份锁

[示例](lock.example.json)中的仓库值是一组已知提交，仅作起点。更新为本次实际要发布的完整 Git SHA；`server` 必须等于该 `wiki` 提交中的 `server` gitlink。正式晋升前，锁定的组织内提交必须已进入各仓库的受保护主分支。游戏源写实际源数据的 Git SHA。

准备好用于本次生成的 AnimeStudio 资产表、客户端资源清单和工具归档。客户端清单为 JSON，顶层 `version` 用安装目录下原始 `config.ini` 的 `game_version`，如 `"7.2.0"`；其他字段可记录分发渠道和资源列表。锁工具从归档中的 CLI 和程序集读取 AnimeStudio 的 `ProductVersion`，如 `1.1.0+<构建提交>`，不能用 `latest` 或只填一个与实际构建无关的别名。两者写入锁的 `versions`，SHA-256 另外保存在 `inputs` 做完整性校验。先预览锁内容，再加 `--write` 生成 `lock.json`（首次创建，拒绝覆盖）：

```sh
# 在 wiki-release 仓库运行
node bin/release-lock.mjs --wiki-data DATA_CHECKOUT \
  --input asset-map=ASSET_MAP \
  --input client-assets-manifest=CLIENT_MANIFEST \
  --input animestudio-archive=STUDIO_ARCHIVE
```

以后在发布 PR 中更新实际改变的版本和摘要；生成命令可预览新输入的完整字段。运行正式导出时会核对实际安装的客户端版本、资产表及实际使用的 AnimeStudio 关键文件；版本也写入签名导出证明、预览回执和 GitHub 检查。客户端清单和安装版本校验不等于重新散列客户端的所有文件。

游戏表与文本的版本是另一套标识。版本历史默认只遍历 `repos.game`；如果历史分支没有合入当前版本，在 `history` 中按顺序锁定各分支的完整 SHA，并包含 `repos.game`。不要填分支名。生成机需要包含这些提交及祖先的非浅克隆。

## 门禁

自动排队：先将可信门禁合入 `main`。在仅允许 `main` 的 `release-dispatch` 环境配置 `WIKI_RELEASE_BUILD_APP_CLIENT_ID` 和 `WIKI_RELEASE_BUILD_APP_PRIVATE_KEY`。用专用 GitHub App，只安装到 `Inteyvat-Wiki/wiki-release`，仅需 Actions 读写。它与从预览机触发本仓验签的 App 方向相反，不共用私钥。

启用仓库变量 `WIKI_RELEASE_ENABLED=true` 和 `WIKI_RELEASE_AUTO_BUILD=true`。同仓非草稿 PR 新建、重新打开、转为可审阅或更新提交时，如果改动了锁，自动向 `wiki-release/main` 发起候选构建。到该仓 `release-build` 核对 PR 编号和 HEAD 后批准，未批准不构建。既有 PR 可更新提交或手动触发。禁用自动排队只需关闭 `WIKI_RELEASE_AUTO_BUILD`，不关闭合并门禁。完整接线见 [wiki-release](https://github.com/Inteyvat-Wiki/wiki-release#readme)。

[`release-gate.yml`](../.github/workflows/release-gate.yml) 默认关闭。它在受保护的 `main` 上使用管理员配置的 `wiki-release` 精确提交验证回执，不从 PR 锁解析或运行验签工具。普通 PR 只核对变更文件清单，不执行 PR 代码。门禁使用分权的 GitHub App 安装令牌，不需要个人 PAT；确认 Actions 环境及所需 App 已接通后再启用必需检查。配置、验证和正式晋升见 [wiki-release](https://github.com/Inteyvat-Wiki/wiki-release#readme)。
