// 本目录只决定收录、分类和手动分组，不决定材料列表的展示顺序。
// 组的 id 是固定页面 ID；只改 items 不会改变组链接。
// 非食物分类内按源材料图鉴排序；整组取成员最靠前的位置，组内顺序保持不变。
// 食物按源物品 rank 升序，同值时普通料理在特殊料理之前，不使用特殊料理专属的图鉴顺序。
// 其余同值保持原相对顺序；没有有效排序值的条目/组放在分类末尾，彼此保持原相对顺序。
/** @type {import('./data').MaterialDirectory} */
const data = {
    "forge": [
        "iron_chunk",                                                   // 铁块
        "white_iron_chunk",                                             // 白铁块
        "crystal_chunk",                                                // 水晶块
        "magical_crystal_chunk",                                        // 魔晶块
        "starsilver",                                                   // 星银矿石
        "amethyst_lump",                                                // 紫晶块
        "condessence_crystal",                                          // 萃凝晶
        "rainbowdrop_crystal",                                          // 虹滴晶
        { id: "empowered_dragontooth-group", items: [
            "strange_tooth",                                                // 奇异的「牙齿」
            "empowered_dragontooth",                                        // 汲取了力量的龙牙
        ] },

        { id: "northlander_catalyst_billet-group", items: [
            "northlander_sword_billet",                                     // 北陆单手剑原胚
            "northlander_claymore_billet",                                  // 北陆双手剑原胚
            "northlander_polearm_billet",                                   // 北陆长柄武器原胚
            "northlander_bow_billet",                                       // 北陆弓原胚
            "northlander_catalyst_billet",                                  // 北陆法器原胚
        ] }, { id: "midlander_catalyst_billet-group", items: [
            "midlander_sword_billet",                                       // 央陆单手剑原胚
            "midlander_claymore_billet",                                    // 央陆双手剑原胚
            "midlander_polearm_billet",                                     // 央陆长柄武器原胚
            "midlander_bow_billet",                                         // 央陆弓原胚
            "midlander_catalyst_billet",                                    // 央陆法器原胚
        ] }, { id: "borderland_catalyst_billet-group", items: [
            "borderland_sword_billet",                                      // 垠土单手剑原胚
            "borderland_claymore_billet",                                   // 垠土双手剑原胚
            "borderland_polearm_billet",                                    // 垠土长柄武器原胚
            "borderland_bow_billet",                                        // 垠土弓原胚
            "borderland_catalyst_billet",                                   // 垠土法器原胚
        ] },
    ],
    "material": [
        "apple",                                                        // 苹果
        "sunsettia",                                                    // 日落果
        "mushroom",                                                     // 蘑菇
        "sweet_flower",                                                 // 甜甜花
        "carrot",                                                       // 胡萝卜
        "radish",                                                       // 白萝卜
        "snapdragon",                                                   // 金鱼草
        "mint",                                                         // 薄荷
        "pinecone",                                                     // 松果
        "berry",                                                        // 树莓
        "matsutake",                                                    // 松茸
        "bird_egg",                                                     // 鸟蛋
        "seagrass",                                                     // 海草
        "lavender_melon",                                               // 堇瓜
        "starshroom",                                                   // 星蕈
        "harra_fruit",                                                  // 香辛果
        "zaytun_peach",                                                 // 墩墩桃
        "sumeru_rose",                                                  // 须弥蔷薇
        "viparyas",                                                     // 毗波耶
        "ajilenakh_nut",                                                // 枣椰
        "pluie_lotus",                                                  // 久雨莲
        "marcotte",                                                     // 茉洁草
        "tidalga",                                                      // 汐藻
        "chenyu_adeptea",                                               // 沉玉仙茗
        "grainfruit",                                                   // 颗粒果
        "embercore_flower",                                             // 烬芯花
        "spinel_fruit",                                                 // 澄晶实
        "cacahuatl",                                                    // 苦种
        "red_berryshroom",                                              // 红果果菇
        "icy_pebble",                                                   // 寒涌石
        "nocturnal_blossom",                                            // 宿影花
        "lakkaberry",                                                   // 白灵果
        "midsommar_berry",                                              // 夏槲果
        "red_beet",                                                     // 红甜菜
        "glaciafruit",                                                  // 冰星果
        "snowball_flower",                                              // 雪球花
        "rimecurrant",                                                  // 冰醋栗
        "lumifluorite",                                                 // 幽光萤石
        "lanternberry",                                                 // 笼酸浆
        "wolfhook",                                                     // 钩钩果
        "valberry",                                                     // 落落莓
        "cecilia",                                                      // 塞西莉亚花
        "windwheel_aster",                                              // 风车菊
        "philanemo_mushroom",                                           // 慕风蘑菇
        "small_lamp_grass",                                             // 小灯草
        "calla_lily",                                                   // 嘟嘟莲
        "lotus_head",                                                   // 莲蓬
        "jueyun_chili",                                                 // 绝云椒椒
        "noctilucous_jade",                                             // 夜泊石
        "silk_flower",                                                  // 霓裳花
        "glaze_lily",                                                   // 琉璃百合
        "qingxin",                                                      // 清心
        "horsetail",                                                    // 马尾
        "starconch",                                                    // 星螺
        "violetgrass",                                                  // 琉璃袋
        "bamboo_shoot",                                                 // 竹笋
        "clearwater_jade",                                              // 清水玉
        "sakura_bloom",                                                 // 绯樱绣球
        "onikabuto",                                                    // 鬼兜虫
        "crystal_marrow",                                               // 晶化骨髓
        "sea_ganoderma",                                                // 海灵芝
        "naku_weed",                                                    // 鸣草
        "dendrobium",                                                   // 血斛
        "amakumo_fruit",                                                // 天云草实
        "sango_pearl",                                                  // 珊瑚真珠
        "fluorescent_fungus",                                           // 幽灯蕈
        "rukkhashava_mushrooms",                                        // 树王圣体菇
        "padisarah",                                                    // 帕蒂沙兰
        "nilotpala_lotus",                                              // 月莲
        "kalpalata_lotus",                                              // 劫波莲
        "henna_berry",                                                  // 赤念果
        "scarab",                                                       // 圣金虫
        "sand_grease_pupa",                                             // 沙脂蛹
        "trishiraite",                                                  // 万相石
        "mourning_flower",                                              // 悼灵花
        "beryl_conch",                                                  // 苍晶螺
        "romaritime_flower",                                            // 海露花
        "lumidouce_bell",                                               // 柔灯铃
        "rainbow_rose",                                                 // 虹彩蔷薇
        "lumitoile",                                                    // 幽光星星
        "subdetection_unit",                                            // 子探测单元
        "lakelight_lily",                                               // 湖光铃兰
        "spring_of_the_first_dewdrop",                                  // 初露之源
        "saurian_claw_succulent",                                       // 肉龙掌
        "quenepa_berry",                                                // 青蜜莓
        "brilliant_chrysanthemum",                                      // 灼灼彩菊
        "sprayfeather_gill",                                            // 浪沫羽鳃
        "glowing_hornshroom",                                           // 微光角菌
        "withering_purpurbloom",                                        // 枯叶紫英
        "skysplit_gembloom",                                            // 云岩裂叶
        "dracolite",                                                    // 琉鳞石
        "portable_bearing",                                             // 便携轴承
        "frostlamp_flower",                                             // 霜盏花
        "moonfall_silver",                                              // 月落银
        "winter_icelea",                                                // 冬凌草
        "pine_amber",                                                   // 松珀香
        "frostfairy_flower",                                            // 霜仙花
        "flockingweed",                                                 // 植绒草
        "golden_fern",                                                  // 金蕨
        "fairy_wormwood",                                               // 妖精绿艾
        "kristallfold",                                                 // 析晶褶伞
        "mist_flower_corolla",                                          // 冰雾花花朵
        "flaming_flower_stamen",                                        // 烈焰花花蕊
        "electro_crystal",                                              // 电气水晶
        "cor_lapis",                                                    // 石珀
        "dandelion_seed",                                               // 蒲公英籽
        "butterfly_wings",                                              // 蝴蝶翅膀
        "frog",                                                         // 青蛙
        "luminescent_spine",                                            // 发光髓
        "lizard_tail",                                                  // 蜥蜴尾巴
        "crystal_core",                                                 // 晶核
        "loach_pearl",                                                  // 鳅鳅宝玉
        "wheat",                                                        // 小麦
        "cabbage",                                                      // 卷心菜
        "salt",                                                         // 盐
        "onion",                                                        // 洋葱
        "pepper",                                                       // 胡椒
        "milk",                                                         // 牛奶
        "tomato",                                                       // 番茄
        "potato",                                                       // 土豆
        "tofu",                                                         // 豆腐
        "almond",                                                       // 杏仁
        "rice",                                                         // 稻米
        "shrimp_meat",                                                  // 虾仁
        "glabrous_beans",                                               // 秃秃豆
        "coffee_beans",                                                 // 咖啡豆
        "fermented_juice",                                              // 发酵果实汁
        "rye",                                                          // 黑麦
        "flour",                                                        // 面粉
        "cream",                                                        // 奶油
        "smoked_fowl",                                                  // 熏禽肉
        "butter",                                                       // 黄油
        "ham",                                                          // 火腿
        "sugar",                                                        // 糖
        "jam",                                                          // 果酱
        "cheese",                                                       // 奶酪
        "bacon",                                                        // 培根
        "sausage",                                                      // 香肠
        "crab_roe",                                                     // 蟹黄
        "spice",                                                        // 香辛料
        "smetana",                                                      // 酸奶油
        "rye_flour",                                                    // 黑麦粉
        "honey",                                                        // 蜂蜜
        "raw_meat",                                                     // 兽肉
        "fowl",                                                         // 禽肉
        "fish",                                                         // 鱼肉
        "crab",                                                         // 螃蟹
        "chilled_meat",                                                 // 「冷鲜肉」
        "eel_meat",                                                     // 鳗肉
        "mysterious_meat",                                              // 神秘的肉
        "activated_starshroom",                                         // 活化的星蕈
        "scorched_starshroom",                                          // 枯焦的星蕈
        "smoked_fish",                                                  // 熏鱼
        "dried_fish",                                                   // 鱼干
    ],
    "develop": [
        { id: "ominous_mask-group", items: [
            "damaged_mask",                                                 // 破损的面具
            "stained_mask",                                                 // 污秽的面具
            "ominous_mask",                                                 // 不祥的面具
        ] }, { id: "forbidden_curse_scroll-group", items: [
            "divining_scroll",                                              // 导能绘卷
            "sealed_scroll",                                                // 封魔绘卷
            "forbidden_curse_scroll",                                       // 禁咒绘卷
        ] }, { id: "weathered_arrowhead-group", items: [
            "firm_arrowhead",                                               // 牢固的箭簇
            "sharp_arrowhead",                                              // 锐利的箭簇
            "weathered_arrowhead",                                          // 历战的箭簇
        ] }, { id: "black_crystal_horn-group", items: [
            "heavy_horn",                                                   // 沉重号角
            "black_bronze_horn",                                            // 黑铜号角
            "black_crystal_horn",                                           // 黑晶号角
        ] }, { id: "deathly_statuette-group", items: [
            "gloomy_statuette",                                             // 晦暗刻像
            "dark_statuette",                                               // 夤夜刻像
            "deathly_statuette",                                            // 幽邃刻像
        ] }, { id: "ley_line_sprout-group", items: [
            "dead_ley_line_branch",                                         // 地脉的旧枝
            "dead_ley_line_leaves",                                         // 地脉的枯叶
            "ley_line_sprout",                                              // 地脉的新芽
        ] }, { id: "mist_grass_wick-group", items: [
            "mist_grass_pollen",                                            // 雾虚花粉
            "mist_grass",                                                   // 雾虚草囊
            "mist_grass_wick",                                              // 雾虚灯芯
        ] }, { id: "inspectors_sacrificial_knife-group", items: [
            "hunters_sacrificial_knife",                                    // 猎兵祭刀
            "agents_sacrificial_knife",                                     // 特工祭刀
            "inspectors_sacrificial_knife",                                 // 督察长祭刀
        ] }, { id: "lieutenants_insignia-group", items: [
            "recruits_insignia",                                            // 新兵的徽记
            "sergeants_insignia",                                           // 士官的徽记
            "lieutenants_insignia",                                         // 尉官的徽记
        ] },

        { id: "slime_concentrate-group", items: [
            "slime_condensate",                                             // 史莱姆凝液
            "slime_secretions",                                             // 史莱姆清
            "slime_concentrate",                                            // 史莱姆原浆
        ] }, { id: "energy_nectar-group", items: [
            "whopperflower_nectar",                                         // 骗骗花蜜
            "shimmering_nectar",                                            // 微光花蜜
            "energy_nectar",                                                // 原素花蜜
        ] }, { id: "fossilized_bone_shard-group", items: [
            "fragile_bone_shard",                                           // 脆弱的骨片
            "sturdy_bone_shard",                                            // 结实的骨片
            "fossilized_bone_shard",                                        // 石化的骨片
        ] }, { id: "golden_raven_insignia-group", items: [
            "treasure_hoarder_insignia",                                    // 寻宝鸦印
            "silver_raven_insignia",                                        // 藏银鸦印
            "golden_raven_insignia",                                        // 攫金鸦印
        ] }, { id: "chaos_core-group", items: [
            "chaos_device",                                                 // 混沌装置
            "chaos_circuit",                                                // 混沌回路
            "chaos_core",                                                   // 混沌炉心
        ] }, { id: "famed_handguard-group", items: [
            "old_handguard",                                                // 破旧的刀镡
            "kageuchi_handguard",                                           // 影打刀镡
            "famed_handguard",                                              // 名刀镡
        ] }, { id: "chaos_oculus-group", items: [
            "chaos_gear",                                                   // 混沌机关
            "chaos_axis",                                                   // 混沌枢纽
            "chaos_oculus",                                                 // 混沌真眼
        ] }, { id: "polarizing_prism-group", items: [
            "dismal_prism",                                                 // 黯淡棱镜
            "crystal_prism",                                                // 水晶棱镜
            "polarizing_prism",                                             // 偏光棱镜
        ] }, { id: "spectral_nucleus-group", items: [
            "spectral_husk",                                                // 浮游干核
            "spectral_heart",                                               // 浮游幽核
            "spectral_nucleus",                                             // 浮游晶化核
        ] }, { id: "concealed_talon-group", items: [
            "concealed_claw",                                               // 隐兽指爪
            "concealed_unguis",                                             // 隐兽利爪
            "concealed_talon",                                              // 隐兽鬼爪
        ] }, { id: "crystalline_cyst_dust-group", items: [
            "fungal_spores",                                                // 蕈兽孢子
            "luminescent_pollen",                                           // 荧光孢粉
            "crystalline_cyst_dust",                                        // 孢囊晶尘
        ] }, { id: "robust_fungal_nucleus-group", items: [
            "inactivated_fungal_nucleus",                                   // 失活菌核
            "dormant_fungal_nucleus",                                       // 休眠菌核
            "robust_fungal_nucleus",                                        // 茁壮菌核
        ] }, { id: "rich_red_brocade-group", items: [
            "faded_red_satin",                                              // 褪色红绸
            "trimmed_red_silk",                                             // 镶边红绸
            "rich_red_brocade",                                             // 织金红绸
        ] }, { id: "chaos_bolt-group", items: [
            "chaos_storage",                                                // 混沌容器
            "chaos_module",                                                 // 混沌模块
            "chaos_bolt",                                                   // 混沌锚栓
        ] }, { id: "radiant_prism-group", items: [
            "damaged_prism",                                                // 破缺棱晶
            "turbid_prism",                                                 // 混浊棱晶
            "radiant_prism",                                                // 辉光棱晶
        ] }, { id: "marked_shell-group", items: [
            "desiccated_shell",                                             // 残毁的横脊
            "sturdy_shell",                                                 // 密固的横脊
            "marked_shell",                                                 // 锲纹的横脊
        ] }, { id: "wanderers_blooming_flower-group", items: [
            "a_flower_yet_to_bloom",                                        // 来自何处的待放之花
            "treasured_flower",                                             // 何人所珍藏之花
            "wanderers_blooming_flower",                                    // 漫游者的盛放之花
        ] }, { id: "xenochromatic_crystal-group", items: [
            "transoceanic_pearl",                                           // 异海凝珠
            "transoceanic_chunk",                                           // 异海之块
            "xenochromatic_crystal",                                        // 异色结晶石
        ] }, { id: "artificed_dynamic_gear-group", items: [
            "meshing_gear",                                                 // 啮合齿轮
            "mechanical_spur_gear",                                         // 机关正齿轮
            "artificed_dynamic_gear",                                       // 奇械机芯齿轮
        ] }, { id: "newborn_tainted_hydro_phantasm-group", items: [
            "drop_of_tainted_water",                                        // 浊水的一滴
            "scoop_of_tainted_water",                                       // 浊水的一掬
            "newborn_tainted_hydro_phantasm",                               // 初生的浊水幻灵
        ] }, { id: "alien_life_core-group", items: [
            "rift_core",                                                    // 隙间之核
            "foreign_synapse",                                              // 外世突触
            "alien_life_core",                                              // 异界生命核
        ] }, { id: "operatives_constancy-group", items: [
            "old_operatives_pocket_watch",                                  // 老旧的役人怀表
            "operatives_standard_pocket_watch",                             // 役人的制式怀表
            "operatives_constancy",                                         // 役人的时时刻刻
        ] }, { id: "chasmlight_fin-group", items: [
            "feathery_fin",                                                 // 羽状鳍翅
            "lunar_fin",                                                    // 月色鳍翅
            "chasmlight_fin",                                               // 渊光鳍翅
        ] }, { id: "stillsmoldering_hilt-group", items: [
            "ruined_hilt",                                                  // 残毁的剑柄
            "splintered_hilt",                                              // 裂断的剑柄
            "stillsmoldering_hilt",                                         // 未熄的剑柄
        ] }, { id: "tyrants_fang-group", items: [
            "juvenile_fang",                                                // 稚嫩的尖齿
            "seasoned_fang",                                                // 老练的坚齿
            "tyrants_fang",                                                 // 横行霸者的利齿
        ] }, { id: "sauriancrowned_warriors_golden_whistle-group", items: [
            "sentrys_wooden_whistle",                                       // 卫从的木哨
            "warriors_metal_whistle",                                       // 战士的铁哨
            "sauriancrowned_warriors_golden_whistle",                       // 龙冠武士的金哨
        ] }, { id: "sigil_of_a_striding_will-group", items: [
            "shard_of_a_shattered_will",                                    // 意志破碎的残片
            "locus_of_a_clear_will",                                        // 意志明晰的寄偶
            "sigil_of_a_striding_will",                                     // 意志巡游的符像
        ] }, { id: "ignited_seeing_eye-group", items: [
            "ignited_stone",                                                // 聚燃的石块
            "ignited_seed_of_life",                                         // 聚燃的命种
            "ignited_seeing_eye",                                           // 聚燃的游像眼
        ] }, { id: "heart_of_the_secret_source-group", items: [
            "axis_of_the_secret_source",                                    // 秘源轴
            "sheath_of_the_secret_source",                                  // 秘源机鞘
            "heart_of_the_secret_source",                                   // 秘源真芯
        ] }, { id: "illusory_leafcoil-group", items: [
            "refractive_bud",                                               // 折光的胚芽
            "bewildering_broadleaf",                                        // 惑光的阔叶
            "illusory_leafcoil",                                            // 迷光的蜷叶之心
        ] }, { id: "blazing_prismshell-group", items: [
            "coldcracked_shellshard",                                       // 冷裂壳块
            "warm_backshell",                                               // 蕴热的背壳
            "blazing_prismshell",                                           // 明燃的棱状壳
        ] }, { id: "precision_drive_shaft-group", items: [
            "broken_drive_shaft",                                           // 毁损机轴
            "reinforced_drive_shaft",                                       // 加固机轴
            "precision_drive_shaft",                                        // 精制机轴
        ] }, { id: "frostetched_warrant-group", items: [
            "tattered_warrant",                                             // 磨损的执凭
            "immaculate_warrant",                                           // 精致的执凭
            "frostetched_warrant",                                          // 霜镌的执凭
        ] }, { id: "frostnights_glory-group", items: [
            "frostnights_glimmer",                                          // 霜夜的残照
            "frostnights_glow",                                             // 霜夜的柔辉
            "frostnights_glory",                                            // 霜夜的煌荣
        ] }, { id: "radiant_exoskeleton-group", items: [
            "lightless_bone",                                               // 失光块骨
            "glowing_remains",                                              // 稀光遗骼
            "radiant_exoskeleton",                                          // 繁光躯外骸
        ] }, { id: "mistshroud_helmet-group", items: [
            "mistshroud_manifestation",                                     // 幽雾化形
            "mistshroud_plate",                                             // 幽雾片甲
            "mistshroud_helmet",                                            // 幽雾兜盔
        ] }, { id: "hooked_beak_of_the_deep_shadow-group", items: [
            "fractured_eye_of_the_deep_shadow",                             // 深黯的裂眼
            "aberrant_core_of_the_deep_shadow",                             // 深黯的怪核
            "hooked_beak_of_the_deep_shadow",                               // 深黯的钩喙
        ] },
        { id: "ethereal_crystalscale_stone-group", items: [
            "ethereal_glimmershard",
            "ethereal_crystal",
            "ethereal_crystalscale_stone"
        ] },                                                                  // 幻造萤屑、幻造裂晶、幻造晶鳞石
        { id: "prime_chimeric_nexus-group", items: [
            "chimeric_core",
            "symbiotic_chimeric_nucleus",
            "prime_chimeric_nexus"
        ] },                                                                  // 嵌合种、并生嵌合胞、源生嵌合体
        { id: "accreted_growth-group", items: [
            "accreted_fragment",
            "accreted_mass",
            "accreted_growth"
        ] },                                                                  // 沉积残片、沉积结块、沉积增生物
        { id: "coiled_core_of_life-group", items: [
            "hollow_root_of_life",
            "sprout_node_of_life",
            "coiled_core_of_life"
        ] },                                                                  // 灵生空根、灵生分蘖节、灵生盘枝心
        { id: "snowborn_heart_of_ignorance-group", items: [
            "snowborn_heartshard",
            "snowborn_mirrorheart",
            "snowborn_heart_of_ignorance"
        ] },                                                                  // 雪结片心、雪结镜心、雪结无明心
    ],
    "character_develop": [
        "hurricane_seed",                                               // 飓风之种
        "lightning_prism",                                              // 雷光棱镜
        "basalt_pillar",                                                // 玄岩之塔
        "hoarfrost_core",                                               // 极寒之核
        "everflame_seed",                                               // 常燃火种
        "cleansing_heart",                                              // 净水之心
        "juvenile_jade",                                                // 未熟之玉
        "crystalline_bloom",                                            // 晶凝之华
        "marionette_core",                                              // 魔偶机心
        "perpetual_heart",                                              // 恒常机关之心
        "smoldering_pearl",                                             // 阴燃之珠
        "dew_of_repudiation",                                           // 排异之露
        "storm_beads",                                                  // 雷霆数珠
        "riftborn_regalia",                                             // 兽境王器
        "dragonheirs_false_fin",                                        // 龙嗣伪鳍
        "runic_fang",                                                   // 符纹之齿
        "majestic_hooked_beak",                                         // 蕈王钩喙
        "thunderclap_fruitcore",                                        // 藏雷野实
        "perpetual_caliber",                                            // 永续机芯
        "light_guiding_tetrahedron",                                    // 导光四面体
        "quelled_creeper",                                              // 灭诤草蔓
        "pseudostamens",                                                // 苍砾蕊羽
        "evergloom_ring",                                               // 常暗圆环
        "artificed_spare_clockwork_component_coppelia",                 // 奇械发条备件·歌裴莉娅
        "artificed_spare_clockwork_component_coppelius",                // 奇械发条备件·科培琉司
        "emperors_resolution",                                          // 帝皇的决断
        "tourbillon_device",                                            // 「图比昂装置」
        "fontemer_unihorn",                                             // 原海麟角
        "water_that_failed_to_transcend",                               // 未能达成超越之水
        "cloudseam_scale",                                              // 凝云鳞甲
        "fragment_of_a_golden_melody",                                  // 金色旋律的断章
        "mark_of_the_binding_blessing",                                 // 受祝所缚之印
        "overripe_flamegranate",                                        // 过熟的火榴果
        "goldinscribed_secret_source_core",                             // 秘刻金纹的源核
        "ensnaring_gaze",                                               // 深邃纠缠的凝视
        "talisman_of_the_enigmatic_land",                               // 谜土的护符
        "sparkless_statue_core",                                        // 龙像的无智核
        "secret_source_airflow_accumulator",                            // 秘源积气喉
        "precision_kuuvahki_stamping_die",                              // 精密型月矩力冲鸭模具
        "lightbearing_scalefeather",                                    // 承光的鳞羽
        "radiant_antler",                                               // 漫光的辉角
        "cyclic_military_kuuvahki_core",                                // 循环式军用月矩核心
        "remnant_of_the_dreadwing",                                     // 魇翼枯骸
        "prismatic_severed_tail",                                       // 棱光的断尾
        "unscorched_blossom_branch",                                    // 焰中不灭花枝
        "severed_tail_of_the_skyroamer",                                // 游空之物的断尾
        "vagabonds_cracked_armor",                                      // 游离者的裂甲
        "shattered_stability_anchor",                                   // 破碎的稳定锚
    ],
    "character_talent": [
        { id: "dvalins_sigh-group", items: [
            "dvalins_plume",                                                // 东风之翎
            "dvalins_claw",                                                 // 东风之爪
            "dvalins_sigh",                                                 // 东风的吐息
        ] }, { id: "spirit_locket_of_boreas-group", items: [
            "tail_of_boreas",                                               // 北风之尾
            "ring_of_boreas",                                               // 北风之环
            "spirit_locket_of_boreas",                                      // 北风的魂匣
        ] }, { id: "shadow_of_the_warrior-group", items: [
            "tusk_of_monoceros_caeli",                                      // 吞天之鲸·只角
            "shard_of_a_foul_legacy",                                       // 魔王之刃·残片
            "shadow_of_the_warrior",                                        // 武炼之魂·孤影
        ] }, { id: "gilded_scale-group", items: [
            "dragon_lords_crown",                                           // 龙王之冕
            "bloodjade_branch",                                             // 血玉之枝
            "gilded_scale",                                                 // 鎏金之鳞
        ] }, { id: "ashen_heart-group", items: [
            "molten_moment",                                                // 熔毁之刻
            "hellfire_butterfly",                                           // 狱火之蝶
            "ashen_heart",                                                  // 灰烬之心
        ] }, { id: "the_meaning_of_aeons-group", items: [
            "mudra_of_the_malefic_general",                                 // 凶将之手眼
            "tears_of_the_calamitous_god",                                  // 祸神之禊泪
            "the_meaning_of_aeons",                                         // 万劫之真意
        ] }, { id: "dakas_bell-group", items: [
            "puppet_strings",                                               // 傀儡的悬丝
            "mirror_of_mushin",                                             // 无心的渊镜
            "dakas_bell",                                                   // 空行的虚铃
        ] }, { id: "everamber-group", items: [
            "worldspan_fern",                                               // 生长天地之蕨草
            "primordial_greenbloom",                                        // 原初绿洲之初绽
            "everamber",                                                    // 亘古树海之一瞬
        ] }, { id: "lightless_mass-group", items: [
            "lightless_silk_string",                                        // 无光丝线
            "lightless_eye_of_the_maelstrom",                               // 无光涡眼
            "lightless_mass",                                               // 无光质块
        ] }, { id: "denial_and_judgment-group", items: [
            "fading_candle",                                                // 残火灯烛
            "silken_feather",                                               // 丝织之羽
            "denial_and_judgment",                                          // 否定裁断
        ] }, { id: "the_cornerstone_of_stars_and_flames-group", items: [
            "the_cornerstone_of_stars_and_flames",                          // 星与火的基石
        ] }, { id: "eroded_scalefeather-group", items: [
            "eroded_horn",                                                  // 蚀灭的灵犀
            "eroded_sunfire",                                               // 蚀灭的阳焰
            "eroded_scalefeather",                                          // 蚀灭的鳞羽
        ] }, { id: "ascended_sample_queen-group", items: [
            "ascended_sample_knight",                                       // 升扬样本·骑士
            "ascended_sample_rook",                                         // 升扬样本·战车
            "ascended_sample_queen",                                        // 升扬样本·王族
        ] }, { id: "elixir_of_the_heretic-group", items: [
            "mask_of_the_virtuous_doctor",                                  // 贤医的假面
            "madmans_restraint",                                            // 狂人的约束
            "elixir_of_the_heretic",                                        // 异端的瓶剂
        ] },
    ],
    "character_ascension": [
        { id: "brilliant_diamond_gemstone-group", items: [
            "brilliant_diamond_sliver",                                     // 璀璨原钻碎屑
            "brilliant_diamond_fragment",                                   // 璀璨原钻断片
            "brilliant_diamond_chunk",                                      // 璀璨原钻块
            "brilliant_diamond_gemstone",                                   // 璀璨原钻
        ] }, { id: "agnidus_agate_gemstone-group", items: [
            "agnidus_agate_sliver",                                         // 燃愿玛瑙碎屑
            "agnidus_agate_fragment",                                       // 燃愿玛瑙断片
            "agnidus_agate_chunk",                                          // 燃愿玛瑙块
            "agnidus_agate_gemstone",                                       // 燃愿玛瑙
        ] }, { id: "varunada_lazurite_gemstone-group", items: [
            "varunada_lazurite_sliver",                                     // 涤净青金碎屑
            "varunada_lazurite_fragment",                                   // 涤净青金断片
            "varunada_lazurite_chunk",                                      // 涤净青金块
            "varunada_lazurite_gemstone",                                   // 涤净青金
        ] }, { id: "nagadus_emerald_gemstone-group", items: [
            "nagadus_emerald_sliver",                                       // 生长碧翡碎屑
            "nagadus_emerald_fragment",                                     // 生长碧翡断片
            "nagadus_emerald_chunk",                                        // 生长碧翡块
            "nagadus_emerald_gemstone",                                     // 生长碧翡
        ] }, { id: "vajrada_amethyst_gemstone-group", items: [
            "vajrada_amethyst_sliver",                                      // 最胜紫晶碎屑
            "vajrada_amethyst_fragment",                                    // 最胜紫晶断片
            "vajrada_amethyst_chunk",                                       // 最胜紫晶块
            "vajrada_amethyst_gemstone",                                    // 最胜紫晶
        ] }, { id: "vayuda_turquoise_gemstone-group", items: [
            "vayuda_turquoise_sliver",                                      // 自在松石碎屑
            "vayuda_turquoise_fragment",                                    // 自在松石断片
            "vayuda_turquoise_chunk",                                       // 自在松石块
            "vayuda_turquoise_gemstone",                                    // 自在松石
        ] }, { id: "shivada_jade_gemstone-group", items: [
            "shivada_jade_sliver",                                          // 哀叙冰玉碎屑
            "shivada_jade_fragment",                                        // 哀叙冰玉断片
            "shivada_jade_chunk",                                           // 哀叙冰玉块
            "shivada_jade_gemstone",                                        // 哀叙冰玉
        ] }, { id: "prithiva_topaz_gemstone-group", items: [
            "prithiva_topaz_sliver",                                        // 坚牢黄玉碎屑
            "prithiva_topaz_fragment",                                      // 坚牢黄玉断片
            "prithiva_topaz_chunk",                                         // 坚牢黄玉块
            "prithiva_topaz_gemstone",                                      // 坚牢黄玉
        ] },
    ],
    "talent_develop": [
        { id: "philosophies_of_freedom-group", items: [
            "teachings_of_freedom",                                         // 「自由」的教导
            "guide_to_freedom",                                             // 「自由」的指引
            "philosophies_of_freedom",                                      // 「自由」的哲学
        ] }, { id: "philosophies_of_resistance-group", items: [
            "teachings_of_resistance",                                      // 「抗争」的教导
            "guide_to_resistance",                                          // 「抗争」的指引
            "philosophies_of_resistance",                                   // 「抗争」的哲学
        ] }, { id: "philosophies_of_ballad-group", items: [
            "teachings_of_ballad",                                          // 「诗文」的教导
            "guide_to_ballad",                                              // 「诗文」的指引
            "philosophies_of_ballad",                                       // 「诗文」的哲学
        ] }, { id: "philosophies_of_prosperity-group", items: [
            "teachings_of_prosperity",                                      // 「繁荣」的教导
            "guide_to_prosperity",                                          // 「繁荣」的指引
            "philosophies_of_prosperity",                                   // 「繁荣」的哲学
        ] }, { id: "philosophies_of_diligence-group", items: [
            "teachings_of_diligence",                                       // 「勤劳」的教导
            "guide_to_diligence",                                           // 「勤劳」的指引
            "philosophies_of_diligence",                                    // 「勤劳」的哲学
        ] }, { id: "philosophies_of_gold-group", items: [
            "teachings_of_gold",                                            // 「黄金」的教导
            "guide_to_gold",                                                // 「黄金」的指引
            "philosophies_of_gold",                                         // 「黄金」的哲学
        ] }, { id: "philosophies_of_transience-group", items: [
            "teachings_of_transience",                                      // 「浮世」的教导
            "guide_to_transience",                                          // 「浮世」的指引
            "philosophies_of_transience",                                   // 「浮世」的哲学
        ] }, { id: "philosophies_of_elegance-group", items: [
            "teachings_of_elegance",                                        // 「风雅」的教导
            "guide_to_elegance",                                            // 「风雅」的指引
            "philosophies_of_elegance",                                     // 「风雅」的哲学
        ] }, { id: "philosophies_of_light-group", items: [
            "teachings_of_light",                                           // 「天光」的教导
            "guide_to_light",                                               // 「天光」的指引
            "philosophies_of_light",                                        // 「天光」的哲学
        ] }, { id: "philosophies_of_admonition-group", items: [
            "teachings_of_admonition",                                      // 「诤言」的教导
            "guide_to_admonition",                                          // 「诤言」的指引
            "philosophies_of_admonition",                                   // 「诤言」的哲学
        ] }, { id: "philosophies_of_ingenuity-group", items: [
            "teachings_of_ingenuity",                                       // 「巧思」的教导
            "guide_to_ingenuity",                                           // 「巧思」的指引
            "philosophies_of_ingenuity",                                    // 「巧思」的哲学
        ] }, { id: "philosophies_of_praxis-group", items: [
            "teachings_of_praxis",                                          // 「笃行」的教导
            "guide_to_praxis",                                              // 「笃行」的指引
            "philosophies_of_praxis",                                       // 「笃行」的哲学
        ] }, { id: "philosophies_of_equity-group", items: [
            "teachings_of_equity",                                          // 「公平」的教导
            "guide_to_equity",                                              // 「公平」的指引
            "philosophies_of_equity",                                       // 「公平」的哲学
        ] }, { id: "philosophies_of_justice-group", items: [
            "teachings_of_justice",                                         // 「正义」的教导
            "guide_to_justice",                                             // 「正义」的指引
            "philosophies_of_justice",                                      // 「正义」的哲学
        ] }, { id: "philosophies_of_order-group", items: [
            "teachings_of_order",                                           // 「秩序」的教导
            "guide_to_order",                                               // 「秩序」的指引
            "philosophies_of_order",                                        // 「秩序」的哲学
        ] }, { id: "philosophies_of_contention-group", items: [
            "teachings_of_contention",                                      // 「角逐」的教导
            "guide_to_contention",                                          // 「角逐」的指引
            "philosophies_of_contention",                                   // 「角逐」的哲学
        ] }, { id: "philosophies_of_kindling-group", items: [
            "teachings_of_kindling",                                        // 「焚燔」的教导
            "guide_to_kindling",                                            // 「焚燔」的指引
            "philosophies_of_kindling",                                     // 「焚燔」的哲学
        ] }, { id: "philosophies_of_conflict-group", items: [
            "teachings_of_conflict",                                        // 「纷争」的教导
            "guide_to_conflict",                                            // 「纷争」的指引
            "philosophies_of_conflict",                                     // 「纷争」的哲学
        ] }, { id: "philosophies_of_moonlight-group", items: [
            "teachings_of_moonlight",                                       // 「月光」的教导
            "guide_to_moonlight",                                           // 「月光」的指引
            "philosophies_of_moonlight",                                    // 「月光」的哲学
        ] }, { id: "philosophies_of_elysium-group", items: [
            "teachings_of_elysium",                                         // 「乐园」的教导
            "guide_to_elysium",                                             // 「乐园」的指引
            "philosophies_of_elysium",                                      // 「乐园」的哲学
        ] }, { id: "philosophies_of_vagrancy-group", items: [
            "teachings_of_vagrancy",                                        // 「浪迹」的教导
            "guide_to_vagrancy",                                            // 「浪迹」的指引
            "philosophies_of_vagrancy",                                     // 「浪迹」的哲学
        ] },

        { id: "philosophies_of_charity-group", items: [
            "teachings_of_charity",
            "guide_to_charity",
            "philosophies_of_charity"
        ] },                                                              // 「慈爱」的教导、「慈爱」的指引、「慈爱」的哲学
        { id: "philosophies_of_fortitude-group", items: [
            "teachings_of_fortitude",
            "guide_to_fortitude",
            "philosophies_of_fortitude"
        ] },                                                              // 「坚忍」的教导、「坚忍」的指引、「坚忍」的哲学
        { id: "philosophies_of_glory-group", items: [
            "teachings_of_glory",
            "guide_to_glory",
            "philosophies_of_glory"
        ] },                                                              // 「荣光」的教导、「荣光」的指引、「荣光」的哲学
        "crown_of_insight",                                             // 智识之冕
    ],
    "weapon_ascension": [
        { id: "scattered_piece_of_decarabians_dream-group", items: [
            "tile_of_decarabians_tower",                                    // 高塔孤王的破瓦
            "debris_of_decarabians_city",                                   // 高塔孤王的残垣
            "fragment_of_decarabians_epic",                                 // 高塔孤王的断片
            "scattered_piece_of_decarabians_dream",                         // 高塔孤王的碎梦
        ] }, { id: "boreal_wolfs_nostalgia-group", items: [
            "boreal_wolfs_milk_tooth",                                      // 凛风奔狼的始龀
            "boreal_wolfs_cracked_tooth",                                   // 凛风奔狼的裂齿
            "boreal_wolfs_broken_fang",                                     // 凛风奔狼的断牙
            "boreal_wolfs_nostalgia",                                       // 凛风奔狼的怀乡
        ] }, { id: "dream_of_the_dandelion_gladiator-group", items: [
            "fetters_of_the_dandelion_gladiator",                           // 狮牙斗士的枷锁
            "chains_of_the_dandelion_gladiator",                            // 狮牙斗士的铁链
            "shackles_of_the_dandelion_gladiator",                          // 狮牙斗士的镣铐
            "dream_of_the_dandelion_gladiator",                             // 狮牙斗士的理想
        ] }, { id: "divine_body_from_guyun-group", items: [
            "luminous_sands_from_guyun",                                    // 孤云寒林的光砂
            "lustrous_stone_from_guyun",                                    // 孤云寒林的辉岩
            "relic_from_guyun",                                             // 孤云寒林的圣骸
            "divine_body_from_guyun",                                       // 孤云寒林的神体
        ] }, { id: "mist_veiled_primo_elixir-group", items: [
            "mist_veiled_lead_elixir",                                      // 雾海云间的铅丹
            "mist_veiled_mercury_elixir",                                   // 雾海云间的汞丹
            "mist_veiled_gold_elixir",                                      // 雾海云间的金丹
            "mist_veiled_primo_elixir",                                     // 雾海云间的转还
        ] }, { id: "chunk_of_aerosiderite-group", items: [
            "grain_of_aerosiderite",                                        // 漆黑陨铁的一粒
            "piece_of_aerosiderite",                                        // 漆黑陨铁的一片
            "bit_of_aerosiderite",                                          // 漆黑陨铁的一角
            "chunk_of_aerosiderite",                                        // 漆黑陨铁的一块
        ] }, { id: "golden_branch_of_a_distant_sea-group", items: [
            "coral_branch_of_a_distant_sea",                                // 远海夷地的瑚枝
            "jeweled_branch_of_a_distant_sea",                              // 远海夷地的玉枝
            "jade_branch_of_a_distant_sea",                                 // 远海夷地的琼枝
            "golden_branch_of_a_distant_sea",                               // 远海夷地的金枝
        ] }, { id: "narukamis_valor-group", items: [
            "narukamis_wisdom",                                             // 鸣神御灵的明惠
            "narukamis_joy",                                                // 鸣神御灵的欢喜
            "narukamis_affection",                                          // 鸣神御灵的亲爱
            "narukamis_valor",                                              // 鸣神御灵的勇武
        ] }, { id: "mask_of_the_kijin-group", items: [
            "mask_of_the_wicked_lieutenant",                                // 今昔剧画之恶尉
            "mask_of_the_tigers_bite",                                      // 今昔剧画之虎啮
            "mask_of_the_onehorned",                                        // 今昔剧画之一角
            "mask_of_the_kijin",                                            // 今昔剧画之鬼人
        ] }, { id: "golden_talisman_of_the_forest_dew-group", items: [
            "copper_talisman_of_the_forest_dew",                            // 谧林涓露的铜符
            "iron_talisman_of_the_forest_dew",                              // 谧林涓露的铁符
            "silver_talisman_of_the_forest_dew",                            // 谧林涓露的银符
            "golden_talisman_of_the_forest_dew",                            // 谧林涓露的金符
        ] }, { id: "oasis_gardens_truth-group", items: [
            "oasis_gardens_reminiscence",                                   // 绿洲花园的追忆
            "oasis_gardens_kindness",                                       // 绿洲花园的恩惠
            "oasis_gardens_mourning",                                       // 绿洲花园的哀思
            "oasis_gardens_truth",                                          // 绿洲花园的真谛
        ] }, { id: "olden_days_of_scorching_might-group", items: [
            "echo_of_scorching_might",                                      // 烈日威权的残响
            "remnant_glow_of_scorching_might",                              // 烈日威权的余光
            "dream_of_scorching_might",                                     // 烈日威权的梦想
            "olden_days_of_scorching_might",                                // 烈日威权的旧日
        ] }, { id: "echo_of_an_ancient_chord-group", items: [
            "fragment_of_an_ancient_chord",                                 // 悠古弦音的残章
            "chapter_of_an_ancient_chord",                                  // 悠古弦音的断章
            "movement_of_an_ancient_chord",                                 // 悠古弦音的乐章
            "echo_of_an_ancient_chord",                                     // 悠古弦音的回响
        ] }, { id: "essence_of_pure_sacred_dewdrop-group", items: [
            "dross_of_pure_sacred_dewdrop",                                 // 纯圣露滴的滤渣
            "sublimation_of_pure_sacred_dewdrop",                           // 纯圣露滴的凝华
            "spring_of_pure_sacred_dewdrop",                                // 纯圣露滴的醴泉
            "essence_of_pure_sacred_dewdrop",                               // 纯圣露滴的真粹
        ] }, { id: "golden_goblet_of_the_pristine_sea-group", items: [
            "broken_goblet_of_the_pristine_sea",                            // 无垢之海的苦盏
            "wine_goblet_of_the_pristine_sea",                              // 无垢之海的酒盏
            "silver_goblet_of_the_pristine_sea",                            // 无垢之海的银杯
            "golden_goblet_of_the_pristine_sea",                            // 无垢之海的金杯
        ] }, { id: "blazing_sacrificial_hearts_splendor-group", items: [
            "blazing_sacrificial_hearts_terror",                            // 贡祭炽心的惶恐
            "blazing_sacrificial_hearts_hesitance",                         // 贡祭炽心的踌躇
            "blazing_sacrificial_hearts_resolve",                           // 贡祭炽心的决绝
            "blazing_sacrificial_hearts_splendor",                          // 贡祭炽心的荣膺
        ] }, { id: "delirious_divinity_of_the_sacred_lord-group", items: [
            "delirious_decadence_of_the_sacred_lord",                       // 谵妄圣主的朽败
            "delirious_desolation_of_the_sacred_lord",                      // 谵妄圣主的余哀
            "delirious_demeanor_of_the_sacred_lord",                        // 谵妄圣主的容光
            "delirious_divinity_of_the_sacred_lord",                        // 谵妄圣主的神面
        ] }, { id: "nightwinds_mystic_revelation-group", items: [
            "nightwinds_mystic_consideration",                              // 神合秘烟的思绪
            "nightwinds_mystic_premonition",                                // 神合秘烟的预感
            "nightwinds_mystic_augury",                                     // 神合秘烟的征兆
            "nightwinds_mystic_revelation",                                 // 神合秘烟的启示
        ] }, { id: "artful_device_wish-group", items: [
            "artful_device_fragment",                                       // 奇巧秘器的残件
            "artful_device_replica",                                        // 奇巧秘器的模本
            "artful_device_inheritance",                                    // 奇巧秘器的继业
            "artful_device_wish",                                           // 奇巧秘器的真愿
        ] }, { id: "blaze_of_long_night_flint-group", items: [
            "ember_of_long_night_flint",                                    // 长夜燧火的余烬
            "afterglow_of_long_night_flint",                                // 长夜燧火的残照
            "flare_of_long_night_flint",                                    // 长夜燧火的明焰
            "blaze_of_long_night_flint",                                    // 长夜燧火的烈辉
        ] }, { id: "aureate_radiance_of_the_farnorth_scions-group", items: [
            "sundered_glory_of_the_farnorth_scions",                        // 终北遗嗣的哀荣
            "unyielding_delusion_of_the_farnorth_scions",                   // 终北遗嗣的迷顽
            "oblation_of_the_farnorth_scions",                              // 终北遗嗣的祷献
            "aureate_radiance_of_the_farnorth_scions",                      // 终北遗嗣的煌熠
        ] },
        { id: "triumph_of_the_pale_star_army-group", items: [
            "rise_of_the_pale_star_army",
            "muster_of_the_pale_star_army",
            "clarion_of_the_pale_star_army",
            "triumph_of_the_pale_star_army"
        ] },                                                                  // 苍星军势的始动、苍星军势的集结、苍星军势的鸣令、苍星军势的征服
        { id: "revelry_of_the_cellared_spiritual_nectar-group", items: [
            "measured_pour_of_the_cellared_spiritual_nectar",
            "intoxication_of_the_cellared_spiritual_nectar",
            "exhilaration_of_the_cellared_spiritual_nectar",
            "revelry_of_the_cellared_spiritual_nectar"
        ] },                                                                  // 藏窖灵浆的斟酌、藏窖灵浆的酩酊、藏窖灵浆的酣畅、藏窖灵浆的恣意
        { id: "the_frost_emperors_farewell-group", items: [
            "the_frost_emperors_revival",
            "the_frost_emperors_ceremony",
            "the_frost_emperors_lament",
            "the_frost_emperors_farewell"
        ] },                                                                  // 凛雪帝皇的复生、凛雪帝皇的庆仪、凛雪帝皇的悲恤、凛雪帝皇的辞决
    ],
    "precious": [
        "crimson_agate",                                                // 绯红玉髓
        "condensed_resin",                                              // 浓缩树脂

        "ultrahot_burner_lamp_test_model",                              // 试验型超燃灯
        { id: "cake_for_traveler-group", items: [
            "cake_for_traveler-1",                                          // 给旅行者的小蛋糕
            "cake_for_traveler-3",                                          // 给旅行者的小蛋糕
            "cake_for_traveler-5",                                          // 给旅行者的小蛋糕
            "cake_for_traveler-7",                                          // 给旅行者的小蛋糕
            "cake_for_traveler-9",                                          // 给旅行者的小蛋糕
            "cake_for_traveler-11",                                         // 给旅行者的小蛋糕
            "cake_for_traveler-13",                                         // 给旅行者的小蛋糕
        ] },

        { id: "ineffas_toolbox_empty-group", items: [
            "ainos_toolbox_empty",                                          // 爱诺的工具箱（空）
            "ineffas_toolbox_empty",                                        // 伊涅芙的工具箱（空）
        ] },

        "fragile_resin",                                                // 脆弱树脂
        "transient_resin",                                              // 须臾树脂

        "mask_of_memories",                                             // 附有记忆的面具

        "masterless_starglitter",                                       // 无主的星辉
        "masterless_stardust",                                          // 无主的星尘
        "intertwined_fate",                                             // 纠缠之缘
        "acquaint_fate",                                                // 相遇之缘

        "sanctifying_elixir",                                           // 祝圣之霜
        "dust_of_enlightenment",                                        // 启圣之尘

        { id: "yellow_obsidian_ring-group", items: [
            "yellow_obsidian_fragment",                                     // 明黄曜石断片
            "yellow_obsidian_ring",                                         // 明黄曜石环
        ] }, { id: "green_obsidian_ring-group", items: [
            "green_obsidian_fragment",                                      // 翠青曜石断片
            "green_obsidian_ring",                                          // 翠青曜石环
        ] }, { id: "azure_obsidian_ring-group", items: [
            "azure_obsidian_fragment",                                      // 湛蓝曜石断片
            "azure_obsidian_ring",                                          // 湛蓝曜石环
        ] }, { id: "purple_obsidian_ring-group", items: [
            "purple_obsidian_fragment",                                     // 幽紫曜石断片
            "purple_obsidian_ring",                                         // 幽紫曜石环
        ] }, { id: "crimson_obsidian_ring-group", items: [
            "crimson_obsidian_fragment",                                    // 灼赤曜石断片
            "crimson_obsidian_ring",                                        // 灼赤曜石环
        ] }, { id: "sunsetblue_obsidian_ring-group", items: [
            "sunsetblue_obsidian_fragment",                                 // 青绛曜石断片
            "sunsetblue_obsidian_ring",                                     // 青绛曜石环
        ] },

        { id: "evermoon_seal-group", items: [
            "evermoon_seal-0",                                              // 恒月印磐
            "evermoon_seal-1",                                              // 恒月印磐
            "evermoon_seal-2",                                              // 恒月印磐
        ] }, { id: "irismoon_seal-group", items: [
            "irismoon_seal-0",                                              // 虹月印磐
            "irismoon_seal-1",                                              // 虹月印磐
            "irismoon_seal-2",                                              // 虹月印磐
        ] },

        "dust_of_azoth",                                                // 嬗变之尘
        "dream_solvent",                                                // 异梦溶媒

        "silken_print",                                                 // 「绘绮之枕印」
        "natures_true_fruit",                                           // 「烟林之真果」
        "swirling_scene_in_a_bottle",                                   // 「旋流之瓶景」
        "scroll_of_the_fiery_firmament",                                // 「炽空的绘卷」
        "sphere_of_fleeting_shadow",                                    // 「掠影之球机」
        "vial_of_adeptal_speed",                                        // 仙速瓶

        "krumkake_bolt",                                                // 蛋卷螺栓
        "recorded_intel",                                               // 已记载的情报

        "anemoculus",                                                   // 散失的风神瞳
        "geoculus",                                                     // 散失的岩神瞳
        "electroculus",                                                 // 散失的雷神瞳
        "dendroculus",                                                  // 散失的草神瞳
        "hydroculus",                                                   // 散失的水神瞳
        "pyroculus",                                                    // 散失的火神瞳
        "lunoculus",                                                    // 散失的月神瞳
        "lumenstone_ore",                                               // 流明石原矿
        "moonchase_charm",                                              // 逐月符
        "lumenspar",                                                    // 流明晶石
        "plume_of_purifying_light",                                     // 净光翎
        "spirit_carp",                                                  // 苍灵鲤

        "anemo_sigil",                                                  // 风之印
        "geo_sigil",                                                    // 岩之印
        "electro_sigil",                                                // 雷之印
        "dendro_sigil",                                                 // 草之印
        "hydro_sigil",                                                  // 水之印
        "pyro_sigil",                                                   // 火之印
        "cryo_sigil",                                                   // 冰之印
        "luna_sigil",                                                   // 月之印

        "gnostic_hymn_old_notes",                                      // 珍珠纪行·初稿
        "blessing_of_the_welkin_moon_new_moon",                        // 空月祝福·新月

        "hunting_trap",                                                 // 狩猎陷阱

        { id: "key_sigil-group", items: [
            "key_sigil-0",                                                  // 键纹
            "key_sigil-1",                                                  // 键纹
            "key_sigil-2",                                                  // 键纹
            "key_sigil-3",                                                  // 键纹
            "key_sigil-4",                                                  // 键纹
        ] },

        "light_realm_sigil",                                            // 光界之印
        "light_realm_core",                                             // 光界之核
        "remnant_incense_guide_novokitezhgrad",                         // 新基捷城的残香之引
        "remnant_incense_guide_teplo_oasis",                            // 特普洛绿洲的残香之引
        "stardust_trail_fiery_gleam_sigil",                             // 锋曳星迹·炽芒空印
        "cryoculus",                                                    // 散失的冰神瞳
        "remnant_incense_guide_everfrozen_earth",                       // 冻土之上的残香之引
        "remnant_incense_guide_fellfrost_peak",                         // 寒峰之下的残香之引
        "remnant_incense_guide_snowgrave",                              // 雪葬之地的残香之引
        "shadow_wingdrop",                                              // 影生翼滴
        "snezhnaya_shrine_of_depths_key",                               // 至冬地灵龛之钥
        "stardust_trail_radiant_glow_sigil",                            // 锋曳星迹·蕴辉空印
    ],
    "chest": [
        "northlander_billet_trove",                                     // 北陆原胚之匣
        "midlander_billet_trove",                                       // 央陆原胚之匣
        "borderland_billet_trove",                                      // 垠土原胚之匣
        "exotic_share_bundle",                                          // 奇珍分享包
        "sakuyas_special_gardening_package",                            // 咲耶的特别园艺搭配包

        "varkas_secret_stash_of_cash",                                  // 法尔伽的私房钱
        "welfare_meal",                                                 // 福利餐
        "paimons_food_fund",                                            // 派蒙的「伙食小金库」
        "a_bag_of_mora",                                                // 一袋摩拉
        "aminas_compensation",                                          // 阿米娜的报酬
        "training_review",                                              // 特训回顾
        { id: "gift_egg_gifted_by_cacasha-group", items: [
            "gift_egg_gifted_by_capybara_king",                             // 豚兽大王赠与的闪闪礼蛋
            "gift_egg_gifted_by_cacasha",                                   // 「咔阿夏」赠与的闪闪礼蛋
        ] }, { id: "gift_egg_fietena-group", items: [
            "gift_egg_blood_of_this_land",                                  // 闪闪礼蛋·山之血
            "gift_egg_lets_shred_sharky",                                   // 闪闪礼蛋·飞澜鲨鲨
            "gift_egg_bow_before_your_king",                                 // 闪闪礼蛋·圣龙君临
            "gift_egg_light_of_the_blazing_sun",                            // 闪闪礼蛋·太阳的轰鸣
            "gift_egg_where_the_drinks_keep_flowing",                       // 闪闪礼蛋·献给小酒杯
            "gift_egg_fietena",                                             // 闪闪礼蛋·菲耶蒂娜
        ] },
        "investment_returns",                                           // 投资回报
        "curatorium_funds",                                             // 「秘闻馆」资金
        "vodyanitsas_gift",                                             // 沃雅妮莎的礼物
        "danicas_special_tea_and_treats",                               // 达妮卡特制茶点
        "premium_accessory_customization_box",                          // 珍贵饰品定制盒
        "splendid_gift_box",                                            // 精彩礼盒
        { id: "special_ice_cream_container-group", items: [
            "special_ice_cream_container-0",
            "special_ice_cream_container-1",
            "special_ice_cream_container-2",
            "special_ice_cream_container-3",
            "special_ice_cream_container-4",
            "special_ice_cream_container-5"
        ] },                                                              // 特别的冰淇淋保管盒（同文案的不同来源）
        // "cake_for_traveler-12",                                      // 给旅行者的小蛋糕 [不导出：开封前副本；同款完整纪念文案保留在开封后的道具]
        // "domain_reliquary_tier_i-13",                                // 深秘圣物匣·一等 [不导出：只区分圣遗物奖励内容，不独立导出]
        // "domain_reliquary_tier_ii-13",                               // 深秘圣物匣·二等 [不导出：只区分圣遗物奖励内容，不独立导出]
        "ice_cream_container",                                          // 冰淇淋保管盒
    ],
    "gadget": [
        "anemoculus_resonance_stone",                                   // 风神瞳共鸣石
        "geoculus_resonance_stone",                                     // 岩神瞳共鸣石
        "electroculus_resonance_stone",                                 // 雷神瞳共鸣石
        "dendroculus_resonance_stone",                                  // 草神瞳共鸣石
        "hydroculus_resonance_stone",                                   // 水神瞳共鸣石
        "pyroculus_resonance_stone",                                    // 火神瞳共鸣石
        "anemo_treasure_compass",                                       // 风之寻宝罗盘
        "geo_treasure_compass",                                         // 岩之寻宝罗盘
        "electro_treasure_compass",                                     // 雷之寻宝罗盘
        "dendro_treasure_compass",                                      // 草之寻宝罗盘
        "hydro_treasure_compass",                                       // 水之寻宝罗盘
        "pyro_treasure_compass",                                        // 火之寻宝罗盘
        "luna_treasure_compass",                                        // 月之寻宝罗盘
        "cryo_treasure_compass",                                        // 冰之寻宝罗盘
        "wind_catcher",                                                 // 捕风瓶
        "portable_waypoint",                                            // 口袋锚点
        "adepti_seekers_stove",                                         // 「寻仙的美食家」
        "nre_menu_30",                                                  // 叁零式·便携营养袋
        "warming_bottle",                                               // 放热瓶
        "parametric_transformer",                                       // 参量质变仪
        "endora",                                                       // 嫣朵拉
        "windblume_festival_commemorative_balloon",                     // 风花节纪念气球
        "serenitea_pot",                                                // 尘歌壶
        "red_feather_fan",                                              // 红羽团扇
        { id: "mini_seelie_brilliance-group", items: [
            "mini_seelie_dayflower",                                        // 迷你仙灵·露草
            "mini_seelie_rose",                                             // 迷你仙灵·薄红
            "mini_seelie_curcuma",                                          // 迷你仙灵·郁金
            "mini_seelie_viola",                                            // 迷你仙灵·紫苑
            "mini_seelie_moss",                                             // 迷你仙灵·苔绿
            "mini_seelie_brilliance",                                       // 迷你仙灵·璨光
        ] },
        "kamera",                                                       // 留影机
        "special_kamera",                                               // 特制的「留影机」
        "special_analysis_zoom_lens",                                   // 「特殊分析变焦镜头」
        "memento_lens",                                                 // 「留念镜」
        "windsong_lyre",                                                // 风物之诗琴
        "floral_zither",                                                // 镜花之琴
        "aratakis_great_and_glorious_drum",                             // 荒泷·盛世豪鼓
        "festive_drum",                                                 // 绮筵之鼓
        "nightwind_horn",                                               // 晚风圆号
        "djem_djem_drum",                                               // 聚聚鼓
        "ukulele",                                                      // 悠可琴
        "lingering_euphonia",                                           // 「余音」
        "leaping_spirit_piano",                                         // 跃律琴
        "harmonic_keys",                                                // 谐律键琴
        "windblessed_harpastum",                                        // 风佑之羽球
        "waverider_repair_toolbox",                                     // 浪船修理工具箱
        "seed_dispensary",                                              // 化种匣
        "omniubiquity_net",                                             // 「四方八方之网」
        { id: "peculiar_pinion-group", items: [
            "peculiar_pinion-0",                                            // 奇特的羽毛
            "peculiar_pinion-1",                                            // 奇特的羽毛
        ] },
        "shiki_koshou",                                                 // 「式小将」
        "launch_tube",                                                  // 「烟花筒」
        "lumenstone_adjuvant",                                          // 流明石触媒
        "the_boon_of_the_elder_tree",                                   // 「王树瑞佑」
        "fishing_line_stabilizer",                                      // 鱼线稳定器
        "vintage_lyre",                                                 // 老旧的诗琴
        "jumpy_dumpty_party_popper",                                    // 蹦蹦庆典拉炮
        "cloud_retainers_damasked_device",                              // 缥锦机关·留云
        "casket_of_tomes",                                              // 秘典之盒
        "jinni_in_the_magic_bottle_liloupar",                           // 魔瓶镇灵·利露帕尔
        "crystalfly_trap",                                              // 晶蝶诱捕装置
        "windpowered_wind_generator",                                   // 借动式鼓风装置
        "itty_bitty_octobaby",                                          // 柔柔小章
        "portable_aerodynamic_gelatinous_bubble_generator",             // 便携式空气动力胶质泡生发器
        "fateometer",                                                   // 「命运示数器」
        "artifact_transmuter",                                          // 圣言自明机
        "firstborn_firesprite",                                         // 初诞灵焰
        "kaboom_box",                                                   // 砰砰爆发箱
        "repertoire_of_myriad_melodies",                                // 千音雅集
        "travel_accounts",                                              // 游逸旅账
        "lunar_arcana_case",                                            // 月谕之匣
        "ujola_cat",                                                    // 尤约拉猫
        "rotor_hovering_daybed",                                        // 旋翼浮空憩榻
        "the_little_witchs_dictionary",                                 // 小魔女辞典
        "xiao_lantern_flight_manual",                                   // 霄灯飞阵谱
        "jadelight_canopy",                                             // 「青玄乘阳华盖」
        "eye_of_graeae",                                                // 「灰眸」
        "conductor_of_the_yaho",                                        // 「呀吼号」列车长
        "a_mini_trolley_problem",                                       // 迷你列车难题
        "neo_terminal_floating_leaf_model",                             // 新式终端浮叶型
        { id: "treasureseeking_seelie-group", items: [
            "treasureseeking_seelie-0",                                     // 「寻宝仙灵」
            "treasureseeking_seelie-1",                                     // 「寻宝仙灵」
            "treasureseeking_seelie-2",                                     // 「寻宝仙灵」
            "treasureseeking_seelie-3",                                     // 「寻宝仙灵」
        ] },
        "kurious_kamera",                                               // 奇特的「留影机」
        "inquisitive_endora",                                           // 好奇的嫣朵拉
        "ayeshas_chaos_prospector",                                     // 阿叶夏混沌勘探器
        "bokuso_box",                                                   // 睦疏之匣
        "material_collector",                                           // 素材收集器
        "search_compass",                                               // 寻物锚针
        "exquisite_kamera",                                             // 精致的「留影机」
        "windblume_kamera",                                             // 「留影机·风花」
        "asagiris_dedicated_fontaine_kamera",                           // 朝雾的枫丹专用留影机
        "banus_wisdom",                                                 // 芭努的智慧
        "wisdom_orb",                                                   // 「意智宝珠」
        "wilderness_compass",                                           // 野踪罗盘
        "flowing_joyspar",                                              // 流悦晶石
        "jocund_letters",                                               // 轻愉信笺
        "forensic_imaging_device",                                      // 综像勘录仪
        "felicitous_joyspar",                                           // 酣悦晶石
        "joyous_letters",                                               // 欢跃信笺
        "bressons_special_kamera",                                      // 布列松的特别「留影机」
        "image_sampling_kamera",                                        // 图形样本留影机
        "graffiti_kamera",                                              // 「涂鸦留影机」
        { id: "paimons_kamera-group", items: [
            "paimons_kamera-0",                                             // 派蒙的留影机
            "paimons_kamera-1",                                             // 派蒙的留影机
        ] },
        "memento_kamera",                                               // 「回忆捕手留影机」
        "spotter_kamera",                                               // 寻迹留影机
        { id: "inscribed_mirror-group", items: [
            "inscribed_mirror-0",                                           // 铭随流镜
            "inscribed_mirror-1",                                           // 铭随流镜
        ] },
        "celebratory_xiao_lantern",                                     // 节庆霄灯
        "gift_xiao_lantern",                                            // 节礼霄灯
        "bubbly_kamera",                                                // 「清冽水沫留影机」
        "yelena",                                                       // 「叶莲娜」
        { id: "kusava-group", items: [
            "kusava-0",                                                     // 「苦舍桓」
            "kusava-1",                                                     // 「苦舍桓」
        ] }, { id: "sorush-group", items: [
            "sorush-1",                                                     // 斯露莎
            "sorush-0",                                                     // 斯露莎
        ] },
        "ubiquity_net",                                                 // 「四方之网」
        "straight_shooter",                                             // 准准爆弹
        "floaty_splody",                                                // 飘飘爆弹
        "hot_pod",                                                      // 烫烫爆弹
        "powerframing_kamera",                                          // 「定格力量」留影机
        "prima_donnas_song",                                            // 首席的献唱
        "maankamera",                                                   // 「互助强化留影机」
    ],
    "wood": [
        "birch_wood",                                                   // 桦木
        "cuihua_wood",                                                  // 萃华木
        "pine_wood",                                                    // 松木
        "sandbearer_wood",                                              // 却砂木
        "bamboo_segment",                                               // 竹节
        "fragrant_cedar_wood",                                          // 垂香木
        "fir_wood",                                                     // 杉木
        "yumemiru_wood",                                                // 梦见木
        "maple_wood",                                                   // 枫木
        "aralia_wood",                                                  // 孔雀木
        "otogi_wood",                                                   // 御伽木
        "brightwood",                                                   // 辉木
        "karmaphala_wood",                                              // 业果木
        "adhigama_wood",                                                // 证悟木
        "mountain_date_wood",                                           // 刺葵木
        "athel_wood",                                                   // 柽木
        "mallow_wood",                                                  // 悬铃木
        "linden_wood",                                                  // 椴木
        "ash_wood",                                                     // 白梣木
        "cypress_wood",                                                 // 香柏木
        "torch_wood",                                                   // 炬木
        "white_chestnut_oak_wood",                                      // 白栗栎木
        "ashen_aratiku_wood",                                           // 灰灰楼林木
        "flammabomb_wood",                                              // 燃爆木
        "peach_palm_wood",                                              // 桃椰子木
        "silver_fir_wood",                                              // 银冷杉木
        "hazelnut_wood",                                                // 榛木
        "pedunculate_oak_wood",                                         // 夏栎木
        "alder_wood",                                                   // 桤木
        "fabric",                                                       // 布匹
        "red_dye",                                                      // 红色染料
        "yellow_dye",                                                   // 黄色染料
        "blue_dye",                                                     // 蓝色染料
        "bluebeech_wood",                                               // 青榉木
        "larch_wood",                                                   // 落叶松木
        "snow_poplar_wood",                                             // 雪杨木
        "white_birch_wood",                                             // 白桦木
    ],
    "fish": [
        "fruit_paste_bait",                                             // 果酿饵
        "redrot_bait",                                                  // 赤糜饵
        "false_worm_bait",                                              // 蠕虫假饵
        "fake_fly_bait",                                                // 飞蝇假饵
        "glowgrass_bait",                                               // 荧草饵
        "sugardew_bait",                                                // 甘露饵
        "sour_bait",                                                    // 酸桔饵
        "flashing_maintenance_mek_bait",                                // 维护机关频闪诱饵
        "spinelgrain_bait",                                             // 澄晶果粒饵
        "emberglow_bait",                                               // 温火饵
        "berry_bait",                                                   // 槲梭饵
        "refreshing_lakka_bait",                                        // 清白饵
        "glimmering_bait",                                              // 闪烁饵

        "wilderness_rod",                                               // 林野钓竿
        "windtangler",                                                  // 风缠
        "wishmaker",                                                    // 愿者
        "narukawa_ukai",                                                // 鸣川鹈饲
        "moonstringer",                                                 // 长绳系月
        "serendipity",                                                  // 盘缘
        "wavepiercer",                                                  // 穿浪斗枪
        "flowhorn_flounderfinder",                                      // 长犀圆鸟和扁鱼
        "moongleam_sapling",                                            // 谧晖白枝
        "scepter_of_the_snow_angler_king",                              // 「雪鱼王之杖」
    ],
    "food": [
        "glittering_gemstones",                                         // 宝石闪闪
        "hot_spring_oclock",                                            // 温泉时光
        "puff_pops",                                                    // 咚咚嘭嘭
        "sing_your_heart_out",                                          // 纵声欢唱
        "mystique_soup",                                                // 奇瑰之汤
        "harvests_boon",                                                // 丰稔之赐
        "mini_asha_pockets",                                            // 小小阿夏包
        "spiced_fried_chicken",                                         // 香辛炸鸡块
        "lucky_snow_delight",                                           // 穰穰瑞雪糕
        "mondstadt_hash_brown",                                         // 蒙德土豆饼
        "puppypaw_hash_brown",                                          // 爪爪土豆饼
        "squirrel_fish",                                                // 松鼠鱼
        "northern_apple_stew",                                          // 北地苹果焖肉
        "apple_stew_trial_version",                                     // 苹果焖肉（初试版）
        "universal_peace",                                              // 四方和平
        "prosperous_peace",                                             // 盛世太平
        "golden_chicken_burger",                                        // 脆脆鸡腿堡
        "tricolor_dango",                                               // 三彩团子
        "summer_festival_fish",                                         // 夏祭游鱼
        "tonkotsu_ramen",                                               // 兽骨拉面
        "victorious_legend",                                            // 常胜传说
        "pita_pocket",                                                  // 口袋饼
        "yearning",                                                     // 憧憬
        "milky_mushroom_crisp_tower",                                   // 奶香菌菇脆塔
        "sabz_meat_stew",                                               // 萨布兹炖肉
        "ideal_circumstance",                                           // 「理想情况」
        "lasagna",                                                      // 肉酱千层面
        "steak_tartare",                                                // 生肉塔塔
        "hearthfires_trail",                                            // 炉火的往迹
        "fine_tea_full_moon",                                           // 茶好月圆
        "megameaty_sushi",                                              // 肉满满寿司
        "saurus_crackers",                                              // 龙龙饼干
        "delights_of_wondrous_wanderings",                              // 奇旅馔匣
        "fruit_tandem_turnovers",                                       // 双果卷
        "afterclass_practice",                                          // 「课后作业」
        "veggie_pot_soup",                                              // 蔬菜罐罐汤
        "nightwatch_soup",                                              // 夜守暖汤
        "zharkoye",                                                     // 罐罐焖肉
        "mushroom_pizza",                                               // 烤蘑菇披萨
        "invigorating_pizza",                                           // 提神醒脑披萨
        "blackback_perch_stew",                                         // 水煮黑背鲈
        "wanmin_restaurants_boiled_fish",                               // 万民堂水煮鱼
        "bamboo_shoot_soup",                                            // 腌笃鲜
        "slowcooked_bamboo_shoot_soup",                                 // 文火慢炖腌笃鲜
        "crispy_potato_shrimp_platter",                                 // 鲜虾脆薯盏
        "chatter_of_joyful_nights",                                     // 「欢夜畅谈」
        "taiyaki",                                                      // 日落鲷鱼烧
        "fashion_show",                                                 // 「时装秀」
        "invigorating_kitty_meal",                                      // 活力喵饭
        "energizing_bento",                                             // 朝气盒饭
        "tahchin",                                                      // 米圆塔
        "duel_soul",                                                    // 决斗之魂
        "poisson_seafood_soup",                                         // 白淞鲜汤
        "seabirds_sojourn",                                             // 「海鸟的驻足」
        "coffee_bavarois",                                              // 咖啡芭芭露
        "humbly_enough",                                                // 知足常乐
        "bulle_souffle",                                                // 泡泡舒芙蕾
        "wellbalanced_meal",                                            // 膳食均衡餐
        "stuffed_n_mashed_potatoes",                                    // 夹心土豆泥
        "fruits_aplenty",                                               // 沃陆果饮
        "todays_boon",                                                  // 今日收获
        "whisper_in_the_woods",                                         // 林间低语
        "medovik",                                                      // 千层蜂蜜糕
        "mors",                                                         // 莫尔斯果酿
        "iridescent_aria",                                              // 鳞光咏叹调
        "scented_meat_balls",                                           // 秘香肉团
        "sweet_madame",                                                 // 甜甜花酿鸡
        "dinner_of_judgment",                                           // 审判的晚宴
        "matsutake_meat_rolls",                                         // 松茸酿肉卷
        "tuna_sushi",                                                   // 金枪鱼寿司
        "grilled_unagi_fillet",                                         // 蒲烧鳗肉
        "curry_shrimp",                                                 // 咖喱虾
        "samosa",                                                       // 萨巴桑炸角
        "tasses_ragout",                                                // 塔塞斯杂烩
        "barbeque_ribs",                                                // 香烤肋排
        "secret_sauce_bbq_ribs",                                        // 秘烤肋排
        "teasmoked_squab",                                              // 茶熏乳鸽
        "grainfruit_meat_soup",                                         // 粒果肉汤
        "puffed_grainfruit_bars",                                       // 粒果膨膨棒
        "lakkaberry_madame",                                            // 白灵果酿鸡
        "flaming_red_bolognese",                                        // 火火肉酱面
        "mysterious_bolognese",                                         // 魔法肉酱面
        "crystal_shrimp",                                               // 水晶虾
        "alldelicacy_parcels",                                          // 江湖百味
        "stirfried_fish_noodles",                                       // 干炒鱼河
        "onigiri",                                                      // 饭团
        "dizzinessbegone_no_jutsu_version_20",                          // 头晕回避术・改
        "berry_mizu_manjuu",                                            // 树莓水馒头
        "fish_with_cream_sauce",                                        // 奶酱鲜鱼
        "rose_custard",                                                 // 蔷薇奶糊
        "extravagant_slumber",                                          // 安眠奢想
        "ile_flottante",                                                // 浮露白霜
        "grainfruit_chips",                                             // 粒果片片
        "impeccably_organized",                                         // 齐齐整整
        "lohikeitto",                                                   // 奶油鲑鱼汤
        "goldentempered_jade",                                          // 淬金冷玉
        "glupov_rye_bread",                                             // 格鲁波夫黑列巴
        "emergency_barricade",                                          // 「应急防御墙」
        "chickenmushroom_skewer",                                       // 野菇鸡肉串
        "fruity_skewers",                                               // 果香串烤
        "grilled_tiger_fish",                                           // 烤吃虎鱼
        "survival_grilled_fish",                                        // 绝境求生烤鱼
        "mint_jelly",                                                   // 薄荷果冻
        "satiety_gel",                                                  // 饱腹感凝胶
        "rice_buns",                                                    // 米窝窝
        "drybraised_salted_fish",                                       // 干烧香鱼
        "allweather_beauty",                                            // 雨奇晴好
        "bird_egg_sushi",                                               // 鸟蛋寿司
        "a_stunning_stratagem",                                         // 「奇策」
        "lambad_fish_roll",                                             // 兰巴德鱼卷
        "duck_confit",                                                  // 油封鸭腿
        "grilled_fish_in_mint_sauce",                                   // 薄荷酱烤鱼
        "abyssal_bounty",                                               // 「暗渊之获」
        "magma_eggs",                                                   // 乌乌黑蛋
        "smoked_fish_steak",                                            // 烟熏鱼排
        "long_night_alight",                                            // 长夜燃火
        "podvorye_smoked_sausage",                                      // 老庭院熏肠
        "energyreplenishing_meal",                                      // 「能量补充餐」
        "radish_veggie_soup",                                           // 萝卜时蔬汤
        "miso_soup",                                                    // 味噌汤
        "warmth",                                                       // 「暖意」
        "soba_noodles",                                                 // 荞麦面
        "trout_amandine",                                               // 杏仁鳟鱼
        "honey_char_siu",                                               // 蜜汁叉烧
        "yummy_yum_cha",                                                // 得闲饮茶
        "chenyu_brew",                                                  // 沉玉茶露
        "cup_o_grainfruit",                                             // 粒果杯
        "crab_ham_veggie_bake",                                         // 蟹黄火腿焗时蔬
        "nutritious_meal_v593",                                         // 伍玖叁式营养餐
        "golden_shrimp_balls",                                          // 金丝虾球
        "fullmoon_egg",                                                 // 明月蛋
        "sakura_mochi",                                                 // 绯樱饼

        "snow_on_the_hearth",                                           // 「红炉一点雪」
        "konda_cuisine",                                                // 绀田煮
        "potato_boat",                                                  // 土豆船
        "charcoalbaked_ajilenakh_cake",                                 // 椰炭饼
        "traditionallymade_charcoalbaked_ajilenakh_cake",               // 古法秘制椰炭饼
        "poissonchant_pie",                                             // 鱼鱼咏唱派
        "fruity_smoothie",                                              // 果果仙酪
        "tripes_du_port",                                               // 港湾牛肚
        "tatacos",                                                      // 塔塔可
        "secret_art",                                                   // 「独门秘法」
        "volcano_cake",                                                 // 火山蛋糕
        "drink_455",                                                    // 455特饮
        "midsommar_torte",                                              // 夏槲蛋糕
        "clinkclank_confectionery_cup",                                 // 嘎吱嘎吱甜甜杯
        "mushroom_phantasm",                                            // 蘑幻之菇
        "rimecurrant_ice_cream",                                        // 冰醋栗冰淇淋
        "tea_break_pancake",                                            // 庄园烤松饼
        "lighterthanair_pancake",                                       // 厚云朵松饼
        "vegetarian_abalone",                                           // 素鲍鱼
        "ghostly_march",                                                // 幽幽大行军
        "crab_roe_tofu",                                                // 蟹黄豆腐
        "my_way",                                                       // 「自有方圆」
        "mixed_yakisoba",                                               // 什锦炒面
        "way_of_the_strong",                                            // 强者之道
        "udon_noodles",                                                 // 乌冬面
        "fukuuchi_udon",                                                // 福内乌冬
        "panipuri",                                                     // 绿汁脆球
        "secrets_exchanged",                                            // 「秘闻交易」
        "fatteh",                                                       // 脆饼珐提
        "the_endeavor",                                                 // 悉心一作
        "cream_of_mushroom_soup",                                       // 奶油蘑菇汤
        "forest_of_color",                                              // 多彩之森
        "goldstandard_healthy_meal",                                    // 金牌健康餐
        "berries_and_fried_meat",                                       // 浆果煎肉
        "mondstadt_grilled_fish",                                       // 蒙德烤鱼
        "definitely_not_bar_food",                                      // 绝对不是下酒菜
        "teyvat_fried_egg",                                             // 提瓦特煎蛋
        "teyvat_charred_egg",                                           // 提瓦特焦蛋
        "steak",                                                        // 烤肉排
        "outriders_champion_steak",                                     // 侦察骑士烤肉！
        "mora_meat",                                                    // 摩拉肉
        "qiankun_mora_meat",                                            // 乾坤摩拉肉
        "stirfried_filet",                                              // 爆炒肉片
        "flashfried_filet",                                             // 炝炒肉片
        "egg_roll",                                                     // 鸟蛋烧
        "faith_eternal",                                                // 永恒的信仰
        "sweet_shrimp_sushi",                                           // 甜虾寿司
        "minty_bean_soup",                                              // 薄荷豆汤
        "jadevein_tea_eggs",                                            // 玉纹茶叶蛋
        "rice_pudding",                                                 // 米饭布丁
        "oncidium_tofu",                                                // 文心豆腐
        "five_pickled_treasures",                                       // 五宝腌菜
        "fish_and_chips",                                               // 炸鱼薯条
        "exclusive_scoop_gourmet_column",                               // 独家秘闻・美食专栏
        "chocolate",                                                    // 巧克力
        "fruitflavored_milk_candies",                                   // 果味奶糖
        "bathhouse_manjuu",                                             // 钱汤馒头
        "dreams_of_healing",                                            // 「一梦治愈」
        "lakkaberry_pie",                                               // 白灵果派
        "solyanka",                                                     // 酸辣杂拌汤
        "sticky_honey_roast",                                           // 蜜酱胡萝卜煎肉
        "zhongyuan_chop_suey",                                          // 中原杂碎
        "omelette_rice",                                                // 蛋包饭
        "omurice_waltz",                                                // 蛋包饭圆舞曲
        "padisarah_pudding",                                            // 帕蒂沙兰布丁
        "swirling_steps",                                               // 婆娑一舞
        "fruity_trio",                                                  // 花果三重奏
        "rainbow_macarons",                                             // 缤纷马卡龙
        "pick_what_you_like",                                           // 「选你喜欢的！」
        "crisp_croissant_combo",                                        // 酥酥羊角包
        "gentle_sea_breeze",                                            // 徐徐海风吹
        "roulette_special",                                             // 转盘特调
        "snezhnaya_shashliks",                                          // 至冬烤串
        "the_bullseye_roast",                                           // 「弹无虚发」
        "barbatos_ratatouille",                                         // 风神杂烩菜
        "a_buoyant_breeze",                                             // 真·风神杂烩菜
        "minty_meat_rolls",                                             // 兽肉薄荷卷
        "rainbow_aster",                                                // 紫苑云霓
        "tulumba",                                                      // 蜜金泡果
        "crepes_suzette",                                               // 桔桔薄饼
        "surf_turf_and_perch",                                          // 山与海与天空
        "moment_of_respite",                                            // 歇止一刻
        "meatnado",                                                     // 兽肉旋风
        "apple_roly_poly",                                              // 苹果卷卷
        "northern_smoked_chicken",                                      // 北地烟熏鸡
        "hearty_indulgence",                                            // 「酣畅」
        "noodles_with_mountain_delicacies",                             // 山珍热卤面
        "cold_noodles_with_mountain_delicacies",                        // 山珍凉卤面
        "aaru_mixed_rice",                                              // 阿如拌饭
        "utmost_care",                                                  // 关怀备至
        "bulle_sauce_duck_breast",                                      // 桔香鸭胸肉
        "tagged_and_bagged",                                            // 「猎获」
        "bbq_beef_heart_skewers",                                       // 串烤牛心
        "qingxin_flower_cake",                                          // 清心花饼
        "jadecut_flowers",                                              // 玉剪着花
        "cream_stew",                                                   // 白汁时蔬烩肉
        "spicy_stew",                                                   // 辣味时蔬烩肉
        "lotus_seed_and_bird_egg_soup",                                 // 莲子禽蛋羹
        "cloudshrouded_jade",                                           // 云遮玉
        "sangayaki",                                                    // 山家烧
        "selva_salad",                                                  // 雨林沙拉
        "boudin_noir_aux_pommes",                                       // 苹果黑布丁
        "adeptus_temptation",                                           // 仙跳墙
        "jade_parcels",                                                 // 翡玉什锦袋
        "golden_fried_chicken",                                         // 大黄金吮指鸡
        "chicken_tofu_pudding",                                         // 鸡豆花
        "sashimi_platter",                                              // 刺身拼盘
        "bountiful_year",                                               // 丰年有余
        "tandoori_roast_chicken",                                       // 唐杜尔烤鸡
        "meat_lovers_mushroom_pizza",                                   // 肉肉烤蘑菇披萨
        "fontinalia_mousse",                                            // 千灵慕斯
        "golden_apple_pastry",                                          // 苹果金条条
        "petit_gateau_debord_revised_version",                          // 德波小蛋糕·改良型
        "gateau_debord_magnifique",                                     // 德波大蛋糕·绚丽型
        "meatlovers_feast",                                             // 肉肉盛宴餐
        "thickcut_duelists_burger",                                     // 厚切决斗者汉堡
        "sweet_scoops",                                                 // 甜滋滋冰淇淋球
        "celestial_tea_crisp",                                          // 仙茗酥
        "tianshu_meat",                                                 // 天枢肉
        "super_magnificent_pizza",                                      // 超级至尊披萨
        "vessie_chicken",                                               // 韦西鸡
        "pile_em_up",                                                   // 「堆高高」
        "once_upon_a_time_in_mondstadt",                                // 「蒙德往事」
        "come_and_get_it",                                              // 来来菜
        "no_tomorrow",                                                  // 没有未来菜
        "cured_pork_dry_hotpot",                                        // 干锅腊肉
        "imported_poultry",                                             // 渡来禽肉
        "baklava",                                                      // 千层酥酥
        "pate_de_fruit",                                                // 果果软糖
        "cubic_tricks",                                                 // 方块戏法
        "consomme",                                                     // 百味一缕
        "consomme_purete",                                              // 「缥雨一滴」
        "trembling_strings_and_rushing_reeds",                          // 繁弦急管
        "blazed_meat_stew",                                             // 火焰炖肉
        "saurian_hunters_reward",                                       // 猎龙者的犒赏
        "magmic_ode",                                                   // 炎岩之颂
        "hymn_of_gathered_flame",                                       // 「簇火赞歌」
        "ninefruit_nectar",                                             // 九果甘露饮
        "fireside_merriment",                                           // 篝火边的欢腾
        "sauteed_matsutake",                                            // 黄油松茸
        "qingce_stir_fry",                                              // 轻策农家菜
        "qingce_household_dish",                                        // 轻策家常菜
        "adventurers_breakfast_sandwich",                               // 冒险家蛋堡
        "surveyors_breakfast_sandwich",                                 // 测绘员蛋堡
        "fragrant_mashed_potatoes",                                     // 香浓土豆泥
        "triflavored_skewer",                                           // 串串三味
        "dragon_beard_noodles",                                         // 龙须面
        "heartstring_noodles",                                          // 连心面
        "butter_chicken",                                               // 黄油鸡
        "show_me_the_mora",                                             // 摩拉急速来
        "sunset_berry_tea",                                             // 日落莓莓茶
        "fruity_duet",                                                  // 双果清露
        "tomates_narbonnaises",                                         // 纳博内番茄盅
        "braised_meatball",                                             // 红烧肉圆
        "encompassing_gladness",                                        // 四喜圆满
        "fricassee_de_poulet",                                          // 奶油炖鸡
        "a_fragrant_feast_of_flavors",                                  // 香馥繁味
        "nanas_cake",                                                   // 娜娜丝梨饼
        "crispy_roast",                                                 // 脆脆烤肉
        "snowball_blooms_atop_snowfields",                              // 雪原上的雪球花
        "lakeside_snow_swan",                                           // 「湖畔边的雪鹄」
        "caviar_blini",                                                 // 鱼子酱布林饼
        "cold_cut_platter",                                             // 冷肉拼盘
        "die_heilige_sinfonie",                                         // 祝圣交响乐
        "jueyun_guoba",                                                 // 绝云锅巴
        "braised_meat",                                                 // 红烩兽肉
        "moreandmore",                                                  // 多多烧
        "blubber_profiterole",                                          // 膨膨泡芙
        "chicken_kitezhgrad",                                           // 基捷鸡
        "satisfying_salad",                                             // 满足沙拉
        "der_weisheit_letzter_schluss_life",                            // 至高的智慧（生活）
        "jueyun_chili_chicken",                                         // 香嫩椒椒鸡
        "rockin_riffin_chicken",                                        // 摇·滚·鸡！
        "stone_harbor_delicacies",                                      // 岩港三鲜
        "radish_and_fish_stew",                                         // 鲜鱼炖萝卜
        "masala_cheese_balls",                                          // 马萨拉芝士球
        "fontaine_aspic",                                               // 水乡肉冻
        "deepfried_doublecrisp",                                        // 油爆双脆
        "cheesy_mushroom_skewer",                                       // 酪烤菇菇串
        "mt_mushroom_for_one",                                          // 菇菇山脉（单人份）
        "nodkrai_hot_dog",                                              // 挪德卡莱热狗
        "snowy_nocturne",                                               // 雪色夜曲
        "fried_radish_balls",                                           // 炸萝卜丸子
        "almond_tofu",                                                  // 杏仁豆腐
        "sweet_dream",                                                  // 「美梦」
        "mint_salad",                                                   // 凉拌薄荷
        "crab_roe_kourayaki",                                           // 蟹黄壳壳烧
        "katsu_sandwich",                                               // 炸肉排三明治
        "the_only_truth",                                               // 唯一的真相
        "shawarma_wrap",                                                // 烤肉卷
        "superdeeduper_delicious_meat_roll",                            // 烤肉香香香卷
        "garlic_baguette",                                              // 蒜香面包棍
        "sour_sauce_ceviche",                                           // 酸汁腌鱼
        "honeyglazed_ceviche",                                          // 蜜汁腌鱼
        "stroganina",                                                   // 鱼鱼刨花
        "cheesy_crab_hotpot",                                           // 酪香蟹蟹锅
        "golden_crab",                                                  // 黄金蟹
        "butter_crab",                                                  // 黄油蟹蟹
        "biryani",                                                      // 兽米香香
        "haggis",                                                       // 羊杂哈吉斯
        "blubbercream",                                                 // 膨膨冰淇淋
        "drunken_plums_in_snow",                                        // 梅落雪间醉
        "royal_grilled_fish",                                           // 宫廷烤鱼
        "moon_pie",                                                     // 月亮派
        "stormcrest_pie",                                               // 骇浪派
        "chilimince_cornbread_buns",                                    // 辣肉窝窝头
        "eighttreasure_duck",                                           // 八宝福禄鸭
        "candy_shells",                                                 // 贝壳彩糖
        "calla_lily_seafood_soup",                                      // 嘟嘟莲海鲜羹
        "a_prize_catch",                                                // 极致一钓
        "lotus_flower_crisp",                                           // 莲花酥
        "rice_cake_soup",                                               // 市井杂煮
        "candied_ajilenakh_nut",                                        // 枣椰蜜糖
        "halvamazd",                                                    // 哈瓦玛玛兹
        "minty_fruit_tea",                                              // 薄荷曼果茶
        "fontainian_foie_gras",                                         // 枫丹肥肝
        "right_at_home",                                                // 宾至如归
        "xocoatl",                                                      // 苦水
        "emotional_support",                                            // 「情感支持」
        "bubblemilk_pie",                                               // 鲜奶珠珠派
        "crispy_spring_rolls",                                          // 香炸春卷
        "flavor_of_spring",                                             // 炸春鲜
        "snowrealm_okroshkas",                                          // 雪国冷汤
        "hoarfrost_soup",                                               // 霜冻冰花汤
        "triplelayered_consomme",                                       // 扣三丝
        "sunshine_sprat",                                               // 黄油煎鱼
        "woodland_dream",                                               // 「林之梦」
        "stirfried_shrimp",                                             // 清炒虾仁
        "dewdipped_shrimp",                                             // 沾露虾仁
        "sakura_tempura",                                               // 绯樱天妇罗
        "quiet_elegance",                                               // 「静寂闲雅」
        "cassoulet",                                                    // 卡苏莱砂锅
        "fried_shrimp_beanballs",                                       // 炸虾豆球
        "pass_the_luck",                                                // 好运传递
        "lakkaberry_krumkakes",                                         // 白灵蛋卷
        "thunderclap_slash",                                            // 「轰雷电光斩！」
        "unagi_chazuke",                                                // 鳗肉茶泡饭
        "shimi_chazuke",                                                // 真味茶泡饭
        "fruits_of_the_festival",                                       // 假日果酿
        "jade_fruit_soup",                                              // 琼玉果汤
        "heatquelling_soup",                                            // 清热降火汤
        "conch_madeleine",                                              // 晶螺糕
        "a_leisurely_sip",                                              // 午后闲茶
        "feastos",                                                      // 圈圈圆圆
        "sin_the_kind_that_doesnt_need_to_be_dealt_with",               // 罪恶·非必要处理型
        "shrimp_bisque",                                                // 虾肉浓汤
        "sakura_shrimp_crackers",                                       // 绯樱虾仙贝
        "gilded_tajine",                                                // 镀金锅
        "goldflame_tajine",                                             // 炽金之锅
        "la_lettre_a_focalors",                                         // 致水神
        "pour_la_justice",                                              // 「普茹斯蒂司」
        "the_palace_jewels",                                            // 金玉满堂
        "berry_herbal_candy",                                           // 花果草糖
        "moonlit_mirage",                                               // 皎月渺渺
        "fishermans_toast",                                             // 渔人吐司
        "fishflavored_toast",                                           // 鱼香吐司
        "jewelry_soup",                                                 // 珍珠翡翠白玉汤
        "wakatakeni",                                                   // 若竹煮
        "mushroom_hodgepodge",                                          // 杂菇荟萃
        "forest_watchers_choice",                                       // 巡林官精选
        "fontainian_onion_soup",                                        // 枫丹洋葱汤
        "guhua_fish_lamb_soup",                                         // 古华鱼羊鲜
        "grainfruit_wrap",                                              // 粒果裹裹
        "borderland_crispbread",                                        // 边地薄饼
        "goulash",                                                      // 稠汁蔬菜炖肉
        "borscht",                                                      // 红菜汤
    ],
};

export default data;
