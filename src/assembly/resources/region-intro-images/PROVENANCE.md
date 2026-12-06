# 地区介绍背景图来源记录

这些文件来自《原神》客户端贴图。单张原图保留原始 Sprite 或 Texture2D 名称。

本目录只维护计划与证据，不保存游戏贴图。运行 `npm run pipeline -- resources --kind regionIntroImages --plan src/assembly/resources/region-intro-images/import-plan.json --apply`，从配套 AssetMap 中按已核实的 Sprite 名称定位唯一对象，再由 resource-tools 核对实际提取来源。找不到或存在多个不同对象时停止，不任选更大的那张。也可在自备计划中用 `directories` 明确指定历史 PNG 所在目录；每张图必须在目录根部有唯一的对应文件。导出只从登记的专用缓存按原文件名读取，不扫普通图片目录，也不比较历史内容摘要。

下表 2.4 至 3.6 的六张历史图未在 7.2 AssetMap 找到，例外只保存在 resource-tools 的 `assets/region-intros/` 和打包清单中。4.0 拼接图仍按逻辑路径直接读取，不参加提取、导入与哈希匹配；旧单片 `UI_Activity_Fontaine_Bg01.png` 已被拼接成品取代。历史出处也记录在 resource-tools 的 `NOTICES.md`，游戏图不随源码采用 MIT/ISC 许可。

新增条目时先核对活动 prefab 与 Sprite 的引用，再用当前资源尝试重提；只有无法重提且有来源证据时才增加 resource-tools 的精确路径例外。不要把客户端可重提的图片归档进源码仓库。

| 文件 | 来源 |
| --- | --- |
| `UI_Activity_Michiae_Bg.png` | [2.4 贴图，a6c2ee3](https://github.com/umaichanuwu/gi-2.4-tex-patch/tree/a6c2ee39c1b2694145a9af02b9b69b844276eb54/Texture2D/UI/Activity/Michiae/Bg) |
| `UI_Activity_Chasm_Bg.png` | 2.6 客户端 `04181462.blk`，`Activity_TheChasm` 背景 Sprite `-8273932862068094548` |
| `UI_Activity_Sumeru_Bg.png` | [3.0 贴图，f72cd86](https://github.com/TGSRedStone/GenshinTextures/tree/f72cd86d67aaafe76c3bd587cb939cb09c540000/Texture2D/UI/Activity/Sumeru/Bg) |
| `UI_Activity_Sumeru_CWSM_Bg.png` | [3.1 贴图，70b12a7](https://github.com/TGSRedStone/GenshinTextures/tree/70b12a7806214a2142a8a449e6c26c5f2aec16db/Texture2D/UI/Activity/Sumeru/CWSM/Bg) |
| `UI_Activity_Sumeru_QHSD_Bg.png` | [3.4 贴图，7349c30](https://github.com/umaichanuwu/Genshin3.4/tree/7349c30f91f736f8fe1abc125f07c5f8189650dd/Texture2D/UI/Activity/Sumeru/QHSD/Bg) |
| `UI_Activity_Sumeru_TMHY_Bg.png` | [3.6 贴图，81b8fc8](https://github.com/umaichanuwu/3.6-3.7textures/tree/81b8fc87a6308d65a356ecfb971cdae2aab67912/Texture2D/UI/Activity/Sumeru/TMHY/Bg) |
| `region-intros/UI_Activity_Fontaine_Panorama.png`（resource-tools 内置） | 拼接成品、来源及各段摆放位置均在 resource-tools 的 `assets/region-intros/` 与 `NOTICES.md` 维护。 |
| 4.1 及后续的背景图 | 7.2 Windows 客户端，沿每个活动 prefab 的 `GrpBg/ImgBg` 查找 `Image.sprite` 并导出 |

2.6 和 4.0 的块定位来自 [GIAssetLibIndexes](https://github.com/Escartem/GIAssetLibIndexes)，资源来自官方 Windows 散包。活动与图片路径的对应表见 [region-intro-images.js](../region-intro-images.js)。
