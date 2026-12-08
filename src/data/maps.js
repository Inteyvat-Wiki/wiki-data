// 地图展示的显式导出目录；未列出的场景、地点和区域不会自动进入地图。
// 地点、文字标签与区域行尾注释为源数据简中名称；遮罩组注释仅说明人工目录归类，不进入展示条件。
// labels 单独维护原生文字，不按是否有图标筛选；places 维护地点标记。
// places 的一级区域区段仅方便维护；未能定位到现有区段的新地点先放「待分区」。
// 名称或描述缺失的地点保留为注释，不进入地图展示；双语原文均需完整。
// 二级区域需同时列入其一级父区域。目录仅控制选择，业务数据仍通过 genshin-db 查询。
/** @type {import('./data').MapDirectory} */
const data = {
    "schema": 1,
    "scenes": {
        // #region scene:teyvat 提瓦特
        "teyvat": {
            "source": "scene-3",                                                            // 提瓦特
            // 7.2 · LimitRegion 31030 的 GlobalOpenArea7_2，使用原生遮罩和网格。
            "boundary": "resource-boundary-f07fcfab4ffdd23d5834c303",
            // 主世界对应多个国家标签；此处采用已核实的地图界面标题。
            "title": {
                // UI_MAP_TABBUTTON_TAB_TIVAT (ManualTextMapConfigData, TextMap hash 3717027896)
                "zh_hans": "提瓦特",
                "zh_hant": "提瓦特",
                "de": "Teyvat",
                "en": "Teyvat",
                "es": "Teyvat",
                "fr": "Teyvat",
                "id": "Teyvat",
                "it": "Teyvat",
                "ja": "テイワット",
                "ko": "티바트",
                "pt": "Teyvat",
                "ru": "Тейват",
                "th": "Teyvat",
                "tr": "Teyvat",
                "vi": "Teyvat",
            },
            // 改名规则按源规则 ID 归入同一片区；只共享查看入口，不共享触发条件。
            "renameGroups": {
                "mask-area-36": ["label-41", "label-37"],                      // 舍身步道 → 舍身陷坑
                "mask-area-37": ["label-40", "label-36"],                      // 沙之眼 → 圣显厅
                "mask-area-44": ["label-43", "label-44"],                      // 神弃殿阁 → 「神的棋盘」
                "mask-area-62-63": ["label-78"],                               // 浮羽之湾
                "mask-layer-group-23": ["label-87"],                           // 已然破碎的「谧源所」
            },
            // #region maskGroups 遮罩片区；仅整理查看入口，不合并条件或推断互斥。
            // 标记位置由组内每张图片的中心取算术平均，不维护手工坐标。
            "maskGroups": {
                // 地图区域 36；保留该片区的全部图像。
                "mask-area-36": [
                    "resource-atlas-9436d394b507517fa9cafbcb",
                ],
                // 地图区域 37；保留该片区的全部图像。
                "mask-area-37": [
                    "resource-atlas-bbff87b989b4d8bcb3341fb6",
                ],
                // 地图区域 38；保留该片区的全部图像。
                "mask-area-38": [
                    "resource-atlas-501d2fdafc9a970eaf539d9d",
                ],
                // 地图区域 39；保留该片区的全部图像。
                "mask-area-39": [
                    "resource-atlas-3f13b2a9de754c28448d55be",
                ],
                // 地图区域 40；保留该片区的全部图像。
                "mask-area-40": [
                    "resource-atlas-ff58e4847fe0e7c818a99f95",
                ],
                // 地图区域 41；保留该片区的全部图像。
                "mask-area-41": [
                    "resource-atlas-660414470751267786f92022",
                ],
                // 地图区域 42、43；同片区的图像变体或相邻组成部分；分别保留显示条件。
                "mask-area-42-43": [
                    "resource-atlas-960f9ed0a3672cdee8adb179",
                    "resource-atlas-e1d071edbb23c117921cdcc6",
                ],
                // 地图区域 44；保留该片区的全部图像。
                "mask-area-44": [
                    "resource-atlas-63f409b2a19c2de76a5ea4f4",
                ],
                // 地图区域 45、46、47、48、49、50；同片区的图像变体或相邻组成部分；分别保留显示条件。
                "mask-area-45-46-47-48-49-50": [
                    "resource-atlas-182f58a47a2ab339d8d881f7",
                    "resource-atlas-20ceae9728b0c9ad43228c9d",
                    "resource-atlas-daff48ab7e0355095d560073",
                    "resource-atlas-2cdf310ea76bd17b17d89a42",
                    "resource-atlas-b129c64fbb1a00a63551c332",
                    "resource-atlas-75871685f0525d6c610db7eb",
                ],
                // 地图区域 51、52、53；同片区的图像变体或相邻组成部分；分别保留显示条件。
                "mask-area-51-52-53": [
                    "resource-atlas-5ffc385f1b8e7168ef7b3601",
                    "resource-atlas-03083322c0f19040a9140a36",
                    "resource-atlas-360b10d0c24e5f73e8aabdbc",
                ],
                // 地图区域 54；保留该片区的全部图像。
                "mask-area-54": [
                    "resource-atlas-d07bb4fcff9f888690b79272",
                ],
                // 地图区域 55；保留该片区的全部图像。
                "mask-area-55": [
                    "resource-atlas-c389db69ac4d589622790a15",
                ],
                // 地图区域 56；保留该片区的全部图像。
                "mask-area-56": [
                    "resource-atlas-bca71c11697a3afe3e9b3067",
                ],
                // 地图区域 58；保留该片区的全部图像。
                "mask-area-58": [
                    "resource-atlas-c6a50b0de33dfb08b2fd2b02",
                ],
                // 地图区域 59；保留该片区的全部图像。
                "mask-area-59": [
                    "resource-atlas-b55aac8b9d548926ffae3c9d",
                    "resource-atlas-287bbd42f18ed43af0bd38e4",
                    "resource-atlas-7a9cb881de97bef1948d8c0a",
                ],
                // 地图区域 60；保留该片区的全部图像。
                "mask-area-60": [
                    "resource-atlas-c388bb5b374a8b9aa7716470",
                ],
                // 地图区域 62、63；同片区的图像变体或相邻组成部分；分别保留显示条件。
                "mask-area-62-63": [
                    "resource-atlas-f38556380632f60dc7f15329",
                    "resource-atlas-fcd759eef02485c7e11ec7aa",
                ],
                // 地图区域 65；保留该片区的全部图像。
                "mask-area-65": [
                    "resource-atlas-cfb5436235010f942792cc71",
                ],
                // 地图区域 66；保留该片区的全部图像。
                "mask-area-66": [
                    "resource-atlas-bb0f262673563f830fee7919",
                ],
                // 地图区域 67；保留该片区的全部图像。
                "mask-area-67": [
                    "resource-atlas-c3a5a519f5d2a724be61a6fe",
                ],
                // 地图区域 68；保留该片区的全部图像。
                "mask-area-68": [
                    "resource-atlas-3553fe90307cdf76f3647252",
                ],
                // 地图区域 71、72、73；同片区的图像变体或相邻组成部分；分别保留显示条件。
                "mask-area-71-72-73": [
                    "resource-atlas-3fa6a06e490520caa4ffe5e4",
                    "resource-atlas-0dd29a883c437e080368f40a",
                    "resource-atlas-c7b9cd48780228ebb759ff31",
                ],
                // 地图区域 74；保留该片区的全部图像。
                "mask-area-74": [
                    "resource-atlas-1f5b5ee7e08c0a0cdf83a226",
                ],
                // 地图区域 75；保留该片区的全部图像。
                "mask-area-75": [
                    "resource-atlas-3a19e43dd75eb041443e1514",
                ],
                // 地图区域 76；保留该片区的全部图像。
                "mask-area-76": [
                    "resource-atlas-5defbd0606f014108f20b365",
                    "resource-atlas-91e412ad28195624b625c00e",
                ],
                // 地图区域 77；保留该片区的全部图像。
                "mask-area-77": [
                    "resource-atlas-f7fcf3f70af4745db9728118",
                ],
                // 地图区域 78、79、80、81、105；同片区的图像变体或相邻组成部分；分别保留显示条件。
                "mask-area-78-79-80-81-105": [
                    "resource-atlas-922f9f41bbaaef7edec5a8bb",
                    "resource-atlas-2c5ef9280c2a877ce5eed460",
                    "resource-atlas-ce1b4626b6d4cc4433c63d4a",
                    "resource-atlas-9bce8a5ca88d2ead1e65155c",
                    "resource-atlas-264b3c9146ea7d9ead95cf9c",
                ],
                // 地图区域 82、83、84、85；同片区的图像变体或相邻组成部分；分别保留显示条件。
                "mask-area-82-83-84-85": [
                    "resource-atlas-888028d338a8a7e2c4f82732",
                    "resource-atlas-316472c143e36c1de7130233",
                    "resource-atlas-aaf345e09c56fbb5e82a27a0",
                    "resource-atlas-3ee3d63a2973dc04bc206fe6",
                ],
                // 地图区域 86；保留该片区的全部图像。
                "mask-area-86": [
                    "resource-atlas-9703d4e2ed6cd159e49825eb",
                ],
                // 地图区域 88；保留该片区的全部图像。
                "mask-area-88": [
                    "resource-atlas-6bf4fd49b9a310d215acac9c",
                ],
                // 地图区域 96、97；同片区的图像变体或相邻组成部分；分别保留显示条件。
                "mask-area-96-97": [
                    "resource-atlas-0ed571e2f51898818c5273aa",
                    "resource-atlas-a83a9899781ea8166ae6c4f1",
                ],
                // 地图区域 98、99；同片区的图像变体或相邻组成部分；分别保留显示条件。
                "mask-area-98-99": [
                    "resource-atlas-18edf0b6494f2a7e42706029",
                    "resource-atlas-38900931e8887516a794b210",
                ],
                // 地图区域 100；保留该片区的全部图像。
                "mask-area-100": [
                    "resource-atlas-3a19603f4f10fb0cb886fa76",
                ],
                // 地图区域 101；保留该片区的全部图像。
                "mask-area-101": [
                    "resource-atlas-7695878ca92ced7ea0d1b066",
                ],
                // 地图区域 102；保留该片区的全部图像。
                "mask-area-102": [
                    "resource-atlas-ef5a6f3cac3088427e940295",
                ],
                // 地图区域 103、104；同片区的图像变体或相邻组成部分；分别保留显示条件。
                "mask-area-103-104": [
                    "resource-atlas-db2c9025c6d283197c3b35f2",
                    "resource-atlas-00d187d838525d986f36bd93",
                ],
                // 地图区域 117；保留该片区的全部图像。
                "mask-area-117": [
                    "resource-atlas-c0cb288fbe626bafad9f2622",
                ],
                // 地图区域 125、126；同片区的图像变体或相邻组成部分；分别保留显示条件。
                "mask-area-125-126": [
                    "resource-atlas-d918b0b3ca5944c132c60082",
                    "resource-atlas-5b17a1aa53f3c0b0dd21edc6",
                ],
                // 地图区域 139；保留该片区的全部图像。
                "mask-area-139": [
                    "resource-atlas-0147797874c584e1c4097167",
                ],
                // 地图区域 141、142、143、144、145、146、147；整体雾层及其覆盖片区；分别保留显示条件。
                "mask-area-141-142-143-144-145-146-147": [
                    "resource-atlas-59b7a5587c37f94d95794b96",
                    "resource-atlas-ca81d529c3dc2b56c65a605d",
                    "resource-atlas-ccd897478d8e57ead352f98d",
                    "resource-atlas-c22e248b87049727d30282bf",
                    "resource-atlas-8ae7c276f1df9c01e280ebaf",
                    "resource-atlas-4eee580e89b2f582c48087df",
                    "resource-atlas-d713e3d1f1000c957de68855",
                ],
                // 分层地图：奎瑟尔的发条工坊·中层 / 奎瑟尔的发条工坊·下层 / 奎瑟尔的发条工坊·入口；按源图层组归类，条件独立计算。
                "mask-layer-group-33605": [
                    "resource-atlas-6ae122024f6e4ab092d20585",
                    "resource-atlas-8dfbf4857e746aabb94d8aeb",
                    "resource-atlas-6428c47cc772895fda0f0022",
                    "resource-atlas-d652bd34f565bb8df5ecd2ae",
                    "resource-atlas-6b490e430028109527644063",
                    "resource-atlas-43022cb4a95afa21c9e9f207",
                    "resource-atlas-08e5b7c1de1dc00a480e662b",
                    "resource-atlas-9df233ff9823b112063bb5f9",
                ],
                // 分层地图：神秘的水下遗迹；按源图层组归类，条件独立计算。
                "mask-layer-group-33501": [
                    "resource-atlas-b24da695c7fb91593e575ee3",
                    "resource-atlas-018221a2f68637056f718d66",
                    "resource-atlas-7df69ad706809d5c2584fea9",
                    "resource-atlas-2e771a7c52cb157c59f69626",
                    "resource-atlas-278835c31631aec434c9385d",
                    "resource-atlas-0974a360dedb21fdb0b95e92",
                ],
                // 分层地图：坍塌的隧道；按源图层组归类，条件独立计算。
                "mask-layer-group-16": [
                    "resource-atlas-f4e7e20d46402efa5c86a6c1",
                    "resource-atlas-9cd30d5a090b70771536b84b",
                    "resource-atlas-b2964ad4e8508d408e0c8e14",
                ],
                // 分层地图：隐居处；按源图层组归类，条件独立计算。
                "mask-layer-group-12": [
                    "resource-atlas-c6e0eb0cd816c4f5913a5d3f",
                ],
                // 分层地图：厄里那斯内部；按源图层组归类，条件独立计算。
                "mask-layer-group-33403": [
                    "resource-atlas-3b30ccc9cb38803487afc580",
                    "resource-atlas-d2dc556af0e8bece13e9ebfc",
                    "resource-atlas-d3ab5105c07dbe3cd32f598d",
                    "resource-atlas-381fd5cb2e65bc4b329483a3",
                    "resource-atlas-d8f568441819845d71ccc34e",
                    "resource-atlas-7b696f7961f2bd2740666892",
                ],
                // 分层地图：魔女的花园；按源图层组归类，条件独立计算。
                "mask-layer-group-37402": [
                    "resource-atlas-56dc70bb7ba675e9e7c35a75",
                    "resource-atlas-f19d4ed9e0272a26d99542f4",
                    "resource-atlas-e6802fc0ec9f61613f2933d7",
                ],
                // 分层地图：臻冰之山的深处 / 臻冰之山的洞窟；按源图层组归类，条件独立计算。
                "mask-layer-group-24": [
                    "resource-atlas-f1e02cbedb8f89386a68dd54",
                    "resource-atlas-e640069548d4507f9069a6ae",
                    "resource-atlas-a761e3fde9d0bea45fd9af2d",
                ],
                // 分层地图：荒漠之下的未知洞窟·上层 / 荒漠之下的未知洞窟·下层；按源图层组归类，条件独立计算。
                "mask-layer-group-33001": [
                    "resource-atlas-e68d6aa138687d7365c94bcd",
                    "resource-atlas-d88e4a3e5748eef0d18e83db",
                ],
                // 分层地图：火榴树根系·潮冷洞窟 / 火榴树根系·地热的流涌；按源图层组归类，条件独立计算。
                "mask-layer-group-34604": [
                    "resource-atlas-e646942dc50e40a08a3071cb",
                    "resource-atlas-f598d889535473f823dbd648",
                    "resource-atlas-f12bfed062f1aebecc49d0c1",
                    "resource-atlas-1dd76f1df8fb9eba298074e5",
                    "resource-atlas-b6b9125f3026f46098e82f2f",
                    "resource-atlas-b7dfc5ebde6cf1291bdad6ea",
                    "resource-atlas-58041476f8fd9581abb1b9bb",
                    "resource-atlas-0ef4476956070b5657afac62",
                ],
                // 分层地图：诡谲的地下设施 / 神秘的遗迹；按源图层组归类，条件独立计算。
                "mask-layer-group-33901": [
                    "resource-atlas-1abb1f1efd90f437fb6ffafe",
                    "resource-atlas-b83e48d36c5a22b399b4b4fb",
                ],
                // 分层地图：叩响隐秘门扉之所；按源图层组归类，条件独立计算。
                "mask-layer-group-23": [
                    "resource-atlas-221f5e3f9d84abf089a6a405",
                ],
                // 分层地图：梅洛彼得堡·监舍区 / 梅洛彼得堡·生产区下层 / 梅洛彼得堡·管理区 / 梅洛彼得堡·废弃生产区 / 梅洛彼得堡·生产区上层 / 梅洛彼得堡·接待处；按源图层组归类，条件独立计算。
                "mask-layer-group-33601": [
                    "resource-atlas-fabd8c1a8409297fa3a0aeaa",
                    "resource-atlas-98ce44c2a5ac9aa5897bb051",
                    "resource-atlas-ac333676f73bb2b9a8cfcccd",
                    "resource-atlas-c772fe8c01e92429da6d182c",
                    "resource-atlas-a5792a9c60dd5650e66ca099",
                    "resource-atlas-8bad8cd7a8897064043c8b26",
                    "resource-atlas-38f7cf1aae70c2165f82ede1",
                ],
                // 分层地图：达马山遗迹·下层 / 达马山遗迹·上层；按源图层组归类，条件独立计算。
                "mask-layer-group-33205": [
                    "resource-atlas-6fad3b2ef859de57ace034f7",
                    "resource-atlas-d70cfed41622de9d0fa76ddd",
                    "resource-atlas-cdcc7db999aeaadd0418cd5f",
                    "resource-atlas-5f0438d27b317192870b144e",
                    "resource-atlas-2727c542021e988b928a4774",
                ],
                // 分层地图：巡猎者屋下的工坊；按源图层组归类，条件独立计算。
                "mask-layer-group-25": [
                    "resource-atlas-71feb00a7ae1d06f11ced6f8",
                    "resource-atlas-9c3a55cfe0d34f8b6c58143d",
                ],
                // 分层地图：山中之馆的前厅 / 山中之馆的三楼 / 云上的宫殿 / 山中之馆的二楼；按源图层组归类，条件独立计算。
                "mask-layer-group-11": [
                    "resource-atlas-9d97494464a79a3a8cb536fc",
                    "resource-atlas-8358e0bc349d15e89f3ee31e",
                    "resource-atlas-88e5147e7a2ae2cd3b82262f",
                    "resource-atlas-340b748926e6cd74b4283467",
                ],
                // 分层地图：化树民居地下室；按源图层组归类，条件独立计算。
                "mask-layer-group-22": [
                    "resource-atlas-b51714559c67414863d017de",
                ],
                // 分层地图：空洞之梦的破壳处 / 受翼遮蔽的小镇；按源图层组归类，条件独立计算。
                "mask-layer-group-17": [
                    "resource-atlas-b7d6032ec803b0c189fc2aab",
                    "resource-atlas-5fb63678bdf662c0d19ac46e",
                    "resource-atlas-f326e305c409b40bec68d53f",
                    "resource-atlas-20d4f0bdd03323cb9caa565a",
                    "resource-atlas-0843a39b4ce1826471beb78c",
                    "resource-atlas-bacbd71a90f5971123152473",
                ],
                // 分层地图：水与土之眼·殿堂 / 水与土之眼·上部 / 水与土的洞窟·外围渠道；按源图层组归类，条件独立计算。
                "mask-layer-group-33802": [
                    "resource-atlas-20e8d9b1c47e816a8c5c9e60",
                    "resource-atlas-b59f63fe83c20e9ec2312f99",
                    "resource-atlas-f6d1fbc1d8be4db15ede5a8f",
                ],
                // 分层地图：遗誓者的圣所；按源图层组归类，条件独立计算。
                "mask-layer-group-37010": [
                    "resource-atlas-20d350610bca91c6d639e77e",
                ],
                // 分层地图：鹤观遗迹·上层 / 鹤观遗迹·下层；按源图层组归类，条件独立计算。
                "mask-layer-group-31801": [
                    "resource-atlas-b78e3fad1e7dc2aaf2d6aca9",
                    "resource-atlas-d776f651d360caf77df5ed73",
                ],
                // 分层地图：祷告的大礼堂 / 通往隐秘之处的道路；按源图层组归类，条件独立计算。
                "mask-layer-group-19": [
                    "resource-atlas-4297fe3ce5fb2d386aa9ed2e",
                    "resource-atlas-bd125021bec294481be8fc89",
                    "resource-atlas-187ec258bc808fa65f9b683a",
                    "resource-atlas-39c5eb0cacbd77b5611876f1",
                    "resource-atlas-404eb7c0c788fc8e7ce3b664",
                    "resource-atlas-f622ca21a4c559fe85d6b81c",
                    "resource-atlas-0cf8cbdf70e9a50db54d4a05",
                ],
                // 分层地图：隐秘神殿·上层 / 隐秘神殿·下层；按源图层组归类，条件独立计算。
                "mask-layer-group-33201": [
                    "resource-atlas-999626a5a70392ebf7ef2da2",
                    "resource-atlas-fcc395dde47ef2e60059e358",
                    "resource-atlas-1319cfa143081583d75145fc",
                    "resource-atlas-1b73d051fbafb46f25717030",
                    "resource-atlas-9d213d50eaf5b29c9b29b1be",
                    "resource-atlas-3fee98ec8e2894870a6fcac2",
                ],
                // 分层地图：秘仪圣殿·未知区域一 / 秘仪圣殿·未知区域二 / 秘仪圣殿·未知区域三 / 秘仪圣殿·未知区域四；按源图层组归类，条件独立计算。
                "mask-layer-group-32701": [
                    "resource-atlas-de7685c3302befe92ce90961",
                    "resource-atlas-c289b7562af16d3e9f2e67fc",
                    "resource-atlas-a0a941976e9befcad343fe65",
                    "resource-atlas-b22d18c540cab39c8384cd9f",
                ],
                // 分层地图：圣途试炼遗迹·分道誓约之地 / 圣途试炼遗迹·入口长廊；按源图层组归类，条件独立计算。
                "mask-layer-group-34302": [
                    "resource-atlas-29deaeb36e75b39389b497d0",
                    "resource-atlas-c7edc2274a2756d29626e13b",
                    "resource-atlas-4f8a2312e2014c44139c2ed5",
                    "resource-atlas-d9e45bad2b46d15a73d2ec92",
                ],
                // 分层地图：水文数据中枢处理站；按源图层组归类，条件独立计算。
                "mask-layer-group-33703": [
                    "resource-atlas-8fb525854be698fb7dfc7d28",
                ],
                // 分层地图：落谷山内·洞窟下层 / 落谷山内·洞窟上层；按源图层组归类，条件独立计算。
                "mask-layer-group-32801": [
                    "resource-atlas-f7324803da8b771d5e1c3143",
                    "resource-atlas-618a2ec7eb649d44c91d8f5d",
                ],
                // 分层地图：幽邃监牢；按源图层组归类，条件独立计算。
                "mask-layer-group-33203": [
                    "resource-atlas-8ca620618f0f31f7c44d6116",
                    "resource-atlas-41dd20b73c1d7c96289f09b9",
                ],
                // 分层地图：废弃实验室·遗址下层 / 废弃实验室·遗址外部；按源图层组归类，条件独立计算。
                "mask-layer-group-33701": [
                    "resource-atlas-3324fc70b08fcc8d15817bc2",
                    "resource-atlas-6ac292423f3b0aea595018c5",
                    "resource-atlas-6edb435219376a6ff1ef6af9",
                ],
                // 分层地图：崎岖的水道；按源图层组归类，条件独立计算。
                "mask-layer-group-32303": [
                    "resource-atlas-5b69f39648aee54a29eab403",
                ],
                // 分层地图：杜南纳前进站·下层 / 杜南纳前进站·上层；按源图层组归类，条件独立计算。
                "mask-layer-group-37601": [
                    "resource-atlas-69240202b2a0eb72aadd68b3",
                    "resource-atlas-16cd4b360d6e7217a11bf751",
                    "resource-atlas-f0a4710b476e40a424a28802",
                ],
                // 分层地图：欧蒂克莱尔 / 伊黎耶岛·地下水脉；按源图层组归类，条件独立计算。
                "mask-layer-group-33801": [
                    "resource-atlas-43de18286f4ac397ac836e35",
                    "resource-atlas-76f22815321d574fed0283e8",
                ],
                // 分层地图：神秘的遗迹；按源图层组归类，条件独立计算。
                "mask-layer-group-33904": [
                    "resource-atlas-af4c2b0e3e719120ed86ed80",
                ],
                // 分层地图：深秘之地；按源图层组归类，条件独立计算。
                "mask-layer-group-33204": [
                    "resource-atlas-6ce9271c287ab8ab857848c3",
                ],
                // 分层地图：赤王陵西南·未知区域二 / 赤王陵西南·未知区域三 / 赤王陵西南·未知区域一；按源图层组归类，条件独立计算。
                "mask-layer-group-32704": [
                    "resource-atlas-4a8d08d1db66c482ec8354ca",
                    "resource-atlas-701dde87c90dc9a6dd50d49f",
                    "resource-atlas-3b8382ac40ed0aee5ee4fd5e",
                    "resource-atlas-f56aafaf49b3589c70fda5ff",
                ],
                // 分层地图：隐秘的通道 / 隐秘的洞窟；按源图层组归类，条件独立计算。
                "mask-layer-group-32101": [
                    "resource-atlas-d714a87f7ec7af9a0ca8ccae",
                    "resource-atlas-d515ac5e2fd70bb4367bc960",
                ],
                // 分层地图：锦落庭；按源图层组归类，条件独立计算。
                "mask-layer-group-34101": [
                    "resource-atlas-e64ed929779c364d4ae5443c",
                    "resource-atlas-bc86d51bf8f09df5abd308e7",
                ],
                // 分层地图：融雪引流道出入口 / 融雪引流道上层；按源图层组归类，条件独立计算。
                "mask-layer-group-18": [
                    "resource-atlas-ae4fa9dfd2fdfacf21e4e09f",
                    "resource-atlas-6c7832c873e4c742aa7f1583",
                    "resource-atlas-eb16e38916f2b7675721075d",
                ],
                // 分层地图：西风骑士团遗迹·地下三层 / 西风骑士团遗迹·地下一层 / 西风骑士团遗迹·地下二层；按源图层组归类，条件独立计算。
                "mask-layer-group-8": [
                    "resource-atlas-e7c8d9d72b09797de12a93f0",
                    "resource-atlas-8d7a60172edadcf482ad3bd8",
                    "resource-atlas-316a474e7a50d736f306efbb",
                ],
                // 分层地图：荒漠深底的未知遗迹·其一 / 荒漠深底的未知遗迹·其二；按源图层组归类，条件独立计算。
                "mask-layer-group-33101": [
                    "resource-atlas-d3828b6ea84eefa87e49b201",
                    "resource-atlas-df80f7f79e1e7038b1b47e48",
                ],
                // 分层地图：赤王陵西北·未知区域三 / 赤王陵西北·未知区域二 / 赤王陵西北·未知区域一；按源图层组归类，条件独立计算。
                "mask-layer-group-32703": [
                    "resource-atlas-d4336aaa101ab92f7aa64ec8",
                    "resource-atlas-02dc966366715d4729cf78e8",
                    "resource-atlas-d7e4715f6a60fa711cd0a064",
                ],
                // 分层地图：山脉的横裂；按源图层组归类，条件独立计算。
                "mask-layer-group-34304": [
                    "resource-atlas-0093b4954f5b58803d4da769",
                    "resource-atlas-83b674cca6757b074b597f0c",
                ],
                // 分层地图：赤王陵东部·未知区域二 / 赤王陵东部·未知区域一；按源图层组归类，条件独立计算。
                "mask-layer-group-32705": [
                    "resource-atlas-ddeebeb5839188dc8040bb15",
                    "resource-atlas-eabfbe5c1b5a42570423c84d",
                ],
                // 分层地图：往昔的桓那兰那·未知区域二 / 往昔的桓那兰那·未知区域一；按源图层组归类，条件独立计算。
                "mask-layer-group-32501": [
                    "resource-atlas-e357b7c8296a819bcb72509a",
                    "resource-atlas-06ff08ef98278ce1c1e69a20",
                ],
                // 分层地图：王山厅·正堂 / 王山厅·秘阁；按源图层组归类，条件独立计算。
                "mask-layer-group-34107": [
                    "resource-atlas-8b92a479c69b1bff8ce4be3e",
                    "resource-atlas-d04267eb914845d08490f805",
                ],
                // 分层地图：隐秘的洞窟·其二；按源图层组归类，条件独立计算。
                "mask-layer-group-32402": [
                    "resource-atlas-f8b6645ffd67dcfa2e13a32f",
                ],
                // 分层地图：神秘的遗迹；按源图层组归类，条件独立计算。
                "mask-layer-group-33902": [
                    "resource-atlas-6b93ec4db9e5bcafcee06a14",
                ],
                // 分层地图：旧日古族的统御之所；按源图层组归类，条件独立计算。
                "mask-layer-group-34909": [
                    "resource-atlas-69a43bea3b0c9fa2b1f901b4",
                    "resource-atlas-7ab47ce97de59fbf4d5ac484",
                ],
                // 分层地图：？？？；按源图层组归类，条件独立计算。
                "mask-layer-group-10": [
                    "resource-atlas-cc9d183d90c411b4017904f3",
                ],
                // 分层地图：浮土静界；按源图层组归类，条件独立计算。
                "mask-layer-group-34307": [
                    "resource-atlas-b50a1af3f69992974adba0bc",
                ],
                // 分层地图：阿兰·吉约丹的安眠处；按源图层组归类，条件独立计算。
                "mask-layer-group-13": [
                    "resource-atlas-a287eaea3ac6adb702db7c5e",
                ],
                // 分层地图：阻勒隘·地下洞窟；按源图层组归类，条件独立计算。
                "mask-layer-group-33002": [
                    "resource-atlas-52f91a42f30a43b545f6369c",
                ],
                // 分层地图：地下区域；按源图层组归类，条件独立计算。
                "mask-layer-group-32602": [
                    "resource-atlas-179770c41a796ea9abba26bb",
                ],
                // 分层地图：赤王陵·未知区域三 / 赤王陵·未知区域一 / 赤王陵·未知区域二；按源图层组归类，条件独立计算。
                "mask-layer-group-32702": [
                    "resource-atlas-68468132b9cb2d6babaec210",
                    "resource-atlas-71cf28fc95e62afac6db51f2",
                    "resource-atlas-57a27611f6eeb5b2889f6467",
                ],
                // 分层地图：最后的藏宝地·入口 / 最后的藏宝地·终点 / 最后的藏宝地·门厅；按源图层组归类，条件独立计算。
                "mask-layer-group-37401": [
                    "resource-atlas-e4e893ebc0cbcf8311aa8682",
                    "resource-atlas-f70e48697741059dce7baa13",
                    "resource-atlas-b55d52f096d1dd06bca5564a",
                ],
                // 分层地图：古老的山洞；按源图层组归类，条件独立计算。
                "mask-layer-group-34106": [
                    "resource-atlas-7a30263f6f486dc691003cff",
                ],
                // 分层地图：「蟹之主的宫殿·下层」 / 「蟹之主的宫殿·上层」；按源图层组归类，条件独立计算。
                "mask-layer-group-37002": [
                    "resource-atlas-8c2aa8de83085de91983cea6",
                    "resource-atlas-c375762aa985ffbec1fbd317",
                ],
                // 分层地图：隐秘的据点；按源图层组归类，条件独立计算。
                "mask-layer-group-32802": [
                    "resource-atlas-6f846a6cf8b0d82353fe13a9",
                ],
                // 分层地图：枫丹廷·水下城墟；按源图层组归类，条件独立计算。
                "mask-layer-group-33503": [
                    "resource-atlas-c85295a60e2886c685188d06",
                    "resource-atlas-132cdc08b0b42acff0ad110a",
                ],
                // 分层地图：靡穷深壑；按源图层组归类，条件独立计算。
                "mask-layer-group-37500": [
                    "resource-atlas-4c66a9e58317d6b4e105acd9",
                    "resource-atlas-462950e8442f661e9c723b80",
                ],
                // 分层地图：银月之庭；按源图层组归类，条件独立计算。
                "mask-layer-group-37016": [
                    "resource-atlas-afdac22a3a44da6e42e3d211",
                ],
                // 分层地图：舍身步道·遗迹上层 / 舍身步道·遗迹下层；按源图层组归类，条件独立计算。
                "mask-layer-group-32601": [
                    "resource-atlas-88a42f804e0bb5ef7e5983b8",
                    "resource-atlas-4cfed7402c6263dfc935980d",
                ],
                // 分层地图：统律之心·密道；按源图层组归类，条件独立计算。
                "mask-layer-group-34902": [
                    "resource-atlas-1bcddf2946a598e2cc3f708f",
                ],
                // 分层地图：神秘的遗迹；按源图层组归类，条件独立计算。
                "mask-layer-group-33903": [
                    "resource-atlas-df4f62fb97f7e965757f128b",
                ],
                // 分层地图：众岩之里；按源图层组归类，条件独立计算。
                "mask-layer-group-34301": [
                    "resource-atlas-3ba9bce9c6c69a416f4fe9c7",
                ],
                // 分层地图：报偿之河；按源图层组归类，条件独立计算。
                "mask-layer-group-33504": [
                    "resource-atlas-48430d15864de8e9f8463b00",
                ],
                // 分层地图：万水之源·大枫丹湖；按源图层组归类，条件独立计算。
                "mask-layer-group-33401": [
                    "resource-atlas-7fbeb0509357be208e509be1",
                ],
                // 分层地图：传说中的天蛇船；按源图层组归类，条件独立计算。
                "mask-layer-group-34901": [
                    "resource-atlas-a52324e31c9055d7ba235f7c",
                ],
                // 分层地图：水天丛林·地下洞窟；按源图层组归类，条件独立计算。
                "mask-layer-group-32302": [
                    "resource-atlas-689792069ee14562407952d2",
                ],
                // 分层地图：神柱的根系；按源图层组归类，条件独立计算。
                "mask-layer-group-37404": [
                    "resource-atlas-299b88a2a6fe08700fbcc8fb",
                ],
                // 分层地图：沉珑渊府；按源图层组归类，条件独立计算。
                "mask-layer-group-34103": [
                    "resource-atlas-2597b5de000e4f4b0a6aabb7",
                ],
                // 分层地图：绝海之下；按源图层组归类，条件独立计算。
                "mask-layer-group-37008": [
                    "resource-atlas-e37938a1762d6ccc64f0d43c",
                ],
                // 分层地图：茸蕈窟·南面洞窟；按源图层组归类，条件独立计算。
                "mask-layer-group-32003": [
                    "resource-atlas-4647b41e165edfcf78c824f4",
                ],
                // 分层地图：无郁夷摩·隐匿之地；按源图层组归类，条件独立计算。
                "mask-layer-group-32005": [
                    "resource-atlas-cd5a3933938906ca8cd7239b",
                ],
                // 分层地图：隐秘的洞窟·其一；按源图层组归类，条件独立计算。
                "mask-layer-group-32401": [
                    "resource-atlas-14f7ef3a86a6f524bda9ae61",
                ],
                // 分层地图：茸蕈窟·北面地下遗迹；按源图层组归类，条件独立计算。
                "mask-layer-group-32004": [
                    "resource-atlas-5a9a6ea65e810bef0bc7b156",
                ],
                // 分层地图：宏伟巨树的内部；按源图层组归类，条件独立计算。
                "mask-layer-group-33104": [
                    "resource-atlas-0a7b4306416044e45efdfe09",
                ],
                // 分层地图组 29；按源组归类，未推断楼层或显示条件。
                "mask-layer-group-29": [
                    "resource-atlas-8110a6d92cc0755aeb330c02",
                    "resource-atlas-f697bff028e10a409d3ceeec",
                    "resource-atlas-3eb05b8eabf8e2d31ccb9c81",
                    "resource-atlas-01fda3c45b6bd71e063c80b9",
                ],
                // 分层地图组 32；按源组归类，未推断楼层或显示条件。
                "mask-layer-group-32": [
                    "resource-atlas-a1b964ae5de5e4233f60e246",
                    "resource-atlas-391f08c2fcfd153e062d6eb2",
                ],
                // 分层地图组 33；按源组归类，未推断楼层或显示条件。
                "mask-layer-group-33": [
                    "resource-atlas-ec3ec5b4efabe0152b7ba8a1",
                    "resource-atlas-b672a56106e8baa3339a1157",
                    "resource-atlas-1a12056a4f07857acf5d8682",
                    "resource-atlas-b42e11f9202b2f2ad78ed567",
                ],
                // 分层地图组 35；按源组归类，未推断楼层或显示条件。
                "mask-layer-group-35": [
                    "resource-atlas-6ce4af8a59dedd9c01548543",
                ],
                // 分层地图组 37；按源组归类，未推断楼层或显示条件。
                "mask-layer-group-37": [
                    "resource-atlas-1f06160f6a943eb9f2ee47df",
                ],
                // 分层地图组 39；按源组归类，未推断楼层或显示条件。
                "mask-layer-group-39": [
                    "resource-atlas-40f4a878b2183640fbfa7ea7",
                    "resource-atlas-0ffb2a1494b61915db82f926",
                ],
                // 分层地图组 40；按源组归类，未推断楼层或显示条件。
                "mask-layer-group-40": [
                    "resource-atlas-f433a65d986bdce0ff31cb23",
                    "resource-atlas-4218004076c9a3cc3c0b97d0",
                ],
                // 分层地图组 41；按源组归类，未推断楼层或显示条件。
                "mask-layer-group-41": [
                    "resource-atlas-117f1a56c6ba6efa387c9618",
                ],
                // 分层地图组 42；按源组归类，未推断楼层或显示条件。
                "mask-layer-group-42": [
                    "resource-atlas-ec241d0fc17d090be8c40029",
                ],
                // 分层地图组 43；按源组归类，未推断楼层或显示条件。
                "mask-layer-group-43": [
                    "resource-atlas-f6351f449c72cacb093314b0",
                    "resource-atlas-5d78608a558a0638874c0963",
                ],
                // 分层地图组 44；按源组归类，未推断楼层或显示条件。
                "mask-layer-group-44": [
                    "resource-atlas-418f4f94306467fc9b1e396b",
                    "resource-atlas-8bcf794d82c834b63d949915",
                    "resource-atlas-0458c69837d9156f6b4821e0",
                ],
                // 7.2 · 如翼之峰；按地图区域归组，显示条件仍取源记录。
                "mask-area-180": [
                    "resource-atlas-c07e03f44fb8fd8c57d37aa7",
                ],
                "mask-area-181": [
                    "resource-atlas-2b8ae3f8efe45bec36dcaad3",
                ],
                "mask-area-182": [
                    "resource-atlas-7c471cddfa447886a2163828",
                ],
                "mask-area-183": [
                    "resource-atlas-4c1ab522c3b93ee3a5016354",
                ],
                "mask-area-184": [
                    "resource-atlas-d1afff600364a4bd26006c8e",
                ],
                "mask-area-185": [
                    "resource-atlas-80ea94cafd8f9d93a2dbbb19",
                ],
                "mask-area-186": [
                    "resource-atlas-3a4751564fac0aaf497cc810",
                ],
            },
            // #endregion maskGroups
            "labels": [
                // #region labels 原生地图文字；本身不需要图标。
                "map-place-f839055ddd9b07d2274658a4",                                       // 沙中故里
                "map-place-410a8de025c698e6b1ec581a",                                       // 失梦的国土
                "map-place-1515b46c48e0458a519ec13b",                                       // 沙中故里
                "map-place-a10554c24b64b418745b53e9",                                       // 安提库旧港
                "map-place-a60aa542d395db5214b9b187",                                       // 沙中故里
                "map-place-acb01992319ef2ee9ea7f027",                                       // 失梦的国土
                "map-place-c43931a16a85a035a68962a0",                                       // 沉珑渊
                "map-place-5716670807537896245aa74f",                                       // 失梦的国土
                "map-place-ecf06e24557cdb99e36ed7f5",                                       // 沙中故里
                "map-place-52ef23a2a9be65acf4b76859",                                       // 失梦的国土
                "map-place-f5fb1a029b564416789c31d2",                                       // 「天火之冠」
                "map-place-6cc9d10da7ece2905ff69dd0",                                       // 沙中故里
                "map-place-4ef41fff92ee48c4e5ce9495",                                       // 失梦的国土
                "map-place-d22eecc060c94ba494c54eb6",                                       // 沙中故里
                "map-place-89259961793fd2e66d391e88",                                       // 沙中故里
                "map-place-02ea1cd6aee8392433994a78",                                       // 刺梨小径
                "map-place-6c38211e2740bb046445365d",                                       // 失梦的国土
                "map-place-3520f847ec0d72e40e2a2d3e",                                       // 沙中故里
                "map-place-d44ac0ae68c9e0e76215396c",                                       // 沙中故里
                "map-place-bf5743df5112f7900788de45",                                       // 失梦的国土
                "map-place-28215d1b63eab619fd1344c6",                                       // 沙中故里
                "map-place-90c85fea1bdc582bc2e2382c",                                       // 失梦的国土
                "map-place-54f064c704cfb3aaee0095be",                                       // 沙中故里
                "map-place-272ae6fa5fc780c7bcd59964",                                       // 梅洛彼得堡
                "map-place-72e73f636f6ae656147d95ed",                                       // 失梦的国土
                "map-place-145006f6f28da3d2c4ada511",                                       // 失梦的国土
                "map-place-c86fb0304f7e5d861f46d845",                                       // 沙中故里
                "map-place-e008a2cb67a1871d767bfea3",                                       // 失梦的国土
                "map-place-a55b0485513337c5c04ab97e",                                       // 失梦的国土
                "map-place-4afa60567f62f335e90101f1",                                       // 沙中故里
                "map-place-944cc64e3d63258d90d8c041",                                       // 沙中故里
                "map-place-de1944825a36169171b43be9",                                       // 沙中故里
                "map-place-4be9e0798263cf185f08f868",                                       // 失梦的国土
                "map-place-dbbe0f573a46f3d8748556c0",                                       // 梅洛彼得堡
                "map-place-750df8eeb4b17b580d269ff3",                                       // 觐山古道
                "map-place-ec7da69e0f2283f9e27f64b9",                                       // 失梦的国土
                "map-place-bcf12f19498b2857dccf9e0d",                                       // 生栖树沼
                "map-place-7003256e03937db5661239c9",                                       // 塔拉塔海谷
                "map-place-9d5f92b4f58b47aa169be24d",                                       // 沙中故里
                "map-place-a2879a7ea4acaaf7f2a803e6",                                       // 沙中故里
                "map-place-5bfd0b772902e2921a53123f",                                       // 沙中故里
                "map-place-e04b195d15293c307698c06c",                                       // 失梦的国土
                "map-place-574a2c060a8bf857cc7f2cc4",                                       // 失梦的国土
                "map-place-c63b23d863697230799a9ff9",                                       // 沙中故里
                "map-place-b3eb96738d6e9790dc987ad2",                                       // 失梦的国土
                "map-place-b238e9228efa4c700c17d017",                                       // 沙中故里
                "map-place-fbfb377e1add46c5fc06b480",                                       // 沙中故里
                "map-place-0997803502539eadfcb90190",                                       // 沙中故里
                "map-place-60ac2cafeb8206e8c3677cfe",                                       // 失梦的国土
                "map-place-6b4b22bc2a0b49063272579a",                                       // 失梦的国土
                "map-place-9c3394fa3823e6e424501b26",                                       // 失梦的国土
                "map-place-a828a7887b842eaa0d865be1",                                       // 梅洛彼得堡
                "map-place-e95addd7e52671ed379620ee",                                       // 失梦的国土
                "map-place-6d4cacb1b43ee69b22d36bfc",                                       // 奥古洛夫镇
                "map-place-b5c8f80ae9f8b9d244c02682",                                       // 失梦的国土
                "map-place-75fd6e83e5df5071a73ef40b",                                       // 沙中故里
                "map-place-03a98f87b6ad991a33e58e18",                                       // 失梦的国土
                "map-place-2274da90b44acd4962ebef5f",                                       // 失梦的国土
                "map-place-4c2a74b60a4e86bf74b12bc7",                                       // 沙中故里
                "map-place-59ac5d2eb9d679ea03a11cca",                                       // 梅洛彼得堡
                "map-place-faeab99b371303e2b8c06a04",                                       // 「乔克力」宫
                "map-place-f07583001d4167fd18899ac4",                                       // 失梦的国土
                "map-place-5bb46dc72a1be9baa2b037da",                                       // 褪色古堡
                "map-place-e3fee45ea3fa4cf93404a511",                                       // 沙中故里
                "map-place-2c0ec168b21aa0fa39bd3408",                                       // 梅洛彼得堡
                "map-place-18e4403eca626a14f6075fd8",                                       // 失梦的国土
                "map-place-43162cec706ed97b80d933c5",                                       // 自然哲学学院
                "map-place-cabc6fb64e209c05882d07e3",                                       // 希望之路
                "map-place-cdff3f0a3864c08826269692",                                       // 奥古洛夫镇
                "map-place-8b97e9704f5e7767dee5d205",                                       // 沙中故里
                "map-place-6cb82d08f0631eb9bf0f792d",                                       // 沙中故里
                "map-place-80cd03e640cb7692c19d3369",                                       // 沙中故里
                "map-place-6b95f5ea8934f7a84957fe4f",                                       // 沙中故里
                "map-place-db1bba736db59bdfdf469773",                                       // 失梦的国土
                "map-place-6e961bfc8eee191052c9b778",                                       // 沙中故里
                "map-place-71c2a9d3b910e82bf0009507",                                       // 失梦的国土
                "map-place-ab284878f5d06f5e2a5eae65",                                       // 失梦的国土
                "map-place-a62a3e9ab7f65a525881831b",                                       // 沙中故里
                "map-place-83d43c79a3be6aad7d90e5a0",                                       // 沙中故里
                "map-place-d33ab1b110822c1fab44b9ee",                                       // 沙中故里
                "map-place-e823f0a484ae18e7f4a997e8",                                       // 梅洛彼得堡
                "map-place-59197c8f6bf5ede16aa1f34e",                                       // 失梦的国土
                "map-place-ec80d2e510198ae91316de18",                                       // 沙中故里
                "map-place-64ed37f33565f502d83e216c",                                       // 刺梨镇
                "map-place-cf1a968cbc113785713319c9",                                       // 失梦的国土
                "map-place-b049bc0365c3ba85a44bf7bc",                                       // 失梦的国土
                "map-place-b0c43d717491720d9bd962f5",                                       // 沙中故里
                "map-place-40a99bece944bf3b6d47f44f",                                       // 失梦的国土
                "map-place-40ba93f78cdb71ce6b11d642",                                       // 沙中故里
                "map-place-e4dbbebbcf7869c55907596a",                                       // 「很明亮的地方」
                "map-place-7c71467c020258b02b0d99aa",                                       // 失梦的国土
                "map-place-bf633b280bc95bee471ba569",                                       // 梅洛彼得堡
                "map-place-40b992aee23f451822af48e7",                                       // 失梦的国土
                "map-place-c24afa88a431e7d7509823c5",                                       // 失梦的国土
                "map-place-20e7ab097c606ad7e35acf4f",                                       // 沙中故里
                "map-place-0e6117be4601c6b224809031",                                       // 沙中故里
                "map-place-66ca704d8869d0208301ee5d",                                       // 失梦的国土
                "map-place-50888284e66ee9a8f9e30e9b",                                       // 安眠处
                "map-place-69f73426bc0cceea88dd3a83",                                       // 灵枢庭
                "map-place-5f9c6b0e85e21d3be2e3de21",                                       // 沙中故里
                "map-place-ee68f6b5ad31b0d554a7e2f0",                                       // 醅幽蜜库
                "map-place-e18d29f801f2b1facd1c031a",                                       // 失梦的国土
                "map-place-1fe91cdd67dc134f2585604d",                                       // 沙中故里
                "map-place-630971d457011328a4f06fd4",                                       // 沙中故里
                "map-place-4708a2afe99f99c4fc767e62",                                       // 沙中故里
                "map-place-fc96311b3d5dd6085e8b3d66",                                       // 失梦的国土
                "map-place-1c7a09e9ae7473afbda2ef81",                                       // 褪色古堡
                "map-place-f6be31011167327b5bac8b68",                                       // 沙中故里
                "map-place-eb63bfa9220ea130eec4ed8f",                                       // 海沫村
                "map-place-dc9296c20e5683e745726d83",                                       // 失梦的国土
                "map-place-b3db3a001938c1833279e8b6",                                       // 褪色古堡
                "map-place-ae28747f632ea054a5b49f12",                                       // 失梦的国土
                "map-place-8c023db9e75b86e755d96210",                                       // 失梦的国土
                "map-place-27699180fc0229c33ebb56c4",                                       // 失梦的国土
                "map-place-383ea4682f49e986763a47aa",                                       // 埃尔顿海沟
                "map-place-a47277ceca887716ad3522ce",                                       // 沙中故里
                "map-place-6909919170423d34effa59b8",                                       // 沙中故里
                "map-place-f1eb924d244e8d2d44dc1532",                                       // 锦落庭
                "map-place-9a8b2835a46c16b12c5cb5bf",                                       // 沙中故里
                "map-place-c02474cd75ea05c340e4e032",                                       // 失梦的国土
                "map-place-b64483f3aa9815fd9f72aada",                                       // 伏仙洞
                "map-place-5db8e874c68749064876e94b",                                       // 失梦的国土
                "map-place-f8f91e818ecb8df9890cfca8",                                       // 沙中故里
                "map-place-c87416aca38ed80b5de83ae3",                                       // 安眠处
                "map-place-0e03a250ce46f8eacafa9839",                                       // 失梦的国土
                "map-place-7c23cd0eefafaa20fbe412bd",                                       // 失梦的国土
                "map-place-f80a085b60a6b5608af7ce10",                                       // 沙中故里
                "map-place-9f946bdc5c9a36fd0a844f30",                                       // 失梦的国土
                "map-place-4dc2135013b20c17608a7443",                                       // 失梦的国土
                "map-place-33631f9e35ac73b406ff46a9",                                       // 失梦的国土
                "map-place-7d250eb86aea2a9c7846b18f",                                       // 沙中故里
                "map-place-7f9c0b698a6720ca895cc5de",                                       // 沙中故里
                "map-place-525ba3db8ebedb7a05905ed7",                                       // 失梦的国土
                "map-place-4c5a25128153bcccf0badadd",                                       // 失梦的国土
                "map-place-f7a52b4a25ad0ae9d31c9dca",                                       // 沙中故里
                "map-place-322b80ca72b659741b981bd8",                                       // 褪色古堡
                "map-place-e5955e8c3a8f9cb2962728eb",                                       // 「特别温暖的地方」
                "map-place-403c31beebdaaf65771e6500",                                       // 失梦的国土
                "map-place-8dd6b051ee256682b36bbfc9",                                       // 沙中故里
                "map-place-102469386b00ddb57bb201f8",                                       // 失梦的国土
                "map-place-607f737d573f1510d9d38a05",                                       // 安提库旧港
                "map-place-a15e746dcbe2dec0c573ee12",                                       // 沙中故里
                "map-place-f66368a44227390006f41ef2",                                       // 自体自身之塔
                "map-place-4d99cd734b10713c1ff0cc92",                                       // 沙中故里
                "map-place-bbd4301bf43a5473d2875201",                                       // 失梦的国土
                "map-place-12dce185959ccc19cf4da0af",                                       // 失梦的国土
                "map-place-1b6ff9c4b257bdfd427618b4",                                       // 沙中故里
                "map-place-7df54fac21efda3e6ef03b8b",                                       // 失梦的国土
                "map-place-d6cb47ddec0517a803da40a8",                                       // 传说中的天蛇船
                "map-place-60f58212b4904b580a4bc4c4",                                       // 失梦的国土
                "map-place-793e68125a0bcc64f9a0c9d4",                                       // 云上的祭台
                "map-place-18aeda5d1fe362a89011cac9",                                       // 塞洛海原
                "map-place-6d316b09a4a19d3b0cee3f25",                                       // 沙中故里
                "map-place-db002c8d91c8aa315349bd93",                                       // 失梦的国土
                "map-place-030727ae54ab6403337b2047",                                       // 失梦的国土
                "map-place-3f8b340c79517a2e651d9f5f",                                       // 沙中故里
                "map-place-154461910083be90de0e9656",                                       // 沙中故里
                "map-place-db2b098105f2f30abc697ed5",                                       // 沙中故里
                "map-place-9aa8a979fecf6023aa91f880",                                       // 沙中故里
                "map-place-a36981e2b3b31a0108ed050f",                                       // 失梦的国土
                "map-place-a0cb1601349ba006310f41e3",                                       // 彩彩洞
                "map-place-3372fc825f2b5c7456cc2aca",                                       // 沙中故里
                "map-place-86093f1ec4b161f4ef187452",                                       // 沙中故里
                "map-place-fc65bc82dc1c18e741d9f7c9",                                       // 失梦的国土
                "map-place-d670eaece1b68c327e5f6711",                                       // 沙中故里
                "map-place-0ffd621b4b0f1200eb8c4e4e",                                       // 失梦的国土
                "map-place-3dc4f4d0158a7ef7f935f79a",                                       // 失梦的国土
                "map-place-7281858eb7c241c3ded8111c",                                       // 失梦的国土
                "map-place-7c991c40f06fdab996e1d089",                                       // 沙中故里
                "map-place-7e66e918f8445ea99fe0dccd",                                       // 沙中故里
                "map-place-fa31e7ec1fef031c11a50f14",                                       // 失梦的国土
                "map-place-61e3dced4a133ad20e78ec20",                                       // 沙中故里
                "map-place-682f456c28112a2f9bdee450",                                       // 沙中故里
                "map-place-a0298a3ff6224b2af783cf82",                                       // 失梦的国土
                "map-place-e657551ad2735d00e14540d3",                                       // 沙中故里
                "map-place-3d45a40887918a6ce82cec22",                                       // 失梦的国土
                "map-place-07661f1a4611baf3932358f5",                                       // 沙中故里
                "map-place-ca3d63eecd027f613f2fd1b3",                                       // 「寂寞的地方」
                "map-place-b5c049bb014475f2ee04fda4",                                       // 切萨勒姆宫
                "map-place-c0c8f022b9a27f52f624c3ba",                                       // 荧草窟
                "map-place-666d72a74bfe3e96291f5e27",                                       // 失梦的国土
                "map-place-c4d4d89402aa0e1e53477f58",                                       // 失梦的国土
                "map-place-9586fde08a6d9ecc525940ac",                                       // 失梦的国土
                "map-place-113c0698e504c5fd98dc581e",                                       // 觐山古道
                "map-place-45009d1c84b7eb4237b9dc06",                                       // 沙中故里
                "map-place-2d6aca648f868508c259fef8",                                       // 失梦的国土
                "map-place-33067cbd5ea85e73be82b52d",                                       // 失梦的国土
                "map-place-4f1eb3ba5796177b97205ceb",                                       // 隐匿的谜土
                "map-place-5ad21cf08432436803600826",                                       // 沙中故里
                // #endregion labels
                // #region surfaceLabels 地表及独立场景原生文字
                "map-place-36bb1dd306067dd81a61e542",                                       // 提提岛
                "map-place-90aabf77c651216dca33e350",                                       // 平海砦
                "map-place-aef441eb0ed2ea76fd055322",                                       // 「冬契军」总部
                "map-place-1c6d9845017aa40995816f55",                                       // 暝垣山
                "map-place-8a7db305275516a463fa14bd",                                       // 珊瑚宫
                "map-place-1f87cc0c8aa02268b3c2a6e0",                                       // 层岩巨渊
                "map-place-59b63b2be2d1cf0d69c02f1e",                                       // 荒海
                "map-place-2fda3ada08839720d8240e46",                                       // 维摩庄
                "map-place-de4af7925c5ff43e64f1f865",                                       // 茸蕈窟
                "map-place-05b586690674ca7e75a755cc",                                       // 翘枝崖
                "map-place-29c42839376b7f34ec3cb5f5",                                       // 至冬宫
                "map-place-12cd26f068b3ffe9545019fd",                                       // 稻妻城
                "map-place-44d26a25c4cec73d2e873bb4",                                       // 秋分山东侧
                "map-place-2770eec8163ddfdbd5e0792c",                                       // 亡者狭廊
                "map-place-511a993208c6ab0ef647e852",                                       // 海屑镇
                "map-place-3bb13ea1521295bca9c9ba21",                                       // 舍身步道
                "map-place-c0266c1e8b705f7fa43be4d6",                                       // 清泉镇
                "map-place-1ce2cfc61611ab02ece64e4d",                                       // 饱饮之丘
                "map-place-21ebc190ccf81c01bf9f5455",                                       // 枫丹廷区
                "map-place-5372178c5cf07293a5aeaa79",                                       // 须弥城
                "map-place-9b8ce92149d16de14dee666e",                                       // 跋松顶
                "map-place-d6ab2fdd8eef8e5cba83f3c6",                                       // 下风蚀地
                "map-place-d04d213c6869051d4e1b2bb1",                                       // 无想刃狭间
                "map-place-af9e2c59bbb08b3985a94d3f",                                       // 浅濑神社
                "map-place-a4f6f342950826483829b664",                                       // 影向山
                "map-place-dd3fc6f79c1434de4c9e2356",                                       // 圣火竞技场
                "map-place-5c87c179762c412cc1419869",                                       // 悬练山
                "map-place-1cb26012e8de9b3693cc0786",                                       // 「回声之子」
                "map-place-fa4c05e677fc44d1d7ed623e",                                       // 水月池
                "map-place-ea49f6256ed8bcaa3f9e593a",                                       // 伏鳌谷
                "map-place-335333b25f0cca0943fb3f08",                                       // 伦波岛
                "map-place-7be7ccb6b3bc4b29c7f95244",                                       // 华光林
                "map-place-eff96c1b46949334168c0f89",                                       // 甘金岛
                "map-place-0848144f47ea5bae170c31b8",                                       // 菅名山
                "map-place-e2329082ba5f5833985c74cd",                                       // 曚云神社
                "map-place-46e10b3aa3124f9e70cb77d6",                                       // 果酒湖
                "map-place-950ba8ed6815324e2d0f2fd7",                                       // 涌流地
                "map-place-c21781a2f8480a81e07d3d34",                                       // 沙之眼
                "map-place-2ca9c8e182dc5b8b5d973966",                                       // 低语森林
                "map-place-1c54efc85954d16503230522",                                       // 荼诃之座
                "map-place-a7e88c87f595be9f7d2e8949",                                       // 九条阵屋
                "map-place-37cd8c2aa08c9cfb47350d89",                                       // 聚香海岸
                "map-place-237fc91652e4426efc48bc6d",                                       // 雪葬之都·旧宫
                "map-place-c22fb1a3e259b299d921b435",                                       // 巡猎者木屋
                "map-place-b9623bbe21e05d0fc6e50b8b",                                       // 蒙德城
                "map-place-c52d5242883494b1befe54ca",                                       // 浪浪湾
                "map-place-e420b64d8db4918b65d4da5d",                                       // 终夜长茔
                "map-place-b0029c09e85b28483bbfc327",                                       // 南天门
                "map-place-1f953be7b330b6436de2228b",                                       // 荼诃落谷
                "map-place-cef65e4ad273132d46de47eb",                                       // 新枫丹科学院
                "map-place-13613ed16a6cb7b2b9b65a99",                                       // 刃连岛
                "map-place-8cece5fc34ba4351e162c071",                                       // 阿陀河谷
                "map-place-65fb712ae0f48c1b926d6c68",                                       // 孤云阁
                "map-place-bd7f8385ffda04ffd7780b72",                                       // 风龙废墟
                "map-place-dc4660bbd1f0f62debbfba63",                                       // 空寂走廊
                "map-place-40aec66b8b4c324c7f6d1191",                                       // 星落湖
                "map-place-710fcb578282a3c71c3d30a1",                                       // 列柱沙原
                "map-place-9f729de6fbaee1837a189c51",                                       // 琼玑野
                "map-place-0725c7acd5f9db45a41def3c",                                       // 明蕴镇
                "map-place-50bcee9a5fb3e5ec8d67c09f",                                       // 刺梨岩
                "map-place-fb4f6f476a602bc859a7b53f",                                       // 荻花洲
                "map-place-72ed98b3321e842fd545595a",                                       // 卡布狄斯堡遗迹
                "map-place-67c3c059d2fd95527842540d",                                       // 巨人峡谷
                "map-place-b08448487ff0338eec9943b4",                                       // 避让之丘
                "map-place-be68ac130dcf6d48b512a892",                                       // 无郁稠林
                "map-place-2d0e699a51d42bd11c4a2600",                                       // 绯木村
                "map-place-b4ba20592df4d3d7514cb826",                                       // 苍晶区
                "map-place-bda53414e8a8aa0087106741",                                       // 鹤观
                "map-place-500e184a93de7417d8789d2a",                                       // 往昔的桓那兰那
                "map-place-19a7ecf0630f8834279cb5ce",                                       // 阿如村
                "map-place-6e523699ee59725fc5a44aea",                                       // 星荧洞窟
                "map-place-3fa6d165efa17eae96c63b83",                                       // 至冬堡
                "map-place-080ee2f183a3d3efdb6ff19f",                                       // 窃火者密岛
                "map-place-ca7530a464a6d303fccafa71",                                       // 悠悠集市
                "map-place-37362827324844bfc160c2f0",                                       // 觉王之殿
                "map-place-d4e249249c30fab474427b25",                                       // 刻拉蒂之眼
                "map-place-b7a3c520ac9578761be8f8df",                                       // 地面矿区
                "map-place-46389babfd66b1c7b870acc3",                                       // 浮羽之湾
                "map-place-0ec9e86c21791f21d49fd853",                                       // 惑饲滩
                "map-place-1edbc889c9ce9cbf72e54543",                                       // 坠星山谷
                "map-place-207dc88bdee236b9ddfdf2b5",                                       // 黎翡区
                "map-place-dc0afd1282763252ab527c8c",                                       // 奥藏山
                "map-place-fd5fef3f07417af93d97b0be",                                       // 鸣神大社
                "map-place-15ac11b81cba1a0511ebfac5",                                       // 秋分山西侧
                "map-place-a8e47df25687e02c8b11fc3e",                                       // 奥摩斯港
                "map-place-993dfc882ff923fb25548338",                                       // 琥牢山
                "map-place-17a5bf69bc42aff12815db04",                                       // 覆雪之路
                "map-place-2164bcd2309a324edc802a3c",                                       // 格鲁波夫
                "map-place-293edfce702f1a62265e287c",                                       // 绝云间
                "map-place-aca176c6e7d4cefe64129b28",                                       // 折胫谷
                "map-place-ec3bb4121e8ff6348042be18",                                       // 「清籁丸」
                "map-place-3e2b8fbdc0b5ea50e77d239b",                                       // 沉玉谷·上谷
                "map-place-930dd204653908fe6e7a63f4",                                       // 越石村
                "map-place-f90d27d09f1d6658861834b2",                                       // 赤望台
                "map-place-afe2c0d9fc7681bf7f7b97d5",                                       // 千壑沙地
                "map-place-ac250fe42e3f9a3d861c3887",                                       // 眠龙谷
                "map-place-1001dd3a15eda2e7df15e78c",                                       // 特辖地研究所
                "map-place-f69e25a08ccba145b5942f88",                                       // 桓那兰那
                "map-place-bb71078b321e825001fa1803",                                       // 啁哳之沙
                "map-place-a08e30d51aa5d49e08d94442",                                       // 轻策庄
                "map-place-245f7cefb05752b903516f36",                                       // 寒天之钉
                "map-place-dcec4476f13ca719a9e8aad0",                                       // 名椎滩
                "map-place-9d1c8e701505493f06e906b8",                                       // 绀田村
                "map-place-8f8106705d9b95069644289e",                                       // 雾灵渚
                "map-place-05ea6f8eed89eeaa380c0ad4",                                       // 清籁岛
                "map-place-e1f9ef65145adcf0b4ff538e",                                       // 白狐之野
                "map-place-9850df7464414aa530234dc5",                                       // 喀万驿
                "map-place-1287ab012a7551ed0abd267d",                                       // 白桦雪葬地
                "map-place-08cb804aeeafe0af567ff2d5",                                       // 天衡山
                "map-place-c682434abd1de04d938c46a8",                                       // 彩冰镇
                "map-place-97f59f8e8913f564ad3080a7",                                       // 科洛列夫茨基剧院
                "map-place-f8574f78877404a28a02b0ef",                                       // 上风蚀地
                "map-place-1fd8dc18884f3a991631e01c",                                       // 风起地
                "map-place-a0303eb4fb6f42ab587e13d4",                                       // 桓那兰那
                "map-place-dee52612a49fd0e7fe55ae61",                                       // 悠悠度假村
                "map-place-5c437002c8ac5e9172a7e880",                                       // 碧水原
                "map-place-edbb165438fa168c787a7c2c",                                       // 璃沙郊
                "map-place-eb068fe58143558f44a2d0ba",                                       // 二净甸
                "map-place-71d390b83cae14c3e6fb9c29",                                       // 沉玉谷·南陵
                "map-place-74b9f459d87f0e7c5506be41",                                       // 笈名海滨
                "map-place-cbb64a22a74186dc98e93695",                                       // 灵濛山
                "map-place-5abba52db9eefe275fc43fe4",                                       // 曙光车站
                "map-place-817310776823faaec58f621b",                                       // 永凝冻土
                "map-place-c5adabdac95852c30605f5aa",                                       // 遗珑埠
                "map-place-563f0f3872cfb79bbb3493a9",                                       // 铁穆山
                "map-place-09701bab4191350174ab8375",                                       // 鹰翔海滩
                "map-place-2597a0326beee59d4de5bab7",                                       // 丰饶绿洲
                "map-place-42795faa4525fe667b2d0409",                                       // 失落的苗圃
                "map-place-d8b465cdf03c9f27c49fa70d",                                       // 「花羽会」
                "map-place-c14c0f343848884e0cc1d7a5",                                       // 露景泉
                "map-place-9303107275060c421d4b40a8",                                       // 茉洁站
                "map-place-10d2223f0cfb5cebc6984c22",                                       // 那夏镇
                "map-place-bc36a0f79e214636347bbd50",                                       // 珉林
                "map-place-9842bd4c0e8f815543130acb",                                       // 天臂池
                "map-place-00a4637013d1e9e7f91016d6",                                       // 天遒谷
                "map-place-39ff7a7f748715265fa3c5d3",                                       // 海露港
                "map-place-627045af52eb9488780a49eb",                                       // 枫丹动能工程科学研究院区
                "map-place-d380e34034065e60fefbaeb3",                                       // 逐浪野
                "map-place-04fc591959b53edecd728272",                                       // 蛇骨矿洞
                "map-place-9d18e238c79162aa6ffdaa17",                                       // 石火坠陨处
                "map-place-c815c42ded6a30a730cb6464",                                       // 霜精的村落
                "map-place-a52337ff32909d049895953d",                                       // 踞石山
                "map-place-9428282e3d1be73bf527af6c",                                       // 庆云顶
                "map-place-376649f71b235d0f65d74604",                                       // 云来海
                "map-place-f4afd27f9a935f8677c2d641",                                       // 风车镇
                "map-place-4f8e4f61df1fcb33a3c73703",                                       // 丹砂崖
                "map-place-a2ccc3f0d576c303e61b9e23",                                       // 星砂滩
                "map-place-324047ac0b723e5fc53a6998",                                       // 藤兜砦
                "map-place-d56e96a8a73473ab7200a124",                                       // 蛇神之首
                "map-place-ec1be3b3f4a114a8af529fdd",                                       // 凝露镇
                "map-place-bf9875c8107d7c1c4f924c93",                                       // 凯雷丝之翼
                "map-place-e610f50b5dd4e3fdf893f4bd",                                       // 石门
                "map-place-cd71bc2e7264da651e13c309",                                       // 神里屋敷
                "map-place-a04c9cb457d0ef3854a2e9f2",                                       // 道成林
                "map-place-cc11cfbf5bc15b5baa47147b",                                       // 来歆山
                "map-place-8a9286ea4ee9c99e5324c67f",                                       // 渌华池
                "map-place-a7e795d2f7b80e3a6fbb901f",                                       // 希汐岛
                "map-place-e8c425ed44d0afa60a22ce5e",                                       // 硫晶支脉
                "map-place-066a465e45d561a2400f0eb2",                                       // 护世森
                "map-place-077b1980fc52615602c1de48",                                       // 优兰尼娅湖
                "map-place-3d994d5fe8acf8e19f5bfed4",                                       // 香醉坡
                "map-place-1096f25f277b043935323b49",                                       // 无妄坡
                "map-place-577489dd2882da6a37b84b03",                                       // 疗养院旧址
                "map-place-729d872a808a2d32e3b1ccc0",                                       // 列车总站
                "map-place-96631799eba11641b97f8bae",                                       // 晨曦酒庄
                "map-place-23604083ef6cf16263f33b56",                                       // 鸣神岛
                "map-place-83b240c9ee53efcca3ecfd79",                                       // 甘露花海
                "map-place-3949447f568369a0d6b11a85",                                       // 白淞镇
                "map-place-29f6e5de2870f7c03fa16227",                                       // 西风戍垒
                "map-place-f6dfc408b0ddfe9ab0fda3c1",                                       // 翘英庄
                "map-place-92744148114cb1640bac5446",                                       // 明冠峡
                "map-place-428ac4837cf85162c15dbb33",                                       // 琉璃峰
                "map-place-3a31bd5b62d3ed0da70115f8",                                       // 「流泉之众」
                "map-place-5baa3e69d515dcb843cd4a77",                                       // 谒颂幽境
                "map-place-f642642a3b61e7cffa89315c",                                       // 无明砦
                "map-place-039b48fb5bcd61ebd7c8e0c1",                                       // 降诸魔山
                "map-place-451fc53ee64a8e12686603e0",                                       // 灵矩关
                "map-place-accab9b6a6f70c7710302c2a",                                       // 古茶树坡
                "map-place-c9c224664ce16d52035b536c",                                       // 赫斯珀利德斯之馆
                "map-place-fd7e7dffa7b1d7559b2fb648",                                       // 天云峠
                "map-place-4b1b8a1382f07243b5689ff6",                                       // 祖遗庙宇
                "map-place-d43bccdbdcb9aed794e2da84",                                       // 古兽冰原
                "map-place-698e474974300b6033a66b3a",                                       // 八酝岛
                "map-place-367d69507dbaf52bcc88f107",                                       // 苦壑崖
                "map-place-1b11ad5092f15f609d8bac0d",                                       // 白露区
                "map-place-20b99f3eb06cef4893b7c62e",                                       // 欧庇克莱歌剧院
                "map-place-5fef5bdb079c89bb2b0a1a14",                                       // 知比山
                "map-place-92a9c493fb92efbe27b75c91",                                       // 隆崛坡
                "map-place-06af5670532e6c76971f7bbe",                                       // 达达乌帕谷
                "map-place-f466fc4c871adc7ead6ad2ca",                                       // 荼泥黑渊
                "map-place-fff70901a5e6bb95547293c0",                                       // 叮铃哐啷蛋卷工坊
                "map-place-043b9148f15e510548d54e95",                                       // 神无冢
                "map-place-6fe5fe3f3ffdc7268b563ae6",                                       // 月矩力试验设计局
                "map-place-ec17cbb121ec0ee86fc8137d",                                       // 禅那园
                "map-place-8fd9b82a8fc77a802827ef7c",                                       // 白冕宫
                "map-place-13aa3e47d0c0abf7bdf7273d",                                       // 巨渊之口
                "map-place-6f015e0e3bcf771737b8448a",                                       // 帕哈岛
                "map-place-02844808cb126188aa1cb545",                                       // 柔灯港
                "map-place-a0a4efb1e58ef850fdc75c77",                                       // 柴薪之丘
                "map-place-1a75586c827cfa79f9543ddd",                                       // 望舒客栈
                "map-place-e7532a143299f4256a88554d",                                       // 悲悼的圣所
                "map-place-c418789a62cd976e10e91c8b",                                       // 坚岩隘谷
                "map-place-cc1f42da4686ce6bd7c4b80e",                                       // 湖中垂柳
                "map-place-69d3c5ff0bc9cfffc7f66044",                                       // 望风角
                "map-place-5d2a64aa63db5cae4c00e8fc",                                       // 安瓦蒂尼尔湖
                "map-place-09d49ff0c84a3d84bc567198",                                       // 银月之庭
                "map-place-3fe12cacb57e3e7828ca5e23",                                       // 化城郭
                "map-place-6b7d31ea62b2c552ed829723",                                       // 神弃殿阁
                "map-place-ebac84c614519ecc2224181e",                                       // 活力之家
                "map-place-880d77fede80392f5aee4b52",                                       // 彩彩崖
                "map-place-cc50db04f3cc8e6bd9a6eb56",                                       // 风息山
                "map-place-424467dc5b12ca2daecbbdf1",                                       // 芒索斯山东麓
                "map-place-4e9313f3ad41e2f1fdd94bdd",                                       // 蓝珀湖
                "map-place-3eada99ead8544c96f0bef6a",                                       // 愚妄行宫
                "map-place-8402e930a87fa35241151069",                                       // 荒石苍漠
                "map-place-21e55b8d90cbfd119078bb10",                                       // 铄石之丘
                "map-place-7f1ad648caff3bb522de56c3",                                       // 镔铁沙丘
                "map-place-661217430cce0b22cd11f3df",                                       // 望崖营壁
                "map-place-7adfaeca82e60cbee6d795ce",                                       // 虚海望
                "map-place-a5090817bea0abc627857c50",                                       // 茂知祭场
                "map-place-15ebf3e9cdfee8050cc07a13",                                       // 噩影泽地
                "map-place-113ece02ddcb5d28bb5d7124",                                       // 孑遗的留迹
                "map-place-b2f5c5328bdb2d871874b39e",                                       // 摘星崖
                "map-place-3e33c517de130e5569e293b4",                                       // 沐光之台
                "map-place-201378f49a68f3d876ad7e3e",                                       // 明冠山地
                "map-place-e95885faf0fdcaae282139a6",                                       // 风啸山坡
                "map-place-c46c097d3b978e9a265b3592",                                       // 离岛
                "map-place-d73c0a80272f41c2e6ff3772",                                       // 归离原
                "map-place-96db784c79e46f147246ff41",                                       // 镜璧山
                "map-place-09e92cff9212a65ac23ec5d3",                                       // 誓言岬
                "map-place-1f0b2762bac915dd8cd11c19",                                       // 汐歌洞窟
                "map-place-88bb2e2c25ae7b9832506f98",                                       // 赤璋城垣
                "map-place-f122ba93ba842cd4232a7496",                                       // 枫丹廷
                "map-place-22140000155e3ba56307beee",                                       // 离渡谷
                "map-place-8c8547ce8df3de0aefd1f173",                                       // 锋刃林泽
                "map-place-5878d7f49acd50b286d505f1",                                       // 佩特莉可镇
                "map-place-f7d76a044e8b36e1f3777c5f",                                       // 马斯克礁
                "map-place-06fcfa40daf164ff1fdd7d87",                                       // 翠玦坡
                "map-place-bbbdef222874919f9b1e552e",                                       // 杜南纳前进站
                "map-place-bfac6bb4de7363d0c0471188",                                       // 阻勒隘
                "map-place-f173c4f299d21b7107add8d2",                                       // 塔尼特露营地
                "map-place-bc331675e0e70451365e6a4a",                                       // 谒圣山峡
                "map-place-2f53fc2e04817646524cabf0",                                       // 天工峡
                "map-place-ff10a8c45ef386b53b1a3873",                                       // 「五绿洲」的孑遗
                "map-place-5db5d4a49ac579f51cf28d79",                                       // 诺思托伊区
                "map-place-d30bd9884929698abc9c59a5",                                       // 浮罗囿
                "map-place-b1c5a2e100cb2e35ecf5c705",                                       // 水天丛林
                "map-place-2ae4363f4a73aaaf1a70de15",                                       // 荆夫港
                "map-place-d5f3d2d67625ace12dfae37f",                                       // 苔骨荒原
                "map-place-ffb6db10f7f17a9530afc11b",                                       // 青墟浦
                "map-place-10aeab5351f08c58646a03d2",                                       // 彩石顶
                "map-place-0b07f05f5a7811bd511deb66",                                       // 善见地
                "map-place-2777f2bb4432eceecdbc1d95",                                       // 望泷村
                "map-place-fa939ce15d37722ea297a086",                                       // 「沃陆之邦」
                "map-place-f2752d7a72dc28f4d0181fef",                                       // 幽林雾道
                "map-place-6797c810210dfebdfe44db1e",                                       // 焰羽谷
                "map-place-8bde63e9434909b9d28a3fe7",                                       // 宝玦口
                "map-place-bc3e0fd03a6934312e2ade1d",                                       // 赤王陵
                "map-place-d085a02f3cd6f40547e2e4b7",                                       // 莫尔泰区
                "map-place-5b3294b9d03ade70d93d7e67",                                       // 药蝶谷
                "map-place-b10ad10ff0b2f9f4c29f7215",                                       // 达马山
                "map-place-8e3fa00fc59a79b641e42f7b",                                       // 奥奇卡纳塔
                "map-place-3e7d9d7775b72e65e15c374d",                                       // 瑶光滩
                "map-place-8d0a01e641971d672fd3be19",                                       // 望风山地
                "map-place-36e44ab57c559bb903df4f59",                                       // 伊黎耶林区
                "map-place-3d49c88b577e2c64424c7f04",                                       // 采樵谷
                "map-place-d611b063128b2797c86f05ee",                                       // 厄里那斯
                "map-place-a65027564b55b8d4e1f2abbc",                                       // 呼呼丘
                "map-place-1f1a0a33ceb50a60568dd421",                                       // 卡萨扎莱宫
                "map-place-b612de8cb17bbeffa74835a4",                                       // 镇守之森
                "map-place-93724dce4948c3ae7bf9438c",                                       // 奔狼领
                "map-place-1bc79081384f6783fa5f99d3",                                       // 烟硌山峰
                "map-place-9979055d667b6b29b8ce6872",                                       // 中央实验室遗址
                "map-place-edc32e3425094f30fd738f6a",                                       // 霜殛寒峰
                "map-place-e29dba6507a7b0a0429d2911",                                       // 龙脊雪山
                "map-place-866b18463857c2b4291f0020",                                       // 逢岳之野
                "map-place-d6ab8611a16fdb906a36b623",                                       // 「三运河之地」
                "map-place-58a93c143d803721b0071d28",                                       // 「悬木人」
                "map-place-b826cf668fa90f5d3a0e9962",                                       // 拜达港
                "map-place-9f9adf464ab532117155df8f",                                       // 皮拉米达城
                "map-place-0f76cd6938988e552ec2f6c2",                                       // 遁玉陵
                "map-place-a39b4378091daeaed8243dbb",                                       // 溶水域
                "map-place-e8fe525202276a3867fb9793",                                       // 「烟谜主」
                "map-place-cf77f9d73743c1d262ffd05c",                                       // 秘仪圣殿
                "map-place-9577a969541325df0af169c1",                                       // 踏鞴砂
                "map-place-fa5e0c8d5786427dc6fa719e",                                       // 雪葬之都·近郊
                "map-place-58dda38e3fc6c1656dcf3f37",                                       // 苍风高地
                "map-place-05ad38248a2a2e3d09db7528",                                       // 千来神祠
                "map-place-2f32e20f6418669b6fc8a251",                                       // 千风神殿
                "map-place-d1a80b69e6ce132b9717e16e",                                       // 璃月港
                "map-place-dee61044f1533f33018f9516",                                       // 厄布拉神柱
                "map-place-2e0fc1ee75697f300156b83f",                                       // 地中之盐
                "map-place-bf03f50eab8ed9f5a84bc8d1",                                       // 霜月之坊
                "map-place-bbc355f0fb300430d80a5e80",                                       // 海祇岛
                "map-place-dafb750f93c0cfb274d0940e",                                       // 安饶之野
                "map-place-6a5757d37b42add6ac5ff6da",                                       // 万火之瓯
                "map-place-9ab48667ef5e795ec57787f4",                                       // 杜南纳深坑
                // 7.2 · 新基捷城与如翼之峰
                "map-place-920d4fea8040b7ae740d67f7",                                      // 雪桦车站
                "map-place-49a5838d1ca48df0098589ec",                                      // 「大枢纽」
                "map-place-15d86d15fa0920399074b936",                                      // 皇家轨道运输局
                "map-place-680ec7671f27d9754177b423",                                      // 新基捷城市区
                "map-place-a9ed44859abae83d31155873",                                      // 新基捷城市区
                "map-place-eb4fd44ad229a17d0754e1e7",                                      // 新基捷城市区
                "map-place-226c028b6dec7d14414d49c0",                                      // 晶树溶洞
                "map-place-529dc22534ee231b2d4d7ad7",                                      // 晶树溶洞
                "map-place-eaca31b45bf09be3b002885e",                                      // 贝洛沃迪港
                "map-place-7a390ea316719879c9c23bda",                                      // 克什尼克矿区
                "map-place-a9b9347c9f1dbabf0da50fd4",                                      // 特普洛绿洲
                "map-place-d51032dfd2505ae768a85da8",                                      // 慈皑圣原
                "map-place-6c51b07d5a4586929b04ec66",                                      // 星贯长峡
                "map-place-809d4d56fcc780b8e7b38b10",                                      // 旧基捷城
                "map-place-52b885a805d908019c03197a",                                      // 古鳞者空窟
                "map-place-a43b32ece489b56b8128f8de",                                      // 古鳞者空窟
                "map-place-4961adbe5901e3bd9831d002",                                      // 冰映之镜宫
                "map-place-a8bd04213ef5673aca55d468",                                      // 冰映之镜宫
                "map-place-c042073da31b3759c092834f",                                      // 新基捷城
                "map-place-e0bf2def09146c8a9b0a0ae1",                                      // 如翼之峰
                // #endregion surfaceLabels
            ],
            "places": [
                // #region places:cross-scene-entries 跨场景入口
                "cross-scene-entry-1", // 层岩巨渊·地下矿区
                "cross-scene-entry-2", // 渊下宫
                "cross-scene-entry-3", // 旧日之海
                "cross-scene-entry-4", // 远古圣山
                "cross-scene-entry-5", // 空之神殿
                "cross-scene-entry-6", // 霜月
                // #endregion places:cross-scene-entries

                // #region places:world-area-10600 风息山
                "point-3-1865",                                                             // 传送锚点
                "point-3-1885",                                                             // 七天神像-风
                "point-3-1922",                                                             // 传送锚点
                "point-3-1923",                                                             // 传送锚点
                "point-3-1924",                                                             // 传送锚点
                "point-3-1925",                                                             // 传送锚点
                "point-3-1959",                                                             // 传送锚点
                "point-3-2003",                                                             // 山风的荆冕
                "point-3-2009",                                                             // 传送锚点
                "point-3-2033",                                                             // 传送锚点
                "point-3-2034",                                                             // 传送锚点
                "point-3-2051",                                                             // 传送锚点
                "point-3-2052",                                                             // 传送锚点
                // #endregion places:world-area-10600

                // #region places:world-area-1100 坠星山谷
                "point-3-1",                                                                // 北风之狼的庙宇
                "point-3-10",                                                               // 传送锚点
                // "point-3-1058",                                                             // 未提供名称
                "point-3-11",                                                               // 传送锚点
                // "point-3-1160",                                                             // 未提供名称
                "point-3-12",                                                               // 传送锚点
                "point-3-1218",                                                             // 秘境入口
                "point-3-122",                                                              // 传送锚点
                "point-3-1452",                                                             // 千音雅集·乐器试用
                // "point-3-1797",                                                             // 秘境入口
                // "point-3-1798",                                                             // 秘境入口
                "point-3-20",                                                               // 西风之鹰的庙宇
                "point-3-201",                                                              // 炼金
                "point-3-207",                                                              // 「西风骑士团」后勤
                "point-3-216",                                                              // 莫娜
                // "point-3-268",                                                              // 风花节
                "point-3-391",                                                              // 蒙德钓鱼协会
                "point-3-48",                                                               // 仲夏庭园
                // "point-3-511",                                                              // 未提供名称
                "point-3-54",                                                               // 西风骑士团
                "point-3-55",                                                               // 西风大教堂
                "point-3-56",                                                               // 天使的馈赠
                // "point-3-578",                                                              // 未提供名称
                "point-3-59",                                                               // 传送锚点
                "point-3-6",                                                                // 传送锚点
                "point-3-60",                                                               // 传送锚点
                "point-3-62",                                                               // 猎鹿人
                "point-3-64",                                                               // 荣光之风
                "point-3-648",                                                              // 猫尾酒馆
                "point-3-65",                                                               // 铁匠铺
                "point-3-7",                                                                // 七天神像-风
                // "point-3-736",                                                              // 未提供名称
                // "point-3-773",                                                              // 未提供名称
                // "point-3-791",                                                              // 未提供名称
                // "point-3-792",                                                              // 未提供名称
                // "point-3-793",                                                              // 未提供名称
                "point-3-8",                                                                // 传送锚点
                // "point-3-916",                                                              // 未提供名称
                // "point-3-917",                                                              // 未提供名称
                // "point-3-936",                                                              // 未提供名称
                // "point-3-937",                                                              // 未提供名称
                "point-3-98",                                                               // 冒险家协会
                // #endregion places:world-area-1100

                // #region places:world-area-1200 风啸山坡
                "point-3-13",                                                               // 传送锚点
                "point-3-14",                                                               // 传送锚点
                "point-3-1576",                                                             // 待解「弈局」
                "point-3-22",                                                               // 南风之狮的庙宇
                "point-3-4",                                                                // 七天神像-风
                "point-3-40",                                                               // 鹰之门
                "point-3-45",                                                               // 深境螺旋
                // "point-3-580",                                                              // 未提供名称
                // #endregion places:world-area-1200

                // #region places:world-area-1300 苍风高地
                "point-3-15",                                                               // 传送锚点
                // "point-3-1809",                                                             // 秘境入口
                // "point-3-1998",                                                             // 进入房间
                "point-3-209",                                                              // 传送锚点
                "point-3-3",                                                                // 七天神像-风
                "point-3-42",                                                               // 铭记之谷
                "point-3-44",                                                               // 忘却之峡
                "point-3-5",                                                                // 传送锚点
                "point-3-50",                                                               // 塞西莉亚苗圃
                "point-3-57",                                                               // 传送锚点
                "point-3-58",                                                               // 传送锚点
                "point-3-61",                                                               // 传送锚点
                // "point-3-686",                                                              // 未提供名称
                // "point-3-687",                                                              // 未提供名称
                // "point-3-688",                                                              // 未提供名称
                // "point-3-694",                                                              // 未提供名称
                // "point-3-695",                                                              // 未提供名称
                // "point-3-696",                                                              // 未提供名称
                // #endregion places:world-area-1300

                // #region places:world-area-1400 明冠山地
                "point-3-1884",                                                             // 传送锚点
                "point-3-29",                                                               // 七天神像-风
                "point-3-33",                                                               // 传送锚点
                "point-3-34",                                                               // 传送锚点
                "point-3-35",                                                               // 传送锚点
                "point-3-36",                                                               // 传送锚点
                "point-3-37",                                                               // 传送锚点
                "point-3-38",                                                               // 深入风龙废墟
                "point-3-69",                                                               // 传送锚点
                // #endregion places:world-area-1400

                // #region places:world-area-1500 龙脊雪山
                // "point-3-1721",                                                             // 秘境入口
                "point-3-204",                                                              // 七天神像-风
                "point-3-205",                                                              // 传送锚点
                "point-3-206",                                                              // 传送锚点
                "point-3-208",                                                              // 传送锚点
                "point-3-210",                                                              // 传送锚点
                "point-3-211",                                                              // 传送锚点
                // "point-3-2112",                                                             // 秘境入口
                "point-3-212",                                                              // 传送锚点
                "point-3-213",                                                              // 传送锚点
                "point-3-214",                                                              // 传送锚点
                "point-3-221",                                                              // 芬德尼尔之顶
                "point-3-222",                                                              // 传送锚点
                "point-3-225",                                                              // 传送锚点
                "point-3-226",                                                              // 忍冬之树
                "point-3-228",                                                              // 传送锚点
                // #endregion places:world-area-1500

                // #region places:world-area-21001 沉玉谷·上谷
                "point-3-1008",                                                             // 传送锚点
                "point-3-1144",                                                             // 传送锚点
                "point-3-1148",                                                             // 传送锚点
                "point-3-1155",                                                             // 传送锚点
                "point-3-1158",                                                             // 传送锚点
                "point-3-1205",                                                             // 春茗茶坊
                "point-3-1206",                                                             // 传送锚点
                // "point-3-2188",                                                             // 开始施术
                // "point-3-2189",                                                             // 开始施术
                "point-3-947",                                                              // 七天神像-岩
                "point-3-949",                                                              // 传送锚点
                "point-3-950",                                                              // 传送锚点
                "point-3-951",                                                              // 传送锚点
                "point-3-952",                                                              // 传送锚点
                "point-3-953",                                                              // 传送锚点
                "point-3-961",                                                              // 传送锚点
                "point-3-962",                                                              // 传送锚点
                "point-3-963",                                                              // 传送锚点
                "point-3-965",                                                              // 传送锚点
                // #endregion places:world-area-21001

                // #region places:world-area-21101 沉玉谷·南陵
                "point-3-1002",                                                             // 传送锚点
                "point-3-1011",                                                             // 传送锚点
                "point-3-1136",                                                             // 传送锚点
                "point-3-1149",                                                             // 锦落庭·祀珑
                "point-3-1200",                                                             // 传送锚点
                "point-3-1201",                                                             // 传送锚点
                // "point-3-2190",                                                             // 开始施术
                "point-3-948",                                                              // 七天神像-岩
                "point-3-954",                                                              // 传送锚点
                "point-3-955",                                                              // 传送锚点
                "point-3-956",                                                              // 传送锚点
                "point-3-957",                                                              // 传送锚点
                "point-3-958",                                                              // 传送锚点
                "point-3-964",                                                              // 传送锚点
                // #endregion places:world-area-21101

                // #region places:world-area-21201 来歆山
                "point-3-1204",                                                             // 七天神像-岩
                "point-3-959",                                                              // 传送锚点
                "point-3-960",                                                              // 传送锚点
                "point-3-966",                                                              // 传送锚点
                // #endregion places:world-area-21201

                // #region places:world-area-2200 层岩巨渊
                // "point-3-1630",                                                             // 进入
                "point-3-438",                                                              // 传送锚点
                "point-3-442",                                                              // 七天神像-岩
                "point-3-443",                                                              // 传送锚点
                "point-3-444",                                                              // 传送锚点
                "point-3-445",                                                              // 传送锚点
                "point-3-446",                                                              // 传送锚点
                "point-3-516",                                                              // 岩中幽谷
                "point-3-676",                                                              // 传送锚点
                // #endregion places:world-area-2200

                // #region places:world-area-2500 碧水原
                "point-3-100",                                                              // 传送锚点
                "point-3-107",                                                              // 无妄引咎密宫
                "point-3-116",                                                              // 传送锚点
                "point-3-153",                                                              // 传送锚点
                "point-3-154",                                                              // 传送锚点
                "point-3-162",                                                              // 传送锚点
                // "point-3-1766",                                                             // 秘境入口
                "point-3-180",                                                              // 传送锚点
                // "point-3-2124",                                                             // 开始驱除邪祟
                // "point-3-2126",                                                             // 驱使藤人
                // "point-3-227",                                                              // 未提供名称
                "point-3-282",                                                              // 山脊守望
                // "point-3-286",                                                              // 「导能原盘」胡塞尼
                // "point-3-412",                                                              // 未提供名称
                // "point-3-428",                                                              // 「导能原盘」胡塞尼
                "point-3-72",                                                               // 七天神像-岩
                "point-3-76",                                                               // 传送锚点
                "point-3-79",                                                               // 传送锚点
                "point-3-99",                                                               // 传送锚点
                // #endregion places:world-area-2500

                // #region places:world-area-2600 珉林
                "point-3-121",                                                              // 传送锚点
                "point-3-131",                                                              // 太山府
                "point-3-139",                                                              // 华池岩岫
                "point-3-152",                                                              // 传送锚点
                "point-3-197",                                                              // 传送锚点
                "point-3-200",                                                              // 传送锚点
                "point-3-271",                                                              // 「伏龙树」之底
                // "point-3-415",                                                              // 未提供名称
                "point-3-74",                                                               // 七天神像-岩
                "point-3-77",                                                               // 传送锚点
                "point-3-78",                                                               // 传送锚点
                "point-3-84",                                                               // 传送锚点
                "point-3-85",                                                               // 传送锚点
                "point-3-86",                                                               // 传送锚点
                "point-3-87",                                                               // 传送锚点
                "point-3-95",                                                               // 传送锚点
                "point-3-96",                                                               // 传送锚点
                "point-3-97",                                                               // 传送锚点
                // #endregion places:world-area-2600

                // #region places:world-area-2700 云来海
                "point-3-127",                                                              // 传送锚点
                "point-3-128",                                                              // 传送锚点
                "point-3-137",                                                              // 孤云凌霄之处
                // "point-3-151",                                                              // 海灯节
                "point-3-155",                                                              // 传送锚点
                "point-3-156",                                                              // 传送锚点
                "point-3-157",                                                              // 铁匠铺
                "point-3-158",                                                              // 冒险家协会
                "point-3-159",                                                              // 万民堂
                "point-3-161",                                                              // 明星斋
                "point-3-167",                                                              // 传送锚点
                "point-3-168",                                                              // 传送锚点
                "point-3-170",                                                              // 炼金
                "point-3-215",                                                              // 「璃月总务司」干事
                "point-3-218",                                                              // 进入「黄金屋」
                // "point-3-2195",                                                             // 秘境入口
                "point-3-231",                                                              // 恨繁囿兮作土…
                // "point-3-238",                                                              // 未提供名称
                // "point-3-259",                                                              // 「机关棋谭·代理人」驹形
                // "point-3-388",                                                              // 琳阳
                "point-3-400",                                                              // 璃月钓鱼协会
                // "point-3-413",                                                              // 未提供名称
                // "point-3-414",                                                              // 未提供名称
                "point-3-434",                                                              // 「玩具摊」
                "point-3-439",                                                              // 南十字·死兆星
                // "point-3-467",                                                              // 灯中妙影
                "point-3-468",                                                              // 群玉阁
                "point-3-73",                                                               // 七天神像-岩
                // "point-3-737",                                                              // 未提供名称
                // "point-3-768",                                                              // 未提供名称
                // "point-3-769",                                                              // 未提供名称
                "point-3-91",                                                               // 传送锚点
                // "point-3-918",                                                              // 未提供名称
                "point-3-93",                                                               // 传送锚点
                // "point-3-938",                                                              // 未提供名称
                // "point-3-939",                                                              // 未提供名称
                // #endregion places:world-area-2700

                // #region places:world-area-2800 璃沙郊
                "point-3-103",                                                              // 传送锚点
                "point-3-104",                                                              // 传送锚点
                "point-3-105",                                                              // 传送锚点
                "point-3-146",                                                              // 曲径通幽之处
                "point-3-166",                                                              // 传送锚点
                "point-3-75",                                                               // 七天神像-岩
                // #endregion places:world-area-2800

                // #region places:world-area-2900 琼玑野
                "point-3-114",                                                              // 传送锚点
                "point-3-117",                                                              // 华清归藏密宫
                "point-3-133",                                                              // 墟散人离之处
                "point-3-135",                                                              // 震雷连山密宫
                "point-3-1628",                                                             // 「幽境危战」
                "point-3-165",                                                              // 传送锚点
                "point-3-181",                                                              // 传送锚点
                "point-3-182",                                                              // 七天神像-岩
                "point-3-81",                                                               // 传送锚点
                "point-3-82",                                                               // 传送锚点
                "point-3-92",                                                               // 传送锚点
                // #endregion places:world-area-2900

                // #region places:world-area-3100 鸣神岛
                "point-3-1482",                                                             // 秋沙钱汤
                "point-3-234",                                                              // 七天神像-雷
                "point-3-241",                                                              // 传送锚点
                "point-3-242",                                                              // 传送锚点
                "point-3-244",                                                              // 传送锚点
                "point-3-245",                                                              // 传送锚点
                "point-3-246",                                                              // 传送锚点
                "point-3-296",                                                              // 传送锚点
                "point-3-298",                                                              // 传送锚点
                "point-3-301",                                                              // 传送锚点
                "point-3-302",                                                              // 传送锚点
                "point-3-304",                                                              // 传送锚点
                "point-3-305",                                                              // 传送锚点
                "point-3-306",                                                              // 传送锚点
                "point-3-331",                                                              // 传送锚点
                "point-3-341",                                                              // 鸣神大社·神樱
                "point-3-342",                                                              // 炼金
                "point-3-343",                                                              // 「社奉行」吏僚
                // "point-3-344",                                                              // 「机关棋谭·代理人」驹形
                "point-3-350",                                                              // 千门虚舟
                // "point-3-354",                                                              // 筑机战阵
                "point-3-368",                                                              // 砂流之庭
                "point-3-370",                                                              // 神里屋敷
                "point-3-371",                                                              // 天目锻冶屋
                "point-3-372",                                                              // 志村屋
                "point-3-373",                                                              // 冒险家协会
                "point-3-374",                                                              // 根付之源
                "point-3-375",                                                              // 木漏茶室
                "point-3-396",                                                              // 鸣神岛·天守
                "point-3-401",                                                              // 稻妻钓鱼协会
                "point-3-408",                                                              // 「梦里生花」·咲耶
                // "point-3-409",                                                              // 未提供名称
                // "point-3-410",                                                              // 未提供名称
                "point-3-429",                                                              // 「设计师」若紫
                "point-3-503",                                                              // 梦想乐土之殁
                // "point-3-563",                                                              // 未提供名称
                // "point-3-564",                                                              // 未提供名称
                // "point-3-565",                                                              // 未提供名称
                // "point-3-566",                                                              // 未提供名称
                "point-3-570",                                                              // 荒泷豪鼓祭
                // "point-3-574",                                                              // 未提供名称
                // "point-3-757",                                                              // 未提供名称
                // "point-3-760",                                                              // 未提供名称
                // "point-3-919",                                                              // 未提供名称
                // "point-3-940",                                                              // 未提供名称
                // "point-3-941",                                                              // 未提供名称
                // #endregion places:world-area-3100

                // #region places:world-area-3200 神无冢
                "point-3-235",                                                              // 七天神像-雷
                "point-3-247",                                                              // 传送锚点
                "point-3-248",                                                              // 传送锚点
                "point-3-249",                                                              // 传送锚点
                "point-3-250",                                                              // 传送锚点
                "point-3-251",                                                              // 传送锚点
                "point-3-254",                                                              // 传送锚点
                "point-3-307",                                                              // 传送锚点
                "point-3-308",                                                              // 借景之馆
                "point-3-310",                                                              // 菫色之庭
                // #endregion places:world-area-3200

                // #region places:world-area-3300 八酝岛
                "point-3-236",                                                              // 七天神像-雷
                "point-3-252",                                                              // 传送锚点
                "point-3-253",                                                              // 传送锚点
                "point-3-255",                                                              // 传送锚点
                "point-3-256",                                                              // 传送锚点
                "point-3-257",                                                              // 传送锚点
                "point-3-258",                                                              // 传送锚点
                "point-3-359",                                                              // 阵代屋敷
                "point-3-361",                                                              // 椛染之庭
                // #endregion places:world-area-3300

                // #region places:world-area-3400 清籁岛
                "point-3-293",                                                              // 七天神像-雷
                "point-3-324",                                                              // 传送锚点
                "point-3-325",                                                              // 传送锚点
                "point-3-326",                                                              // 传送锚点
                "point-3-327",                                                              // 传送锚点
                "point-3-328",                                                              // 传送锚点
                "point-3-329",                                                              // 传送锚点
                "point-3-330",                                                              // 传送锚点
                "point-3-365",                                                              // 传送锚点
                "point-3-366",                                                              // 传送锚点
                "point-3-433",                                                              // 沉眠之庭
                // #endregion places:world-area-3400

                // #region places:world-area-3500 海祇岛
                "point-3-318",                                                              // 七天神像-雷
                "point-3-319",                                                              // 传送锚点
                "point-3-320",                                                              // 传送锚点
                "point-3-321",                                                              // 传送锚点
                "point-3-322",                                                              // 传送锚点
                "point-3-332",                                                              // 传送锚点
                "point-3-351",                                                              // 池中宅邸
                // "point-3-411",                                                              // 未提供名称
                // #endregion places:world-area-3500

                // #region places:world-area-3600 鹤观
                "point-3-316",                                                              // 七天神像-雷
                "point-3-380",                                                              // 传送锚点
                "point-3-381",                                                              // 传送锚点
                "point-3-382",                                                              // 传送锚点
                "point-3-383",                                                              // 传送锚点
                "point-3-384",                                                              // 传送锚点
                "point-3-424",                                                              // 茂知之壳
                "point-3-432",                                                              // 传送锚点
                "point-3-435",                                                              // 传送锚点
                // #endregion places:world-area-3600

                // #region places:world-area-4000 桓那兰那
                "point-3-464",                                                              // 七天神像-草
                "point-3-489",                                                              // 传送锚点
                "point-3-650",                                                              // 梦之树
                // #endregion places:world-area-4000

                // #region places:world-area-4100 护世森
                "point-3-1240",                                                             // 传送锚点
                "point-3-2053",                                                             // 万有涅槃缚境
                "point-3-462",                                                              // 七天神像-草
                "point-3-483",                                                              // 传送锚点
                "point-3-484",                                                              // 传送锚点
                "point-3-485",                                                              // 传送锚点
                "point-3-505",                                                              // 昏识塔
                "point-3-587",                                                              // 传送锚点
                "point-3-605",                                                              // 传送锚点
                "point-3-606",                                                              // 传送锚点
                "point-3-618",                                                              // 伞盖的荫蔽
                "point-3-665",                                                              // 传送锚点
                // #endregion places:world-area-4100

                // #region places:world-area-41000 荒石苍漠
                "point-3-744",                                                              // 七天神像-草
                "point-3-745",                                                              // 传送锚点
                "point-3-746",                                                              // 传送锚点
                "point-3-747",                                                              // 传送锚点
                "point-3-748",                                                              // 传送锚点
                "point-3-750",                                                              // 传送锚点
                "point-3-767",                                                              // 传送锚点
                "point-3-797",                                                              // 传送锚点
                "point-3-803",                                                              // 熔铁的孤塞
                "point-3-887",                                                              // 传送锚点
                // #endregion places:world-area-41000

                // #region places:world-area-41100 浮罗囿
                "point-3-1021",                                                             // 传送锚点
                "point-3-749",                                                              // 传送锚点
                "point-3-751",                                                              // 传送锚点
                "point-3-752",                                                              // 传送锚点
                "point-3-753",                                                              // 传送锚点
                "point-3-754",                                                              // 传送锚点
                "point-3-764",                                                              // 传送锚点
                "point-3-798",                                                              // 传送锚点
                "point-3-805",                                                              // 净罪之井
                "point-3-807",                                                              // 地中的香海
                "point-3-809",                                                              // 花海·甘露池
                "point-3-811",                                                              // 七天神像-草
                "point-3-855",                                                              // 传送锚点
                "point-3-912",                                                              // 传送锚点
                // #endregion places:world-area-41100

                // #region places:world-area-4200 阿陀河谷
                "point-3-463",                                                              // 七天神像-草
                "point-3-497",                                                              // 传送锚点
                "point-3-499",                                                              // 传送锚点
                "point-3-500",                                                              // 传送锚点
                "point-3-501",                                                              // 传送锚点
                "point-3-502",                                                              // 传送锚点
                "point-3-517",                                                              // 传送锚点
                "point-3-518",                                                              // 传送锚点
                "point-3-519",                                                              // 传送锚点
                "point-3-528",                                                              // 须弥钓鱼协会
                "point-3-600",                                                              // 河谷的黯道
                // "point-3-707",                                                              // 未提供名称
                // "point-3-738",                                                              // 未提供名称
                // "point-3-799",                                                              // 未提供名称
                // "point-3-920",                                                              // 未提供名称
                // "point-3-942",                                                              // 未提供名称
                // "point-3-943",                                                              // 未提供名称
                // #endregion places:world-area-4200

                // #region places:world-area-4300 二净甸
                "point-3-486",                                                              // 传送锚点
                "point-3-488",                                                              // 传送锚点
                "point-3-490",                                                              // 传送锚点
                "point-3-602",                                                              // 传送锚点
                "point-3-604",                                                              // 传送锚点
                "point-3-623",                                                              // 传送锚点
                "point-3-625",                                                              // 七天神像-草
                "point-3-652",                                                              // 传送锚点
                // "point-3-669",                                                              // 筑机战阵
                // #endregion places:world-area-4300

                // #region places:world-area-4400 善见地
                "point-3-465",                                                              // 七天神像-草
                "point-3-487",                                                              // 传送锚点
                "point-3-491",                                                              // 传送锚点
                "point-3-492",                                                              // 传送锚点
                "point-3-493",                                                              // 传送锚点
                "point-3-494",                                                              // 传送锚点
                "point-3-495",                                                              // 传送锚点
                "point-3-496",                                                              // 传送锚点
                "point-3-509",                                                              // 有顶塔
                "point-3-599",                                                              // 传送锚点
                "point-3-603",                                                              // 传送锚点
                "point-3-607",                                                              // 童梦的切片
                "point-3-612",                                                              // 传送锚点
                "point-3-646",                                                              // 晴雨的经纬
                "point-3-655",                                                              // 传送锚点
                // #endregion places:world-area-4400

                // #region places:world-area-4500 道成林
                "point-3-471",                                                              // 七天神像-草
                "point-3-482",                                                              // 传送锚点
                "point-3-498",                                                              // 传送锚点
                "point-3-507",                                                              // 缘觉塔
                "point-3-523",                                                              // 「教令院」联络官
                "point-3-524",                                                              // 兰巴德酒馆
                "point-3-525",                                                              // 冒险家协会
                "point-3-526",                                                              // 炼金
                "point-3-527",                                                              // 梅娜卡里商铺
                "point-3-529",                                                              // 铁匠铺
                "point-3-530",                                                              // 净善宫
                "point-3-531",                                                              // 普斯帕咖啡馆
                "point-3-532",                                                              // 智慧宫
                "point-3-575",                                                              // 传送锚点
                "point-3-586",                                                              // 传送锚点
                "point-3-588",                                                              // 传送锚点
                "point-3-589",                                                              // 传送锚点
                "point-3-598",                                                              // 传送锚点
                "point-3-615",                                                              // 传送锚点
                "point-3-616",                                                              // 传送锚点
                // "point-3-622",                                                              // 未提供名称
                "point-3-731",                                                              // 净琉璃工坊
                // "point-3-835",                                                              // 未提供名称
                // "point-3-836",                                                              // 未提供名称
                // "point-3-840",                                                              // 未提供名称
                // "point-3-852",                                                              // 未提供名称
                // #endregion places:world-area-4500

                // #region places:world-area-4600 失落的苗圃
                "point-3-472",                                                              // 七天神像-草
                "point-3-480",                                                              // 传送锚点
                "point-3-481",                                                              // 传送锚点
                "point-3-577",                                                              // 传送锚点
                // #endregion places:world-area-4600

                // #region places:world-area-4700 下风蚀地
                "point-3-1234",                                                             // 缄默之殿
                "point-3-534",                                                              // 七天神像-草
                "point-3-537",                                                              // 传送锚点
                "point-3-538",                                                              // 传送锚点
                "point-3-539",                                                              // 传送锚点
                "point-3-540",                                                              // 传送锚点
                "point-3-541",                                                              // 传送锚点
                "point-3-542",                                                              // 传送锚点
                "point-3-543",                                                              // 传送锚点
                "point-3-558",                                                              // 传送锚点
                "point-3-626",                                                              // 传送锚点
                "point-3-674",                                                              // 赤沙之槛
                "point-3-703",                                                              // 传送锚点
                // "point-3-739",                                                              // 未提供名称
                "point-3-758",                                                              // 赤金的城墟
                // #endregion places:world-area-4700

                // #region places:world-area-4800 列柱沙原
                "point-3-535",                                                              // 七天神像-草
                "point-3-544",                                                              // 传送锚点
                "point-3-545",                                                              // 传送锚点
                "point-3-546",                                                              // 传送锚点
                "point-3-547",                                                              // 传送锚点
                "point-3-548",                                                              // 传送锚点
                "point-3-549",                                                              // 传送锚点
                "point-3-550",                                                              // 传送锚点
                "point-3-551",                                                              // 传送锚点
                "point-3-552",                                                              // 传送锚点
                "point-3-653",                                                              // 传送锚点
                "point-3-671",                                                              // 蜃景祭场
                "point-3-675",                                                              // 千柱的花园
                "point-3-702",                                                              // 传送锚点
                "point-3-784",                                                              // 传送锚点
                // "point-3-843",                                                              // 未提供名称
                // "point-3-844",                                                              // 未提供名称
                // "point-3-845",                                                              // 未提供名称
                // "point-3-846",                                                              // 未提供名称
                // "point-3-847",                                                              // 未提供名称
                // #endregion places:world-area-4800

                // #region places:world-area-4900 上风蚀地
                "point-3-536",                                                              // 七天神像-草
                "point-3-553",                                                              // 传送锚点
                "point-3-555",                                                              // 传送锚点
                "point-3-557",                                                              // 传送锚点
                "point-3-691",                                                              // 传送锚点
                "point-3-706",                                                              // 传送锚点
                // "point-3-740",                                                              // 未提供名称
                // #endregion places:world-area-4900

                // #region places:world-area-5000 千壑沙地
                "point-3-629",                                                              // 七天神像-草
                "point-3-631",                                                              // 传送锚点
                "point-3-632",                                                              // 传送锚点
                "point-3-633",                                                              // 传送锚点
                "point-3-634",                                                              // 传送锚点
                "point-3-635",                                                              // 传送锚点
                "point-3-636",                                                              // 传送锚点
                "point-3-637",                                                              // 传送锚点
                "point-3-638",                                                              // 传送锚点
                "point-3-639",                                                              // 传送锚点
                "point-3-640",                                                              // 传送锚点
                "point-3-641",                                                              // 传送锚点
                "point-3-642",                                                              // 传送锚点
                "point-3-643",                                                              // 传送锚点
                "point-3-644",                                                              // 传送锚点
                "point-3-645",                                                              // 传送锚点
                "point-3-666",                                                              // 传送锚点
                "point-3-667",                                                              // 传送锚点
                "point-3-668",                                                              // 传送锚点
                "point-3-727",                                                              // 「亡者之城」
                "point-3-729",                                                              // 五绿洲之殿堂
                "point-3-782",                                                              // 传送锚点
                "point-3-783",                                                              // 传送锚点
                "point-3-848",                                                              // 肇始之乡
                // #endregion places:world-area-5000

                // #region places:world-area-50100 白露区
                // "point-3-1340",                                                             // 海露港港口
                "point-3-770",                                                              // 七天神像-水
                "point-3-868",                                                              // 传送锚点
                "point-3-904",                                                              // 传送锚点
                "point-3-929",                                                              // 传送锚点
                "point-3-982",                                                              // 罪祸的终末
                "point-3-985",                                                              // 传送锚点
                // #endregion places:world-area-50100

                // #region places:world-area-50200 苍晶区
                "point-3-1009",                                                             // 夏诺蒂拉与揭示之书
                "point-3-1045",                                                             // 传送锚点
                "point-3-1064",                                                             // 传送锚点
                "point-3-1104",                                                             // 传送锚点
                "point-3-1113",                                                             // 揭示之书
                "point-3-771",                                                              // 七天神像-水
                "point-3-876",                                                              // 传送锚点
                "point-3-877",                                                              // 传送锚点
                "point-3-878",                                                              // 传送锚点
                "point-3-879",                                                              // 传送锚点
                "point-3-880",                                                              // 传送锚点
                "point-3-881",                                                              // 传送锚点
                "point-3-882",                                                              // 传送锚点
                "point-3-883",                                                              // 传送锚点
                "point-3-885",                                                              // 传送锚点
                // "point-3-974",                                                              // 未提供名称
                // "point-3-975",                                                              // 未提供名称
                "point-3-990",                                                              // 传送锚点
                // #endregion places:world-area-50200

                // #region places:world-area-50300 枫丹廷区
                "point-3-1036",                                                             // 《蒸汽鸟报》主编
                "point-3-1037",                                                             // 炼金
                "point-3-1038",                                                             // 冒险家协会
                "point-3-1039",                                                             // 白棠珍奇屋
                "point-3-1041",                                                             // 博蒙特工坊
                "point-3-1042",                                                             // 枫丹钓鱼协会
                "point-3-1047",                                                             // 露泽咖啡厅
                // "point-3-1061",                                                             // 未提供名称
                "point-3-1085",                                                             // 异界余影
                "point-3-772",                                                              // 七天神像-水
                // "point-3-834",                                                              // 与纯水精灵安的冒险
                "point-3-841",                                                              // 传送锚点
                "point-3-842",                                                              // 传送锚点
                "point-3-856",                                                              // 传送锚点
                "point-3-857",                                                              // 传送锚点
                "point-3-858",                                                              // 传送锚点
                "point-3-859",                                                              // 深潮的余响
                "point-3-861",                                                              // 传送锚点
                "point-3-862",                                                              // 传送锚点
                "point-3-864",                                                              // 传送锚点
                "point-3-865",                                                              // 苍白的遗荣
                "point-3-867",                                                              // 传送锚点
                "point-3-870",                                                              // 传送锚点
                "point-3-871",                                                              // 传送锚点
                "point-3-872",                                                              // 传送锚点
                "point-3-874",                                                              // 传送锚点
                "point-3-875",                                                              // 传送锚点
                "point-3-884",                                                              // 传送锚点
                // "point-3-895",                                                              // 与纯水精灵安的冒险
                // "point-3-896",                                                              // 与纯水精灵安的冒险
                // "point-3-897",                                                              // 与纯水精灵安的冒险
                "point-3-898",                                                              // 沫芒宫
                "point-3-900",                                                              // 德波大饭店
                "point-3-902",                                                              // 欧庇克莱歌剧院
                "point-3-905",                                                              // 传送锚点
                "point-3-906",                                                              // 传送锚点
                "point-3-909",                                                              // 传送锚点
                "point-3-910",                                                              // 传送锚点
                "point-3-911",                                                              // 传送锚点
                "point-3-915",                                                              // 传送锚点
                "point-3-921",                                                              // 传送锚点
                "point-3-944",                                                              // 水仙十字结社
                "point-3-980",                                                              // 露景泉
                "point-3-999",                                                              // 传送锚点
                // #endregion places:world-area-50300

                // #region places:world-area-50400 黎翡区
                "point-3-1056",                                                             // 「公爵」办公室
                "point-3-1059",                                                             // 福利餐
                "point-3-1060",                                                             // 「破烂骨头商店」
                "point-3-1065",                                                             // 传送锚点
                "point-3-1241",                                                             // 零落丘墟
                "point-3-814",                                                              // 七天神像-水
                "point-3-818",                                                              // 传送锚点
                "point-3-829",                                                              // 传送锚点
                "point-3-830",                                                              // 传送锚点
                "point-3-831",                                                              // 传送锚点
                "point-3-832",                                                              // 梅洛彼得堡
                "point-3-833",                                                              // 传送锚点
                "point-3-933",                                                              // 传送锚点
                "point-3-934",                                                              // 传送锚点
                "point-3-935",                                                              // 传送锚点
                // #endregion places:world-area-50400

                // #region places:world-area-50500 枫丹动能工程科学研究院区
                "point-3-815",                                                              // 七天神像-水
                "point-3-817",                                                              // 传送锚点
                "point-3-819",                                                              // 传送锚点
                "point-3-820",                                                              // 传送锚点
                "point-3-821",                                                              // 传送锚点
                "point-3-822",                                                              // 传送锚点
                "point-3-823",                                                              // 传送锚点
                "point-3-824",                                                              // 传送锚点
                "point-3-825",                                                              // 传送锚点
                "point-3-826",                                                              // 传送锚点
                "point-3-827",                                                              // 传送锚点
                "point-3-828",                                                              // 传送锚点
                "point-3-873",                                                              // 传送锚点
                "point-3-971",                                                              // 传送锚点
                // #endregion places:world-area-50500

                // #region places:world-area-50600 伊黎耶林区
                "point-3-1010",                                                             // 传送锚点
                "point-3-1012",                                                             // 传送锚点
                "point-3-1013",                                                             // 传送锚点
                "point-3-1014",                                                             // 传送锚点
                "point-3-1015",                                                             // 传送锚点
                "point-3-1016",                                                             // 传送锚点
                "point-3-1022",                                                             // 传送锚点
                "point-3-1032",                                                             // 传送锚点
                "point-3-1062",                                                             // 传送锚点
                "point-3-1063",                                                             // 传送锚点
                "point-3-1081",                                                             // 传送锚点
                "point-3-1087",                                                             // 传送锚点
                "point-3-922",                                                              // 七天神像-水
                // #endregion places:world-area-50600

                // #region places:world-area-50700 莫尔泰区
                "point-3-1028",                                                             // 传送锚点
                "point-3-1029",                                                             // 传送锚点
                "point-3-1030",                                                             // 传送锚点
                "point-3-1031",                                                             // 传送锚点
                "point-3-1070",                                                             // 传送锚点
                "point-3-1071",                                                             // 传送锚点
                "point-3-1072",                                                             // 传送锚点
                "point-3-1084",                                                             // 传送锚点
                "point-3-1095",                                                             // 传送锚点
                "point-3-1105",                                                             // 传送锚点
                // "point-3-1114",                                                             // 格式塔的探索
                // "point-3-1115",                                                             // 格式塔的探索
                // "point-3-1116",                                                             // 格式塔的探索
                // "point-3-1117",                                                             // 格式塔的探索
                // "point-3-1118",                                                             // 格式塔的探索
                // "point-3-1119",                                                             // 格式塔的探索
                // "point-3-1120",                                                             // 格式塔的探索
                "point-3-1122",                                                             // 传送锚点
                "point-3-1142",                                                             // 临瀑之城
                // "point-3-1519",                                                             // 未提供名称
                "point-3-923",                                                              // 七天神像-水
                "point-3-926",                                                              // 传送锚点
                // #endregion places:world-area-50700

                // #region places:world-area-50800 诺思托伊区
                "point-3-1121",                                                             // 七天神像-水
                "point-3-1125",                                                             // 传送锚点
                "point-3-1126",                                                             // 传送锚点
                "point-3-1127",                                                             // 传送锚点
                "point-3-1128",                                                             // 传送锚点
                "point-3-1129",                                                             // 传送锚点
                "point-3-1130",                                                             // 传送锚点
                "point-3-1151",                                                             // 褪色的剧场
                // #endregion places:world-area-50800

                // #region places:world-area-60100 坚岩隘谷
                "point-3-1166",                                                             // 七天神像-火
                "point-3-1170",                                                             // 传送锚点
                "point-3-1172",                                                             // 传送锚点
                "point-3-1173",                                                             // 传送锚点
                "point-3-1175",                                                             // 传送锚点
                "point-3-1176",                                                             // 传送锚点
                "point-3-1177",                                                             // 传送锚点
                "point-3-1182",                                                             // 传送锚点
                "point-3-1220",                                                             // 传送锚点
                "point-3-1237",                                                             // 传送锚点
                "point-3-1239",                                                             // 传送锚点
                "point-3-1252",                                                             // 传送锚点
                "point-3-1273",                                                             // 传送锚点
                "point-3-1304",                                                             // 传送锚点
                "point-3-1337",                                                             // 传送锚点
                "point-3-1345",                                                             // 歇息处的入口
                // "point-3-1354",                                                             // 未提供名称
                "point-3-1419",                                                             // 传送锚点
                // #endregion places:world-area-60100

                // #region places:world-area-60200 万火之瓯
                "point-3-1167",                                                             // 七天神像-火
                "point-3-1174",                                                             // 传送锚点
                "point-3-1184",                                                             // 传送锚点
                "point-3-1185",                                                             // 传送锚点
                "point-3-1246",                                                             // 传送锚点
                "point-3-1249",                                                             // 传送锚点
                "point-3-1250",                                                             // 传送锚点
                "point-3-1251",                                                             // 传送锚点
                "point-3-1274",                                                             // 传送锚点
                "point-3-1295",                                                             // 倦意之屋
                "point-3-1306",                                                             // 传送锚点
                "point-3-1317",                                                             // 「话事处」
                "point-3-1368",                                                             // 传送锚点
                "point-3-1377",                                                             // 神庙·煅石之轮
                "point-3-1381",                                                             // 冒险家协会
                "point-3-1382",                                                             // 「龙遗物研究协会」
                "point-3-1384",                                                             // 炼金
                "point-3-1385",                                                             // 皈礼熔炉
                "point-3-1386",                                                             // 扎坎小吃摊
                "point-3-1464",                                                             // 纳塔钓鱼协会
                // #endregion places:world-area-60200

                // #region places:world-area-60300 涌流地
                "point-3-1168",                                                             // 七天神像-火
                "point-3-1178",                                                             // 传送锚点
                "point-3-1190",                                                             // 虹灵的净土
                "point-3-1228",                                                             // 传送锚点
                "point-3-1238",                                                             // 传送锚点
                "point-3-1254",                                                             // 传送锚点
                "point-3-1270",                                                             // 传送锚点
                "point-3-1272",                                                             // 传送锚点
                "point-3-1297",                                                             // 传送锚点
                // "point-3-1353",                                                             // 未提供名称
                "point-3-1407",                                                             // 传送锚点
                "point-3-1408",                                                             // 传送锚点
                "point-3-1418",                                                             // 传送锚点
                "point-3-1511",                                                             // 金贝乐棚
                // #endregion places:world-area-60300

                // #region places:world-area-60400 踞石山
                "point-3-1169",                                                             // 七天神像-火
                "point-3-1179",                                                             // 传送锚点
                "point-3-1181",                                                             // 传送锚点
                "point-3-1183",                                                             // 传送锚点
                "point-3-1186",                                                             // 蕴火的幽墟
                "point-3-1188",                                                             // 深古瞭望所
                "point-3-1219",                                                             // 传送锚点
                "point-3-1227",                                                             // 传送锚点
                "point-3-1253",                                                             // 传送锚点
                "point-3-1271",                                                             // 传送锚点
                "point-3-1324",                                                             // 传送锚点
                "point-3-1327",                                                             // 传送锚点
                "point-3-1336",                                                             // 传送锚点
                "point-3-1341",                                                             // 传送锚点
                // "point-3-1352",                                                             // 未提供名称
                // #endregion places:world-area-60400

                // #region places:world-area-60500 镜璧山
                "point-3-1232",                                                             // 七天神像-火
                "point-3-1298",                                                             // 传送锚点
                "point-3-1300",                                                             // 传送锚点
                "point-3-1301",                                                             // 传送锚点
                "point-3-1302",                                                             // 传送锚点
                "point-3-1318",                                                             // 传送锚点
                "point-3-1319",                                                             // 传送锚点
                "point-3-1325",                                                             // 传送锚点
                // "point-3-1425",                                                             // 未提供名称
                "point-3-1427",                                                             // 传送锚点
                "point-3-1432",                                                             // 传送锚点
                // "point-3-1466",                                                             // 悬浮小屋
                // "point-3-1468",                                                             // 悬浮小屋
                // "point-3-1469",                                                             // 马尼菲科的摄影点位
                "point-3-1478",                                                             // 北部营地
                "point-3-1480",                                                             // 传送锚点
                "point-3-1488",                                                             // 碑碣的记录
                // #endregion places:world-area-60500

                // #region places:world-area-60600 奥奇卡纳塔
                "point-3-1233",                                                             // 七天神像-火
                "point-3-1245",                                                             // 传送锚点
                "point-3-1268",                                                             // 传送锚点
                "point-3-1269",                                                             // 传送锚点
                "point-3-1303",                                                             // 传送锚点
                "point-3-1305",                                                             // 传送锚点
                "point-3-1314",                                                             // 传送锚点
                "point-3-1316",                                                             // 传送锚点
                "point-3-1320",                                                             // 传送锚点
                "point-3-1332",                                                             // 传送锚点
                "point-3-1333",                                                             // 传送锚点
                "point-3-1334",                                                             // 传送锚点
                "point-3-1349",                                                             // 传送锚点
                "point-3-1363",                                                             // 传送锚点
                "point-3-1417",                                                             // 传送锚点
                "point-3-1421",                                                             // 传送锚点
                "point-3-1422",                                                             // 传送锚点
                "point-3-1449",                                                             // 传送锚点
                "point-3-1476",                                                             // 天蛇船
                "point-3-1477",                                                             // 传送锚点
                "point-3-1479",                                                             // 传送锚点
                "point-3-1490",                                                             // 传送锚点
                "point-3-1512",                                                             // 源火之圣座
                // #endregion places:world-area-60600

                // #region places:world-area-60700 安饶之野
                "point-3-1359",                                                             // 七天神像-火
                "point-3-1371",                                                             // 传送锚点
                "point-3-1372",                                                             // 传送锚点
                "point-3-1373",                                                             // 传送锚点
                "point-3-1374",                                                             // 传送锚点
                "point-3-1392",                                                             // 传送锚点
                "point-3-1394",                                                             // 传送锚点
                "point-3-1395",                                                             // 传送锚点
                "point-3-1396",                                                             // 传送锚点
                "point-3-1405",                                                             // 传送锚点
                "point-3-1428",                                                             // 传送锚点
                "point-3-1437",                                                             // 传送锚点
                "point-3-1438",                                                             // 传送锚点
                "point-3-1439",                                                             // 传送锚点
                "point-3-1440",                                                             // 传送锚点
                "point-3-1448",                                                             // 传送锚点
                "point-3-1465",                                                             // 传送锚点
                "point-3-1473",                                                             // 荒废砌造坞
                "point-3-1518",                                                             // 传送锚点
                "point-3-1526",                                                             // 传送锚点
                // "point-3-1529",                                                             // 未提供名称
                "point-3-1535",                                                             // 传送锚点
                "point-3-1542",                                                             // 传送锚点
                // #endregion places:world-area-60700

                // #region places:world-area-60800 悠悠度假村
                "point-3-1376",                                                             // 七天神像-火
                "point-3-1592",                                                             // 传送锚点
                "point-3-1593",                                                             // 传送锚点
                "point-3-1594",                                                             // 传送锚点
                "point-3-1595",                                                             // 传送锚点
                "point-3-1596",                                                             // 传送锚点
                "point-3-1597",                                                             // 传送锚点
                "point-3-1598",                                                             // 传送锚点
                "point-3-1600",                                                             // 传送锚点
                "point-3-1602",                                                             // 传送锚点
                "point-3-1603",                                                             // 传送锚点
                "point-3-1604",                                                             // 传送锚点
                "point-3-1605",                                                             // 传送锚点
                "point-3-1606",                                                             // 传送锚点
                "point-3-1607",                                                             // 传送锚点
                "point-3-1609",                                                             // 传送锚点
                "point-3-1610",                                                             // 传送锚点
                "point-3-1611",                                                             // 传送锚点
                "point-3-1643",                                                             // 传送锚点
                "point-3-1644",                                                             // 传送锚点
                "point-3-1645",                                                             // 传送锚点
                "point-3-1646",                                                             // 传送锚点
                "point-3-1647",                                                             // 传送锚点
                "point-3-1649",                                                             // 传送锚点
                "point-3-1650",                                                             // 传送锚点
                // "point-3-1651",                                                             // 未提供名称
                // "point-3-1652",                                                             // 未提供名称
                // "point-3-1653",                                                             // 未提供名称
                // "point-3-1654",                                                             // 未提供名称
                // #endregion places:world-area-60800

                // #region places:world-area-60900 翘枝崖
                "point-3-1243",                                                             // 传送锚点
                "point-3-1244",                                                             // 传送锚点
                "point-3-1284",                                                             // 传送锚点
                "point-3-1299",                                                             // 传送锚点
                "point-3-1329",                                                             // 传送锚点
                "point-3-1350",                                                             // 传送锚点
                // "point-3-1424",                                                             // 未提供名称
                "point-3-1429",                                                             // 七天神像-火
                "point-3-1467",                                                             // 悬浮小屋
                // "point-3-1470",                                                             // 马尼菲科的摄影点位
                // "point-3-1471",                                                             // 马尼菲科的摄影点位
                // #endregion places:world-area-60900

                // #region places:world-area-70100 帕哈岛
                "point-3-1515",                                                             // 新月神像
                "point-3-1555",                                                             // 传送锚点
                "point-3-1556",                                                             // 传送锚点
                "point-3-1557",                                                             // 传送锚点
                "point-3-1558",                                                             // 传送锚点
                "point-3-1559",                                                             // 传送锚点
                "point-3-1560",                                                             // 传送锚点
                "point-3-1561",                                                             // 传送锚点
                "point-3-1562",                                                             // 传送锚点
                "point-3-1563",                                                             // 传送锚点
                "point-3-1568",                                                             // 传送锚点
                "point-3-1578",                                                             // 传送锚点
                "point-3-1587",                                                             // 传送锚点
                "point-3-1588",                                                             // 传送锚点
                "point-3-1589",                                                             // 传送锚点
                "point-3-1590",                                                             // 传送锚点
                "point-3-1692",                                                             // 霜凝的机枢
                // "point-3-1713",                                                             // 秘境入口
                "point-3-1734",                                                             // 传送锚点
                "point-3-1866",                                                             // 传送锚点
                // #endregion places:world-area-70100

                // #region places:world-area-70200 伦波岛
                "point-3-1516",                                                             // 新月神像
                "point-3-1579",                                                             // 传送锚点
                "point-3-1580",                                                             // 传送锚点
                "point-3-1581",                                                             // 传送锚点
                "point-3-1582",                                                             // 传送锚点
                "point-3-1583",                                                             // 传送锚点
                "point-3-1584",                                                             // 传送锚点
                "point-3-1585",                                                             // 传送锚点
                "point-3-1586",                                                             // 传送锚点
                "point-3-1681",                                                             // 传送锚点
                "point-3-1682",                                                             // 传送锚点
                "point-3-1684",                                                             // 冒险家协会
                "point-3-1687",                                                             // 炼金
                "point-3-1690",                                                             // 无光的深都
                "point-3-1712",                                                             // 传送锚点
                "point-3-1719",                                                             // 传送锚点
                "point-3-1726",                                                             // 传送锚点
                "point-3-1727",                                                             // 传送锚点
                "point-3-1728",                                                             // 传送锚点
                "point-3-1729",                                                             // 传送锚点
                "point-3-1730",                                                             // 传送锚点
                "point-3-1731",                                                             // 传送锚点
                "point-3-1732",                                                             // 传送锚点
                "point-3-1733",                                                             // 传送锚点
                "point-3-1735",                                                             // 传送锚点
                "point-3-1736",                                                             // 传送锚点
                // "point-3-1788",                                                             // 调查虚影
                // "point-3-1804",                                                             // 返回剧情
                // "point-3-1822",                                                             // 隐月之息
                // #endregion places:world-area-70200

                // #region places:world-area-70300 希汐岛
                "point-3-1517",                                                             // 新月神像
                "point-3-1545",                                                             // 传送锚点
                "point-3-1546",                                                             // 传送锚点
                "point-3-1547",                                                             // 传送锚点
                "point-3-1548",                                                             // 传送锚点
                "point-3-1549",                                                             // 传送锚点
                "point-3-1565",                                                             // 传送锚点
                "point-3-1571",                                                             // 传送锚点
                "point-3-1572",                                                             // 传送锚点
                "point-3-1694",                                                             // 失落的月庭
                "point-3-1724",                                                             // 传送锚点
                "point-3-1725",                                                             // 传送锚点
                // "point-3-1806",                                                             // 前往月球
                // "point-3-1820",                                                             // 隐月之息
                // #endregion places:world-area-70300

                // #region places:world-area-70400 虚海望
                "point-3-1613",                                                             // 新月神像
                "point-3-1665",                                                             // 传送锚点
                "point-3-1666",                                                             // 传送锚点
                "point-3-1667",                                                             // 传送锚点
                "point-3-1668",                                                             // 传送锚点
                "point-3-1669",                                                             // 传送锚点
                "point-3-1670",                                                             // 传送锚点
                "point-3-1803",                                                             // 传送锚点
                "point-3-1831",                                                             // 传送锚点
                "point-3-1954",                                                             // 传送锚点
                // #endregion places:world-area-70400

                // #region places:world-area-70500 逐浪野
                "point-3-1614",                                                             // 新月神像
                "point-3-1671",                                                             // 传送锚点
                "point-3-1672",                                                             // 传送锚点
                "point-3-1673",                                                             // 传送锚点
                "point-3-1675",                                                             // 传送锚点
                "point-3-1679",                                                             // 传送锚点
                "point-3-1698",                                                             // 传送锚点
                "point-3-1707",                                                             // 传送锚点
                "point-3-1829",                                                             // 传送锚点
                "point-3-1830",                                                             // 传送锚点
                "point-3-1873",                                                             // 传送锚点
                "point-3-1956",                                                             // 传送锚点
                "point-3-1957",                                                             // 传送锚点
                "point-3-1960",                                                             // 传送锚点
                // #endregion places:world-area-70500

                // #region places:world-area-70600 烟硌山峰
                "point-3-1615",                                                             // 新月神像
                "point-3-1674",                                                             // 传送锚点
                "point-3-1676",                                                             // 传送锚点
                "point-3-1677",                                                             // 传送锚点
                "point-3-1678",                                                             // 传送锚点
                "point-3-1680",                                                             // 传送锚点
                "point-3-1742",                                                             // 传送锚点
                "point-3-1811",                                                             // 月童的库藏
                // "point-3-1827",                                                             // 进入研究所
                "point-3-1919",                                                             // 赝月的研究所
                "point-3-1953",                                                             // 传送锚点
                // #endregion places:world-area-70600

                // #region places:world-area-70700 杜南纳深坑
                "point-3-1752",                                                             // 新月神像
                "point-3-1770",                                                             // 传送锚点
                "point-3-1771",                                                             // 传送锚点
                "point-3-1772",                                                             // 传送锚点
                "point-3-1886",                                                             // 传送锚点
                "point-3-2155",                                                             // 传送锚点
                // #endregion places:world-area-70700

                // #region places:world-area-80100 古兽冰原
                "point-3-1757",                                                             // 七天神像-冰
                "point-3-1842",                                                             // 传送锚点
                "point-3-2071",                                                             // 传送锚点
                "point-3-2121",                                                             // 传送锚点
                "point-3-2128",                                                             // 传送锚点
                "point-3-2134",                                                             // 传送锚点
                "point-3-2135",                                                             // 传送锚点
                "point-3-2185",                                                             // 传送锚点
                "point-3-2198",                                                             // 传送锚点
                "point-3-2228",                                                             // 传送锚点
                // #endregion places:world-area-80100

                // #region places:world-area-80200 永凝冻土
                "point-3-1758",                                                             // 七天神像-冰
                "point-3-1927",                                                             // 传送锚点
                "point-3-1963",                                                             // 传送锚点
                "point-3-1969",                                                             // 传送锚点
                "point-3-1997",                                                             // 传送锚点
                "point-3-2014",                                                             // 传送锚点
                "point-3-2015",                                                             // 传送锚点
                // "point-3-2025",                                                             // 返回特殊剧情模式
                // "point-3-2027",                                                             // 返回特殊剧情模式
                // "point-3-2029",                                                             // 返回特殊剧情模式
                "point-3-2064",                                                             // 传送锚点
                "point-3-2075",                                                             // 逆悬的冰河
                "point-3-2081",                                                             // 传送锚点
                "point-3-2106",                                                             // 妄念的创痕
                "point-3-2123",                                                             // 传送锚点
                "point-3-2130",                                                             // 传送锚点
                "point-3-2136",                                                             // 传送锚点
                "point-3-2144",                                                             // 传送锚点
                "point-3-2145",                                                             // 传送锚点
                "point-3-2146",                                                             // 传送锚点
                "point-3-2147",                                                             // 传送锚点
                "point-3-2148",                                                             // 传送锚点
                // "point-3-2159",                                                             // 秘境入口
                "point-3-2164",                                                             // 传送锚点
                // "point-3-2165",                                                             // 返回剧情
                "point-3-2168",                                                             // 冒险家协会
                "point-3-2174",                                                             // 传送锚点
                "point-3-2186",                                                             // 传送锚点
                "point-3-2187",                                                             // 传送锚点
                "point-3-2204",                                                             // 传送锚点
                "point-3-2205",                                                             // 传送锚点
                "point-3-2220",                                                             // 传送锚点
                // #endregion places:world-area-80200

                // #region places:world-area-80300 霜殛寒峰
                "point-3-1759",                                                             // 七天神像-冰
                "point-3-1930",                                                             // 传送锚点
                "point-3-1931",                                                             // 传送锚点
                "point-3-1932",                                                             // 传送锚点
                "point-3-1933",                                                             // 传送锚点
                "point-3-1934",                                                             // 传送锚点
                "point-3-2074",                                                             // 荒坠的圣迹
                "point-3-2080",                                                             // 传送锚点
                "point-3-2122",                                                             // 传送锚点
                "point-3-2137",                                                             // 传送锚点
                "point-3-2138",                                                             // 传送锚点
                "point-3-2139",                                                             // 传送锚点
                "point-3-2140",                                                             // 传送锚点
                "point-3-2141",                                                             // 传送锚点
                "point-3-2152",                                                             // 传送锚点
                "point-3-2219",                                                             // 传送锚点
                "point-3-2262",                                                             // 传送锚点
                // #endregion places:world-area-80300

                // #region places:world-area-80400 焰羽谷
                "point-3-1760",                                                             // 七天神像-冰
                "point-3-1914",                                                             // 传送锚点
                "point-3-1915",                                                             // 传送锚点
                "point-3-1916",                                                             // 传送锚点
                "point-3-1917",                                                             // 传送锚点
                "point-3-1918",                                                             // 传送锚点
                "point-3-1970",                                                             // 传送锚点
                "point-3-2150",                                                             // 传送锚点
                // #endregion places:world-area-80400

                // #region places:world-area-80500 白桦雪葬地
                "point-3-1761",                                                             // 七天神像-冰
                "point-3-1785",                                                             // 传送锚点
                "point-3-1833",                                                             // 传送锚点
                "point-3-1834",                                                             // 传送锚点
                "point-3-1835",                                                             // 传送锚点
                "point-3-1939",                                                             // 传送锚点
                "point-3-2004",                                                             // 传送锚点
                "point-3-2225",                                                             // 传送锚点
                // #endregion places:world-area-80500

                // #region places:world-area-82000 新基捷城
                // "point-3-1975",                                                          // 七天神像（源未提供名称）；缺少双语名称、描述或可核验位置
                "point-3-2021",                                                             // 传送锚点
                "point-3-2022",                                                             // 传送锚点
                "point-3-2023",                                                             // 传送锚点
                "point-3-2024",                                                             // 传送锚点
                "point-3-2175",                                                             // 传送锚点
                "point-3-2176",                                                             // 传送锚点
                "point-3-2197",                                                             // 传送锚点
                // "point-3-2212",                                                          // 进入皇家轨道运输局；缺少双语名称、描述或可核验位置
                "point-3-2230",                                                             // 传送锚点
                "point-3-2237",                                                             // 传送锚点
                "point-3-2239",                                                             // 传送锚点
                "point-3-2240",                                                             // 传送锚点
                "point-3-2241",                                                             // 传送锚点
                "point-3-2242",                                                             // 传送锚点
                "point-3-2243",                                                             // 传送锚点
                "point-3-2352",                                                             // 传送锚点
                "point-3-2354",                                                             // 传送锚点
                // "point-3-2363",                                                          // 南十字·死兆星；源明确排除显示
                // "point-3-2372",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                // "point-3-2392",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                // #endregion places:world-area-82000

                // #region places:world-area-83000 如翼之峰
                // "point-3-1976",                                                          // 七天神像（源未提供名称）；缺少双语名称、描述或可核验位置
                "point-3-1992",                                                             // 传送锚点
                "point-3-1993",                                                             // 传送锚点
                "point-3-1994",                                                             // 传送锚点
                "point-3-2044",                                                             // 传送锚点
                "point-3-2059",                                                             // 传送锚点
                "point-3-2151",                                                             // 传送锚点
                "point-3-2157",                                                             // 传送锚点
                "point-3-2202",                                                             // 传送锚点
                "point-3-2203",                                                             // 传送锚点
                "point-3-2210",                                                             // 传送锚点
                "point-3-2211",                                                             // 传送锚点
                "point-3-2231",                                                             // 传送锚点
                "point-3-2232",                                                             // 传送锚点
                "point-3-2233",                                                             // 传送锚点
                // "point-3-2260",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                "point-3-2261",                                                             // 传送锚点
                "point-3-2278",                                                             // 传送锚点
                // "point-3-2280",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                "point-3-2320",                                                             // 传送锚点
                // "point-3-2328",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                // "point-3-2331",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                // "point-3-2332",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                // "point-3-2334",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                // "point-3-2335",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                // "point-3-2336",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                // "point-3-2337",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                // "point-3-2338",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                // "point-3-2339",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                // "point-3-2340",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                // "point-3-2341",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                // "point-3-2342",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                // "point-3-2343",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                // "point-3-2344",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                // "point-3-2345",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                // "point-3-2359",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                // "point-3-2378",                                                          // 源未提供名称；缺少双语名称、描述或可核验位置
                // #endregion places:world-area-83000

                // #region places:unassigned 待分区
                "point-3-1991",                                                             // 传送锚点
                "point-3-2206",                                                             // 传送锚点
                "point-3-2209",                                                             // 传送锚点
                "point-3-2319",                                                             // 传送锚点
                "point-3-2353",                                                             // 传送锚点
                "point-3-2360",                                                             // 传送锚点
                "point-3-2391",                                                             // 传送锚点
                // #endregion places:unassigned
            ],
            "areas": [
                "world-area-10600",                                                         // 风息山（一级区域）
                "world-area-10601",                                                         // 荆夫港（二级区域）
                "world-area-10602",                                                         // 风车镇（二级区域）
                "world-area-10603",                                                         // 疗养院旧址（二级区域）
                "world-area-1100",                                                          // 坠星山谷（一级区域）
                "world-area-1101",                                                          // 果酒湖（二级区域）
                "world-area-1102",                                                          // 蒙德城（二级区域）
                "world-area-1103",                                                          // 星落湖（二级区域）
                "world-area-1104",                                                          // 望风山地（二级区域）
                "world-area-1105",                                                          // 望风角（二级区域）
                "world-area-1106",                                                          // 摘星崖（二级区域）
                "world-area-1107",                                                          // 千风神殿（二级区域）
                "world-area-1108",                                                          // 低语森林（二级区域）
                "world-area-1109",                                                          // 望风海岸（二级区域）
                "world-area-1110",                                                          // 坠星山谷（二级区域）
                "world-area-1200",                                                          // 风啸山坡（一级区域）
                "world-area-1201",                                                          // 风起地（二级区域）
                "world-area-1202",                                                          // 鹰翔海滩（二级区域）
                "world-area-1203",                                                          // 达达乌帕谷（二级区域）
                "world-area-1204",                                                          // 誓言岬（二级区域）
                "world-area-1205",                                                          // 马斯克礁（二级区域）
                "world-area-1300",                                                          // 苍风高地（一级区域）
                "world-area-1301",                                                          // 清泉镇（二级区域）
                "world-area-1302",                                                          // 晨曦酒庄（二级区域）
                "world-area-1400",                                                          // 明冠山地（一级区域）
                "world-area-1401",                                                          // 风龙废墟（二级区域）
                "world-area-1402",                                                          // 奔狼领（二级区域）
                "world-area-1403",                                                          // 明冠峡（二级区域）
                "world-area-1500",                                                          // 龙脊雪山（一级区域）
                "world-area-1501",                                                          // 覆雪之路（二级区域）
                "world-area-1502",                                                          // 雪葬之都·旧宫（二级区域）
                "world-area-1503",                                                          // 雪葬之都·近郊（二级区域）
                "world-area-1504",                                                          // 眠龙谷（二级区域）
                "world-area-1505",                                                          // 星荧洞窟（二级区域）
                "world-area-1506",                                                          // 寒天之钉（二级区域）
                "world-area-21001",                                                         // 沉玉谷·上谷（一级区域）
                "world-area-21002",                                                         // 翘英庄（二级区域）
                "world-area-21003",                                                         // 遗珑埠（二级区域）
                "world-area-21004",                                                         // 灵濛山（二级区域）
                "world-area-21005",                                                         // 宝玦口（二级区域）
                "world-area-21006",                                                         // 沉珑渊（二级区域）
                "world-area-21007",                                                         // 暝垣山（二级区域）
                "world-area-21101",                                                         // 沉玉谷·南陵（一级区域）
                "world-area-21102",                                                         // 赤璋城垣（二级区域）
                "world-area-21103",                                                         // 药蝶谷（二级区域）
                "world-area-21104",                                                         // 悬练山（二级区域）
                "world-area-21105",                                                         // 来歆山（二级区域）
                "world-area-21106",                                                         // 暝垣山（废弃）（二级区域）
                "world-area-21107",                                                         // 古茶树坡（二级区域）
                "world-area-21108",                                                         // 锦落庭（废弃）（二级区域）
                "world-area-21109",                                                         // 灵枢庭（二级区域）
                "world-area-21110",                                                         // 伏仙洞（二级区域）
                "world-area-21201",                                                         // 来歆山（一级区域）
                "world-area-21202",                                                         // 赤望台（二级区域）
                "world-area-21203",                                                         // 锦落庭（二级区域）
                "world-area-2200",                                                          // 层岩巨渊（一级区域）
                "world-area-2201",                                                          // 地面矿区（二级区域）
                "world-area-2202",                                                          // 巨渊之口（二级区域）
                "world-area-2203",                                                          // 琉璃峰（二级区域）
                "world-area-2204",                                                          // 天工峡（二级区域）
                "world-area-2205",                                                          // 丹砂崖（二级区域）
                "world-area-2206",                                                          // 伏鳌谷（二级区域）
                "world-area-2207",                                                          // 采樵谷（二级区域）
                "world-area-2500",                                                          // 碧水原（一级区域）
                "world-area-2501",                                                          // 石门（二级区域）
                "world-area-2502",                                                          // 地中之盐（二级区域）
                "world-area-2503",                                                          // 荻花洲（二级区域）
                "world-area-2504",                                                          // 望舒客栈（二级区域）
                "world-area-2505",                                                          // 归离原（二级区域）
                "world-area-2506",                                                          // 瑶光滩（二级区域）
                "world-area-2507",                                                          // 轻策庄（二级区域）
                "world-area-2508",                                                          // 明蕴镇（二级区域）
                "world-area-2509",                                                          // 渌华池（二级区域）
                "world-area-2510",                                                          // 无妄坡（二级区域）
                "world-area-2600",                                                          // 珉林（一级区域）
                "world-area-2601",                                                          // 绝云间（二级区域）
                "world-area-2602",                                                          // 华光林（二级区域）
                "world-area-2603",                                                          // 奥藏山（二级区域）
                "world-area-2604",                                                          // 琥牢山（二级区域）
                "world-area-2605",                                                          // 南天门（二级区域）
                "world-area-2606",                                                          // 庆云顶（二级区域）
                "world-area-2607",                                                          // 翠玦坡（二级区域）
                "world-area-2700",                                                          // 云来海（一级区域）
                "world-area-2701",                                                          // 璃月港（二级区域）
                "world-area-2702",                                                          // 天衡山（二级区域）
                "world-area-2703",                                                          // 孤云阁（二级区域）
                "world-area-2800",                                                          // 璃沙郊（一级区域）
                "world-area-2801",                                                          // 遁玉陵（二级区域）
                "world-area-2802",                                                          // 灵矩关（二级区域）
                "world-area-2803",                                                          // 青墟浦（二级区域）
                "world-area-2805",                                                          // 天遒谷（二级区域）
                "world-area-2900",                                                          // 琼玑野（一级区域）
                "world-area-3100",                                                          // 鸣神岛（一级区域）
                "world-area-3101",                                                          // 稻妻城（二级区域）
                "world-area-3102",                                                          // 离岛（二级区域）
                "world-area-3103",                                                          // 绀田村（二级区域）
                "world-area-3104",                                                          // 白狐之野（二级区域）
                "world-area-3105",                                                          // 甘金岛（二级区域）
                "world-area-3106",                                                          // 镇守之森（二级区域）
                "world-area-3107",                                                          // 神里屋敷（二级区域）
                "world-area-3108",                                                          // 影向山（二级区域）
                "world-area-3109",                                                          // 鸣神大社（二级区域）
                "world-area-3110",                                                          // 荒海（二级区域）
                "world-area-3111",                                                          // 刃连岛（二级区域）
                "world-area-3200",                                                          // 神无冢（一级区域）
                "world-area-3201",                                                          // 踏鞴砂（二级区域）
                "world-area-3202",                                                          // 九条阵屋（二级区域）
                "world-area-3300",                                                          // 八酝岛（一级区域）
                "world-area-3301",                                                          // 蛇骨矿洞（二级区域）
                "world-area-3302",                                                          // 名椎滩（二级区域）
                "world-area-3303",                                                          // 藤兜砦（二级区域）
                "world-area-3304",                                                          // 无想刃狭间（二级区域）
                "world-area-3305",                                                          // 绯木村（二级区域）
                "world-area-3306",                                                          // 无明砦（二级区域）
                "world-area-3307",                                                          // 蛇神之首（二级区域）
                "world-area-3400",                                                          // 清籁岛（一级区域）
                "world-area-3401",                                                          // 天云峠（二级区域）
                "world-area-3402",                                                          // 浅濑神社（二级区域）
                "world-area-3403",                                                          // 「清籁丸」（二级区域）
                "world-area-3404",                                                          // 越石村（二级区域）
                "world-area-3405",                                                          // 平海砦（二级区域）
                "world-area-3500",                                                          // 海祇岛（一级区域）
                "world-area-3501",                                                          // 珊瑚宫（二级区域）
                "world-area-3502",                                                          // 曚云神社（二级区域）
                "world-area-3503",                                                          // 望泷村（二级区域）
                "world-area-3504",                                                          // 水月池（二级区域）
                "world-area-3600",                                                          // 鹤观（一级区域）
                "world-area-3601",                                                          // 知比山（二级区域）
                "world-area-3602",                                                          // 千来神祠（二级区域）
                "world-area-3603",                                                          // 笈名海滨（二级区域）
                "world-area-3604",                                                          // 菅名山（二级区域）
                "world-area-3605",                                                          // 逢岳之野（二级区域）
                "world-area-3606",                                                          // 茂知祭场（二级区域）
                "world-area-3607",                                                          // 惑饲滩（二级区域）
                "world-area-4000",                                                          // 桓那兰那（一级区域）
                "world-area-4001",                                                          // 未提供名称（二级区域）
                "world-area-4100",                                                          // 护世森（一级区域）
                "world-area-41000",                                                         // 荒石苍漠（一级区域）
                "world-area-41001",                                                         // 荼泥黑渊（二级区域）
                "world-area-41002",                                                         // 阻勒隘（二级区域）
                "world-area-41003",                                                         // 铁穆山（二级区域）
                "world-area-41004",                                                         // 逾渊地墟（二级区域）
                "world-area-4101",                                                          // 无郁稠林（二级区域）
                "world-area-4102",                                                          // 茸蕈窟（二级区域）
                "world-area-4103",                                                          // 卡萨扎莱宫（二级区域）
                "world-area-4104",                                                          // 拜达港（二级区域）
                "world-area-41100",                                                         // 浮罗囿（一级区域）
                "world-area-41101",                                                         // 未提供名称（二级区域）
                "world-area-41102",                                                         // 锋刃林泽（二级区域）
                "world-area-41103",                                                         // 跋松顶（二级区域）
                "world-area-41104",                                                         // 聚香海岸（二级区域）
                "world-area-41105",                                                         // 精石铜城（二级区域）
                "world-area-41106",                                                         // 遗忘之路（二级区域）
                "world-area-4200",                                                          // 阿陀河谷（一级区域）
                "world-area-4201",                                                          // 迪弗旧窟（二级区域）
                "world-area-4202",                                                          // 维摩庄（二级区域）
                "world-area-4203",                                                          // 奥摩斯港（二级区域）
                "world-area-4204",                                                          // 降诸魔山（二级区域）
                "world-area-4300",                                                          // 二净甸（一级区域）
                "world-area-4301",                                                          // 未提供名称（二级区域）
                "world-area-4400",                                                          // 善见地（一级区域）
                "world-area-4401",                                                          // 禅那园（二级区域）
                "world-area-4402",                                                          // 谒颂幽境（二级区域）
                "world-area-4403",                                                          // 水天丛林（二级区域）
                "world-area-4404",                                                          // 喀万驿（二级区域）
                "world-area-4405",                                                          // 荼诃之座（二级区域）
                "world-area-4406",                                                          // 未提供名称（二级区域）
                "world-area-4407",                                                          // 未提供名称（二级区域）
                "world-area-4408",                                                          // 荼诃之座（二级区域）
                "world-area-4500",                                                          // 道成林（一级区域）
                "world-area-4501",                                                          // 化城郭（二级区域）
                "world-area-4502",                                                          // 须弥城（二级区域）
                "world-area-4503",                                                          // 寂静园（二级区域）
                "world-area-4504",                                                          // 教令院（二级区域）
                "world-area-4505",                                                          // 净善宫（二级区域）
                "world-area-4506",                                                          // 大巴扎（二级区域）
                "world-area-4507",                                                          // 宝商街（二级区域）
                "world-area-4508",                                                          // 离渡谷（二级区域）
                "world-area-4509",                                                          // 天臂池（二级区域）
                "world-area-4510",                                                          // 香醉坡（二级区域）
                "world-area-4511",                                                          // 须弥城（二级区域）
                "world-area-4512",                                                          // 未提供名称（二级区域）
                "world-area-4600",                                                          // 失落的苗圃（一级区域）
                "world-area-4601",                                                          // (test)觉王之殿(废弃)（二级区域）
                "world-area-4602",                                                          // 未提供名称（二级区域）
                "world-area-4603",                                                          // 沙中故里（二级区域）
                "world-area-4604",                                                          // 失梦的国土（二级区域）
                "world-area-4700",                                                          // 下风蚀地（一级区域）
                "world-area-4701",                                                          // 阿如村（二级区域）
                "world-area-4702",                                                          // 沙之眼（二级区域）
                "world-area-4703",                                                          // 活力之家（二级区域）
                "world-area-4704",                                                          // 舍身步道（二级区域）
                "world-area-4800",                                                          // 列柱沙原（一级区域）
                "world-area-4801",                                                          // 赤王陵（二级区域）
                "world-area-4802",                                                          // 未提供名称（二级区域）
                "world-area-4803",                                                          // 祝祭厅（二级区域）
                "world-area-4804",                                                          // 权杖厅（二级区域）
                "world-area-4805",                                                          // 渡厄厅（二级区域）
                "world-area-4806",                                                          // 衡准大厅（二级区域）
                "world-area-4807",                                                          // 未提供名称（二级区域）
                "world-area-4808",                                                          // 饱饮之丘（二级区域）
                "world-area-4809",                                                          // 铄石之丘（二级区域）
                "world-area-4810",                                                          // 避让之丘（二级区域）
                "world-area-4811",                                                          // 丰饶绿洲（二级区域）
                "world-area-4900",                                                          // 上风蚀地（一级区域）
                "world-area-4901",                                                          // 荼诃落谷（二级区域）
                "world-area-4902",                                                          // 吞羊岩（二级区域）
                "world-area-5000",                                                          // 千壑沙地（一级区域）
                "world-area-5001",                                                          // 塔尼特露营地（二级区域）
                "world-area-5002",                                                          // 神弃殿阁（二级区域）
                "world-area-5003",                                                          // 巨人峡谷（二级区域）
                "world-area-5004",                                                          // 亡者狭廊（二级区域）
                "world-area-5005",                                                          // 啁哳之沙（二级区域）
                "world-area-5006",                                                          // 镔铁沙丘（二级区域）
                "world-area-5007",                                                          // 「五绿洲」的孑遗（二级区域）
                "world-area-5008",                                                          // 折胫谷（二级区域）
                "world-area-5009",                                                          // 愚妄行宫（二级区域）
                "world-area-5010",                                                          // 「三运河之地」（二级区域）
                "world-area-50100",                                                         // 白露区（一级区域）
                "world-area-50101",                                                         // 海露港（二级区域）
                "world-area-50102",                                                         // 埃尔顿海沟（二级区域）
                "world-area-50103",                                                         // 白淞镇（二级区域）
                "world-area-50104",                                                         // 秋分山西侧（二级区域）
                "world-area-5011",                                                          // 达马山（二级区域）
                "world-area-5012",                                                          // 居尔城墟·赤王神殿（二级区域）
                "world-area-5013",                                                          // 镇灵监牢（二级区域）
                "world-area-5014",                                                          // 沙虫隧道（二级区域）
                "world-area-5015",                                                          // 君王之殿（二级区域）
                "world-area-5016",                                                          // 酣乐之殿（二级区域）
                "world-area-5017",                                                          // 生命之殿（二级区域）
                "world-area-5018",                                                          // 「赤王的水晶杯」（二级区域）
                "world-area-5019",                                                          // 「永恒绿洲」（二级区域）
                "world-area-5020",                                                          // 园圃之遗（二级区域）
                "world-area-50200",                                                         // 苍晶区（一级区域）
                "world-area-50201",                                                         // 未提供名称（二级区域）
                "world-area-50202",                                                         // 厄里那斯（二级区域）
                "world-area-50203",                                                         // 「特别温暖的地方」（二级区域）
                "world-area-50204",                                                         // 「很明亮的地方」（二级区域）
                "world-area-50205",                                                         // 海沫村（二级区域）
                "world-area-50206",                                                         // 「寂寞的地方」（二级区域）
                "world-area-50207",                                                         // 很高兴见到你（二级区域）
                "world-area-50208",                                                         // ？？？（二级区域）
                "world-area-5021",                                                          // 阿佩普的行宫花园（二级区域）
                "world-area-5022",                                                          // 「永恒绿洲」（二级区域）
                "world-area-50300",                                                         // 枫丹廷区（一级区域）
                "world-area-50301",                                                         // 露景泉（二级区域）
                "world-area-50302",                                                         // 未提供名称（二级区域）
                "world-area-50304",                                                         // 未提供名称（二级区域）
                "world-area-50305",                                                         // 未提供名称（二级区域）
                "world-area-50306",                                                         // 欧庇克莱歌剧院（二级区域）
                "world-area-50307",                                                         // 茉洁站（二级区域）
                "world-area-50308",                                                         // 塔拉塔海谷（二级区域）
                "world-area-50309",                                                         // 塞洛海原（二级区域）
                "world-area-50310",                                                         // 希望之路（二级区域）
                "world-area-50311",                                                         // 枫丹廷（二级区域）
                "world-area-50312",                                                         // 未提供名称（二级区域）
                "world-area-50313",                                                         // 未提供名称（二级区域）
                "world-area-50314",                                                         // 枫丹廷·灰河（二级区域）
                "world-area-50315",                                                         // 枫丹廷（二级区域）
                "world-area-50316",                                                         // 枫丹廷·利奥奈区（二级区域）
                "world-area-50317",                                                         // 枫丹廷·纳博内区（二级区域）
                "world-area-50318",                                                         // 枫丹廷·廷区水道枢纽（二级区域）
                "world-area-50319",                                                         // 枫丹廷·沫芒宫（二级区域）
                "world-area-50320",                                                         // 枫丹廷·瓦萨里回廊（二级区域）
                "world-area-50400",                                                         // 黎翡区（一级区域）
                "world-area-50401",                                                         // 管理区（二级区域）
                "world-area-50402",                                                         // (废弃)奎瑟尔的发条工坊（二级区域）
                "world-area-50403",                                                         // 生产区（二级区域）
                "world-area-50404",                                                         // 废弃生产区（二级区域）
                "world-area-50405",                                                         // 梅洛彼得堡（二级区域）
                "world-area-50406",                                                         // 芒索斯山东麓（二级区域）
                "world-area-50500",                                                         // 枫丹动能工程科学研究院区（一级区域）
                "world-area-50501",                                                         // 中央实验室遗址（二级区域）
                "world-area-50502",                                                         // 新枫丹科学院（二级区域）
                "world-area-50503",                                                         // 行政院（二级区域）
                "world-area-50504",                                                         // 资料院（二级区域）
                "world-area-50505",                                                         // 学术会堂（二级区域）
                "world-area-50506",                                                         // 玛丽安纪念公园（二级区域）
                "world-area-50507",                                                         // 德吕阿松林（二级区域）
                "world-area-50508",                                                         // 奎瑟尔的发条工坊（二级区域）
                "world-area-50600",                                                         // 伊黎耶林区（一级区域）
                "world-area-50700",                                                         // 莫尔泰区（一级区域）
                "world-area-50701",                                                         // 闭锁的遗迹塔（二级区域）
                "world-area-50702",                                                         // 未提供名称（二级区域）
                "world-area-50703",                                                         // 未提供名称（二级区域）
                "world-area-50704",                                                         // 未提供名称（二级区域）
                "world-area-50705",                                                         // 未提供名称（二级区域）
                "world-area-50706",                                                         // 某微观宇宙的肇始（二级区域）
                "world-area-50707",                                                         // ？？？（二级区域）
                "world-area-50708",                                                         // ？？？（二级区域）
                "world-area-50709",                                                         // ？？？（二级区域）
                "world-area-50710",                                                         // ？？？（二级区域）
                "world-area-50711",                                                         // ？？？（二级区域）
                "world-area-50712",                                                         // ？？？（二级区域）
                "world-area-50719",                                                         // 秋分山东侧（二级区域）
                "world-area-50720",                                                         // 卡布狄斯堡遗迹（二级区域）
                "world-area-50721",                                                         // 湖中垂柳（二级区域）
                "world-area-50722",                                                         // 幽林雾道（二级区域）
                "world-area-50723",                                                         // 优兰尼娅湖（二级区域）
                "world-area-50724",                                                         // 「锈舵」（二级区域）
                "world-area-50725",                                                         // 柔灯港（二级区域）
                "world-area-50726",                                                         // 伊黎耶之根（二级区域）
                "world-area-50727",                                                         // 自体自身之塔·上部（二级区域）
                "world-area-50728",                                                         // 自体自身之塔·中部（二级区域）
                "world-area-50729",                                                         // 自体自身之塔·下部（二级区域）
                "world-area-50730",                                                         // 未提供名称（二级区域）
                "world-area-50731",                                                         // 未提供名称（二级区域）
                "world-area-50732",                                                         // 未提供名称（二级区域）
                "world-area-50800",                                                         // 诺思托伊区（一级区域）
                "world-area-50801",                                                         // 褪色古堡（二级区域）
                "world-area-50802",                                                         // 佩特莉可镇（二级区域）
                "world-area-60100",                                                         // 坚岩隘谷（一级区域）
                "world-area-60101",                                                         // 坚岩隘谷（二级区域）
                "world-area-60102",                                                         // 分道誓约之厅（二级区域）
                "world-area-60103",                                                         // 始灾的边界（二级区域）
                "world-area-60104",                                                         // ？？？（二级区域）
                "world-area-60105",                                                         // ？？？（二级区域）
                "world-area-60106",                                                         // 「回声之子」（二级区域）
                "world-area-60107",                                                         // 硫晶支脉（二级区域）
                "world-area-60108",                                                         // 众岩之里（二级区域）
                "world-area-60109",                                                         // 隆崛坡（二级区域）
                "world-area-60200",                                                         // 万火之瓯（一级区域）
                "world-area-60201",                                                         // 夜魂试炼之所（二级区域）
                "world-area-60202",                                                         // 圣火竞技场（二级区域）
                "world-area-60203",                                                         // 圣火竞技场（二级区域）
                "world-area-60204",                                                         // 圣火竞技场·帕克斯神庙（二级区域）
                "world-area-60205",                                                         // 圣火竞技场·楚汶市集（二级区域）
                "world-area-60206",                                                         // 圣火竞技场·楚汶市集（二级区域）
                "world-area-60207",                                                         // 柴薪之丘（二级区域）
                "world-area-60300",                                                         // 涌流地（一级区域）
                "world-area-60301",                                                         // 「夜神之国」（二级区域）
                "world-area-60302",                                                         // 「流泉之众」（二级区域）
                "world-area-60303",                                                         // 溶水域（二级区域）
                "world-area-60304",                                                         // 浮土静界（二级区域）
                "world-area-60400",                                                         // 踞石山（一级区域）
                "world-area-60401",                                                         // 「悬木人」（二级区域）
                "world-area-60402",                                                         // 「夜神之国」（二级区域）
                "world-area-60403",                                                         // 彩石顶（二级区域）
                "world-area-60404",                                                         // 祖遗庙宇（二级区域）
                "world-area-60405",                                                         // 燃素开采研究所（二级区域）
                "world-area-60406",                                                         // 窃火者密岛（二级区域）
                "world-area-60500",                                                         // 镜璧山（一级区域）
                "world-area-60501",                                                         // ？？？（二级区域）
                "world-area-60502",                                                         // 荧草窟（二级区域）
                "world-area-60503",                                                         // 「烟谜主」（二级区域）
                "world-area-60504",                                                         // 焚风试炼处（二级区域）
                "world-area-60505",                                                         // （test）翼手龙部落（二级区域）
                "world-area-60506",                                                         // 谜土祭祀场（二级区域）
                "world-area-60507",                                                         // 「编织处」（二级区域）
                "world-area-60508",                                                         // 浮羽之湾（二级区域）
                "world-area-60509",                                                         // 漫曛谷（二级区域）
                "world-area-60510",                                                         // ？？？（二级区域）
                "world-area-60600",                                                         // 奥奇卡纳塔（一级区域）
                "world-area-60601",                                                         // ？？？（二级区域）
                "world-area-60602",                                                         // 流灰之街（二级区域）
                "world-area-60603",                                                         // 统律之心（二级区域）
                "world-area-60604",                                                         // 烬火炽燃所（二级区域）
                "world-area-60605",                                                         // 烬火炽燃所（二级区域）
                "world-area-60606",                                                         // 烬火炽燃所（二级区域）
                "world-area-60607",                                                         // 烬火炽燃所（二级区域）
                "world-area-60608",                                                         // 旧日的统律之心（二级区域）
                "world-area-60609",                                                         // 噩梦的温床（二级区域）
                "world-area-60610",                                                         // 托佐兹之岛（二级区域）
                "world-area-60611",                                                         // ？？？（二级区域）
                "world-area-60612",                                                         // 烬火炽燃所（二级区域）
                "world-area-60613",                                                         // 火鹦之塔（二级区域）
                "world-area-60614",                                                         // 幻蛇之宫（二级区域）
                "world-area-60615",                                                         // 空梦的起始（二级区域）
                "world-area-60616",                                                         // 七燃烧之井（二级区域）
                "world-area-60617",                                                         // 未提供名称（二级区域）
                "world-area-60700",                                                         // 安饶之野（一级区域）
                "world-area-60701",                                                         // 「沃陆之邦」（二级区域）
                "world-area-60702",                                                         // 石火坠陨处（二级区域）
                "world-area-60703",                                                         // 孑遗的留迹（二级区域）
                "world-area-60704",                                                         // 「天火之冠」（二级区域）
                "world-area-60705",                                                         // 觐山古道（二级区域）
                "world-area-60800",                                                         // 悠悠度假村（一级区域）
                "world-area-60801",                                                         // 悠悠集市（二级区域）
                "world-area-60802",                                                         // 彩彩崖（二级区域）
                "world-area-60803",                                                         // 呼呼丘（二级区域）
                "world-area-60804",                                                         // 浪浪湾（二级区域）
                "world-area-60805",                                                         // 刺梨岩（二级区域）
                "world-area-60806",                                                         // 提提岛（二级区域）
                "world-area-60807",                                                         // 刺梨镇（二级区域）
                "world-area-60808",                                                         // ？？？（二级区域）
                "world-area-60809",                                                         // ？？？（二级区域）
                "world-area-60810",                                                         // ？？？（二级区域）
                "world-area-60900",                                                         // 翘枝崖（一级区域）
                "world-area-60901",                                                         // 「花羽会」（二级区域）
                "world-area-70100",                                                         // 帕哈岛（一级区域）
                "world-area-70101",                                                         // 月矩力试验设计局（二级区域）
                "world-area-70102",                                                         // 南港（二级区域）
                "world-area-70103",                                                         // 北港（二级区域）
                "world-area-70104",                                                         // 绯沙盐沼（二级区域）
                "world-area-70105",                                                         // 终夜长茔（二级区域）
                "world-area-70200",                                                         // 伦波岛（一级区域）
                "world-area-70201",                                                         // 那夏镇（二级区域）
                "world-area-70202",                                                         // 叮铃哐啷蛋卷工坊（二级区域）
                "world-area-70203",                                                         // 北方训练场（二级区域）
                "world-area-70204",                                                         // 苔骨荒原（二级区域）
                "world-area-70205",                                                         // 星砂滩（二级区域）
                "world-area-70206",                                                         // 蓝珀湖（二级区域）
                "world-area-70207",                                                         // 刻拉蒂之眼（二级区域）
                "world-area-70208",                                                         // 空寂走廊（二级区域）
                "world-area-70209",                                                         // 苔骨荒原（二级区域）
                "world-area-70300",                                                         // 希汐岛（一级区域）
                "world-area-70301",                                                         // 霜月之坊（二级区域）
                "world-area-70302",                                                         // 沐光之台（二级区域）
                "world-area-70303",                                                         // 未提供名称（二级区域）
                "world-area-70304",                                                         // 守誓者的圣所（二级区域）
                "world-area-70305",                                                         // 近月的隙间（二级区域）
                "world-area-70306",                                                         // 遗誓者的圣所（二级区域）
                "world-area-70307",                                                         // 雷图礁（二级区域）
                "world-area-70308",                                                         // 「蟹之主的宫殿」（二级区域）
                "world-area-70309",                                                         // ？？？（二级区域）
                "world-area-70310",                                                         // 销毁车间（二级区域）
                "world-area-70400",                                                         // 虚海望（一级区域）
                "world-area-70401",                                                         // (test)波赫尤拉南港（二级区域）
                "world-area-70402",                                                         // 皮拉米达城（二级区域）
                "world-area-70403",                                                         // 噩影泽地（二级区域）
                "world-area-70404",                                                         // 魔女的花园（二级区域）
                "world-area-70405",                                                         // 雷德·米勒的「伟大财宝」（二级区域）
                "world-area-70500",                                                         // 逐浪野（一级区域）
                "world-area-70501",                                                         // 「末日后的乐园」（二级区域）
                "world-area-70502",                                                         // 西风戍垒（二级区域）
                "world-area-70503",                                                         // 安瓦蒂尼尔湖（二级区域）
                "world-area-70504",                                                         // 仙灵的王廷（二级区域）
                "world-area-70505",                                                         // 凯雷丝之翼（二级区域）
                "world-area-70506",                                                         // 厄布拉神柱（二级区域）
                "world-area-70600",                                                         // 烟硌山峰（一级区域）
                "world-area-70601",                                                         // 英灵的享殿（二级区域）
                "world-area-70602",                                                         // 望崖营壁（二级区域）
                "world-area-70603",                                                         // 苦壑之下（二级区域）
                "world-area-70604",                                                         // 靡穷深壑（二级区域）
                "world-area-70605",                                                         // 特辖地研究所（二级区域）
                "world-area-70606",                                                         // 苦厄之路（二级区域）
                "world-area-70607",                                                         // 苦壑崖（二级区域）
                "world-area-70700",                                                         // 杜南纳深坑（一级区域）
                "world-area-70701",                                                         // 雾灵渚（二级区域）
                "world-area-70702",                                                         // 杜南纳前进站（二级区域）
                "world-area-80100",                                                         // 古兽冰原（一级区域）
                "world-area-80101",                                                         // 凝露镇（二级区域）
                "world-area-80102",                                                         // 曙光车站（二级区域）
                "world-area-80103",                                                         // 巡猎者木屋（二级区域）
                "world-area-80200",                                                         // 永凝冻土（一级区域）
                "world-area-80201",                                                         // 海屑镇（二级区域）
                "world-area-80202",                                                         // 彩冰镇（二级区域）
                "world-area-80203",                                                         // 悲悼的圣所（二级区域）
                "world-area-80204",                                                         // 至冬堡（二级区域）
                "world-area-80205",                                                         // 格鲁波夫（二级区域）
                "world-area-80206",                                                         // 科洛列夫茨基剧院（二级区域）
                "world-area-80207",                                                         // 列车总站（二级区域）
                "world-area-80208",                                                         // 炉灰区（二级区域）
                "world-area-80209",                                                         // 克什尼克的炉心（二级区域）
                "world-area-80210",                                                         // 「冬契军」总部（二级区域）
                "world-area-80211",                                                         // 至冬宫（二级区域）
                "world-area-80300",                                                         // 霜殛寒峰（一级区域）
                "world-area-80301",                                                         // 赫斯珀利德斯之馆（二级区域）
                "world-area-80302",                                                         // 冰结的雷枝（二级区域）
                "world-area-80303",                                                         // 云上的祭台（二级区域）
                "world-area-80305",                                                         // 霜精的村落（二级区域）
                "world-area-80306",                                                         // 汐歌洞窟（二级区域）
                "world-area-80400",                                                         // 焰羽谷（一级区域）
                "world-area-80402",                                                         // 奥古洛夫镇（二级区域）
                "world-area-80403",                                                         // 生栖树沼（二级区域）
                "world-area-80404",                                                         // 念祷的礼堂（二级区域）
                "world-area-80500",                                                         // 白桦雪葬地（一级区域）
                "world-area-80501",                                                         // 谒圣山峡（二级区域）
                "world-area-80502",                                                         // 白冕宫（二级区域）
                "world-area-80503",                                                         // ？？？（二级区域）
                "world-area-80504",                                                         // 霜冻的王厅（二级区域）
                "world-area-80505",                                                         // 永恒无忧的庭院（二级区域）
                "world-area-82000",                                                         // 新基捷城（一级区域）
                "world-area-82001",                                                         // 雪桦车站（二级区域）
                "world-area-82002",                                                         // 「大枢纽」（二级区域）
                "world-area-82003",                                                         // 皇家轨道运输局（二级区域）
                "world-area-82004",                                                         // 新基捷城市区（二级区域）
                "world-area-82005",                                                         // 晶矿精炼厂（二级区域）
                "world-area-82007",                                                         // 晶树溶洞（二级区域）
                // "world-area-82008",                                                      // 无双语名称（二级区域）
                "world-area-82009",                                                         // 贝洛沃迪港（二级区域）
                "world-area-82010",                                                         // 矿底的阴影浮流之地（二级区域）
                "world-area-83000",                                                         // 如翼之峰（一级区域）
                "world-area-82006",                                                         // 克什尼克矿区（二级区域）
                "world-area-83001",                                                         // 特普洛绿洲（二级区域）
                "world-area-83002",                                                         // 慈皑圣原（二级区域）
                "world-area-83003",                                                         // 星贯长峡（二级区域）
                "world-area-83004",                                                         // 旧基捷城（二级区域）
                "world-area-83005",                                                         // 古鳞者空窟（二级区域）
                // "world-area-83006",                                                      // 无双语名称（二级区域）
                "world-area-83007",                                                         // 影中高塔之谷（二级区域）
                "world-area-99100",                                                         // 未提供名称（一级区域）
                "world-area-99101",                                                         // 未提供名称（一级区域）
            ],
        },
        // #endregion scene:teyvat

        // #region scene:enkanomiya 渊下宫
        "enkanomiya": {
            "source": "scene-5",                                                            // 渊下宫
            // 客户端原生红边贴图及外侧填充。
            "boundary": "resource-boundary-69c2257315b04d1b5c2af8b6",
            // #region maskGroups 遮罩片区；仅整理查看入口，不合并条件或推断互斥。
            // 标记位置由组内每张图片的中心取算术平均，不维护手工坐标。
            "maskGroups": {
            },
            // #endregion maskGroups
            "labels": [
                // #region surfaceLabels 地表及独立场景原生文字
                "map-place-57e3fb8fab74628484765abe",                                       // 八衢彦之地
                "map-place-d99bd98ef645d0905dc74da5",                                       // 歧之地
                "map-place-362db3aa405efd8648dcecd7",                                       // 八衢姬之地
                "map-place-687461e5edae52a160aed0ee",                                       // 大日御舆
                "map-place-df816bd96e74bd7bd9ff9f52",                                       // 蛇肠之路
                "map-place-45806e62edd94e9d647bc288",                                       // 狭间之街
                "map-place-f609931a9a988f5df1dd393c",                                       // 渊下宫
                "map-place-778283c777b552760ceaa88f",                                       // 蛇心之地
                "map-place-24ee1878409bb53178982a50",                                       // 常夜灵庙
                // #endregion surfaceLabels
            ],
            "places": [
                // #region places:world-area-3700 渊下宫
                "point-5-1",                                                                // 传送锚点
                "point-5-10",                                                               // 传送锚点
                "point-5-12",                                                               // 传送锚点
                "point-5-14",                                                               // 传送锚点
                "point-5-17",                                                               // 传送锚点
                "point-5-2",                                                                // 传送锚点
                "point-5-20",                                                               // 传送锚点
                "point-5-21",                                                               // 传送锚点
                "point-5-22",                                                               // 传送锚点
                "point-5-24",                                                               // 传送锚点
                "point-5-25",                                                               // 传送锚点
                "point-5-26",                                                               // 传送锚点
                "point-5-27",                                                               // 传送锚点
                "point-5-29",                                                               // 传送锚点
                "point-5-3",                                                                // 传送锚点
                "point-5-30",                                                               // 传送锚点
                "point-5-31",                                                               // 传送锚点
                "point-5-32",                                                               // 传送锚点
                "point-5-33",                                                               // 传送锚点
                "point-5-34",                                                               // 传送锚点
                "point-5-35",                                                               // 传送锚点
                "point-5-4",                                                                // 传送锚点
                "point-5-6",                                                                // 传送锚点
                "point-5-9",                                                                // 传送锚点
                // #endregion places:world-area-3700

                // #region places:unassigned 待分区
                // #endregion places:unassigned
            ],
            "areas": [
                "world-area-3700",                                                          // 渊下宫（一级区域）
                "world-area-3701",                                                          // 蛇肠之路（二级区域）
                "world-area-3702",                                                          // 大日御舆（二级区域）
                "world-area-3703",                                                          // 狭间之街（二级区域）
                "world-area-3704",                                                          // 常夜灵庙（二级区域）
                "world-area-3705",                                                          // 蛇心之地（二级区域）
                "world-area-3706",                                                          // 八衢彦之地（二级区域）
                "world-area-3707",                                                          // 八衢姬之地（二级区域）
                "world-area-3708",                                                          // 歧之地（二级区域）
                "world-area-3709",                                                          // 龙蜥研究所（二级区域）
            ],
        },
        // #endregion scene:enkanomiya

        // #region scene:the_chasm_underground_mines 层岩巨渊·地下矿区
        "the_chasm_underground_mines": {
            "source": "scene-6",                                                            // 层岩巨渊·地下矿区
            // 客户端原生红边贴图及外侧填充。
            "boundary": "resource-boundary-73b74e98594d2e2ae8132d88",
            // #region maskGroups 遮罩片区；仅整理查看入口，不合并条件或推断互斥。
            // 标记位置由组内每张图片的中心取算术平均，不维护手工坐标。
            "maskGroups": {
            },
            // #endregion maskGroups
            "labels": [
                // #region surfaceLabels 地表及独立场景原生文字
                "map-place-7c8c7e8705ed2630a6b6b5fc",                                       // 巨渊主矿区
                "map-place-3fba39a1cffaa214a592cd67",                                       // 荧光狭道
                "map-place-6dc26c746c1f6a28cc85d17f",                                       // 临时主矿道
                "map-place-cf3a9b584e395318d38f2861",                                       // 巨蛇岩洞
                "map-place-81a62ffa028fb4f783f60fc0",                                       // 层岩巨渊·地下矿区
                "map-place-1fbb890eeed9b794efc9e326",                                       // 无名遗迹
                "map-place-6fd02d3172b68de743f877f4",                                       // 崎岖石厅
                "map-place-40204312bd923ab084b32de2",                                       // 地下水泽
                // #endregion surfaceLabels
            ],
            "places": [
                // #region places:world-area-3900 层岩巨渊·地下矿区
                "point-6-1",                                                                // 传送锚点
                "point-6-10",                                                               // 传送锚点
                "point-6-11",                                                               // 传送锚点
                "point-6-12",                                                               // 传送锚点
                "point-6-13",                                                               // 传送锚点
                "point-6-14",                                                               // 传送锚点
                "point-6-15",                                                               // 层岩巨渊安全技术员·瑾武
                "point-6-16",                                                               // 层岩巨渊安全技术员·瑾武
                "point-6-17",                                                               // 传送锚点
                // "point-6-18",                                                               // 未提供名称
                "point-6-19",                                                               // 巨渊深底
                "point-6-2",                                                                // 传送锚点
                "point-6-3",                                                                // 传送锚点
                "point-6-4",                                                                // 传送锚点
                "point-6-5",                                                                // 传送锚点
                "point-6-6",                                                                // 传送锚点
                "point-6-7",                                                                // 传送锚点
                "point-6-8",                                                                // 传送锚点
                "point-6-9",                                                                // 传送锚点
                // #endregion places:world-area-3900

                // #region places:unassigned 待分区
                // #endregion places:unassigned
            ],
            "areas": [
                "world-area-3900",                                                          // 层岩巨渊·地下矿区（一级区域）
                "world-area-3901",                                                          // 临时主矿道（二级区域）
                "world-area-3902",                                                          // 巨渊主矿区（二级区域）
                "world-area-3903",                                                          // 地下水泽（二级区域）
                "world-area-3904",                                                          // 崎岖石厅（二级区域）
                "world-area-3905",                                                          // 无名遗迹（二级区域）
                "world-area-3906",                                                          // 荧光狭道（二级区域）
                "world-area-3907",                                                          // 巨蛇岩洞（二级区域）
            ],
        },
        // #endregion scene:the_chasm_underground_mines

        // #region scene:scene-9 金苹果群岛
        "scene-9": {
            "source": "scene-9",                                                            // 金苹果群岛
            // 客户端原生红边贴图及外侧填充。
            "boundary": "resource-boundary-50ebddf4846c5b917fb95a02",
            // #region maskGroups 遮罩片区；仅整理查看入口，不合并条件或推断互斥。
            // 标记位置由组内每张图片的中心取算术平均，不维护手工坐标。
            "maskGroups": {
                // 地图区域 30；保留该片区的全部图像。
                "mask-area-30": [
                    "resource-atlas-0a06e9983e646d7025ae27cc",
                    "resource-atlas-02aeedb5f8bfaab1544e2294",
                    "resource-atlas-041869108f6650f625c301be",
                    "resource-atlas-f4dad6cf9d2ec3d9a4436695",
                    "resource-atlas-32de18edd34c90c80abf95d4",
                    "resource-atlas-f4379fc8e0e7270c6a5dd24a",
                    "resource-atlas-c0fefa9bd7f164577bd9e1cd",
                    "resource-atlas-2505123cd84ddb598609849c",
                    "resource-atlas-30ee021e2b6a7720c25014d8",
                    "resource-atlas-2e52912a8a91d88aae0d472d",
                ],
                // 地图区域 31；保留该片区的全部图像。
                "mask-area-31": [
                    "resource-atlas-1e2083f284c92e3cdf09725f",
                    "resource-atlas-08813192fad06bf62ae38dc5",
                    "resource-atlas-56a704c3cc6647740aff3675",
                    "resource-atlas-15a33fb6dfdfd140a688bbd1",
                ],
                // 地图区域 32；保留该片区的全部图像。
                "mask-area-32": [
                    "resource-atlas-7b8a40bff984ee7663f03d17",
                    "resource-atlas-f5176894beaeadceb84d0c43",
                    "resource-atlas-10336cd3813847e2e330411c",
                ],
                // 地图区域 33；保留该片区的全部图像。
                "mask-area-33": [
                    "resource-atlas-a003f4812de730cbffd2ba2d",
                    "resource-atlas-33dc832e3ce19cbdeaa9e5f2",
                ],
            },
            // #endregion maskGroups
            "labels": [
                // #region surfaceLabels 地表及独立场景原生文字
                "map-place-6d77ba033e0c953981787131",                                       // 双双岛
                "map-place-a3d6e8abba0808b67c55eb7d",                                       // 破破岛
                "map-place-da4d3dbf92a104023625fcbe",                                       // 危危岛
                "map-place-403162ce3560a505fa5860e7",                                       // 布丁岛
                // #endregion surfaceLabels
            ],
            "places": [
                // #region places:world-area-102100 布丁岛
                // "point-9-11",                                                               // 未提供名称
                // "point-9-13",                                                               // 未提供名称
                // "point-9-48",                                                               // 未提供名称
                "point-9-5",                                                                // 传送锚点
                "point-9-56",                                                               // 传送锚点
                // "point-9-9",                                                                // 未提供名称
                // #endregion places:world-area-102100

                // #region places:world-area-102200 双双岛
                // "point-9-15",                                                               // 未提供名称
                // "point-9-17",                                                               // 未提供名称
                // "point-9-19",                                                               // 未提供名称
                "point-9-35",                                                               // 传送锚点
                // "point-9-50",                                                               // 未提供名称
                // "point-9-52",                                                               // 未提供名称
                "point-9-6",                                                                // 传送锚点
                "point-9-62",                                                               // 传送锚点
                // #endregion places:world-area-102200

                // #region places:world-area-102300 破破岛
                // "point-9-27",                                                               // 未提供名称
                "point-9-34",                                                               // 传送锚点
                "point-9-60",                                                               // 传送锚点
                "point-9-7",                                                                // 传送锚点
                // #endregion places:world-area-102300

                // #region places:world-area-102400 危危岛
                // "point-9-29",                                                               // 未提供名称
                "point-9-33",                                                               // 传送锚点
                // "point-9-54",                                                               // 未提供名称
                "point-9-8",                                                                // 传送锚点
                // #endregion places:world-area-102400

                // #region places:unassigned 待分区
                // #endregion places:unassigned
            ],
            "areas": [
                "world-area-102100",                                                        // 布丁岛（一级区域）
                "world-area-102200",                                                        // 双双岛（一级区域）
                "world-area-102300",                                                        // 破破岛（一级区域）
                "world-area-102400",                                                        // 危危岛（一级区域）
            ],
        },
        // #endregion scene:scene-9

        // #region scene:veluriyam_mirage 琉形蜃境
        "veluriyam_mirage": {
            "source": "scene-10",                                                           // 琉形蜃境
            "maskGroups": {},
            "labels": [
                "map-place-da2509cd9bb762a1a6b085ea",                                       // 银瓶庭院
                "map-place-cb8713c1f8bfa5ff6da7a772",                                       // 蔓生溪谷
                "map-place-440ea72a006cb1b6da3984ef",                                       // 隐众游园
                "map-place-915aae35479e207c7033e85a",                                       // 寄想者剧场
            ],
            "places": [
                // #region places:world-area-102500 银瓶庭院
                "point-10-2",                                                               // 传送锚点
                "point-10-3",                                                               // 传送锚点
                // "point-10-7",                                                            // 召唤浪船；缺少图标、描述
                "point-10-8",                                                               // 传送锚点
                // "point-10-18",                                                           // 缺少原始名称、描述
                // #endregion places:world-area-102500

                // #region places:world-area-102600 蔓生溪谷
                "point-10-4",                                                               // 传送锚点
                "point-10-9",                                                               // 传送锚点
                "point-10-20",                                                              // 传送锚点
                // #endregion places:world-area-102600

                // #region places:world-area-102700 隐众游园
                "point-10-5",                                                               // 传送锚点
                // "point-10-16",                                                           // 缺少原始名称
                // "point-10-19",                                                           // 缺少原始名称、描述
                // #endregion places:world-area-102700

                // #region places:world-area-102800 寄想者剧场
                "point-10-6",                                                               // 传送锚点
                // "point-10-10",                                                           // 召唤浪船；缺少图标、描述
                // "point-10-12",                                                           // 召唤浪船；缺少图标、描述
                "point-10-13",                                                              // 传送锚点
                // #endregion places:world-area-102800

                // #region places:unassigned 待分区
                // #endregion places:unassigned
            ],
            "areas": [
                "world-area-102500",                                                        // 银瓶庭院（一级区域）
                "world-area-102600",                                                        // 蔓生溪谷（一级区域）
                "world-area-102700",                                                        // 隐众游园（一级区域）
                "world-area-102800",                                                        // 寄想者剧场（一级区域）
            ],
        },
        // #endregion scene:veluriyam_mirage

        // #region scene:sea_of_bygone_eras 旧日之海
        "sea_of_bygone_eras": {
            "source": "scene-11",                                                           // 旧日之海
            // 客户端原生红边贴图及外侧填充。
            "boundary": "resource-boundary-bff721b7ddcd68e2bc4c005a",
            // #region maskGroups 遮罩片区；仅整理查看入口，不合并条件或推断互斥。
            // 标记位置由组内每张图片的中心取算术平均，不维护手工坐标。
            "maskGroups": {
                // 分层地图：雅努斯通道 / 卡皮托利姆；按源图层组归类，条件独立计算。
                "mask-layer-group-1160004": [
                    "resource-atlas-7967f5fb279ec5e9750ca46f",
                    "resource-atlas-26b78bce8393f68011692e17",
                    "resource-atlas-e7fd2d1b2c124fd400b07b25",
                ],
                // 分层地图：黄金宫殿·下层 / 黄金宫殿·上层；按源图层组归类，条件独立计算。
                "mask-layer-group-1160007": [
                    "resource-atlas-53a734423046dddaf2873beb",
                    "resource-atlas-13dfe690f1fa8b0cd402f8b0",
                ],
            },
            // #endregion maskGroups
            "labels": [
                // #region labels 原生地图文字；本身不需要图标。
                "map-place-47300de05ea4d6f0c21e0718",                                       // 卡皮托林山
                "map-place-e97acbdd454ac464a1de5269",                                       // 优恩花园
                "map-place-1bac966b923eb6353b8791fc",                                       // 谐律院
                "map-place-ca6798a7bf9106c794e56a11",                                       // 安提库旧港
                "map-place-e97fcb830deb962764f37998",                                       // 沙中故里
                "map-place-13d3685bd6eacbe65ffb0aff",                                       // 卡皮托林山
                "map-place-3cfd6e285a59c95dea847c1f",                                       // 崇高大道
                "map-place-98fdbda53c20cd91f408aec1",                                       // 崇高大道
                "map-place-03750e7bc7abdafedb25c5f8",                                       // 沙中故里
                "map-place-2b1856192fff77e9e4e5c131",                                       // 卡皮托林山
                "map-place-11dc850c0a1a59a479754279",                                       // 安提库旧港
                "map-place-e2ca4f1480d384ad28ee619b",                                       // 谐律院
                "map-place-64b29a5f153ab5957b3c230b",                                       // 切萨勒姆宫
                "map-place-e661ed616867c74bfe95ef3c",                                       // 失梦的国土
                "map-place-3b7f977491b4efb0772798b3",                                       // 失梦的国土
                "map-place-db8611dd33dcc4be3ddff17c",                                       // 谐律院
                "map-place-0b9d8e3e6e8361ee7902caab",                                       // 雅努斯之门
                "map-place-ed6d2dc98cf2eb95e4c0fe92",                                       // 沙中故里
                "map-place-5d6b9ec73b0202273c8f2426",                                       // 崇高大道
                "map-place-7d5315c192ff5c513bf39281",                                       // 谐律院
                "map-place-4e19e6737c8e3b22aa778241",                                       // 失梦的国土
                // #endregion labels
                // #region surfaceLabels 地表及独立场景原生文字
                "map-place-2cfde07de8b7539918e20ff6",                                       // 切萨勒姆宫
                "map-place-dbc26f90824ceb478a7f9d2f",                                       // 安提库旧港
                "map-place-7f0a999d52d237f0eb7bb76d",                                       // 优恩花园
                "map-place-6ef95224de3255228a8235ad",                                       // 旧日之海
                "map-place-52e1c3ee91cee4fcbe7a9741",                                       // 谐律院
                "map-place-23d7ba58be7acfcd05ce8c9f",                                       // 崇高大道
                "map-place-4abbcecd02f26c5936cca333",                                       // 卡皮托林山
                "map-place-c6aaa1367a589ce695b57682",                                       // 雅努斯之门
                // #endregion surfaceLabels
            ],
            "places": [
                // #region places:world-area-560000 旧日之海
                "point-11-1",                                                               // 传送锚点
                "point-11-10",                                                              // 传送锚点
                "point-11-11",                                                              // 传送锚点
                "point-11-12",                                                              // 传送锚点
                "point-11-13",                                                              // 传送锚点
                "point-11-14",                                                              // 传送锚点
                "point-11-15",                                                              // 传送锚点
                "point-11-16",                                                              // 传送锚点
                "point-11-17",                                                              // 传送锚点
                "point-11-2",                                                               // 传送锚点
                "point-11-24",                                                              // 传送锚点
                "point-11-27",                                                              // 传送锚点
                "point-11-28",                                                              // 传送锚点
                "point-11-3",                                                               // 传送锚点
                "point-11-5",                                                               // 传送锚点
                "point-11-7",                                                               // 传送锚点
                "point-11-9",                                                               // 传送锚点
                // #endregion places:world-area-560000

                // #region places:unassigned 待分区
                // #endregion places:unassigned
            ],
            "areas": [
                "world-area-560000",                                                        // 旧日之海（一级区域）
                "world-area-560001",                                                        // 雅努斯之门（二级区域）
                "world-area-560002",                                                        // 切萨勒姆宫（二级区域）
                "world-area-560003",                                                        // 安提库旧港（二级区域）
                "world-area-560004",                                                        // 优恩花园（二级区域）
                "world-area-560005",                                                        // 安息之殿（二级区域）
                "world-area-560006",                                                        // 崇高大道（二级区域）
                "world-area-560007",                                                        // 谐律院（二级区域）
                "world-area-560008",                                                        // 卡皮托林山（二级区域）
                "world-area-560009",                                                        // 黄金的大宫（二级区域）
            ],
        },
        // #endregion scene:sea_of_bygone_eras

        // #region scene:simulanka 希穆兰卡
        "simulanka": {
            "source": "scene-100",                                                          // 希穆兰卡
            // #region maskGroups 遮罩片区；仅整理查看入口，不合并条件或推断互斥。
            // 标记位置由组内每张图片的中心取算术平均，不维护手工坐标。
            "maskGroups": {
                // 地图区域 57；保留该片区的全部图像。
                "mask-area-57": [
                    "resource-atlas-c7bf11c0d145640203f52d6e",
                ],
            },
            // #endregion maskGroups
            "labels": [
                // #region labels 原生地图文字；本身不需要图标。
                "map-place-97beea8e51a57acebf8cc64c",                                       // 沙中故里
                "map-place-f31b2568e9a904206706ef29",                                       // 失梦的国土
                // #endregion labels
                // #region surfaceLabels 地表及独立场景原生文字
                "map-place-70c93aba940eb84faf809e84",                                       // 赐福森林
                "map-place-e3ab1210892a05e3608f6167",                                       // 破碎之海
                "map-place-8f63e837cc9cb4b775d7883d",                                       // 星轨王城
                // #endregion surfaceLabels
            ],
            "places": [
                // #region places:world-area-102900 赐福森林
                "point-100-11",                                                             // 传送锚点
                "point-100-17",                                                             // 传送锚点
                "point-100-5",                                                              // 传送锚点
                "point-100-6",                                                              // 传送锚点
                "point-100-7",                                                              // 传送锚点
                "point-100-8",                                                              // 传送锚点
                "point-100-9",                                                              // 传送锚点
                // #endregion places:world-area-102900

                // #region places:world-area-103000 星轨王城
                "point-100-12",                                                             // 传送锚点
                "point-100-13",                                                             // 传送锚点
                "point-100-14",                                                             // 传送锚点
                "point-100-15",                                                             // 传送锚点
                "point-100-16",                                                             // 传送锚点
                // #endregion places:world-area-103000

                // #region places:world-area-103100 破碎之海
                "point-100-2",                                                              // 传送锚点
                "point-100-20",                                                             // 传送锚点
                "point-100-3",                                                              // 传送锚点
                "point-100-31",                                                             // 传送锚点
                "point-100-4",                                                              // 传送锚点
                // #endregion places:world-area-103100

                // #region places:unassigned 待分区
                // #endregion places:unassigned
            ],
            "areas": [
                "world-area-102900",                                                        // 赐福森林（一级区域）
                "world-area-102901",                                                        // 雨歌塘（二级区域）
                "world-area-102902",                                                        // 铃风王国（二级区域）
                "world-area-102903",                                                        // 赐福小屋（二级区域）
                "world-area-103000",                                                        // 星轨王城（一级区域）
                "world-area-103001",                                                        // 星轨王城（二级区域）
                "world-area-103100",                                                        // 破碎之海（一级区域）
                "world-area-103101",                                                        // 碎裂的积木矿窟（二级区域）
                "world-area-103201",                                                        // 叠架村（二级区域）
            ],
        },
        // #endregion scene:simulanka

        // #region scene:ancient_sacred_mountain 远古圣山
        "ancient_sacred_mountain": {
            "source": "scene-101",                                                          // 远古圣山
            // 客户端原生红边贴图及外侧填充。
            "boundary": "resource-boundary-a7e3a2641aa89c86ce244c58",
            // #region maskGroups 遮罩片区；仅整理查看入口，不合并条件或推断互斥。
            // 标记位置由组内每张图片的中心取算术平均，不维护手工坐标。
            "maskGroups": {
                // 地图区域 70；保留该片区的全部图像。
                "mask-area-70": [
                    "resource-atlas-c8f5542bceda89593050de1f",
                ],
                // 分层地图：圣山之心 / 远古圣山的龙居地；按源图层组归类，条件独立计算。
                "mask-layer-group-10180001": [
                    "resource-atlas-dbb3b8f9c4fb8f66404fb0f8",
                    "resource-atlas-4f77fdaeaeb0c6b864f90637",
                    "resource-atlas-89cd46450af391be84484fe4",
                    "resource-atlas-a789bbdeee218f970fd5a2bf",
                    "resource-atlas-7c7c61e205d30d1d666cd56d",
                    "resource-atlas-ba5b3ebb7e7748ad335fdad7",
                    "resource-atlas-27ab772db3cc69abc6567d8d",
                ],
            },
            // #endregion maskGroups
            "labels": [
                // #region labels 原生地图文字；本身不需要图标。
                "map-place-d79c50f4613ec4651ce9a81e",                                       // 支离武备所
                "map-place-304d4faeb5145e26306b8c8e",                                       // 力向逆心
                "map-place-32d5ac3572be5f27fd3db154",                                       // 审议之庭
                "map-place-46d760506089d348b4f2b245",                                       // 衍术阵列
                "map-place-32d2b5a1aa114f7a9c4713cc",                                       // 圣山之心
                "map-place-03560c29ccba837aacde322f",                                       // 拟星的台座
                // #endregion labels
                // #region surfaceLabels 地表及独立场景原生文字
                "map-place-be74bd848f88598a438a4932",                                       // 聚火祭验所
                "map-place-a53a15f58882ef9df5e888c3",                                       // 分流识海
                "map-place-4486341060124f7b977e0fd5",                                       // 大日御舆
                "map-place-d8ce8c2a70ea4384343068c5",                                       // 候召的厅堂
                "map-place-496a4c3ec3b4f59208d82663",                                       // 蛇心之地
                "map-place-d32d640e9a61cda40a092b3d",                                       // 远古圣山
                "map-place-e4f133be9f7e7b093de565b1",                                       // 八衢彦之地
                "map-place-7a5ec668b1c1ee2fd8799957",                                       // 八衢姬之地
                "map-place-978ee62af514f6466beb64cb",                                       // 歧之地
                // #endregion surfaceLabels
            ],
            "places": [
                // #region places:world-area-680000 远古圣山
                "point-101-11",                                                             // 传送锚点
                "point-101-12",                                                             // 传送锚点
                "point-101-13",                                                             // 传送锚点
                "point-101-14",                                                             // 传送锚点
                "point-101-15",                                                             // 传送锚点
                "point-101-16",                                                             // 传送锚点
                "point-101-17",                                                             // 传送锚点
                "point-101-18",                                                             // 传送锚点
                "point-101-19",                                                             // 传送锚点
                "point-101-2",                                                              // 传送锚点
                "point-101-20",                                                             // 传送锚点
                "point-101-21",                                                             // 传送锚点
                "point-101-22",                                                             // 传送锚点
                "point-101-3",                                                              // 传送锚点
                "point-101-4",                                                              // 传送锚点
                "point-101-5",                                                              // 传送锚点
                "point-101-6",                                                              // 传送锚点
                "point-101-7",                                                              // 传送锚点
                "point-101-8",                                                              // 传送锚点
                // #endregion places:world-area-680000

                // #region places:unassigned 待分区
                // #endregion places:unassigned
            ],
            "areas": [
                "world-area-680000",                                                        // 远古圣山（一级区域）
                "world-area-680001",                                                        // 候召的厅堂（二级区域）
                "world-area-680002",                                                        // 分流识海（二级区域）
                "world-area-680003",                                                        // 聚火祭验所（二级区域）
                "world-area-680004",                                                        // 审议之庭（二级区域）
                "world-area-680005",                                                        // 衍术阵列（二级区域）
                "world-area-680006",                                                        // 力向逆心（二级区域）
                "world-area-680007",                                                        // 支离武备所（二级区域）
                "world-area-680008",                                                        // 拟星的台座（二级区域）
                "world-area-680009",                                                        // 圣山之心（二级区域）
                "world-area-680010",                                                        // 未提供名称（二级区域）
                "world-area-680011",                                                        // 未提供名称（二级区域）
            ],
        },
        // #endregion scene:ancient_sacred_mountain

        // #region scene:scene-102 霜月
        "scene-102": {
            "source": "scene-102",                                                          // 霜月
            // 客户端原生红边贴图及外侧填充。
            "boundary": "resource-boundary-8253c89860a8ab3b385001c1",
            // #region maskGroups 遮罩片区；仅整理查看入口，不合并条件或推断互斥。
            // 标记位置由组内每张图片的中心取算术平均，不维护手工坐标。
            "maskGroups": {
                // 地图区域 123；原生覆盖图，不与外围雾合并。
                "mask-area-123": [
                    "resource-atlas-17838e1c9865f78fc7082d65",
                ],
                // 地图区域 140；保留该片区的全部图像。
                "mask-area-140": [
                    "resource-atlas-87309460e1b0e8b50993e246",
                ],
                // 分层地图：乌吉恩圈·动力引擎 / 天攀艏；按源图层组归类，条件独立计算。
                "mask-layer-group-10290003": [
                    "resource-atlas-8fc51bce8d84d61a77ee49d0",
                    "resource-atlas-f3f16f7b0f4433c6b8aa44b9",
                ],
                // 分层地图：卡菈格警备场；按源图层组归类，条件独立计算。
                "mask-layer-group-10290005": [
                    "resource-atlas-57f6ed7bf0ac379a8e33901d",
                ],
                // 分层地图：努尔寂石阵列；按源图层组归类，条件独立计算。
                "mask-layer-group-10290012": [
                    "resource-atlas-4ea97741a08d9ff0075a7ca2",
                ],
                // 分层地图：水源浮岛；按源图层组归类，条件独立计算。
                "mask-layer-group-10290009": [
                    "resource-atlas-83143a9ac0dd6da7a19959f8",
                ],
                // 分层地图：乌吉恩圈·地下洞穴；按源图层组归类，条件独立计算。
                "mask-layer-group-10290002": [
                    "resource-atlas-87c5982eebff66dd67252223",
                    "resource-atlas-430b688ce3636be7fad87b0c",
                ],
            },
            // #endregion maskGroups
            "labels": [
                // #region surfaceLabels 地表及独立场景原生文字
                "map-place-ddb0fd12e0fa1ed21ffbcff0",                                       // 努尔寂石阵列
                "map-place-c52e18383c66855c9f4f4788",                                       // 月之暗面
                "map-place-02256b95067471148479f7c8",                                       // 乌吉恩圈
                "map-place-3460e704e361409d24c70016",                                       // 伊比尼伯龙之眼
                "map-place-e344741f565bf86eb803cbdd",                                       // 月之暗面
                "map-place-3f53c4acf22f9960280ce1f2",                                       // 幕形态黑体物质笼实验室
                "map-place-c492d7b0a7daf8f0ec154923",                                       // 金屋
                "map-place-fa12ad11513b3fc41a9eba5a",                                       // 月荡海
                "map-place-ab5a220d208df0ed3c5defc0",                                       // 旅者环形山
                "map-place-afdc77b1f92cd1db5303b421",                                       // 月之高地
                "map-place-83d19e08ff8dae4988068e31",                                       // 古月风暴研究所
                "map-place-9a3c7258111097ba10d6c292",                                       // 月荡海
                "map-place-ed7e6cd6c8352c496c93ea46",                                       // 浮沤泊
                // #endregion surfaceLabels
            ],
            "places": [
                // #region places:world-area-770000 月之高地
                "point-102-11",                                                             // 传送锚点
                "point-102-15",                                                             // 传送锚点
                "point-102-16",                                                             // 传送锚点
                "point-102-17",                                                             // 传送锚点
                "point-102-2",                                                              // 传送锚点
                "point-102-20",                                                             // 传送锚点
                "point-102-3",                                                              // 传送锚点
                "point-102-36",                                                             // 传送锚点
                "point-102-37",                                                             // 传送锚点
                "point-102-4",                                                              // 传送锚点
                "point-102-45",                                                             // 传送锚点
                "point-102-46",                                                             // 传送锚点
                "point-102-47",                                                             // 传送锚点
                "point-102-48",                                                             // 传送锚点
                "point-102-49",                                                             // 传送锚点
                "point-102-5",                                                              // 传送锚点
                "point-102-54",                                                             // 传送锚点
                "point-102-56",                                                             // 传送锚点
                "point-102-6",                                                              // 传送锚点
                "point-102-7",                                                              // 传送锚点
                "point-102-8",                                                              // 传送锚点
                // #endregion places:world-area-770000

                // #region places:world-area-770100 月荡海
                "point-102-18",                                                             // 传送锚点
                "point-102-19",                                                             // 传送锚点
                "point-102-34",                                                             // 传送锚点
                "point-102-39",                                                             // 传送锚点
                "point-102-43",                                                             // 传送锚点
                "point-102-50",                                                             // 传送锚点
                "point-102-62",                                                             // 传送锚点
                // #endregion places:world-area-770100

                // #region places:world-area-770200 月之暗面
                "point-102-24",                                                             // 传送锚点
                "point-102-25",                                                             // 传送锚点
                "point-102-32",                                                             // 传送锚点
                "point-102-33",                                                             // 传送锚点
                "point-102-51",                                                             // 传送锚点
                // #endregion places:world-area-770200

                // #region places:unassigned 待分区
                // #endregion places:unassigned
            ],
            "areas": [
                "world-area-770000",                                                        // 月之高地（一级区域）
                "world-area-770001",                                                        // 伊比尼伯龙之眼（二级区域）
                "world-area-770002",                                                        // 乌吉恩圈（二级区域）
                "world-area-770003",                                                        // 星空生物捕捉站（二级区域）
                "world-area-770004",                                                        // 浮沤泊（二级区域）
                "world-area-770005",                                                        // 古月风暴研究所（二级区域）
                "world-area-770006",                                                        // 金屋（二级区域）
                "world-area-770007",                                                        // 玛歌的温室（二级区域）
                "world-area-770008",                                                        // 卡菈格警备场（二级区域）
                "world-area-770009",                                                        // 乌吉恩圈·动力引擎（二级区域）
                "world-area-770010",                                                        // 奔月者号（二级区域）
                "world-area-770011",                                                        // 努尔寂石阵列（二级区域）
                "world-area-770012",                                                        // 望月者号（二级区域）
                "world-area-770013",                                                        // 旅者环形山（二级区域）
                "world-area-770100",                                                        // 月荡海（一级区域）
                "world-area-770101",                                                        // 幕形态黑体物质笼实验室（二级区域）
                "world-area-770200",                                                        // 月之暗面（一级区域）
                "world-area-770201",                                                        // 月心罅隙（二级区域）
            ],
        },
        // #endregion scene:scene-102

        // #region scene:temple_of_space 空之神殿
        "temple_of_space": {
            "source": "scene-103",                                                          // 空之神殿
            // 客户端原生红边贴图及外侧填充。
            "boundary": "resource-boundary-76b7a132920a29b3a4168320",
            // #region maskGroups 遮罩片区；仅整理查看入口，不合并条件或推断互斥。
            // 标记位置由组内每张图片的中心取算术平均，不维护手工坐标。
            "maskGroups": {
                // 地图区域 110、111、112、113、114；同场景内相交的覆盖图；分别保留显示条件。
                "mask-area-110-111-112-113-114": [
                    "resource-atlas-e9535e4088bb3b7cc29d59bd",
                    "resource-atlas-9d203e7ecd5f24c4b0a29957",
                    "resource-atlas-09584c051ba73c2f96c7456b",
                    "resource-atlas-f5a556f61422c01fae1b9d66",
                    "resource-atlas-24a431e690e9405def4e9661",
                ],
                // 分层地图：沙上楼阁·倒影；按源图层组归类，条件独立计算。
                "mask-layer-group-7": [
                    "resource-atlas-06d2adec73c1c1d5dc5322c5",
                ],
                // 分层地图：无想之间；按源图层组归类，条件独立计算。
                "mask-layer-group-2": [
                    "resource-atlas-30d201db77e1f51307bb315b",
                ],
                // 分层地图：大方广之间·图书馆二层 / 大方广之间·图书馆一层；按源图层组归类，条件独立计算。
                "mask-layer-group-6": [
                    "resource-atlas-8e8a741650b31cf374bb1a92",
                    "resource-atlas-8b85b9d69b9601bb4ab61da2",
                    "resource-atlas-5911615c233744f3fddfe312",
                    "resource-atlas-04fa7e650749089efd99e6a7",
                    "resource-atlas-19f135f7f8967d576462c80a",
                    "resource-atlas-81d54bf96841f10a6bf2974e",
                ],
            },
            // #endregion maskGroups
            "labels": [
                // #region labels 原生地图文字；本身不需要图标。
                "map-place-9c7a9ad0605cc9fa5770e6af",                                       // 沙中故里
                "map-place-1463813f2e5d7bfe37ffb47f",                                       // 无想之间
                "map-place-c189dd44e761450888469901",                                       // 遗世之路
                "map-place-d5dc0ee74356945f4810a048",                                       // 非有非无有之笼
                "map-place-06b74d75b26acfc2241cc8a4",                                       // 失梦的国土
                "map-place-325ae0410de118cfeb5f1e99",                                       // 失梦的国土
                "map-place-3d7e974d4ee25dd59d293c7e",                                       // 失梦的国土
                "map-place-bc7cd5a6482e86c7b344fd0e",                                       // 失梦的国土
                "map-place-117b1d85a437e6eb9f4972e0",                                       // 沙中故里
                "map-place-081beb3477b2b308c96dbebe",                                       // 失梦的国土
                "map-place-fbb5e9724a46b161c84442e9",                                       // 沙中故里
                "map-place-800b02d95c420f1a4579f775",                                       // 失梦的国土
                "map-place-cc75c5dec54715237bb47b1e",                                       // 沙中故里
                "map-place-028c744e4f4246db6ed35d4c",                                       // 沙中故里
                // #endregion labels
                // #region surfaceLabels 地表及独立场景原生文字
                "map-place-91aa5ce6baa8701884c215fc",                                       // 遗世之路
                "map-place-c573a7768a81f56661fc7cf0",                                       // 柱殿中央区
                "map-place-fe073bd3e8ac6e3e2b9c97d0",                                       // 空之神殿
                "map-place-ce9481c47541c3bce2759c00",                                       // 大方广
                "map-place-04e8f076cbb9a350ed4ede97",                                       // 无想之间
                "map-place-2c2da05e5574656774197682",                                       // 非有非无有之笼
                "map-place-be8ff20aeb9e29a32abffb8f",                                       // 「沙上楼阁」
                "map-place-18de3d8c5403b4f913ffb40a",                                       // 麓阳书院
                // #endregion surfaceLabels
            ],
            "places": [
                // #region places:world-area-10700 空之神殿
                "point-103-1",                                                              // 传送锚点
                "point-103-10",                                                             // 传送锚点
                "point-103-11",                                                             // 传送锚点
                "point-103-13",                                                             // 传送锚点
                "point-103-15",                                                             // 传送锚点
                "point-103-16",                                                             // 传送锚点
                "point-103-17",                                                             // 传送锚点
                "point-103-18",                                                             // 传送锚点
                "point-103-19",                                                             // 传送锚点
                "point-103-2",                                                              // 传送锚点
                "point-103-20",                                                             // 传送锚点
                // "point-103-22",                                                             // 秘境入口
                "point-103-25",                                                             // 传送锚点
                "point-103-26",                                                             // 传送锚点
                "point-103-3",                                                              // 传送锚点
                "point-103-4",                                                              // 传送锚点
                "point-103-5",                                                              // 传送锚点
                "point-103-6",                                                              // 传送锚点
                "point-103-7",                                                              // 传送锚点
                "point-103-8",                                                              // 传送锚点
                "point-103-9",                                                              // 传送锚点
                // #endregion places:world-area-10700

                // #region places:unassigned 待分区
                // #endregion places:unassigned
            ],
            "areas": [
                "world-area-10700",                                                         // 空之神殿（一级区域）
                "world-area-10701",                                                         // 柱殿中央区（二级区域）
                "world-area-10702",                                                         // 大方广（二级区域）
                "world-area-10703",                                                         // 麓阳书院（二级区域）
                "world-area-10704",                                                         // 「沙上楼阁」（二级区域）
                "world-area-10705",                                                         // 无想之间（二级区域）
                "world-area-10706",                                                         // 非有非无有之笼（二级区域）
                "world-area-10707",                                                         // 遗世之路（二级区域）
                "world-area-10708",                                                         // 无所有廊（二级区域）
                "world-area-10709",                                                         // （test）初始海滩（二级区域）
                "world-area-10710",                                                         // （test）心灵空间（二级区域）
                "world-area-10711",                                                         // （test）无限回廊（二级区域）
                "world-area-10712",                                                         // 非有非无有之笼·偏观（二级区域）
                "world-area-10713",                                                         // 「沙上楼阁」（二级区域）
            ],
        },
        // #endregion scene:temple_of_space

    },
};

export default data;
