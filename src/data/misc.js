// Wiki IDs are maintained here; values are stable genshin-db source IDs.
/** @type {import('./data').MiscDirectory} */
const data = {
    "achievement": {
        // 只决定收录与导出 ID；展示顺序由源数据的成就排序字段决定。
        // #region achievement
        "the_wind_and_the_star_traveler": "achievement-80001",                                       // 风与异乡人
        "of_mountains_high": "achievement-80002",                                                    // 千嶂万仞
        "the_voice_of_flowing_water": "achievement-80003",                                           // 流水叮咛
        "the_divine_halberd_mocks_the_heavens": "achievement-80004",                                 // 神戟狂言凌云霄
        "the_drunkard_and_the_wolf": "achievement-80005",                                            // 醉客与狼的相遇
        "spring_white_horse_and_moonlight": "achievement-80006",                                     // 清泉、白马与月光
        "taking_shape": "achievement-80007",                                                         // 人铸赋形
        "survival_expert-0": "achievement-80008",                                                    // 生存专家
        "survival_expert-1": "achievement-80009",                                                    // 生存专家
        "survival_expert-2": "achievement-80010",                                                    // 生存专家
        "star_chef-0": "achievement-80011",                                                          // 星级大厨
        "star_chef-1": "achievement-80012",                                                          // 星级大厨
        "star_chef-2": "achievement-80013",                                                          // 星级大厨
        "onward_and_upward-0": "achievement-80014",                                                  // 如日方升的旅程
        "onward_and_upward-1": "achievement-80015",                                                  // 如日方升的旅程
        "onward_and_upward-2": "achievement-80016",                                                  // 如日方升的旅程
        "re_armed_re_forged-0": "achievement-80017",                                                 // 百炼千锤
        "re_armed_re_forged-1": "achievement-80018",                                                 // 百炼千锤
        "re_armed_re_forged-2": "achievement-80019",                                                 // 百炼千锤
        "hitherto_unknown-0": "achievement-80020",                                                   // 你所不知道的事
        "hitherto_unknown-1": "achievement-80021",                                                   // 你所不知道的事
        "hitherto_unknown-2": "achievement-80022",                                                   // 你所不知道的事
        "bounty_of_the_earth-0": "achievement-80023",                                                // 大地的馈赠
        "bounty_of_the_earth-1": "achievement-80024",                                                // 大地的馈赠
        "bounty_of_the_earth-2": "achievement-80025",                                                // 大地的馈赠
        "heros_gift": "achievement-80026",                                                           // 英雄之礼
        "echoing_song": "achievement-80027",                                                         // 长歌回响
        "legendary_treasure": "achievement-80028",                                                   // 神话秘藏
        "sacred_canto": "achievement-80029",                                                         // 祝圣篇章
        "continental_explorer_mondstadt": "achievement-80030",                                       // 大地勘探·蒙德
        "brush_of_a_thousand_winds": "achievement-80031",                                            // 千风拂去
        "let_the_wind_lead-0": "achievement-80032",                                                  // 且听风吟
        "sanctuary_pilgrim_mondstadt": "achievement-80033",                                          // 圣龛巡礼·蒙德
        "guiding_wind-0": "achievement-80034",                                                       // 风中引路人
        "guiding_wind-1": "achievement-80035",                                                       // 风中引路人
        "guiding_wind-2": "achievement-80036",                                                       // 风中引路人
        "wind_chasing_treasure_hunter-0": "achievement-80037",                                       // 逐风的寻宝者
        "wind_chasing_treasure_hunter-1": "achievement-80038",                                       // 逐风的寻宝者
        "wind_chasing_treasure_hunter-2": "achievement-80039",                                       // 逐风的寻宝者
        "wind_chasing_adventurer-0": "achievement-80040",                                            // 逐风的冒险家
        "wind_chasing_adventurer-1": "achievement-80041",                                            // 逐风的冒险家
        "wind_chasing_adventurer-2": "achievement-80042",                                            // 逐风的冒险家
        "continental_explorer_liyue": "achievement-80043",                                           // 大地勘探·璃月
        "surveyor_of_stone": "achievement-80044",                                                    // 尽览群岩
        "unmovable_mountain": "achievement-80045",                                                   // 重嶂不移
        "sanctuary_pilgrim_liyue": "achievement-80046",                                              // 圣龛巡礼·璃月
        "lithic_guide-0": "achievement-80047",                                                       // 岩间引路人
        "lithic_guide-1": "achievement-80048",                                                       // 岩间引路人
        "lithic_guide-2": "achievement-80049",                                                       // 岩间引路人
        "rock_steady_treasure_hunter-0": "achievement-80050",                                        // 磐岩的寻宝者
        "rock_steady_treasure_hunter-1": "achievement-80051",                                        // 磐岩的寻宝者
        "rock_steady_treasure_hunter-2": "achievement-80052",                                        // 磐岩的寻宝者
        "rock_steady_adventurer-0": "achievement-80053",                                             // 磐岩的冒险家
        "rock_steady_adventurer-1": "achievement-80054",                                             // 磐岩的冒险家
        "rock_steady_adventurer-2": "achievement-80055",                                             // 磐岩的冒险家
        "continental_explorer_dragonspine": "achievement-80056",                                     // 大地勘探·龙脊雪山
        "peak_hopper": "achievement-80057",                                                          // 冰峰踏破
        "seelie_in_the_snow-0": "achievement-80058",                                                 // 踏雪引路人
        "seelie_in_the_snow-1": "achievement-80059",                                                 // 踏雪引路人
        "seelie_in_the_snow-2": "achievement-80060",                                                 // 踏雪引路人
        "mountain_of_treasure-0": "achievement-80061",                                               // 雪山的寻宝者
        "mountain_of_treasure-1": "achievement-80062",                                               // 雪山的寻宝者
        "mountain_of_treasure-2": "achievement-80063",                                               // 雪山的寻宝者
        "scarlet_sprouts-0": "achievement-80064",                                                    // 赤红的新芽
        "scarlet_sprouts-1": "achievement-80065",                                                    // 赤红的新芽
        "scarlet_sprouts-2": "achievement-80066",                                                    // 赤红的新芽
        "skyfrost_nail": "achievement-80067",                                                        // 寒天之钉
        "dragonspear": "achievement-80068",                                                          // 龙与枪
        "unlimited_power": "achievement-80069",                                                      // 灿若惊雷
        "land_of_dandelions": "achievement-80070",                                                   // 蒲公英的故乡
        "true_friendship_takes_sacrifice": "achievement-80071",                                      // 友谊与牺牲的价值
        "eternal_youth": "achievement-80072",                                                        // 百亿昼夜的百亿青春
        "hilichurlian_studies_expert": "achievement-80073",                                          // 丘丘学的扩张
        "continental_explorer_land_of_surging_thunder_i": "achievement-80074",                       // 大地勘探·雷光所照之土·其一
        "thunderbolting_across_the_land_i": "achievement-80075",                                     // 跨越雷鸣的大地·其一
        "sanctuary_pilgrim_inazuma_tenryou_i": "achievement-80076",                                  // 圣龛巡礼·稻妻天领·其一
        "eternal_thunder": "achievement-80077",                                                      // 隽永如电
        "divine_roots": "achievement-80078",                                                         // 神篱凭代
        "naku_weed_whacker_i-0": "achievement-80079",                                                // 鸣草丛中的捕手·其一
        "naku_weed_whacker_i-1": "achievement-80080",                                                // 鸣草丛中的捕手·其一
        "naku_weed_whacker_i-2": "achievement-80081",                                                // 鸣草丛中的捕手·其一
        "lights_will_guide_you_home_i-0": "achievement-80082",                                       // 烁光引路人·其一
        "lights_will_guide_you_home_i-1": "achievement-80083",                                       // 烁光引路人·其一
        "lights_will_guide_you_home_i-2": "achievement-80084",                                       // 烁光引路人·其一
        "lightning_riding_treasure_hunter_i-0": "achievement-80085",                                 // 循雷的寻宝者·其一
        "lightning_riding_treasure_hunter_i-1": "achievement-80086",                                 // 循雷的寻宝者·其一
        "lightning_riding_treasure_hunter_i-2": "achievement-80087",                                 // 循雷的寻宝者·其一
        "spring_cleaning": "achievement-80088",                                                      // 异人祓行芝居
        "tatara_tales": "achievement-80089",                                                         // 踏鞴物语
        "echo_of_fury": "achievement-80090",                                                         // 遗怨的回音
        "tales_of_monstrous_madness": "achievement-80091",                                           // 妖鬼狂言百物语
        "lightning_riding_adventurer_i-0": "achievement-80093",                                      // 循雷的冒险家·其一
        "lightning_riding_adventurer_i-1": "achievement-80094",                                      // 循雷的冒险家·其一
        "lightning_riding_adventurer_i-2": "achievement-80095",                                      // 循雷的冒险家·其一
        "continental_explorer_land_of_surging_thunder_ii": "achievement-80096",                      // 大地勘探·雷光所照之土·其二
        "thunderbolting_across_the_land_ii": "achievement-80097",                                    // 跨越雷鸣的大地·其二
        "sanctuary_pilgrim_inazuma_tenryou_ii": "achievement-80098",                                 // 圣龛巡礼·稻妻天领·其二
        "naku_weed_whacker_ii-0": "achievement-80099",                                               // 鸣草丛中的捕手·其二
        "naku_weed_whacker_ii-1": "achievement-80100",                                               // 鸣草丛中的捕手·其二
        "naku_weed_whacker_ii-2": "achievement-80101",                                               // 鸣草丛中的捕手·其二
        "lights_will_guide_you_home_ii": "achievement-80102",                                        // 烁光引路人·其二
        "lightning_riding_treasure_hunter_ii-0": "achievement-80105",                                // 循雷的寻宝者·其二
        "lightning_riding_treasure_hunter_ii-1": "achievement-80106",                                // 循雷的寻宝者·其二
        "lightning_riding_treasure_hunter_ii-2": "achievement-80107",                                // 循雷的寻宝者·其二
        "lightning_riding_adventurer_ii-0": "achievement-80110",                                     // 循雷的冒险家·其二
        "lightning_riding_adventurer_ii-1": "achievement-80111",                                     // 循雷的冒险家·其二
        "lightning_riding_adventurer_ii-2": "achievement-80112",                                     // 循雷的冒险家·其二
        "seirai_stormchasers": "achievement-80108",                                                  // 清籁逐雷记
        "the_same_moonlight": "achievement-80109",                                                   // 一样的月光
        "continental_explorer_tsurumi_island": "achievement-80113",                                  // 大地勘探·鹤观
        "fogs_edge": "achievement-80114",                                                            // 雾海尽头
        "sanctuary_pilgrim_tsurumi_island": "achievement-80115",                                     // 圣龛巡礼·鹤观
        "flashes_in_the_night": "achievement-80116",                                                 // 雾夜的灼灼电影
        "foggy_guidance": "achievement-80119",                                                       // 深雾引路人
        "lost_treasure_hunter-0": "achievement-80120",                                               // 迷失的寻宝者
        "lost_treasure_hunter-1": "achievement-80121",                                               // 迷失的寻宝者
        "lost_treasure_hunter-2": "achievement-80122",                                               // 迷失的寻宝者
        "lost_adventurer-0": "achievement-80123",                                                    // 迷失的冒险家
        "lost_adventurer-1": "achievement-80124",                                                    // 迷失的冒险家
        "lost_adventurer-2": "achievement-80125",                                                    // 迷失的冒险家
        "thunder_is_forever": "achievement-80126",                                                   // 雷与永远
        "zoo_tycoon-0": "achievement-80127",                                                         // 动物园大亨
        "zoo_tycoon-1": "achievement-80128",                                                         // 动物园大亨
        "zoo_tycoon-2": "achievement-80129",                                                         // 动物园大亨
        "you_do_not_know_the_night": "achievement-80130",                                            // 「…岂知夜色…」
        "the_highest_authority_in_the_land": "achievement-80131",                                    // 常世之大权
        "phosphoros_guidance-0": "achievement-80132",                                                // 福斯福洛斯的指引
        "phosphoros_guidance-1": "achievement-80133",                                                // 福斯福洛斯的指引
        "phosphoros_guidance-2": "achievement-80134",                                                // 福斯福洛斯的指引
        "hesperus_boons-0": "achievement-80135",                                                     // 赫斯珀洛斯的好东西
        "hesperus_boons-1": "achievement-80136",                                                     // 赫斯珀洛斯的好东西
        "hesperus_boons-2": "achievement-80137",                                                     // 赫斯珀洛斯的好东西
        "kairos_constancy-0": "achievement-80138",                                                   // 卡伊洛斯的时时刻刻
        "kairos_constancy-1": "achievement-80139",                                                   // 卡伊洛斯的时时刻刻
        "kairos_constancy-2": "achievement-80140",                                                   // 卡伊洛斯的时时刻刻
        "fire_rats_robe_dragon_head_pearl_sacred_offering_bowl_and": "achievement-80141",            // 火鼠裘、龙首珠、佛前钵和…
        "its_yesterday_once_more-0": "achievement-80142",                                            // 昨日重现
        "its_yesterday_once_more-1": "achievement-80143",                                            // 昨日重现
        "its_yesterday_once_more-2": "achievement-80144",                                            // 昨日重现
        "chasm_conqueror": "achievement-80145",                                                      // 丹砂高为千岩镇
        "perilous_plunge": "achievement-80146",                                                      // 巨渊险过百牢关
        "into_the_depths": "achievement-80147",                                                      // 自至深处
        "gorge_guide-0": "achievement-80148",                                                        // 岩渊引路人
        "gorge_guide-1": "achievement-80149",                                                        // 岩渊引路人
        "gorge_guide-2": "achievement-80150",                                                        // 岩渊引路人
        "chasm_treasure_hunter-0": "achievement-80151",                                              // 岩渊的寻宝者
        "chasm_treasure_hunter-1": "achievement-80152",                                              // 岩渊的寻宝者
        "chasm_treasure_hunter-2": "achievement-80153",                                              // 岩渊的寻宝者
        "chasm_adventurer-0": "achievement-80154",                                                   // 岩渊的冒险家
        "chasm_adventurer-1": "achievement-80155",                                                   // 岩渊的冒险家
        "chasm_adventurer-2": "achievement-80156",                                                   // 岩渊的冒险家
        "arch_illuminator": "achievement-80157",                                                     // 烁然灼目
        "when_the_seal_is_broken": "achievement-80158",                                              // 「揭开封印之时…」
        "exploration_underway": "achievement-80159",                                                 // 半途的探索…
        "continental_explorer_sumeru_boscage": "achievement-80160",                                  // 大地勘探·须弥林海
        "forest_roamer": "achievement-80161",                                                        // 漫卷琼林
        "sanctuary_pilgrim_sumeru_boscage": "achievement-80162",                                     // 圣龛巡礼·须弥林海
        "fluorescent_bloom": "achievement-80163",                                                    // 如草芳绚
        "culmination_of_the_great_dream": "achievement-80164",                                       // 大梦的锚点
        "woodland_guide-0": "achievement-80165",                                                     // 林薮引路人
        "woodland_guide-1": "achievement-80166",                                                     // 林薮引路人
        "woodland_guide-2": "achievement-80167",                                                     // 林薮引路人
        "treasure_hunter_of_the_shimmering_woods-0": "achievement-80168",                            // 瑶林的寻宝者
        "treasure_hunter_of_the_shimmering_woods-1": "achievement-80169",                            // 瑶林的寻宝者
        "treasure_hunter_of_the_shimmering_woods-2": "achievement-80170",                            // 瑶林的寻宝者
        "adventurer_of_the_shimmering_woods-0": "achievement-80171",                                 // 瑶林的冒险家
        "adventurer_of_the_shimmering_woods-1": "achievement-80172",                                 // 瑶林的冒险家
        "adventurer_of_the_shimmering_woods-2": "achievement-80173",                                 // 瑶林的冒险家
        "the_forest_will_remember": "achievement-80174",                                             // 森林会记住一切
        "the_essence_of_flora": "achievement-80175",                                                 // 撷草瞻华
        "land_of_fair_springs": "achievement-80268",                                                 // 美泉之地
        "reminiscence_of_gurabad": "achievement-80176",                                              // 居尔城往事
        "renart_the_deceiver": "achievement-80269",                                                  // 欺诈师列那
        "bright_as_a_flame": "achievement-80177",                                                    // 火一般辉煌
        "robben_versus_chesterton": "achievement-80270",                                             // 怪盗与名侦探
        "farris_journey": "achievement-80178",                                                       // 法里斯之旅
        "compendium_of_misery": "achievement-80271",                                                 // 不幸的总集
        "continental_explorer_dune_dreams_i": "achievement-80179",                                   // 大地勘探·沙海热梦·其一
        "over_sandstorms_and_mirages_i": "achievement-80180",                                        // 越过沙暴与蜃气楼·其一
        "sanctuary_pilgrim_dune_dreams_i": "achievement-80181",                                      // 圣龛巡礼·沙海热梦·其一
        "the_desert_will_guide_you_home_i-0": "achievement-80182",                                   // 大漠引路人·其一
        "the_desert_will_guide_you_home_i-1": "achievement-80183",                                   // 大漠引路人·其一
        "the_desert_will_guide_you_home_i-2": "achievement-80184",                                   // 大漠引路人·其一
        "quicksand_treasure_hunter_i-0": "achievement-80185",                                        // 流沙的寻宝者·其一
        "quicksand_treasure_hunter_i-1": "achievement-80186",                                        // 流沙的寻宝者·其一
        "quicksand_treasure_hunter_i-2": "achievement-80187",                                        // 流沙的寻宝者·其一
        "quicksand_adventurer_i-0": "achievement-80188",                                             // 流沙的冒险家·其一
        "quicksand_adventurer_i-1": "achievement-80189",                                             // 流沙的冒险家·其一
        "quicksand_adventurer_i-2": "achievement-80190",                                             // 流沙的冒险家·其一
        "slumber_the_brother_of": "achievement-80191",                                               // …与睡梦同姓
        "visible_yet_invisible": "achievement-80192",                                                // 看得见又看不见的东西…
        "win_loss_ratio": "achievement-80193",                                                       // 胜负师放浪记
        "legendary_high_roller-0": "achievement-80218",                                              // 高倍率牌手传说
        "legendary_high_roller-1": "achievement-80219",                                              // 高倍率牌手传说
        "legendary_high_roller-2": "achievement-80220",                                              // 高倍率牌手传说
        "a_riotous_response-0": "achievement-80197",                                                 // 色彩缤纷的答复
        "a_riotous_response-1": "achievement-80198",                                                 // 色彩缤纷的答复
        "a_riotous_response-2": "achievement-80199",                                                 // 色彩缤纷的答复
        "miniaturized_dice_shaker-0": "achievement-80221",                                           // 微缩型骰子壶
        "miniaturized_dice_shaker-1": "achievement-80222",                                           // 微缩型骰子壶
        "miniaturized_dice_shaker-2": "achievement-80223",                                           // 微缩型骰子壶
        "victory_at_hand-0": "achievement-80203",                                                    // 胜利的拼图已在手中
        "continental_explorer_dune_dreams_ii": "achievement-80224",                                  // 大地勘探·沙海热梦·其二
        "victory_at_hand-1": "achievement-80204",                                                    // 胜利的拼图已在手中
        "over_sandstorms_and_mirages_ii": "achievement-80225",                                       // 越过沙暴与蜃气楼·其二
        "victory_at_hand-2": "achievement-80205",                                                    // 胜利的拼图已在手中
        "sanctuary_pilgrim_dune_dreams_ii": "achievement-80226",                                     // 圣龛巡礼·沙海热梦·其二
        "well_lets_see_it_partner-0": "achievement-80206",                                           // 「那么，来吧，搭档…」
        "the_desert_will_guide_you_home_ii-0": "achievement-80228",                                  // 大漠引路人·其二
        "well_lets_see_it_partner-1": "achievement-80207",                                           // 「那么，来吧，搭档…」
        "the_desert_will_guide_you_home_ii-1": "achievement-80229",                                  // 大漠引路人·其二
        "well_lets_see_it_partner-2": "achievement-80208",                                           // 「那么，来吧，搭档…」
        "the_desert_will_guide_you_home_ii-2": "achievement-80230",                                  // 大漠引路人·其二
        "attack_attack_attack-0": "achievement-80209",                                               // 进攻，进攻，再进攻！
        "quicksand_treasure_hunter_ii-0": "achievement-80231",                                       // 流沙的寻宝者·其二
        "attack_attack_attack-1": "achievement-80210",                                               // 进攻，进攻，再进攻！
        "quicksand_treasure_hunter_ii-1": "achievement-80232",                                       // 流沙的寻宝者·其二
        "attack_attack_attack-2": "achievement-80211",                                               // 进攻，进攻，再进攻！
        "quicksand_treasure_hunter_ii-2": "achievement-80233",                                       // 流沙的寻宝者·其二
        "a_candle_in_the_wind-0": "achievement-80212",                                               // 已如风中残烛？
        "chaos_divided-0": "achievement-80215",                                                      // 一撕两半混沌球
        "quicksand_adventurer_ii-0": "achievement-80234",                                            // 流沙的冒险家·其二
        "a_candle_in_the_wind-1": "achievement-80213",                                               // 已如风中残烛？
        "chaos_divided-1": "achievement-80216",                                                      // 一撕两半混沌球
        "quicksand_adventurer_ii-1": "achievement-80235",                                            // 流沙的冒险家·其二
        "a_candle_in_the_wind-2": "achievement-80214",                                               // 已如风中残烛？
        "chaos_divided-2": "achievement-80217",                                                      // 一撕两半混沌球
        "quicksand_adventurer_ii-2": "achievement-80236",                                            // 流沙的冒险家·其二
        "the_dirge_of_bilqis": "achievement-80227",                                                  // 比勒琪丝的哀歌
        "continental_explorer_blessed_hamada": "achievement-80237",                                  // 大地勘探·佑灵砾漠
        "descending_into_the_depths_of_desolation": "achievement-80238",                             // 穷碧落而下墟渊
        "sanctuary_pilgrim_blessed_hamada": "achievement-80239",                                     // 圣龛巡礼·佑灵砾漠
        "dune_guide-0": "achievement-80240",                                                         // 碛原引路人
        "dune_guide-1": "achievement-80241",                                                         // 碛原引路人
        "dune_guide-2": "achievement-80242",                                                         // 碛原引路人
        "badlands_treasure_hunter-0": "achievement-80243",                                           // 荒场的寻宝者
        "badlands_treasure_hunter-1": "achievement-80244",                                           // 荒场的寻宝者
        "badlands_treasure_hunter-2": "achievement-80245",                                           // 荒场的寻宝者
        "badlands_adventurer-0": "achievement-80246",                                                // 荒场的冒险家
        "badlands_adventurer-1": "achievement-80247",                                                // 荒场的冒险家
        "badlands_adventurer-2": "achievement-80248",                                                // 荒场的冒险家
        "alkanet_amrita": "achievement-80250",                                                       // 朱英甘露
        "khvarena_of_good_and_evil": "achievement-80249",                                            // 善恶的赫瓦雷纳
        "continental_explorer_land_of_harmonious_springs_i": "achievement-80252",                    // 大地勘探·百泉谐律之地·其一
        "font_of_all_waters_i": "achievement-80253",                                                 // 行汲众水的泉源·其一
        "sanctuary_pilgrim_land_of_harmonious_springs_i": "achievement-80254",                       // 圣龛巡礼·百泉谐律之地·其一
        "like_waters_clear": "achievement-80255",                                                    // 如水澄湛
        "dew_song": "achievement-80256",                                                             // 露景的清歌
        "tides_will_guide_you_home_i-0": "achievement-80257",                                        // 汐海引路人·其一
        "tides_will_guide_you_home_i-1": "achievement-80258",                                        // 汐海引路人·其一
        "tides_will_guide_you_home_i-2": "achievement-80259",                                        // 汐海引路人·其一
        "waveriding_treasure_hunter_i-0": "achievement-80260",                                       // 沧浪的寻宝者·其一
        "waveriding_treasure_hunter_i-1": "achievement-80261",                                       // 沧浪的寻宝者·其一
        "waveriding_treasure_hunter_i-2": "achievement-80262",                                       // 沧浪的寻宝者·其一
        "waveriding_adventurer_i-0": "achievement-80263",                                            // 沧浪的冒险家·其一
        "waveriding_adventurer_i-1": "achievement-80264",                                            // 沧浪的冒险家·其一
        "waveriding_adventurer_i-2": "achievement-80265",                                            // 沧浪的冒险家·其一
        "ann_in_wonderland": "achievement-80266",                                                    // 不可思议之国的安
        "limner_dreamer_and_robotic_dog": "achievement-80267",                                       // 画、梦境和机器狗
        "continental_explorer_land_of_harmonious_springs_ii": "achievement-80272",                   // 大地勘探·百泉谐律之地·其二
        "font_of_all_waters_ii": "achievement-80273",                                                // 行汲众水的泉源·其二
        "sanctuary_pilgrim_land_of_harmonious_springs_ii": "achievement-80274",                      // 圣龛巡礼·百泉谐律之地·其二
        "tidal_guide_ii-0": "achievement-80275",                                                     // 汐海引路人·其二
        "tidal_guide_ii-1": "achievement-80276",                                                     // 汐海引路人·其二
        "tidal_guide_ii-2": "achievement-80277",                                                     // 汐海引路人·其二
        "waveriding_treasure_hunter_ii-0": "achievement-80278",                                      // 沧浪的寻宝者·其二
        "waveriding_treasure_hunter_ii-1": "achievement-80279",                                      // 沧浪的寻宝者·其二
        "waveriding_treasure_hunter_ii-2": "achievement-80280",                                      // 沧浪的寻宝者·其二
        "waveriding_adventurer_ii-0": "achievement-80281",                                           // 沧浪的冒险家·其二
        "waveriding_adventurer_ii-1": "achievement-80282",                                           // 沧浪的冒险家·其二
        "waveriding_adventurer_ii-2": "achievement-80283",                                           // 沧浪的冒险家·其二
        "there_is_one_spectacle_grander_than_the_sea_that_is_the_sky": "achievement-80284",          // 比海洋更宽广的是天空
        "this_ends_here": "achievement-80285",                                                       // 到此为止
        "continental_explorer_land_of_harmonious_springs_iii": "achievement-80286",                  // 大地勘探·百泉谐律之地·其三
        "font_of_all_waters_iii": "achievement-80287",                                               // 行汲众水的泉源·其三
        "sanctuary_pilgrim_land_of_harmonious_springs_iii": "achievement-80288",                     // 圣龛巡礼·百泉谐律之地·其三
        "tidal_guide_iii-0": "achievement-80289",                                                    // 汐海引路人·其三
        "tidal_guide_iii-1": "achievement-80290",                                                    // 汐海引路人·其三
        "tidal_guide_iii-2": "achievement-80291",                                                    // 汐海引路人·其三
        "waveriding_treasure_hunter_iii-0": "achievement-80292",                                     // 沧浪的寻宝者·其三
        "waveriding_treasure_hunter_iii-1": "achievement-80293",                                     // 沧浪的寻宝者·其三
        "waveriding_treasure_hunter_iii-2": "achievement-80294",                                     // 沧浪的寻宝者·其三
        "waveriding_adventurer_iii-0": "achievement-80295",                                          // 沧浪的冒险家·其三
        "waveriding_adventurer_iii-1": "achievement-80296",                                          // 沧浪的冒险家·其三
        "waveriding_adventurer_iii-2": "achievement-80297",                                          // 沧浪的冒险家·其三
        "semnai_sans_shadow": "achievement-80298",                                                   // 无影的塞谟奈
        "narzissenkreuz_notes": "achievement-80299",                                                 // 水仙十字题解
        "continental_explorer_where_the_bishui_lingers": "achievement-80300",                        // 大地勘探·碧水萦纡之乡
        "chenyus_measure": "achievement-80301",                                                      // 凌沉玉以径度
        "jadehall_guide-0": "achievement-80302",                                                     // 瑶庭引路人
        "jadehall_guide-1": "achievement-80303",                                                     // 瑶庭引路人
        "jadehall_guide-2": "achievement-80304",                                                     // 瑶庭引路人
        "jademound_treasure_hunter-0": "achievement-80305",                                          // 翠陵的寻宝者
        "jademound_treasure_hunter-1": "achievement-80306",                                          // 翠陵的寻宝者
        "jademound_treasure_hunter-2": "achievement-80307",                                          // 翠陵的寻宝者
        "jademound_adventurer-0": "achievement-80308",                                               // 翠陵的冒险家
        "jademound_adventurer-1": "achievement-80309",                                               // 翠陵的冒险家
        "jademound_adventurer-2": "achievement-80310",                                               // 翠陵的冒险家
        "one_ring_for_the_rite_of_all": "achievement-80311",                                         // 奉璋定极
        "chenyus_blessings_of_sunken_jade": "achievement-80312",                                     // 沉玉祝珑
        "mare_nostrum": "achievement-80313",                                                         // 我们的海
        "sumphonia_sine_fine": "achievement-80314",                                                  // 永恒的颂福纳
        "a_mari_usque_ad_mare": "achievement-80315",                                                 // 从大海到大海
        "sanctuary_pilgrim_rhapsodia_in_the_ancient_sea": "achievement-80316",                       // 圣龛巡礼·古海狂诗
        "domus_aurea_guide": "achievement-80317",                                                    // 金宫引路人
        "ancient_sea_treasure_hunter-0": "achievement-80320",                                        // 古海的寻宝者
        "ancient_sea_treasure_hunter-1": "achievement-80321",                                        // 古海的寻宝者
        "ancient_sea_treasure_hunter-2": "achievement-80322",                                        // 古海的寻宝者
        "ancient_sea_adventurer-0": "achievement-80323",                                             // 古海的冒险家
        "ancient_sea_adventurer-1": "achievement-80324",                                             // 古海的冒险家
        "ancient_sea_adventurer-2": "achievement-80325",                                             // 古海的冒险家
        "echoes_of_the_grand_symphony": "achievement-80326",                                         // 大乐章的回声
        "canticles_of_harmony": "achievement-80327",                                                 // 谐律上的咏叙诗
        "continental_explorer_pyre_plains_i": "achievement-80328",                                   // 大地勘探·万火燎灼之原·其一
        "scaling_the_scorching_sacred_mountain_i": "achievement-80329",                              // 攀越炽焰的圣山·其一
        "sanctuary_pilgrim_pyre_plains_i": "achievement-80330",                                      // 圣龛巡礼·万火燎灼之原·其一
        "radiant_as_fire": "achievement-80331",                                                      // 煌耀如火
        "offerings_to_the_night_pyre_plains_i": "achievement-80346",                                 // 夜馈寻迹·万火燎灼之原·其一
        "the_fiery_hue_of_the_scorching_sun": "achievement-80332",                                   // 炎日的燧色
        "monetoo_will_guide_you_home_i-0": "achievement-80333",                                      // 幻写引路人·其一
        "monetoo_will_guide_you_home_i-1": "achievement-80334",                                      // 幻写引路人·其一
        "monetoo_will_guide_you_home_i-2": "achievement-80335",                                      // 幻写引路人·其一
        "ignited_treasure_hunter_i-0": "achievement-80336",                                          // 燔炎的寻宝者·其一
        "ignited_treasure_hunter_i-1": "achievement-80337",                                          // 燔炎的寻宝者·其一
        "ignited_treasure_hunter_i-2": "achievement-80338",                                          // 燔炎的寻宝者·其一
        "ignited_adventurer_i-0": "achievement-80339",                                               // 燔炎的冒险家·其一
        "ignited_adventurer_i-1": "achievement-80347",                                               // 燔炎的冒险家·其一
        "ignited_adventurer_i-2": "achievement-80348",                                               // 燔炎的冒险家·其一
        "ancestral_reminiscence": "achievement-80342",                                               // 追忆先祖
        "not_all_treasure_is_silver_and_gold": "achievement-80343",                                  // 不是所有宝藏都是金和银
        "gold_of_the_sun_together_with_his_blood": "achievement-80345",                              // 太阳之金，以及血液…
        "continental_explorer_pyre_plains_ii": "achievement-80349",                                  // 大地勘探·万火燎灼之原·其二
        "scaling_the_scorching_sacred_mountain_ii": "achievement-80350",                             // 攀越炽焰的圣山·其二
        "sanctuary_pilgrim_pyre_plains_ii": "achievement-80351",                                     // 圣龛巡礼·万火燎灼之原·其二
        "offerings_to_the_night_pyre_plains_ii": "achievement-80352",                                // 夜馈寻迹·万火燎灼之原·其二
        "monetoo_will_guide_you_home_ii-0": "achievement-80353",                                     // 幻写引路人·其二
        "monetoo_will_guide_you_home_ii-1": "achievement-80354",                                     // 幻写引路人·其二
        "monetoo_will_guide_you_home_ii-2": "achievement-80355",                                     // 幻写引路人·其二
        "ignited_treasure_hunter_ii-0": "achievement-80356",                                         // 燔炎的寻宝者·其二
        "ignited_treasure_hunter_ii-1": "achievement-80357",                                         // 燔炎的寻宝者·其二
        "ignited_treasure_hunter_ii-2": "achievement-80358",                                         // 燔炎的寻宝者·其二
        "ignited_adventurer_ii-0": "achievement-80359",                                              // 燔炎的冒险家·其二
        "ignited_adventurer_ii-1": "achievement-80360",                                              // 燔炎的冒险家·其二
        "ignited_adventurer_ii-2": "achievement-80361",                                              // 燔炎的冒险家·其二
        "lost_traveler_in_the_ashen_realm": "achievement-80362",                                     // 流灰之国的迷旅人
        "the_finishing_touch-0": "achievement-80363",                                                // 画龙点睛？
        "memory_of_fire": "achievement-80364",                                                       // 灼火的追忆
        "dance_into_nights_unfolding": "achievement-80365",                                          // 展夤夜兮会舞
        "chakanas_dangling_bough": "achievement-80366",                                              // 恰卡纳的悬枝
        "springside_reverie": "achievement-80367",                                                   // 临泉怳歌
        "advent_of_the_hot_springs": "achievement-80368",                                            // 温泉诞生之日
        "volcanic_emblem_the_blazing_pins": "achievement-80369",                                     // 火山之印与烈火之针
        "dragonbolt_chronicles": "achievement-80370",                                                // 龙与箭之年
        "land_of_fertility_runaway_saurians": "achievement-80382",                                   // 丰饶之地的奔行
        "rendezvous_with_ruin": "achievement-80383",                                                 // 与圣墟的相会
        "sacred_mountain_guide": "achievement-80384",                                                // 圣山引路人
        "sanctuary_pilgrim_plain_of_fertile_ash": "achievement-80385",                               // 圣龛巡礼·丰沃烬落之野
        "offerings_to_the_night_plain_of_fertile_ash": "achievement-80386",                          // 夜馈寻迹·丰沃烬落之野
        "votre_toast_je_peux_vous_le_rendre-0": "achievement-80387",                                 // 为你，我们来欢饮一杯
        "votre_toast_je_peux_vous_le_rendre-1": "achievement-80388",                                 // 为你，我们来欢饮一杯
        "votre_toast_je_peux_vous_le_rendre-2": "achievement-80389",                                 // 为你，我们来欢饮一杯
        "fertile_ash_treasure_hunter-0": "achievement-80390",                                        // 沃灰的寻宝者
        "fertile_ash_treasure_hunter-1": "achievement-80391",                                        // 沃灰的寻宝者
        "fertile_ash_treasure_hunter-2": "achievement-80392",                                        // 沃灰的寻宝者
        "fertile_ash_adventurer-0": "achievement-80393",                                             // 沃灰的冒险家
        "fertile_ash_adventurer-1": "achievement-80394",                                             // 沃灰的冒险家
        "fertile_ash_adventurer-2": "achievement-80395",                                             // 沃灰的冒险家
        "flowers_for_someone": "achievement-80396",                                                  // 献给某人的花束
        "omen_call_of_ome_calli": "achievement-80430",                                               // 双屋的呼唤
        "gentle_waves_guide": "achievement-80431",                                                   // 暖浪引路人
        "sanctuary_pilgrim_isle_of_gentle_winds_and_waves": "achievement-80432",                     // 圣龛巡礼·水软风柔之岛
        "monetoo_will_guide_you_home_iii": "achievement-80433",                                      // 幻写引路人·其三
        "azure_isle_treasure_hunter-0": "achievement-80434",                                         // 沧屿的寻宝者
        "azure_isle_treasure_hunter-1": "achievement-80435",                                         // 沧屿的寻宝者
        "azure_isle_treasure_hunter-2": "achievement-80436",                                         // 沧屿的寻宝者
        "azure_isle_adventurer-0": "achievement-80437",                                              // 沧屿的冒险家
        "azure_isle_adventurer-1": "achievement-80438",                                              // 沧屿的冒险家
        "azure_isle_adventurer-2": "achievement-80439",                                              // 沧屿的冒险家
        "ashas_rainbow_of_gravity": "achievement-80440",                                             // 阿夏引力之虹
        "a_colorful_album": "achievement-80441",                                                     // 彩色相簿
        "moondust_treasure_hunter_i-0": "achievement-80442",                                         // 月尘的寻宝者·其一
        "moondust_treasure_hunter_i-1": "achievement-80443",                                         // 月尘的寻宝者·其一
        "moondust_treasure_hunter_i-2": "achievement-80444",                                         // 月尘的寻宝者·其一
        "moondust_adventurer_i-0": "achievement-80445",                                              // 月尘的冒险家·其一
        "moondust_adventurer_i-1": "achievement-80446",                                              // 月尘的冒险家·其一
        "moondust_adventurer_i-2": "achievement-80447",                                              // 月尘的冒险家·其一
        "shine_bright_like_the_moon": "achievement-80452",                                           // 如月朗明
        "continental_explorer_moonlit_isles_i": "achievement-80448",                                 // 大地勘探·月华濯沐之岛·其一
        "frosty_groves_beyond_the_darkness_i": "achievement-80449",                                  // 远渡苍夜的霜林·其一
        "sanctuary_pilgrim_moonlit_isles_i": "achievement-80450",                                    // 圣龛巡礼·月华濯沐之岛·其一
        "dime_pulp_fiction": "achievement-80456",                                                    // 十摩拉纸浆幻想
        "offerings_to_the_night_moonlit_isles_i": "achievement-80451",                               // 夜馈寻迹·月华濯沐之岛·其一
        "faith_was_for_the_transience": "achievement-80457",                                         // 奉予虚无的信仰
        "as_a_bee_produces_honey": "achievement-80458",                                              // …如同蜜产于蜂
        "part_the_snow_curtain_of_the_sky": "achievement-80459",                                     // 拨开天的雪幕
        "the_weaver_in_the_ossuary": "achievement-81600",                                            // 藏骸所的织密者
        "the_history_of_one_city": "achievement-80460",                                              // 一个城市的历史
        "the_sins_of_the_fathers": "achievement-81601",                                              // 谁之罪
        "joint_meeting_point_construction_final_night_cemetery": "achievement-80453",                // 聚所共建·终夜长茔
        "a_bewitched_place_beneath_the_moon": "achievement-80461",                                   // 月下的妖精国
        "joint_meeting_point_construction_clink_clank_krumkake_craftshop": "achievement-80454",      // 聚所共建·叮铃哐啷蛋卷工坊
        "moondust_treasure_hunter_ii-0": "achievement-80462",                                        // 月尘的寻宝者·其二
        "joint_meeting_point_construction_frostmoon_enclave": "achievement-80455",                   // 聚所共建·霜月之坊
        "moondust_treasure_hunter_ii-1": "achievement-80463",                                        // 月尘的寻宝者·其二
        "moondust_treasure_hunter_ii-2": "achievement-80464",                                        // 月尘的寻宝者·其二
        "moondust_adventurer_ii": "achievement-80465",                                               // 月尘的冒险家·其二
        "continental_explorer_moonlit_isles_ii": "achievement-80466",                                // 大地勘探·月华濯沐之岛·其二
        "frosty_groves_beyond_the_darkness_ii": "achievement-80467",                                 // 远渡苍夜的霜林·其二
        "sanctuary_pilgrim_moonlit_isles_ii": "achievement-80468",                                   // 圣龛巡礼·月华濯沐之岛·其二
        "offerings_to_the_night_moonlit_isles_ii": "achievement-80469",                              // 夜馈寻迹·月华濯沐之岛·其二
        "the_winds_awaken_the_leaves_whirl_round": "achievement-80470",                              // 风已醒来，落叶飞旋
        "si_le_grain_ne_meurt": "achievement-80471",                                                 // 如果种子不死
        "joint_meeting_point_construction_cliffwatch_camp": "achievement-80472",                     // 聚所共建· 望崖营壁
        "joint_meeting_point_construction_the_witchs_garden": "achievement-80473",                   // 聚所共建·魔女的花园
        "joint_meeting_point_construction_favonius_keep": "achievement-80474",                       // 聚所共建·西风戍垒
        "colorless_wind_on_mysterious_mountain": "achievement-80479",                                // 山风无色
        "aimless_journey_to_the_abandoned_sanatorium": "achievement-80480",                          // 废弃疗养院下车之旅
        "tagelieder_for_tithonus": "achievement-80486",                                              // 提托诺斯的晨歌
        "treasure_hunter_of_the_interstice-0": "achievement-80475",                                  // 隙间的寻宝者
        "treasure_hunter_of_the_interstice-1": "achievement-80476",                                  // 隙间的寻宝者
        "treasure_hunter_of_the_interstice-2": "achievement-80477",                                  // 隙间的寻宝者
        "adventurer_of_the_interstice-0": "achievement-80487",                                       // 隙间的冒险家
        "adventurer_of_the_interstice-1": "achievement-80488",                                       // 隙间的冒险家
        "adventurer_of_the_interstice-2": "achievement-80489",                                       // 隙间的冒险家
        "guide_of_the_interstice": "achievement-80500",                                              // 隙间的引路人
        "space_and_unfree_will": "achievement-80485",                                                // 空间与非自由意志
        "to_a_heart_thats_true": "achievement-80484",                                                // 诚至金开
        "three_reunions_and_a_farewell": "achievement-80482",                                        // 一个告别与三个再会
        "farewell_magic_mountain": "achievement-80481",                                              // 再见，魔山
        "moonmist_treasure_hunter-0": "achievement-80490",                                           // 月雾的寻宝者
        "moonmist_treasure_hunter-1": "achievement-80491",                                           // 月雾的寻宝者
        "moonmist_treasure_hunter-2": "achievement-80492",                                           // 月雾的寻宝者
        "moonmist_adventurer": "achievement-80493",                                                  // 月雾的冒险家
        "a_lamentation_of_catastrophe": "achievement-80494",                                         // 致幽厄的哀歌
        "blue_moon": "achievement-80495",                                                            // 第二次的满月
        "any_colour_you_like": "achievement-80496",                                                  // 为你喜爱的色彩
        "le_voyage_dans_la_lune": "achievement-80501",                                               // 月球旅行记
        "a_fall_of_moondust": "achievement-80498",                                                   // 月尘的礼物
        "hoards_found_we_dont_have_a_problem": "achievement-80499",                                  // 是秘藏，我们有救了
        "6equj5": "achievement-80497",                                                               // 6EQUJ5
        "darkness_out_of_space": "achievement-80502",                                                // 来自星空的黑
        "the_inner_light": "achievement-80503",                                                      // 内界之光
        "continental_explorer_snow_blanketed_nation_i": "achievement-80504",                         // 大地勘探·朔雪覆降之国·其一
        "across_the_icebound_snowscape_i": "achievement-80505",                                      // 凌越冰封的雪境·其一
        "sanctuary_pilgrim_snow_blanketed_nation_i": "achievement-80506",                            // 圣龛巡礼·朔雪覆降之国·其一
        "pale_and_lucent_as_ice": "achievement-80507",                                               // 苍明如冰
        "bounty_of_the_shadow_realm_snow_blanketed_nation_i": "achievement-80508",                   // 影域馈赐·朔雪覆降之国·其一
        "the_tundra_will_guide_you_home_i-0": "achievement-80509",                                   // 霜原引路人·其一
        "the_tundra_will_guide_you_home_i-1": "achievement-80510",                                   // 霜原引路人·其一
        "the_tundra_will_guide_you_home_i-2": "achievement-80511",                                   // 霜原引路人·其一
        "glacial_treasure_hunter_i-0": "achievement-80512",                                          // 寒冬的寻宝者·其一
        "glacial_treasure_hunter_i-1": "achievement-80513",                                          // 寒冬的寻宝者·其一
        "glacial_treasure_hunter_i-2": "achievement-80514",                                          // 寒冬的寻宝者·其一
        "chillwinter_adventurer_i-0": "achievement-80515",                                           // 寒冬的冒险家·其一
        "chillwinter_adventurer_i-1": "achievement-80516",                                           // 寒冬的冒险家·其一
        "chillwinter_adventurer_i-2": "achievement-80517",                                           // 寒冬的冒险家·其一
        "ladder_of_love": "achievement-80518",                                                       // 爱的阶梯
        "gather_for_everlasting_happiness": "achievement-80519",                                     // 为永恒幸福而相聚
        "a_thousand_affections_caught_in_a_sigh": "achievement-80520",                               // 千万种爱，或喻一声叹息
        "birth_of_the_singer_in_the_shell": "achievement-80521",                                     // 壳中歌者的诞生
        "hunt_for_your_worth_in_the_waking_world": "achievement-80522",                              // 于清醒的世界狩猎价值
        "glorification_of_the_chosen_one": "achievement-80523",                                      // 赞美被选中者
        "requiem_of_the_icewind": "achievement-80525",                                               // 冰风的镇魂曲
        "when_song_tears_the_night": "achievement-80526",                                            // 当歌声撕裂黑夜
        "tales_of_the_departed": "achievement-80528",                                                // 亡者们的故事
        "open_your_eyelids_lulled_by_night": "achievement-80529",                                    // 睁开被逸夜合拢的眼睛
        "overlooking_view": "achievement-81000",                                                     // 俯瞰风景
        "the_remains_of_the_gale": "achievement-81001",                                              // 烈风的遗骨
        "seeds_of_stories_brought_by_the_wind": "achievement-81002",                                 // 「风带来了故事的种子…」
        "unswerving": "achievement-81003",                                                           // 矢志不渝
        "initiating_warp_drive": "achievement-81004",                                                // 启动跃迁引擎！
        "beloved_of_the_anemo_archon": "achievement-81005",                                          // 风神的宠儿
        "the_best_sword_in_the_cemetery": "achievement-81010",                                       // 冢里最好的剑
        "hidden_palace_of_guizang_formula": "achievement-81014",                                     // 华清归藏密宫
        "cecilia_garden": "achievement-81015",                                                       // 塞西莉亚苗圃
        "hidden_palace_of_zhou_formula": "achievement-81016",                                        // 无妄引咎密宫
        "if_you_put_your_heart_into_it": "achievement-81017",                                        // 「只要用心…」
        "anyone_can_be_a_gourmet": "achievement-81018",                                              // 「…人人都是食神。」
        "boared_to_death": "achievement-81019",                                                      // 十岁差点打倒野猪
        "golden_gliding_license": "achievement-81020",                                               // 金牌飞行执照
        "its_the_same_as_having_wings": "achievement-81021",                                         // 「在空中飞行程度的能力」
        "quick_as_lightning": "achievement-81022",                                                   // 如光似电
        "friends_the_world_over": "achievement-81023",                                               // 朋友遍天下
        "megastar_in_mondstadt": "achievement-81024",                                                // 威遍风土
        "legend_in_liyue": "achievement-81025",                                                      // 名震云来
        "illustrious_in_inazuma": "achievement-80092",                                               // 布武雷国
        "quest_clear-0": "achievement-81026",                                                        // QUEST CLEAR
        "quest_clear-1": "achievement-81027",                                                        // QUEST CLEAR
        "quest_clear-2": "achievement-81028",                                                        // QUEST CLEAR
        "hero_in_training-0": "achievement-81029",                                                   // 见习勇者
        "hero_in_training-1": "achievement-81030",                                                   // 见习勇者
        "hero_in_training-2": "achievement-81031",                                                   // 见习勇者
        "quest_failed_or": "achievement-81032",                                                      // QUEST FAILED  OR …
        "the_bleak_midwinter": "achievement-81033",                                                  // 多冷的隆冬
        "priest_princess_and_scribe": "achievement-81034",                                           // 祭司、公主与记事者
        "prodigal_sons_return": "achievement-81035",                                                 // 逆子的归乡
        "snow_stored_history": "achievement-81036",                                                  // 千年雪藏的事
        "glacial_steel": "achievement-81037",                                                        // 冰冷的钢铁
        "futile_endeavor": "achievement-81038",                                                      // 无果的远征
        "untellable_tale": "achievement-81039",                                                      // 没能讲出的故事
        "towering_achievement": "achievement-81040",                                                 // 一览众山小
        "winter_wonderland": "achievement-81041",                                                    // 一个冬天的童话
        "the_hunter_becomes_the_hunted": "achievement-81042",                                        // 猎人变成了猎物
        "chill_out": "achievement-81043",                                                            // 冷静点！
        "glutton_for_goulash": "achievement-81044",                                                  // 「一口吃掉了几十万摩拉！」
        "wrath_of_the_gods": "achievement-81045",                                                    // 天雷圣裁
        "sky_high": "achievement-81046",                                                             // 接近天空的地方…
        "transmutation_nuclide": "achievement-81047",                                                // 嬗变核素
        "you_could_hear_paimon_all_along_couldnt_you": "achievement-81048",                          // …你其实听得见吧？
        "realm_sans_frontieres": "achievement-81049",                                                // 洞天无别景…
        "high_adeptal_energy_readings_ahead-0": "achievement-81050",                                 // 前方高仙力反应
        "high_adeptal_energy_readings_ahead-1": "achievement-81051",                                 // 前方高仙力反应
        "high_adeptal_energy_readings_ahead-2": "achievement-81052",                                 // 前方高仙力反应
        "friend_of_the_realm-0": "achievement-81053",                                                // 壶中密友
        "friend_of_the_realm-1": "achievement-81054",                                                // 壶中密友
        "friend_of_the_realm-2": "achievement-81055",                                                // 壶中密友
        "t_t_t_timberhochwandi-0": "achievement-81056",                                              // 伐伐伐伐木工
        "t_t_t_timberhochwandi-1": "achievement-81057",                                              // 伐伐伐伐木工
        "t_t_t_timberhochwandi-2": "achievement-81058",                                              // 伐伐伐伐木工
        "if_i_were_a_rich_man-0": "achievement-81059",                                               // 宝钱大亨
        "if_i_were_a_rich_man-1": "achievement-81060",                                               // 宝钱大亨
        "if_i_were_a_rich_man-2": "achievement-81061",                                               // 宝钱大亨
        "not_just_a_small_bench-0": "achievement-81062",                                             // 不止是个小板凳
        "not_just_a_small_bench-1": "achievement-81063",                                             // 不止是个小板凳
        "not_just_a_small_bench-2": "achievement-81064",                                             // 不止是个小板凳
        "color_it_in-0": "achievement-81065",                                                        // 来点颜色瞧瞧？
        "color_it_in-1": "achievement-81066",                                                        // 来点颜色瞧瞧？
        "color_it_in-2": "achievement-81067",                                                        // 来点颜色瞧瞧？
        "precision_modeling-0": "achievement-81068",                                                 // 标准图样
        "precision_modeling-1": "achievement-81069",                                                 // 标准图样
        "precision_modeling-2": "achievement-81070",                                                 // 标准图样
        "my_territory-0": "achievement-81071",                                                       // 我的…地盘
        "my_territory-1": "achievement-81072",                                                       // 我的…地盘
        "my_territory-2": "achievement-81073",                                                       // 我的…地盘
        "yo_ho_ho_and_a_bottle_of_dandelion_wine": "achievement-81074",                              // 哟嚯嚯，再来瓶蒲公英酒
        "mighty_and_illuminated_wave_rider": "achievement-81075",                                    // 「乘风破浪真君」
        "nice_boat": "achievement-81076",                                                            // Nice boat!
        "and_her_name_is_the_mary_celeste": "achievement-81077",                                     // …其名为「玛丽·塞勒斯特」
        "deja_vu": "achievement-81078",                                                              // Deja Vu!
        "honored_guest_of_the_realm": "achievement-81079",                                           // 壶中贵客
        "fireside_chats-0": "achievement-81080",                                                     // 围炉夜谈
        "fireside_chats-1": "achievement-81081",                                                     // 围炉夜谈
        "fireside_chats-2": "achievement-81082",                                                     // 围炉夜谈
        "gifts_all_around-0": "achievement-81083",                                                   // 决胜的礼物！
        "gifts_all_around-1": "achievement-81084",                                                   // 决胜的礼物！
        "gifts_all_around-2": "achievement-81085",                                                   // 决胜的礼物！
        "just_like_a_game_of_chess": "achievement-81086",                                            // 传送空间棋盘
        "were_going_to_need_more_crops-0": "achievement-81087",                                      // 我们需要更多作物！
        "were_going_to_need_more_crops-1": "achievement-81088",                                      // 我们需要更多作物！
        "were_going_to_need_more_crops-2": "achievement-81089",                                      // 我们需要更多作物！
        "my_blooming_abode-0": "achievement-81090",                                                  // 花开之洞天
        "my_blooming_abode-1": "achievement-81091",                                                  // 花开之洞天
        "my_blooming_abode-2": "achievement-81092",                                                  // 花开之洞天
        "stop_gather_time-0": "achievement-81093",                                                   // 采集时间到！
        "stop_gather_time-1": "achievement-81094",                                                   // 采集时间到！
        "stop_gather_time-2": "achievement-81095",                                                   // 采集时间到！
        "yamada_gos_wooden_mallet": "achievement-81096",                                             // 山田五的木槌
        "kujirai_art_temari_jutsu": "achievement-81097",                                             // 「鲸井御殿流手鞠术」
        "temari_for_life": "achievement-81098",                                                      // 本朝手鞠戏小传
        "paimons_lucky_day": "achievement-81099",                                                    // 派蒙的幸运日！
        "just_my_luck": "achievement-81100",                                                         // 诸事不宜…
        "underground_overrated": "achievement-81104",                                                // 地宫传奇…才怪咧！
        "shuumatsu_gaiden": "achievement-81105",                                                     // SYUUMATSU GAIDEN
        "iwakura_out": "achievement-81106",                                                          // 岩藏武艺帐
        "who_let_the_dogs_out": "achievement-81108",                                                 // 开门放狗
        "you_cant_help_your_feelings": "achievement-81109",                                          // 情非得已
        "they_shall_not_grow_old": "achievement-81111",                                              // 不再变老
        "oh_the_humanity": "achievement-81112",                                                      // 为人的条件？
        "a_hollow_soul": "achievement-81113",                                                        // 无灵魂处的灵魂
        "rise_and_shrine": "achievement-81114",                                                      // 荒岛朝圣指南
        "and_i_would_walk_3_000_more": "achievement-81115",                                          // 三千里的起点
        "a_doctors_odyssey": "achievement-81116",                                                    // 游医的奥德赛
        "knock_knock": "achievement-81117",                                                          // 「Knock Knock」
        "kannazuka_battle_plan": "achievement-81118",                                                // 神无冢作战计划
        "why_we_fight": "achievement-81119",                                                         // 挥刀的理由
        "oowazamono": "achievement-81120",                                                           // 大业物
        "achievement-second_blooming": "achievement-81121",                                          // 重开之花
        "thank_you_come_again": "achievement-81122",                                                 // 承蒙惠顾
        "shocking_positively_shocking": "achievement-81123",                                         // 雷之祸乱
        "jackpot": "achievement-81124",                                                              // 框架外收获
        "blade_of_tatara": "achievement-81125",                                                      // 大踏鞴长正
        "rest_in_peace": "achievement-81130",                                                        // 「…腐肉朽处花争妍。」
        "amateurs_hammer_nails_into_hooks": "achievement-81131",                                     // 稚子敲针作钓钩
        "do_you_need_a_fishtank_to_go_with_that": "achievement-81132",                               // 「恭喜这位，喜提鱼缸」
        "yon_mirrord_moon_broken": "achievement-81133",                                              // 被打碎的水中月亮
        "ding_ding_ding-0": "achievement-81134",                                                     // 通通400铃
        "ding_ding_ding-1": "achievement-81135",                                                     // 通通400铃
        "ding_ding_ding-2": "achievement-81136",                                                     // 通通400铃
        "call_me_ishmael": "achievement-81137",                                                      // 「叫我以实玛利。」
        "fishy_motive": "achievement-81138",                                                         // 渔民杀机
        "into_the_waters": "achievement-81139",                                                      // 尽倾江海里
        "a_right_proper_angler": "achievement-81140",                                                // 正经的钓鱼学位
        "intermission": "achievement-81144",                                                         // 中场
        "achievement-stabilizer": "achievement-81143",                                               // 张力稳定锚
        "thats_what_they_call_a_getaway": "achievement-81141",                                       // 「这就是我的放生路线！」
        "oh_so_thats_how_you_fish": "achievement-81142",                                             // 「切，原来是来钓鱼的…」
        "as_you_wish": "achievement-81150",                                                          // 如愿以偿
        "a_mermaids_tale": "achievement-81151",                                                      // 人鱼童话
        "a_distant_sea_shepherds_treasure": "achievement-81152",                                     // 远海牧人的宝藏
        "long_john_silver": "achievement-81153",                                                     // 诚实高个儿西尔弗
        "today_this_seal_tomorrow_watatsumi_island": "achievement-81154",                            // 是时候征服海祇岛了！
        "palace_in_a_pool": "achievement-81155",                                                     // 池中宅邸
        "the_stranding_of_the_beagle": "achievement-81156",                                          // 小猎犬号搁浅记
        "i_am_a_cat_named_neko": "achievement-81157",                                                // 「奴家是猫。名字叫寝子」
        "cat_in_the_clouds": "achievement-81158",                                                    // 云中的猫
        "a_cats_gift": "achievement-81159",                                                          // 猫的赠礼
        "it_has_to_be_treasure": "achievement-81160",                                                // 无可质疑的宝藏
        "on_the_other_side_of_homesickness": "achievement-81161",                                    // 乡愁的另一头
        "this_and_that": "achievement-81162",                                                        // 它和它…
        "davy_jones_locker": "achievement-81163",                                                    // 戴维·琼斯的箱子
        "sea_of_puzzles": "achievement-81164",                                                       // 益智海域
        "great_amakumo_peak": "achievement-81165",                                                   // 大天云峠
        "traverse_the_fog_door": "achievement-81167",                                                // 进入夜雾之门
        "nihil_sub_caligine_novum": "achievement-81168",                                             // Nihil Sub Caligine Novum
        "whites_illusion": "achievement-81170",                                                      // 白之幻影
        "lovely_sights_further_than_the_eye_can_see": "achievement-81171",                           // 「美好的风景，望不到头」
        "a_tale_of_two_cities": "achievement-81172",                                                 // 双城记
        "my_life_as_an_adventurer": "achievement-81173",                                             // 《我作为冒险家的一生》
        "light_up_the_fog": "achievement-81174",                                                     // 雾里明灯
        "p_paimon_ate_it": "achievement-81175",                                                      // 「被、被派蒙吃掉…」
        "guessing_game": "achievement-81176",                                                        // 猜想时间
        "thunderbirds_lineage": "achievement-81177",                                                 // 雷鸟的系谱
        "seven_letters": "achievement-81179",                                                        // 七个字母
        "moshiri_kara": "achievement-81180",                                                         // 茂知之壳
        "across_the_misty_river": "achievement-81181",                                               // 渡过雾霭的河流
        "not_flyin_away_this_time": "achievement-81182",                                             // 「让你再飞！」
        "the_net_closes_in": "achievement-81183",                                                    // 面对捕网网眼时的焦虑
        "n_thousand_leagues_under_the_sea": "achievement-81184",                                     // 海底几万里？
        "flowing_sunfire_also_known_as_marishi": "achievement-81185",                                // 野马泉，又名摩利支
        "achievement-of_sun_and_moon": "achievement-81186",                                          // 日月回轮
        "extensive_and_meticulous": "achievement-81187",                                             // 「智圆行方」小锦旗
        "the_eel_in_winter_sought": "achievement-81188",                                             // 「明察冬鳗」小锦旗
        "unmatched_throughout_tokoyo": "achievement-81189",                                          // 「常世无双」小锦旗
        "maybe_get_yourself_a_more_social_hobby": "achievement-81191",                               // 「下次，试试社会派…」
        "if_tokoyo_ookami_knew_of_this": "achievement-81192",                                        // 「常世大神倘若有知…」
        "what_difference_does_this_make": "achievement-81193",                                       // 「真的有区别吗…」
        "the_children_of_god_shall_dance": "achievement-81194",                                      // 神的孩子全跳舞
        "light_and_dark_dusk_and_dawn": "achievement-81195",                                         // 阴阳割昏晓
        "step_right_up": "achievement-81196",                                                        // 射程之内好说话
        "the_ill_starred_legacy_of_iwakura": "achievement-81197",                                    // 薄缘的道与光与胤
        "one_key_for_each_lock": "achievement-81198",                                                // 一把钥匙开一把锁
        "the_lost_valley": "achievement-81199",                                                      // 岩中幽谷
        "the_chasm_mining_records": "achievement-81200",                                             // 《层岩巨渊矿产志》
        "people_of_the_valley_of_life": "achievement-81201",                                         // 生命之谷的居民
        "crede_tenebris": "achievement-81202",                                                       // CREDE TENEBRIS
        "the_nine_word_rumor": "achievement-81203",                                                  // 9文字之传言
        "den_of_thieves": "achievement-81204",                                                       // 狡兔之窟
        "ding_ding_ding_we_have_a_winner_again": "achievement-81205",                                // 又，又，又中大奖了！
        "of_the_human_heart_many_essays_written": "achievement-81206",                               // 人情练达即文章
        "if_not_us_then_who": "achievement-81207",                                                   // 「舍我其谁！」
        "maintain_safety_distance": "achievement-81208",                                             // 请保持安全距离
        "birth_pains_of_the_dark_fog": "achievement-81209",                                          // 黑雾，痛苦，像出生一样…
        "the_alchemistake": "achievement-81210",                                                     // 秀逗炼金术士
        "valors_afterglow": "achievement-81211",                                                     // 勇气的余晖
        "not_for_long_term_consumption": "achievement-81212",                                        // 请勿长期食用
        "the_mushroom_that_asks_too_much": "achievement-81213",                                      // 要求太多的大蘑头
        "the_millelith_shall_never_be_moved": "achievement-81214",                                   // 唯千岩不动
        "jack_of_no_trades": "achievement-81215",                                                    // 三脚猫渭水非熊
        "well_done_stierlitz": "achievement-81216",                                                  // 「好样的，施季里茨！」
        "yet_the_darkness_did_not_overcome_it": "achievement-81217",                                 // 黑暗却无法包容光…
        "smells_like_asphalt": "achievement-81218",                                                  // 「…闻起来像沥青。」
        "all_we_need_is_some_firewood_and_some_vinegar": "achievement-81220",                        // 「只需一些柴火、一些醋…」
        "the_tome_of_taliesin": "achievement-81221",                                                 // 《塔列辛之书》
        "light_up_the_dark": "achievement-81222",                                                    // 照亮黑暗
        "natures_infinite_wit": "achievement-81223",                                                 // 慧绝烟林
        "for_meritorious_service": "achievement-81224",                                              // 美德的报酬
        "portal_of_marvels": "achievement-81225",                                                    // 众妙之门
        "perched_between_dream_and_reality": "achievement-81226",                                    // 梦与无梦的隙间
        "music_of_the_forest": "achievement-81227",                                                  // 森林的大乐章
        "a_leisurely_journey": "achievement-81228",                                                  // 悠游旅情
        "glittering_melody": "achievement-81229",                                                    // 金光灿灿的歌
        "the_tale_of_the_forest": "achievement-81230",                                               // 关于森林的故事
        "a_once_emerald_nursery": "achievement-81231",                                               // 不再苍翠的苗圃
        "the_end_of_annihilation": "achievement-81232",                                              // 尽末了所毁灭的
        "though_to_the_earth_i_may_return": "achievement-81233",                                     // 就算回归沙尘…
        "ever_an_outcast_in_the_forest": "achievement-81234",                                        // 永不属于森林的孩子
        "master_chef_vanarana": "achievement-81235",                                                 // 桓那兰那一番！
        "open_sesame": "achievement-81236",                                                          // 「芝麻，芝麻，请开门。」
        "a_conversation_with_the_treasure_chest_owner": "achievement-81237",                         // 与「宝箱」主人会谈
        "vamadha_go_round": "achievement-81238",                                                     // 转桓摩王
        "in_the_name_of_anfortas": "achievement-81239",                                              // 以「安弗塔斯」之名
        "call_of_the_nameless_city": "achievement-81240",                                            // 无名之城的呼唤
        "walking_with_water_and_wind": "achievement-81241",                                          // 水与风的伙伴
        "let_me_fade_with_memory": "achievement-81242",                                              // …请悄悄将我忘记
        "now_let_time_resume": "achievement-81243",                                                  // 然后时间开始流动
        "please_play_safely": "achievement-81244",                                                   // 请安全玩耍
        "eternal_sustenance": "achievement-81245",                                                   // 永久食粮
        "when_the_dreams_bloom": "achievement-81246",                                                // 梦想开花时
        "a_walnut_tree_amidst_the_gardens": "achievement-81247",                                     // 「众花园中的一棵核桃树…」
        "sumeru_monster_ecology_survey": "achievement-81248",                                        // 须弥怪物生态调查
        "as_the_lion_searched_for_courage": "achievement-81249",                                     // 如狮子寻找勇气…
        "summit_of_wisdom": "achievement-81250",                                                     // 究竟一切智地
        "explorer": "achievement-81251",                                                             // 搜索者
        "the_jasmines_whisper_the_pomegranates_are_glad": "achievement-81252",                       // 茉莉低语，石榴开怀
        "swift_as_the_wind": "achievement-81253",                                                    // 飞驰如风
        "achievement-the_rule_of_three": "achievement-81254",                                        // 三之定则
        "the_bitter_fruit_of_dreams": "achievement-81255",                                           // 梦凝成的苦果
        "the_rain_seeps_into_the_soil": "achievement-81256",                                         // 雨落进了泥土
        "they_enter_the_flow": "achievement-81257",                                                  // …都汇进了激流
        "weather_control_activated": "achievement-81258",                                            // 呼风唤雨
        "oh_frabjous_day": "achievement-81259",                                                      // 啊，美好的日子！
        "karas_child": "achievement-81260",                                                          // 卡菈的孩子
        "the_lengthy_reunion": "achievement-81261",                                                  // 漫长的重逢
        "ive_got_it_ive_got_it": "achievement-81262",                                                // 「我明白了！我明白了！」
        "song_of_night_and_dawn": "achievement-81263",                                               // 宵暗与晓光之歌
        "close_encounters_of_the_which_kind": "achievement-81264",                                   // 第几类接触
        "exploration_in_the_desert": "achievement-81265",                                            // 沙漠中的探险
        "thinking_like_a_vahumana_scholar": "achievement-81266",                                     // 像因论派学者一样思考
        "fata_morgana": "achievement-81267",                                                         // 法达摩加纳
        "create_swap_store_and_use": "achievement-81268",                                            // 生成、交换、储存和使用
        "the_amazing_pyramid": "achievement-81269",                                                  // 神奇的匹热迷能
        "walk_like_king_deshrets_people": "achievement-81270",                                       // 像赤王子民一样行走
        "the_straight_path": "achievement-81271",                                                    // 笔直航道
        "the_path_to_enlightenment": "achievement-81272",                                            // 通往光明之路
        "encore": "achievement-81273",                                                               // 再听一遍那首歌谣
        "reclining_on_top_of_the_world": "achievement-81274",                                        // 斜倚在大地之上
        "what_does_this_button_do": "achievement-81275",                                             // 让我见识一下巨像的性能吧
        "the_breakthrough": "achievement-81276",                                                     // 强行突破作战
        "whats_the_password": "achievement-81277",                                                   // 请说暗语，然后进入
        "the_end_of_the_corridor": "achievement-81278",                                              // 大走廊的尽头
        "the_king_of_four_lands": "achievement-81280",                                               // 四地之王
        "scarlet_reigns_great_red_sand": "achievement-81281",                                        // 赤王时代的沙漠与大赤沙海
        "engraved": "achievement-81282",                                                             // 碑铭
        "before_my_time": "achievement-81283",                                                       // 在「我」诞生之前
        "the_illusory_city": "achievement-81284",                                                    // 犍闼缚城
        "how_do_you_write_the_excavation_report": "achievement-81285",                               // 发掘报告怎么写？
        "drifting_in_the_wind": "achievement-81286",                                                 // 在风中飘荡
        "one_flew_over_the_sick_mens_rest": "achievement-81288",                                     // 飞跃医院
        "a_well_trained_archaeologist": "achievement-81289",                                         // 训练有素的考古学家
        "beyond_the_shadow_of_time": "achievement-81290",                                            // 超越时间的虚影
        "if_they_had_known_the_unseen": "achievement-81291",                                         // 「假若她们能知幽玄…」
        "its_only_an_eternity_of_servitude": "achievement-81292",                                    // 「那只是永恒的奴役而已！」
        "the_nameless_citys_past": "achievement-81293",                                              // 无名之城的过往
        "the_silent_dreamless_paradise": "achievement-81295",                                        // 宁静无梦的乐园
        "for_she_shall_surely_requite": "achievement-81296",                                         // 「…她必施行报应。」
        "la_luna_rossa": "achievement-81297",                                                        // 被染红的月亮
        "flat_out": "achievement-81298",                                                             // 横冲直撞
        "i_hate_em_myself": "achievement-81299",                                                     // 「我也讨厌沙虫！」
        "genesis_of_the_rift": "achievement-81300",                                                  // 分歧的原点
        "didnt_even_need_a_manual": "achievement-81301",                                             // 甚至不需要操作手册…
        "hunters_mercy": "achievement-81302",                                                        // 猎人的仁慈
        "on_a_magic_carpet_ride": "achievement-81303",                                               // 飞毯之旅
        "isnt_life_wondrous": "achievement-81304",                                                   // 「生命，很神奇吧？」
        "the_ancient_orchard_and_spring": "achievement-81306",                                       // 旧日的园圃与源泉
        "in_her_full_glory": "achievement-81307",                                                    // 她的黄金时代…
        "shew_the_kingdoms_thy_shame": "achievement-81308",                                          // 「…使列邦观看你的丑陋。」
        "from_soil_you_are_and_to_the_sand_you_shall_return": "achievement-81309",                   // 来自泥土，归于黄沙…
        "the_perfect_sandstorm": "achievement-81310",                                                // 完美沙暴
        "the_loveless_tarantula": "achievement-81311",                                               // 无爱的塔兰图拉
        "parvezravan_khwarrah": "achievement-81312",                                                 // 帕维兹拉万·赫瓦拉
        "a_very_long_engagement": "achievement-81313",                                               // 漫长的盟约
        "where_the_light_touches": "achievement-81314",                                              // 光之大地
        "like_a_morning_sun_coming_out_of_gloomy_mountains": "achievement-81315",                    // 从灰暗群山间升起
        "the_tree_on_the_hill": "achievement-81316",                                                 // 山上之树
        "beneath_the_fog": "achievement-81317",                                                      // 浓雾之下
        "hic_pulso": "achievement-81318",                                                            // 就在这里敲吧
        "vyakarana_of_the_birds": "achievement-81319",                                               // 群鸟的授记
        "behold_my_righteous_strike": "achievement-81320",                                           // 看我正义的一击！
        "abandon_all_hope_ye_who_enter_here": "achievement-81321",                                   // 「…将一切希望弃扬。」
        "fabricator_general": "achievement-81322",                                                   // 大铸造者
        "trial_of_haft_vadi": "achievement-81323",                                                   // 七谷的试炼
        "a_rope_over_an_abyss": "achievement-81324",                                                 // 横跨深渊的绳索
        "the_camel_the_lion_and_the_child": "achievement-81325",                                     // 骆驼、狮子和孩子
        "the_day_of_tirgan": "achievement-81326",                                                    // 蒂尔甘之日
        "a_fascinating_journey": "achievement-81327",                                                // 奇景之旅
        "this_mystery_is_solved": "achievement-81328",                                               // 「谜题全都解开了！」
        "homeward_bound_spirits": "achievement-81329",                                               // 百灵归巢
        "the_sea_of_fertility": "achievement-81339",                                                 // 丰饶之海
        "the_brave_shall_not_falter": "achievement-81331",                                           // 勇者不会逃避
        "bifrost": "achievement-81332",                                                              // 闪光的道路
        "seven_dish_dance": "achievement-81333",                                                     // 历七盘而蹝蹑
        "shining_in_the_mire": "achievement-81334",                                                  // 黑泥流中的光辉
        "when_the_red_scarf_transforms_into_a_bird_in_flight": "achievement-81335",                  // 当红帕化作飞鸟…
        "soaring_in_the_skies_of_sary_ozek": "achievement-81336",                                    // 在萨雷-奥杰卡的天空翱翔
        "whose_descendant_are_you_and_whats_your_name": "achievement-81337",                         // 你是谁的子孙，叫什么名字？
        "use_the_force_sorush": "achievement-81338",                                                 // 要用原力，斯露莎
        "angle_eraser": "achievement-81340",                                                         // 抹消角度的人
        "core_cooling": "achievement-81341",                                                         // 炉心冷却
        "the_white_ship": "achievement-81342",                                                       // 白船
        "truly_mouthwatering": "achievement-81362",                                                  // 真是让人垂涎欲滴
        "encyclopedia_of_natural_philosophy": "achievement-81344",                                   // 自然哲学百科全书
        "a_fontainian_message": "achievement-81345",                                                 // 枫丹式的消息
        "nothing_but_a_hound_dog": "achievement-81346",                                              // 不过是条猎犬…
        "its_fish_i_added_fish": "achievement-81347",                                                // 是鱼肉，我加了鱼肉
        "welcome_to_fontaine": "achievement-81348",                                                  // 欢迎来到枫丹
        "sogno_di_volare": "achievement-81349",                                                      // 飞行的梦想
        "birth_of_the_modern_clock": "achievement-81350",                                            // 现代钟表的诞生
        "waterworld_future": "achievement-81351",                                                    // 未来水世界
        "aesthetics_of_ugliness": "achievement-81352",                                               // 丑的美学
        "like_tears_in_the_rain": "achievement-81353",                                               // 就像雨中的泪水
        "blubby_chubby_creative_evolution": "achievement-81368",                                     // 圆滚滚的创化论
        "these_are_a_few_of_my": "achievement-81355",                                                // 这是我喜爱的事物中…
        "an_eye_for_an_eye": "achievement-81356",                                                    // 还施彼身
        "do_you_believe_in_rapture": "achievement-81357",                                            // 你是否相信极乐城？
        "hardships_experienced": "achievement-81358",                                                // 历经艰险…
        "and_after_that": "achievement-81359",                                                       // 从此以后…
        "a_study_in_sable": "achievement-81360",                                                     // 黑字的研究
        "twenty_thousand_leagues_under_the_sea": "achievement-81361",                                // 两万里格的漫游
        "song_of_the_ancients": "achievement-81363",                                                 // 旧日之歌
        "ninianne_of_the_lake": "achievement-81364",                                                 // 「湖畔的尼尼安涅」
        "vivianne_of_the_lake": "achievement-81365",                                                 // 「湖畔的维维安涅」
        "fontaine_expects_that_everyone_will_do_their_duty": "achievement-81366",                    // 恪尽其责的企盼
        "in_search_of_frittered_time": "achievement-81367",                                          // 追忆泉华的时光
        "ocean_circuit_judge": "achievement-81369",                                                  // 「海原巡回法官」
        "iron_viscount": "achievement-81370",                                                        // 「铁皮子爵」
        "dobharcu_lord_of_the_hidden": "achievement-81371",                                          // 「隐者王·多尔库」
        "fading_veteran": "achievement-81372",                                                       // 「渐渐隐去的老兵」
        "swords_of_the_gorge": "achievement-81373",                                                  // 「深谷之剑」
        "the_fairy_knight_twins": "achievement-81374",                                               // 「双生妖精骑士」
        "consumer_society": "achievement-81375",                                                     // 消费社会
        "when_the_clock_strikes_midnight": "achievement-81376",                                      // 当午夜钟声敲响
        "non_zero_sum_game": "achievement-81377",                                                    // 非零和博弈
        "the_superfluous_mans_account": "achievement-81378",                                         // 零余者的自述
        "les_quatre_coups": "achievement-81379",                                                     // 四水果击
        "what_lies_at_the_end_of_the_rainbow": "achievement-81380",                                  // 彩虹的脚下是…？
        "come_on_out_mystery_ore_grant_my_wish": "achievement-81381",                                // 出来吧神秘矿！
        "not_so_strait_is_the_gate": "achievement-81382",                                            // 并不怎么窄的门
        "the_remains_of_the_day": "achievement-81383",                                               // 长日留痕
        "the_calendar_of_the_future_is_longer_than_the_diary_of_the_past": "achievement-81384",      // 在未来多于过去的年岁
        "break_the_time_zone": "achievement-81385",                                                  // 打破时间墙
        "the_forgotten_ream": "achievement-81386",                                                   // 被遗忘的纸带
        "while_motors_sleep": "achievement-81387",                                                   // 当机芯陷入沉眠…
        "the_worst_fontaines_eight_evil_clockwork_knights": "achievement-81388",                     // 最凶！发条机关的八魔将
        "automated_supercomputing_field_generator": "achievement-81389",                             // 「自律超算型场力发生装置」
        "slam_bang_no_holds_barred_meropide_style_pankration": "achievement-81390",                  // 冲击炸裂铁箱斗技
        "undocumented_feature": "achievement-81391",                                                 // 未记录的功能
        "le_scaphandre_et_le_pufferfruit": "achievement-81392",                                      // 潜水钟与胖胖果
        "luachra_the_brilliant": "achievement-81393",                                                // 「极彩的露珂菈」
        "mired_in_red_tape": "achievement-81395",                                                    // 夹在章程里的人
        "solitary_report": "achievement-81396",                                                      // 孤独派报告
        "the_red_meanies_revenge": "achievement-81398",                                              // 红恶棍的报复
        "the_final_fonta_sea-0": "achievement-81399",                                                // 最终枫达海
        "what_new_tide": "achievement-81400",                                                        // 「…什么新浪潮？」
        "a_perfect_yesterday": "achievement-81401",                                                  // 美好的昨天
        "thanks_for_your_patronage": "achievement-81402",                                            // 多谢惠顾！
        "the_final_fonta_sea-1": "achievement-81403",                                                // 最终枫达海
        "the_final_fonta_sea-2": "achievement-81404",                                                // 最终枫达海
        "yseut": "achievement-81405",                                                                // 「以索忒」
        "tomorrow_and_tomorrow_and_tomorrow": "achievement-81406",                                   // 明天交换明天
        "narzissenkreuz_notes_the_labyrinth": "achievement-81407",                                   // 水仙十字题解·迷宫篇
        "one_involved_in_the_matter": "achievement-81408",                                           // 只缘身在其中
        "an_immortal_emperor_in_a_mundane_universe": "achievement-81409",                            // 平俗宇宙的不灭帝皇
        "farewell_mr_eliphas": "achievement-81411",                                                  // 再见，艾利法斯先生
        "satisfactory_naval_force": "achievement-81414",                                             // 饱和水力攻击
        "space_force_cadet": "achievement-81415",                                                    // 太空军校生
        "the_story_is_over_but": "achievement-81417",                                                // 故事结束了，但是…
        "i_feard_the_fury_of_my_wind": "achievement-81419",                                          // 我畏惧我在风中的怒火…
        "a_predictable_ending": "achievement-81422",                                                 // 一个预计内的结局
        "a_world_yet_to_be_disenchanted": "achievement-81423",                                       // 未祛魅的世界
        "a_la_volonte_du_peuple": "achievement-81424",                                               // 为了众人的愿望
        "crow_or_blackbird": "achievement-81425",                                                    // 乌鸦还是乌鸫？
        "i_do_believe_in_fairies": "achievement-81427",                                              // 我相信有仙子存在
        "in_the_language_of_flowers_the_lumidouce_bell_means": "achievement-81428",                  // 柔灯铃的花语…？
        "hope_is_a_nice_word": "achievement-81430",                                                  // 希望是个好词
        "even_caesar_could_not_buy_this_from_me": "achievement-81431",                               // 凯撒来了也不卖
        "chassanion": "achievement-81432",                                                           // 「夏萨尼翁」
        "mageblade_corrouge": "achievement-81433",                                                   // 「魔剑柯鲁日」
        "rocky_avildsen": "achievement-81434",                                                       // 「罗基·艾威尔森」
        "liam": "achievement-81435",                                                                 // 「利亚姆」
        "deianeira_of_snezhevna": "achievement-81436",                                               // 「雪奈茨芙娜的蝶安奈拉」
        "a_human_drama": "achievement-81437",                                                        // 人间剧
        "rulers_of_the_chizhang_mountains": "achievement-81438",                                     // 「赤璋巡岳府君」
        "the_supreme_secret": "achievement-81439",                                                   // 至上的秘笈
        "true_mastery_of_spear_and_sword": "achievement-81440",                                      // 真·枪剑双绝
        "a_ruined_tale": "achievement-81441",                                                        // 废墟的故事
        "good_as_new": "achievement-81442",                                                          // 整旧如新
        "break_the_benighting": "achievement-81443",                                                 // 破尽无明
        "to_touch_the_face_of_heaven": "achievement-81444",                                          // 触及苍穹的容颜
        "a_mere_rock": "achievement-81445",                                                          // 不过是块石头而已…
        "tea_i_am_tea_in_a_cauldron": "achievement-81446",                                           // 我乃茶，釜中之茶
        "when_comes_spring_or_autumn": "achievement-81447",                                          // 何岁为春，何岁为秋
        "what_about_sliced_meat_now": "achievement-81448",                                           // 「肉脯沉…什么出？」
        "long_days_in_the_realm_within": "achievement-81449",                                        // 壶中景迥日月长
        "cloud_parting_carpfall": "achievement-81450",                                               // 锦落云开
        "five_blades_return_to_wangshan": "achievement-81452",                                       // 五剑归王山
        "wanna_learn_ill_teach_you": "achievement-81454",                                            // 「想学啊？我教你！」
        "the_mural_veil": "achievement-81455",                                                       // 壁绘的面纱
        "breaking_iron_and_stone": "achievement-81457",                                              // 铁石为开
        "chenyu_vale_sights": "achievement-81458",                                                   // 沉玉谷四景
        "xiangjuns_dreams": "achievement-81459",                                                     // 香莙梦
        "swift_acceptance": "achievement-81460",                                                     // 从善如流
        "non_hidden_backup_energy_source": "achievement-81461",                                      // 后备非隐藏能源
        "at_the_construction_of_the_endless_wall": "achievement-81462",                              // 万里城垣建造时
        "up_the_bishui": "achievement-81463",                                                        // 碧水从游
        "the_carp_leaps_heavens_gates_open": "achievement-81465",                                    // 鲤跃天门开
        "spirits_adrift_alas_in_water": "achievement-81466",                                         // 灵何惟兮水中
        "jade_o_jade_grant_me_my_wish": "achievement-81467",                                         // 「玉璧玉璧，随我心意…」
        "as_if_seen_from_afar": "achievement-81468",                                                 // 时仿佛以遥见
        "ancient_shaman_song": "achievement-81469",                                                  // 悠古的巫觋歌
        "the_secluded_path": "achievement-81470",                                                    // 历玄冥以幽径
        "secret_miracle": "achievement-81471",                                                       // 秘密的奇迹
        "cineas": "achievement-81472",                                                               // 「西尼阿斯」
        "vishap_corps_scylla": "achievement-81473",                                                  // 龙蜥特急斯库拉号
        "i_ask_of_thee_art_thou_mankind": "achievement-81474",                                       // 吾之所问，汝为人乎？
        "loved_by_books": "achievement-81475",                                                       // 为书所爱的人
        "the_flying_outlander": "achievement-81476",                                                 // 「漂泊的异乡人」
        "what_do_you_mean_you_hid_them": "achievement-81477",                                        // 根本就没藏嘛！
        "owners_duty": "achievement-81478",                                                          // 饲主的职分
        "the_tenth_muse": "achievement-81479",                                                       // 第十位缪斯
        "odyssey_on_the_wall": "achievement-81480",                                                  // 墙上的奥德赛
        "go_tell_the_citizens_of_the_capital": "achievement-81481",                                  // 「请转告王城的公民…」
        "misteriosa_forma_del_tiempo": "achievement-81482",                                          // 时间的神秘形式
        "contra_mundum": "achievement-81483",                                                        // 曾与世界为敌
        "omnes_viae_remam_ducunt": "achievement-81484",                                              // 条条大路通雷马
        "latecoming_diadochus": "achievement-81485",                                                 // 迟来的继业者
        "slow_homecoming": "achievement-81487",                                                      // 宽缓的归途
        "dance_dance_dance": "achievement-81488",                                                    // 舞！舞！舞！
        "whisper_of_the_heart": "achievement-81489",                                                 // 侧耳倾听
        "no_taking_without_permission": "achievement-81490",                                         // 禁止随意拿取！
        "hidden_ahead": "achievement-81491",                                                         // 前有隐藏…
        "like_floating_silk": "achievement-81492",                                                   // 如飘向空中的丝绸…
        "whoa_what_a_twist": "achievement-81493",                                                    // 「哇！是大逆转！」
        "okay_no_more_corny_jokes": "achievement-81494",                                             // 下次还是别讲冷笑话了…
        "the_legend_of_the_legendary_heroes": "achievement-81496",                                   // 传说中的勇者传说
        "o_red_sea_part_and_clear_a_path": "achievement-81497",                                      // 红海啊，让开道路吧…
        "the_call_of_war": "achievement-81499",                                                      // 战场的召唤
        "by_battle_be_settled": "achievement-81500",                                                 // 以战斗平息…
        "offering_to_nothingness": "achievement-81501",                                              // 献给虚无的供物
        "will_this_really_work": "achievement-81502",                                                // 真的能出成果吗？
        "please_stay_your_h_feet": "achievement-81503",                                              // 烦请高抬贵脚
        "hot_hot": "achievement-81504",                                                              // 「好烫！好烫！ 」
        "blessings_never_come_in_pairs": "achievement-81505",                                        // 福无双至…
        "farewell_friend": "achievement-81506",                                                      // 再见了伙伴
        "a_final_kindness": "achievement-81507",                                                     // 最后的仁慈
        "a_new_hope": "achievement-81508",                                                           // 新的希望
        "and_thanks_for_all_the_fish": "achievement-81509",                                          // 谢谢你们的鱼
        "into_the_painting": "achievement-81510",                                                    // 走入画中…
        "dream_through_the_web": "achievement-81511",                                                // 网中之梦
        "righteous_resistance": "achievement-81512",                                                 // 正义的反抗
        "for_the_fairest": "achievement-81513",                                                      // 「为最美者」
        "high_speed_lifting": "achievement-81516",                                                   // 高速滑空
        "only_the_training_grounds_are_left": "achievement-81518",                                   // 只有锻炼的地方还留着？
        "awaken_night_head": "achievement-81519",                                                    // 「觉醒吧！夜之头脑！」
        "retrieve_the_scattered_escaping_colors": "achievement-81520",                               // 捉回四处逃逸的色彩
        "maybe_this_is_a_good_place_to_camp": "achievement-81521",                                   // 或许是个好的营地？
        "six_crowns_and_overnight_story": "achievement-81522",                                       // 六荣冠与夜的传说
        "only_the_night_breeze_can_be_heard": "achievement-81523",                                   // 只能听见夜风
        "imperishable_night": "achievement-81524",                                                   // 永夜的酬礼
        "seabird_at_noon": "achievement-81525",                                                      // 正午的海鸟
        "the_light_on_the_lake": "achievement-81526",                                                // 湖上之光
        "that_will_pierce_the_heavens": "achievement-81527",                                         // 是突破天际的！
        "ring_finger_dowsing_rope": "achievement-81528",                                             // 无名指追魂索
        "gekkostate": "achievement-81529",                                                           // 月光州
        "cool_runnings": "achievement-81530",                                                        // 冰上轻驰
        "sprites_of_battle": "achievement-81531",                                                    // 战斗妖精…
        "cat_food_for_prawn_guns": "achievement-81532",                                              // 给虾枪用猫粮
        "would_fontaine_beasts_eat_natlan_fish": "achievement-81533",                                // 枫丹兽会吃纳塔鱼吗？
        "alert_and_on_guard": "achievement-81534",                                                   // 高警惕，多防范！
        "one_way_ride_through_target_town": "achievement-81535",                                     // 在不可逆的时间里…
        "glory_of_the_chase_or_its_meaning": "achievement-81536",                                    // 追逐的荣光，或其意义…
        "till_moss_grows_forth": "achievement-81537",                                                // 直到长出青苔
        "devoted_to_eternal_serenity": "achievement-81538",                                          // 献与永恒的宁静
        "vibrant_colors_of_the_shoreline": "achievement-81539",                                      // 海岸边的缤纷色彩
        "a_hunter_never_loses_their_prey": "achievement-81540",                                      // 猎人从不追丢他的猎物
        "my_heart_is_now_complete": "achievement-81542",                                             // 心差一角此时全
        "under_the_tonatiuhs_wings": "achievement-81543",                                            // 天蛇船的翼下
        "who_am_i": "achievement-81544",                                                             // 我是谁？
        "clear_the_area_please": "achievement-81545",                                                // 把场地让出来吧
        "embers_rekindled": "achievement-81546",                                                     // 烬火重燃
        "perhaps_weve_a_long_road_ahead_of_us": "achievement-81547",                                 // 或许还需要走很多路…
        "the_punchy_saurian": "achievement-81548",                                                   // 格斗龙龙！大决斗！
        "every_contact_leaves_a_trace": "achievement-81549",                                         // 凡走过必留痕迹
        "truth_cannot_be_fabricated": "achievement-81550",                                           // 真的假不了
        "starving_artist": "achievement-81551",                                                      // 饥饿派画家
        "aparecium": "achievement-81552",                                                            // 急急现形
        "every_picture_tells_a_story": "achievement-81553",                                          // 画中有话
        "hoops_are_also_traps": "achievement-81554",                                                 // 套圈也是圈套
        "misfortune_strikes_in_threes_alone": "achievement-81555",                                   // 坏事不过三…
        "its_not_much_but_its_a_start": "achievement-81556",                                         // 至少是个开始…
        "heros_homecoming": "achievement-81557",                                                     // 勇者的归途
        "parks_benches_and_sonatas": "achievement-80371",                                            // 公园、长椅与奏鸣
        "a_treatise_on_the_fundamental_principles_of_lyre_playing": "achievement-80372",             // 论诗琴演奏准则
        "twenty_five_groschen-0": "achievement-80373",                                               // 二十五个钱币…
        "twenty_five_groschen-1": "achievement-80374",                                               // 二十五个钱币…
        "twenty_five_groschen-2": "achievement-80375",                                               // 二十五个钱币…
        "the_melodys_trajectory-0": "achievement-80376",                                             // 旋律行进的方向
        "the_melodys_trajectory-1": "achievement-80377",                                             // 旋律行进的方向
        "the_melodys_trajectory-2": "achievement-80378",                                             // 旋律行进的方向
        "the_art_of_the_canon-0": "achievement-80379",                                               // 轮唱的艺术
        "the_art_of_the_canon-1": "achievement-80380",                                               // 轮唱的艺术
        "the_art_of_the_canon-2": "achievement-80381",                                               // 轮唱的艺术
        "why_is_it_always_a_statue_mechanism": "achievement-81558",                                  // 总是雕像机关
        "spirited_eruption": "achievement-81559",                                                    // 喷发的光珥
        "altar_of_toxiuhmolpilia": "achievement-81560",                                              // 新火的祭台
        "axial_rotation": "achievement-81561",                                                       // 天轴轮转
        "beyond_the_aquila_rift": "achievement-81562",                                               // 天鹰座裂隙之外
        "questioning_the_heart_of_flames": "achievement-81563",                                      // 叩问众火之心
        "through_the_eye_of_a_dragon": "achievement-81564",                                          // 如入巨龙的眼瞳
        "creating_the_path_desired": "achievement-81565",                                            // 创造朝向所想之路
        "then_you_will_be_free_to": "achievement-81566",                                             // 往后你可自由地…
        "proof_of_a_hero": "achievement-81567",                                                      // 勇者之证
        "the_murderer_is_you": "achievement-81568",                                                  // 凶手就是你！
        "a_lonely_sentinel": "achievement-81570",                                                    // 孤独的坚守
        "need_for_saurian_speed": "achievement-81571",                                               // 极品飞龙
        "the_purest_heat": "achievement-81572",                                                      // 最纯粹的「热度」
        "heavyweight_contender": "achievement-81573",                                                // 重量级选手
        "happy_and_hot_feet": "achievement-81574",                                                   // 炽热的大脚
        "shadows_of_the_colossi": "achievement-81575",                                               // 巨像之影
        "two_weasels_in_a_trenchcoat_or_was_it_three": "achievement-81577",                          // 没有第三只吗？
        "i_saw_her_sable_skirts_all_fringed_with_light": "achievement-81578",                        // 我曾见她缀饰荧光的裙裾
        "i_am_speed": "achievement-81579",                                                           // 「速度，我就是速度！」
        "the_enduring_easy_breezy_flower_sea": "achievement-81580",                                  // 终竟的悠悠花海
        "no_air_force": "achievement-81581",                                                         // 并非空军
        "golden_rays_over_a_leisurely_town": "achievement-81582",                                    // 悠悠村的金色闪光
        "traces_of_chroma": "achievement-81583",                                                     // 流彩的踪迹
        "paititi_in_your_dreams": "achievement-81584",                                               // 梦中的帕依提提
        "they_gave_me_a_name": "achievement-81585",                                                  // 「他们给了我名字」
        "she_said_i_do": "achievement-81587",                                                        // 她说「我愿意」
        "shine_on_pipilpan_idol": "achievement-81589",                                               // 闪耀吧！皮皮潘偶像！
        "a_grand_plan": "achievement-81590",                                                         // 「一个伟大的计划」
        "among_the_seven_colors": "achievement-81591",                                               // 我于七色之中
        "even_flying_gets_a_ten": "achievement-81592",                                               // 飞起来也是十分！
        "the_inheritor_of_ayar": "achievement-81593",                                                // 阿亚尔的后继者
        "there_was_once_a_way_back_home": "achievement-81594",                                       // 这里曾有一条归家之路
        "until_the_day_that_the_fires_turn_me_into_ashes": "achievement-81597",                      // 「若我未被化作烟灰」
        "the_last_survivor_of_tenochtzitoc": "achievement-81598",                                    // 「最后的特诺奇兹托克人」
        "undimming_lights": "achievement-81599",                                                     // 灯火不歇
        "colors_out_of_snezhnaya": "achievement-81602",                                              // 至冬域外的色彩
        "when_the_aurora_shines": "achievement-81603",                                               // 当极光闪耀
        "electric_dreams": "achievement-81604",                                                      // 电光幻梦
        "silent_spring": "achievement-81605",                                                        // 寂静的春天
        "wasteland_engineering": "achievement-81606",                                                // 废土工程学
        "dark_secret_of_the_hollowhands": "achievement-81607",                                       // 「地隐会」的黑暗秘密
        "after_man": "achievement-81608",                                                            // 人类灭绝之后…
        "tempus_fugit_pecunia_fugit": "achievement-81609",                                           // 时光飞逝，金钱亦逝
        "high_noons_verdict": "achievement-81610",                                                   // 正午审判
        "pro_aris_et_focis": "achievement-81611",                                                    // 「为了家园与炉火」
        "fiddlers_green": "achievement-81612",                                                       // 提琴手的绿地
        "the_silver_key_unlocked": "achievement-81613",                                              // 银钥解封
        "may_the_force_be_with_you": "achievement-81614",                                            // 原力与你同在
        "up_up_and_away": "achievement-81615",                                                       // 向上，向上，飞走了！
        "the_tide_turns": "achievement-81616",                                                       // 潮流逆转
        "the_moon_is_bright_tonight": "achievement-81617",                                           // 今夜月色正好
        "follow_the_silver_path": "achievement-81618",                                               // 沿着银色之路
        "moonshadow_walker": "achievement-81619",                                                    // 月影行者
        "magnum_opus-0": "achievement-81620",                                                        // 伟业的遂成
        "magnum_opus-1": "achievement-81621",                                                        // 伟业的遂成
        "magnum_opus-2": "achievement-81622",                                                        // 伟业的遂成
        "the_end_of_the_innocence": "achievement-81623",                                             // 纯真年代的终结
        "golden_traveler_silver_moon": "achievement-81624",                                          // 金之旅人、银之月
        "moonlit_whitenight_serenade": "achievement-81625",                                          // 月的白夜歌
        "to_turn_each_sin_against_the_sinner": "achievement-81626",                                  // 以罪行惩戒罪人
        "dead_mans_hand": "achievement-81627",                                                       // 死牌
        "farewell_hope_with_hope_farewell_fear": "achievement-81628",                                // 告别希望，告别恐惧
        "east_of_the_moon_west_of_the_sun": "achievement-81629",                                     // 「月之东，日之西」
        "quis_custodiet_ipsos_custodes": "achievement-81630",                                        // 何人监管监管之人
        "the_lone_wolfs_memory": "achievement-81631",                                                // 离群野狼的回忆
        "where_heroes_rest": "achievement-81632",                                                    // 英灵的归处
        "parting_ways_on_the_journey_home": "achievement-81633",                                     // 归乡歧旅
        "there_will_be_bread": "achievement-81634",                                                  // 面包会有的
        "the_mound_in_the_moonlight": "achievement-81635",                                           // 月下之丘
        "the_paths_of_glory_lead_but_to_the_grave": "achievement-81636",                             // 荣归之路向坟茔
        "its_always_about_timing": "achievement-81637",                                              // 一切在于时机
        "dont_drop_it": "achievement-81638",                                                         // 别掉地上
        "the_thin_black_line": "achievement-81639",                                                  // 细细的黑线
        "wandered_lonely_as_a_cloud": "achievement-81640",                                           // 悠游浮跃
        "the_shepherd": "achievement-81641",                                                         // 牧羊人
        "in_darkness_perishd": "achievement-81642",                                                  // 湮于淤黑
        "its_someone_else_who_should_apologize": "achievement-81643",                                // 该反省的另有其人…
        "a_good_book_is_always_worth_reading": "achievement-81644",                                  // 好书，爱看
        "the_sacred_grail_and_miracles_are_a_thing_apparently": "achievement-81645",                 // 圣杯和奇迹都是存在的
        "an_ecosystem_in_a_drawer": "achievement-81646",                                             // 抽屉里的生态箱
        "you_have_the_right_o_therefore_you_have_the_right": "achievement-81647",                    // 正因如此你有资格
        "covering_all_angles": "achievement-81648",                                                  // 面面俱到
        "odds_are_youre_right_handed": "achievement-81649",                                          // 十有八九是右撇子
        "fright_at_the_museum": "achievement-81650",                                                 // 博物馆惊魂夜
        "the_garden_where_the_lilacs_blossom": "achievement-81651",                                  // 紫丁香的庭园
        "old_school_essentials": "achievement-81652",                                                // 老派要典
        "wings_born_of_dreams": "achievement-81653",                                                 // 梦生羽翼
        "a_world_in_ones_palm": "achievement-81654",                                                 // 掌中观微
        "where_now_lies_the_raincutters_hidden_light": "achievement-81655",                          // 裁雨幽光今何在？
        "undaunted_by_drifting_clouds": "achievement-81656",                                         // 不畏浮云遮望眼
        "shed_a_light": "achievement-81657",                                                         // Shed a Light
        "of_past_present_and_future": "achievement-81658",                                           // 诉说过往、此刻与未来
        "the_cure_of_melancholy_alis_cutting_the_gall": "achievement-81659",                         // 忧郁的治疗，又名黑胆切除
        "gallery_manners_101": "achievement-81660",                                                  // 看展的素质
        "a_speck_between_heaven_and_earth": "achievement-81661",                                     // 天地一粟
        "you_there_fly": "achievement-81665",                                                        // 你，飞起来！
        "sublunar_huldra": "achievement-81667",                                                      // 月下胡德拉
        "25_gansas": "achievement-81669",                                                            // 二十五只甘撒
        "one_small_step_for_paimon": "achievement-81670",                                            // 派蒙的一小步
        "f_a_s_t": "achievement-81671",                                                              // F.A.S.T
        "time_out_of_joint": "achievement-81672",                                                    // 时间脱节
        "the_ingenious_gentleman_of_la_mancha": "achievement-81697",                                 // 拉曼恰的名绅士
        "ungiens_circle_ahead_four": "achievement-81674",                                            // 「乌吉恩圈，前进四！」
        "non_stop": "achievement-81675",                                                             // 永不着陆
        "there_can_only_be_one_moon": "achievement-81677",                                           // 天无二月
        "death_moon": "achievement-81678",                                                           // 死月
        "the_flea_of_cyrene": "achievement-81698",                                                   // 昔兰尼加的跳蚤
        "m_d_device": "achievement-81681",                                                           // 「月亮大夫」
        "to_traverse_mesklin": "achievement-81682",                                                  // 穿越麦斯克林
        "around_the_moon_in_eighty_days": "achievement-81683",                                       // 八十天环游月球
        "nin_kiggias_game_of_life": "achievement-81685",                                             // 宁希姬娅生命游戏
        "an_unconventional_pearl": "achievement-81686",                                              // 一只特立独行的珠
        "from_morning_till_night": "achievement-81687",                                              // 从白天到夜晚
        "the_moon_falls_a_thousand_times": "achievement-81688",                                      // 月亮坠落一千次
        "immaculate_eternity_and_threefold_transience": "achievement-81689",                         // 无秽的永远与三重的须臾
        "book_of_the_apkallu": "achievement-81690",                                                  // 阿普卡鲁之书
        "mounting_pythons_flying_circuits": "achievement-81691",                                     // 驭龙领域大神
        "youre_looking_mighty_fine_today": "achievement-81692",                                      // 「你今天真好看！」
        "walking_with_sweet_flowers": "achievement-81693",                                           // 与甜甜花同行
        "shouldve_picked_the_sixpence": "achievement-81699",                                         // 早知道选六便士
        "stay_a_while_you_are_so_beautiful": "achievement-81700",                                    // 停一停吧，你是如此美丽
        "transcender_of_the_land_of_tomorrow": "achievement-81701",                                  // 明日之国的超越者
        "compound_effect": "achievement-81702",                                                      // 复利效应
        "wedding_bell": "achievement-81703",                                                         // 新婚的钟声
        "for_whom_it_tolls": "achievement-81704",                                                    // 为谁而鸣
        "visions_in_the_match": "achievement-81705",                                                 // 火柴中的幻象
        "limits_demonstrations": "achievement-81706",                                                // 极限与展示
        "they_live": "achievement-81707",                                                            // 极度空间
        "snow_kristall_and_speed": "achievement-81708",                                              // 雪、晶矿和速度
        "through_the_hall_of_false_splendor": "achievement-81709",                                   // 穿过虚饰的殿堂
        "for_every_future_you": "achievement-81710",                                                 // 为一切未来之你
        "because_the_palace_is_there": "achievement-81711",                                          // 因为宫殿在那里
        "the_last_rose_of_winter": "achievement-81712",                                              // 冬日最后的玫瑰
        "colder_than_a_snowman": "achievement-81714",                                                // 比冷笑话要冷
        "ya_ho": "achievement-81715",                                                                // 呀吼！
        "above_the_high_table": "achievement-81716",                                                 // 高桌之上还有高桌
        "the_iceberg_sinks_never_to_rise_again": "achievement-81717",                                // 冰山沉没，且不再浮起
        "the_cherry_orchard_has_been_sold": "achievement-81718",                                     // 「樱桃园卖掉了」
        "route_successfully_planned": "achievement-81720",                                           // 已为您成功规划路线
        "just_like_inspiration": "achievement-81721",                                                // 就像灵感一样
        "you_shall_not_pass": "achievement-81722",                                                   // 此路不通
        "sturdy_knees": "achievement-81724",                                                         // 坚韧的膝盖
        "a_promise_of_old": "achievement-81728",                                                     // 昔日的承诺
        "koski_options": "achievement-81729",                                                        // 科斯基，方案
        "as_my_vision_freezes_into_form": "achievement-81730",                                       // 如我的想象顺我目光凝固
        "drunk_as_charged": "achievement-81731",                                                     // 戴醉之身
        "winter_nights_letter": "achievement-81732",                                                 // 冬夜来信
        "las_palabras_andantes": "achievement-81733",                                                // 行走的话语
        "a_crack_rings_through_the_kristall": "achievement-81734",                                   // 晶石的裂响
        "gold_miner": "achievement-81735",                                                           // 黄金矿工
        "putting_holes_in_the_planet": "achievement-81736",                                          // 地壳空洞制造者
        "mjollnir": "achievement-81738",                                                             // 米约尔尼尔？
        "who_needs_a_magic_wand": "achievement-81739",                                               // 比魔杖好使多了…
        "two_heroes_of_the_old_city": "achievement-81740",                                           // 旧城双杰
        "a_faded_shadow_in_the_ice": "achievement-81741",                                            // 褪色的冰影
        "the_legendary_commute": "achievement-81742",                                                // 极速通勤传说
        "tales_of_pearls_beneath_the_dust": "achievement-81743",                                     // 明珠拭尘故事集
        "no_secrets_left_in_shadow": "achievement-81744",                                            // 隐秘已逝
        "where_kristall_runs_like_water": "achievement-81745",                                       // 晶矿如流之城
        "so_the_waters_were_healed_unto_this_day": "achievement-81746",                              // 使水得到医治
        "virtua_cop": "achievement-81747",                                                           // VR战警…
        "as_calamity_melts_away_like_black_snow": "achievement-81749",                               // 灾厄如黑雪消融
        "the_hall_where_death_is_mirrored": "achievement-81753",                                     // 映照死亡的厅堂
        "the_envoy_has_arrived": "achievement-81755",                                                // 特使驾到
        "when_the_iron_tree_blooms": "achievement-81756",                                            // 铁树开花
        "nothing_special_just_practice": "achievement-82001",                                        // 「无他，惟手熟尔」
        "master_sniper": "achievement-82002",                                                        // 百步穿杨
        "der_freischutz": "achievement-82003",                                                       // 魔弹射手
        "full_metal_what_now": "achievement-82004",                                                  // 全什么外壳来着？
        "are_plasma_globes_still_in_fashion": "achievement-82005",                                   // 特斯拉球还流行吗？
        "rhythm_tengoku": "achievement-82006",                                                       // 谁的节奏天国？
        "blazing_dadaupa": "achievement-82007",                                                      // 赫炎的达达乌帕
        "juggernaut": "achievement-82008",                                                           // 无坚不摧
        "the_prism_program": "achievement-82009",                                                    // 棱镜计划
        "thats_one_big_crystalfly-0": "achievement-82010",                                           // 「这风晶蝶还蛮大的」
        "not_indicative_of_final_product": "achievement-82012",                                      // 「…不代表最终品质」
        "the_bigger_they_are": "achievement-82013",                                                  // …与巨像
        "through_pass": "achievement-82014",                                                         // 传球
        "dolorous_stroke": "achievement-82015",                                                      // 「一次…的攻击」
        "hilichurl_champion": "achievement-82017",                                                   // 大黄金丘丘王
        "cool_it-0": "achievement-82019",                                                            // 「老实点！」
        "cool_it-1": "achievement-82020",                                                            // 「老实点！」
        "cool_it-2": "achievement-82021",                                                            // 「老实点！」
        "go_with_the_wind-0": "achievement-82022",                                                   // 「随风而去吧！」
        "go_with_the_wind-1": "achievement-82023",                                                   // 「随风而去吧！」
        "go_with_the_wind-2": "achievement-82024",                                                   // 「随风而去吧！」
        "seasons_greetings-0": "achievement-82025",                                                  // 白色的季节
        "seasons_greetings-1": "achievement-82026",                                                  // 白色的季节
        "seasons_greetings-2": "achievement-82027",                                                  // 白色的季节
        "performance_may_decline_in_low_temperatures-0": "achievement-82028",                        // 低温环境导致可用电量下降
        "performance_may_decline_in_low_temperatures-1": "achievement-82029",                        // 低温环境导致可用电量下降
        "performance_may_decline_in_low_temperatures-2": "achievement-82030",                        // 低温环境导致可用电量下降
        "the_art_of_war-0": "achievement-82031",                                                     // 「艺术就是…」
        "the_art_of_war-1": "achievement-82032",                                                     // 「艺术就是…」
        "the_art_of_war-2": "achievement-82033",                                                     // 「艺术就是…」
        "melt_you_down_like_ice_cream-0": "achievement-82034",                                       // …必须毁灭两次
        "melt_you_down_like_ice_cream-1": "achievement-82035",                                       // …必须毁灭两次
        "melt_you_down_like_ice_cream-2": "achievement-82036",                                       // …必须毁灭两次
        "a_little_less_shocking_than_love_at_first_sight-0": "achievement-82037",                    // 「略大于突如其来的爱情。」
        "a_little_less_shocking_than_love_at_first_sight-1": "achievement-82038",                    // 「略大于突如其来的爱情。」
        "a_little_less_shocking_than_love_at_first_sight-2": "achievement-82039",                    // 「略大于突如其来的爱情。」
        "bon_appetit": "achievement-82040",                                                          // 向无敌大胃王致敬
        "purveyor_of_punishment-0": "achievement-82041",                                             // 摧枯拉朽
        "purveyor_of_punishment-1": "achievement-82042",                                             // 摧枯拉朽
        "purveyor_of_punishment-2": "achievement-82043",                                             // 摧枯拉朽
        "down_we_go-0": "achievement-82044",                                                         // 深邃的探究者
        "down_we_go-1": "achievement-82045",                                                         // 深邃的探究者
        "down_we_go-2": "achievement-82046",                                                         // 深邃的探究者
        "down_to_dodge-0": "achievement-82047",                                                      // 来自深境
        "down_to_dodge-1": "achievement-82048",                                                      // 来自深境
        "down_to_dodge-2": "achievement-82049",                                                      // 来自深境
        "my_precious": "achievement-82050",                                                          // My Precious
        "abyssal_crusader": "achievement-82051",                                                     // 渊星斗士
        "fantastic_four": "achievement-82052",                                                       // 神奇四…
        "hydro_hunter": "achievement-82053",                                                         // 清泉的猎人
        "dip_duck_dive_dodge_defeat": "achievement-82054",                                           // 水刑物语
        "well_that_was_strange-0": "achievement-82055",                                              // …出奇迹？
        "well_that_was_strange-1": "achievement-82056",                                              // …出奇迹？
        "well_that_was_strange-2": "achievement-82057",                                              // …出奇迹？
        "extreme_gardening": "achievement-82058",                                                    // 提瓦特的园丁，不畏严寒
        "gardener_extraordinaire": "achievement-82059",                                              // 提瓦特的园丁，不畏酷热
        "geronimo": "achievement-82060",                                                             // 天降正义！
        "vicious_circle": "achievement-82061",                                                       // 第三类永动机
        "shield_me_from_the_world": "achievement-82062",                                             // 约等于天下无敌
        "take_that_you_overblown_mist_flower": "achievement-82063",                                  // 「什么嘛，还不如冰雾花」
        "that_was_blooming_hot": "achievement-82064",                                                // 「总有比火更灼热的火」
        "outlander_vs_outlander": "achievement-82065",                                               // 异邦人与异邦人
        "turnover": "achievement-82066",                                                             // 抢断
        "tear_down_this_wall": "achievement-82067",                                                  // 推倒这面墙！
        "no_ice_for_me_thanks": "achievement-82068",                                                 // 少冰无糖
        "the_harder_they_fall": "achievement-82069",                                                 // …摔得越重
        "chilly_churl": "achievement-82070",                                                         // 这个丘丘不太冷
        "rosebud": "achievement-82071",                                                              // 玫瑰花蕾…
        "assassin_of_kings": "achievement-82072",                                                    // 国王刺客
        "david_and_goliath": "achievement-82073",                                                    // 歌利亚
        "penalty": "achievement-82074",                                                              // 罚球
        "force_field_erosion": "achievement-82075",                                                  // 力场侵蚀
        "lizard_spock": "achievement-82076",                                                         // 「…还有蜥蜴和斯波克」
        "a_house_ill_founded": "achievement-82077",                                                  // 基础不牢，地动山摇！
        "none_stand_secure": "achievement-82078",                                                    // 基础再牢，也能撂倒！
        "back_with_the_wind": "achievement-82079",                                                   // 千风散尽还复来
        "core_meltdown": "achievement-82080",                                                        // 珠心熔毁
        "knockout": "achievement-82081",                                                             // 眩晕
        "till_debt_do_us_part": "achievement-82082",                                                 // 「…唯独死亡与债务不可避」
        "melting_away": "achievement-82083",                                                         // 「孤独地融化…」
        "and_you_call_yourself_one_of_the_four_winds": "achievement-82084",                          // 这也算四风守护？
        "touch_and_go": "achievement-82085",                                                         // 碰·一·碰
        "deflection": "achievement-82086",                                                           // 反弹！
        "you_can_have_those_back": "achievement-82087",                                              // 悉数奉还！
        "sternest_of_souls": "achievement-82088",                                                    // 我们之中最坚强的灵魂
        "a_single_nights_work": "achievement-82089",                                                 // 「…一日之寒」
        "knee_deep_snow": "achievement-82090",                                                       // 「冰冻三尺…」
        "geovishap_solarvishap_lunarvishap": "achievement-82091",                                    // …太阳岩龙蜥、月亮岩龙蜥
        "geo_elemental_reaction": "achievement-82092",                                               // 岩元素反应？
        "puppet_show_off": "achievement-82093",                                                      // 傀儡谣
        "totaled_totem": "achievement-82094",                                                        // 废图毁腾
        "did_my_hand_fall_from_my_wrist": "achievement-82095",                                       // 被命运诅咒的王
        "ill_skip_the_spa_thanks": "achievement-82096",                                              // 飞越水疗馆
        "its_quiet_too_quiet": "achievement-82097",                                                  // 完全静默
        "the_battle_of_narukami_island": "achievement-82098",                                        // 鸣神岛作战
        "the_finishing_touch-1": "achievement-82109",                                                // 画龙点睛
        "if_i_run_fast_enough": "achievement-82099",                                                 // 只要我跑得够快
        "in_this_solemn_matter_let_no_one_interfere": "achievement-82100",                           // 堂堂正正的决斗！
        "fine_ill_do_it_myself": "achievement-82101",                                                // …全靠我们自己
        "burned_yourself_did_you": "achievement-82102",                                              // 把自己烧着了吧？
        "smells_like_animal_spirit": "achievement-82103",                                            // Smells like Animal Spirit!
        "core_breakthrough": "achievement-82104",                                                    // 机元突破
        "could_all_uninvolved_machinery_please_leave_immediately": "achievement-82105",              // 无关机械请立即离场！
        "fight_fire_with_fire": "achievement-82106",                                                 // 遇火斩火
        "ride_the_lightning": "achievement-82107",                                                   // 遇雷切雷
        "i_hear_thunder": "achievement-82108",                                                       // 雷自东来
        "dry_clean": "achievement-82110",                                                            // A Kill without Water
        "bio_oceanic_weapon": "achievement-82111",                                                   // 海洋生物学者，欧拉！
        "love_and_non_communication": "achievement-82112",                                           // 无法传达的恋波
        "thunder_fall": "achievement-82113",                                                         // 雷音坠落
        "icy_rivers_crimson_witch": "achievement-82114",                                             // 红莲冰河与红莲魔女
        "salt_for_my_foes_and_water_for_me": "achievement-82115",                                    // 将盐送给敌人，将水留给自己
        "the_fraught_return": "achievement-82116",                                                   // 碍于归途艰险…
        "moment_of_destruction": "achievement-82117",                                                // 破灭之时
        "electric_escape": "achievement-82118",                                                      // 逃逸电子
        "radio_silence": "achievement-82119",                                                        // 无线电静默
        "swimming_prohibited": "achievement-82120",                                                  // 禁止游泳
        "inugamis_end": "achievement-82121",                                                         // 犬神家的末路
        "hard_landing": "achievement-82122",                                                         // 硬着陆
        "impeccable_judgment": "achievement-82123",                                                  // 正法眼藏
        "beware_of_angry_dog": "achievement-82124",                                                  // 猛犬注意
        "basically_harmless": "achievement-82125",                                                   // 基本上无害
        "death_proof": "achievement-82126",                                                          // 不坏之金刚
        "overflowing_light": "achievement-82127",                                                    // 光之流溢
        "ouroboros": "achievement-82128",                                                            // 自噬之蛇
        "han_always_shoots_first": "achievement-82129",                                              // 「汉总是先开枪…」
        "opportunistic_gain": "achievement-82130",                                                   // 渔人之利
        "get_over_here": "achievement-82131",                                                        // 「给我下来！」
        "when_autumn_and_dew_meet": "achievement-82132",                                             // 金风玉露一相逢
        "three_strikes": "achievement-82133",                                                        // …三而竭？
        "the_mad_flower_at_the_end_of_the_road": "achievement-82134",                                // 末路狂花
        "i_cant_take_it_anymore": "achievement-82135",                                               // 彼竭我盈故克之
        "the_smell_of_grilled_mushrooms_in_the_morning": "achievement-82136",                        // 清晨的焦枯蕈兽的气味
        "dragonslayer": "achievement-82137",                                                         // 龙兽射落之日
        "victory_is_a_mindset": "achievement-82138",                                                 // 头盖骨胜负
        "resistance_is_futile": "achievement-82139",                                                 // 抗性，有用吗？
        "system_shock": "achievement-82140",                                                         // 电子脑硬化症
        "daisy_daisy": "achievement-82141",                                                          // 黛西，黛西
        "stop_it_mr_robot": "achievement-82142",                                                     // 遗迹先生，别再冲了——！
        "nanomachines_son": "achievement-82143",                                                     // 那诺曼辛，孩子！
        "establishing_a_beachhead": "achievement-82144",                                             // 展开攻性防壁
        "the_invisible_hand": "achievement-82145",                                                   // 看不见的手
        "grassy_blasty_sparks_n_splash-0": "achievement-82146",                                      // 草草炸弹，轰轰火花
        "grassy_blasty_sparks_n_splash-1": "achievement-82147",                                      // 草草炸弹，轰轰火花
        "grassy_blasty_sparks_n_splash-2": "achievement-82148",                                      // 草草炸弹，轰轰火花
        "hyperblooming_circus-0": "achievement-82149",                                               // 超绽放马戏
        "hyperblooming_circus-1": "achievement-82150",                                               // 超绽放马戏
        "hyperblooming_circus-2": "achievement-82151",                                               // 超绽放马戏
        "the_marvelous_uses_of_nitrogen_fixation": "achievement-82155",                              // 神奇的固氮作用
        "records_of_the_fall": "achievement-82156",                                                  // 落草之谈
        "it_all_comes_tumbling_down": "achievement-82157",                                           // 落落磊磊
        "causality_of_birth_and_extinction": "achievement-82158",                                    // 生灭去来
        "active_camouflage": "achievement-82159",                                                    // 热光学迷彩
        "he_who_controls_the_spice": "achievement-82160",                                            // 控制了香料的人…
        "refusal_of_thorns": "achievement-82161",                                                    // 「拒绝的刺」
        "back_for_more": "achievement-82162",                                                        // 食髓知味
        "like_hopscotch": "achievement-82163",                                                       // 像是跳房子？
        "its_payback_time": "achievement-82164",                                                     // …攻彼之盾
        "now_thats_what_you_call_the_four_winds": "achievement-82165",                               // 这才叫四风守护！
        "despite_the_barrier_between_us": "achievement-82166",                                       // 即便存在隔阂…
        "proof_by_exhaustion": "achievement-82167",                                                  // 穷举法则
        "when_you_say_nothing_at_all": "achievement-82168",                                          // 此时无声胜有声
        "like_the_suns_passage": "achievement-82169",                                                // 像太阳一般通过
        "the_white_path_between_two_rivers": "achievement-82175",                                    // 二河白道之卷
        "cell_splinter": "achievement-82176",                                                        // 单元格碎片
        "too_hot_to_handle": "achievement-82177",                                                    // 热腾腾！
        "funerary_storm": "achievement-82178",                                                       // 送葬的风暴
        "icebound_oath": "achievement-82180",                                                        // 坚冰的赌咒
        "the_king_is_dead_long_live_the_king": "achievement-82179",                                  // 吾王崩御，吾王万岁！
        "the_distance_of_the_moon": "achievement-82181",                                             // 月亮的距离
        "gravity_front": "achievement-82182",                                                        // 重力阵线
        "shackle_me_that_i_might_willingly_be_destroyed": "achievement-82183",                       // 给我套上枷锁，让我甘心毁灭
        "crabs_for_the_crab_throne": "achievement-82184",                                            // 鲜蟹献于鲜蟹王座
        "collezione_di_sabbia": "achievement-82185",                                                 // 砂砾收藏家
        "fulgura_frango": "achievement-82186",                                                       // 我击碎雷霆
        "many_as_one": "achievement-82187",                                                          // 我们是万众一体
        "the_hitchhikers_guide_to_the_galaxy": "achievement-82188",                                  // 银河搭便车指南
        "a_pulse_of_ice_and_wind": "achievement-82189",                                              // 冰与风的鼓动
        "beware_of_remurians": "achievement-82190",                                                  // 「我警惕雷穆利亚人…」
        "the_same_mistakes": "achievement-82191",                                                    // 同样的错误
        "after_the_feast": "achievement-82192",                                                      // 盛宴之后
        "theater_fire_drill": "achievement-82193",                                                   // 剧场消防演练
        "unmanifested_sealing_hex": "achievement-82194",                                             // 未兆的封印咒缚
        "three_days_and_nights_in_the_belly_of_the_great_fish": "achievement-82195",                 // 鲸腹中的三日夜
        "feng_shui_assassination": "achievement-82196",                                              // 「吉位！」
        "if_youre_thirsty_for_blood": "achievement-82197",                                           // 若你渴盼鲜血…
        "brighter_than_white": "achievement-82199",                                                  // 白之契约者
        "opening_night-0": "achievement-82210",                                                      // 首演之夜
        "opening_night-1": "achievement-82211",                                                      // 首演之夜
        "opening_night-2": "achievement-82212",                                                      // 首演之夜
        "revue_synchronicity": "achievement-82203",                                                  // 协演的歌舞剧
        "fates_unpredictable_favor": "achievement-82204",                                            // 无法预测的命运馈赠
        "reliable_narrator": "achievement-82205",                                                    // 可靠的叙事者
        "more_than_pearls_and_gold-0": "achievement-82206",                                          // 比珠宝还珍贵
        "more_than_pearls_and_gold-1": "achievement-82207",                                          // 比珠宝还珍贵
        "more_than_pearls_and_gold-2": "achievement-82208",                                          // 比珠宝还珍贵
        "the_uses_of_enchantment": "achievement-82209",                                              // 魔法的用途
        "dream_through_the_canvas-0": "achievement-82213",                                           // 画中之梦
        "dream_through_the_canvas-1": "achievement-82214",                                           // 画中之梦
        "dream_through_the_canvas-2": "achievement-82215",                                           // 画中之梦
        "the_master_masterpiece": "achievement-82216",                                               // 至高的杰作
        "when_the_stars_shine-0": "achievement-82217",                                               // 星光闪耀时
        "when_the_stars_shine-1": "achievement-82218",                                               // 星光闪耀时
        "when_the_stars_shine-2": "achievement-82219",                                               // 星光闪耀时
        "polychrome_tri_stars-0": "achievement-82220",                                               // 「异色三连星」
        "polychrome_tri_stars-1": "achievement-82221",                                               // 「异色三连星」
        "polychrome_tri_stars-2": "achievement-82222",                                               // 「异色三连星」
        "cocijo-0": "achievement-82223",                                                             // 「科西霍」
        "cocijo-1": "achievement-82224",                                                             // 「科西霍」
        "cocijo-2": "achievement-82225",                                                             // 「科西霍」
        "sappho_amidst_the_waves-0": "achievement-82226",                                            // 「海浪中的莎孚」
        "sappho_amidst_the_waves-1": "achievement-82227",                                            // 「海浪中的莎孚」
        "sappho_amidst_the_waves-2": "achievement-82228",                                            // 「海浪中的莎孚」
        "balachko-0": "achievement-82229",                                                           // 「巴拉奇科」
        "balachko-1": "achievement-82230",                                                           // 「巴拉奇科」
        "balachko-2": "achievement-82231",                                                           // 「巴拉奇科」
        "cihuacoatl_of_chimeric_bone-0": "achievement-82232",                                        // 「嵌合神骨的蛇姬」
        "cihuacoatl_of_chimeric_bone-1": "achievement-82233",                                        // 「嵌合神骨的蛇姬」
        "cihuacoatl_of_chimeric_bone-2": "achievement-82234",                                        // 「嵌合神骨的蛇姬」
        "he_never_dies-0": "achievement-82235",                                                      // 「不死」
        "he_never_dies-1": "achievement-82236",                                                      // 「不死」
        "he_never_dies-2": "achievement-82237",                                                      // 「不死」
        "tlatzacuilotl-0": "achievement-82238",                                                      // 「特拉扎库伊洛特尔」
        "tlatzacuilotl-1": "achievement-82239",                                                      // 「特拉扎库伊洛特尔」
        "tlatzacuilotl-2": "achievement-82240",                                                      // 「特拉扎库伊洛特尔」
        "ichcahuipillis_aegis-0": "achievement-82241",                                               // 「依奇卡胡伊皮利的庇护」
        "ichcahuipillis_aegis-1": "achievement-82242",                                               // 「依奇卡胡伊皮利的庇护」
        "ichcahuipillis_aegis-2": "achievement-82243",                                               // 「依奇卡胡伊皮利的庇护」
        "chimallis_shade-0": "achievement-82244",                                                    // 「切玛利的遮荫」
        "chimallis_shade-1": "achievement-82245",                                                    // 「切玛利的遮荫」
        "chimallis_shade-2": "achievement-82246",                                                    // 「切玛利的遮荫」
        "atlatls_blessing-0": "achievement-82247",                                                   // 「阿特拉托的佑助」
        "atlatls_blessing-1": "achievement-82248",                                                   // 「阿特拉托的佑助」
        "atlatls_blessing-2": "achievement-82249",                                                   // 「阿特拉托的佑助」
        "saurian_hunting_black_arrow": "achievement-82250",                                          // 猎龙的黑箭…
        "et_tu_dinobrute": "achievement-82251",                                                      // 你也是迪诺巴鲁托？
        "has_the_moon_come_up": "achievement-82252",                                                 // 月亮还没有出来
        "armor_piercing_elemental_shell": "achievement-82253",                                       // 元素穿甲弹
        "bronzelock-0": "achievement-82254",                                                         // 「铜锁」
        "bronzelock-1": "achievement-82255",                                                         // 「铜锁」
        "bronzelock-2": "achievement-82256",                                                         // 「铜锁」
        "rilai-0": "achievement-82257",                                                              // 「莉莱」
        "rilai-1": "achievement-82258",                                                              // 「莉莱」
        "rilai-2": "achievement-82259",                                                              // 「莉莱」
        "spirit_of_the_fallen_dawnstar-0": "achievement-82260",                                      // 「陨落的晨星之灵」
        "spirit_of_the_fallen_dawnstar-1": "achievement-82261",                                      // 「陨落的晨星之灵」
        "spirit_of_the_fallen_dawnstar-2": "achievement-82262",                                      // 「陨落的晨星之灵」
        "potapos_solidarity-0": "achievement-82263",                                                 // 「波塔波的声援」
        "potapos_solidarity-1": "achievement-82264",                                                 // 「波塔波的声援」
        "potapos_solidarity-2": "achievement-82265",                                                 // 「波塔波的声援」
        "tupayos_aid-0": "achievement-82266",                                                        // 「图帕尧的协辅」
        "tupayos_aid-1": "achievement-82267",                                                        // 「图帕尧的协辅」
        "tupayos_aid-2": "achievement-82268",                                                        // 「图帕尧的协辅」
        "ironbeard-0": "achievement-82269",                                                          // 「铁须」
        "ironbeard-1": "achievement-82270",                                                          // 「铁须」
        "ironbeard-2": "achievement-82271",                                                          // 「铁须」
        "the_bomber_will_not_always_get_through": "achievement-82272",                               // 「空中攻击并不总能成功」
        "deep_fried_ice_cream": "achievement-82273",                                                 // 油炸冰淇淋…？
        "this_flamegranate_isnt_just_for_show": "achievement-82274",                                 // 「火榴果可不只是好看而已！」
        "it_is_too_late_for_you_inorganics": "achievement-82275",                                    // 「为时已晚，机械体！」
        "specially_shaped_saurian": "achievement-82276",                                             // 殊形之龙…
        "good_thing_im_a_cut_above": "achievement-82277",                                            // 还好我技高一筹
        "die_or_go_parry_ii": "achievement-82278",                                                   // 背水的逆转诗
        "the_peak-0": "achievement-82279",                                                           // 「尖峰」
        "the_peak-1": "achievement-82280",                                                           // 「尖峰」
        "the_peak-2": "achievement-82281",                                                           // 「尖峰」
        "battlegoat_and_ironclaw-0": "achievement-82282",                                            // 「战羊」与「铁爪」
        "battlegoat_and_ironclaw-1": "achievement-82283",                                            // 「战羊」与「铁爪」
        "battlegoat_and_ironclaw-2": "achievement-82284",                                            // 「战羊」与「铁爪」
        "infinitesimal-0": "achievement-82285",                                                      // 「微末」
        "infinitesimal-1": "achievement-82286",                                                      // 「微末」
        "infinitesimal-2": "achievement-82287",                                                      // 「微末」
        "reji-0": "achievement-82288",                                                               // 「雷吉」
        "reji-1": "achievement-82289",                                                               // 「雷吉」
        "reji-2": "achievement-82290",                                                               // 「雷吉」
        "tupus_lushness-0": "achievement-82291",                                                     // 「图普的繁茂」
        "tupus_lushness-1": "achievement-82292",                                                     // 「图普的繁茂」
        "tupus_lushness-2": "achievement-82293",                                                     // 「图普的繁茂」
        "press_the_self_destruct_button": "achievement-82294",                                       // 按下自爆按钮！
        "emergency_brakes_teteocan_style": "achievement-82295",                                      // 当那突角龙杀到
        "deep_blue": "achievement-82296",                                                            // 「深蓝」
        "frozen_flow": "achievement-82297",                                                          // 液流冰结
        "arsenal_duck_hunt": "achievement-82298",                                                    // 武库巨鸭的坠落
        "radiant_cocoon": "achievement-82299",                                                       // 蕴光之茧
        "the_silent_command": "achievement-82300",                                                   // 无声指令
        "mine_now_friend": "achievement-82301",                                                      // 「现在是我的了！」
        "stranded_constellation": "achievement-82302",                                               // 搁浅的星座
        "drzislavs_moving_castle": "achievement-82303",                                              // 德兹斯拉沃的移动城堡
        "as_it_should_have_been": "achievement-82304",                                               // 事情本应如此发展
        "do_not_put_a_god_to_the_test": "achievement-82305",                                         // 神明，不可以试探
        "we_call_this_efficiency": "achievement-82306",                                              // 「我们称之为高效」
        "moonwalker": "achievement-82307",                                                           // 「月球漫步」
        "no_element_left_behind": "achievement-82308",                                               // 绝不意气用事
        "dont_break_the_wall": "achievement-82309",                                                  // 「不要打破那面墙」
        "hold_hold_now": "achievement-82310",                                                        // 等一下…就是现在！
        "winged_lion_down": "achievement-82311",                                                     // 「骏狮坠落」
        "passion_ablaze": "achievement-82312",                                                       // 「热情如火」
        "while_the_drink_is_still_warm": "achievement-82313",                                        // 其饮尚温…
        "the_end_of_the_beginning": "achievement-84000",                                             // 漫长旅途的开端
        "the_outlander_who_caught_the_wind": "achievement-84001",                                    // 捕风的异乡人
        "for_a_tomorrow_without_tears": "achievement-84002",                                         // 为了没有眼泪的明天
        "song_of_the_dragon_and_freedom": "achievement-84003",                                       // 巨龙与自由之歌
        "let_the_wind_lead-1": "achievement-84004",                                                  // 听凭风引
        "or_a_new_storm": "achievement-84005",                                                       // …还是新的风暴呢？
        "knighthood_excellence": "achievement-84006",                                                // 骑士精神
        "knights_and_their_knotty_issues": "achievement-84007",                                      // 骑士团的诸多麻烦
        "winds_change_their_course": "achievement-84008",                                            // 风向是会转变的
        "of_the_land_amidst_monoliths": "achievement-84009",                                         // 浮世浮生千岩间
        "farewell_archaic_lord": "achievement-84010",                                                // 辞行久远之躯
        "outlandish_behavior": "achievement-84011",                                                  // 异乡异客
        "silly_billy_churlish_ghoul": "achievement-84012",                                           // …五丘丘怎么了？
        "that_smells_divine": "achievement-84013",                                                   // 春香窑的「副业」
        "its_bigger_on_the_inside": "achievement-84014",                                             // 派蒙都进不去吧？
        "ticked_tacked_and_towed": "achievement-84015",                                              // 「勇敢的冒险者啊…」
        "respecting_cultural_heritage": "achievement-84016",                                         // 文物保护
        "the_long_goodbye": "achievement-84017",                                                     // 漫长的送别
        "icing_on_the_slime": "achievement-84018",                                                   // 史莱姆，糖适量
        "skys_the_limit": "achievement-84019",                                                       // 一步登天
        "lily_loves_music": "achievement-84020",                                                     // 爱乐之花
        "ill_let_you_off_this_time": "achievement-84021",                                            // 审判之时…还没到
        "derailed": "achievement-84022",                                                             // 轨道抛掷
        "final_farewell": "achievement-84023",                                                       // 终有一别
        "a_new_star_approaches": "achievement-84024",                                                // 迫近的客星
        "odomu": "achievement-84501",                                                                // …Odomu？
        "yo_dala": "achievement-84502",                                                              // Yo dala？
        "perfectionist": "achievement-84503",                                                        // 追求极致
        "telling_it_how_it_is": "achievement-84504",                                                 // 有一说一
        "geo_archon_anecdotes": "achievement-84505",                                                 // 帝君故事
        "friends_travelers_lend_me_your_ears": "achievement-84506",                                  // 旅者且留步…
        "once_upon_a_time": "achievement-84507",                                                     // 且听我一言。
        "pirates_argh": "achievement-84508",                                                         // 哎呀！海盗！
        "a_nourishing_friendship": "achievement-84509",                                              // 厨子与渔夫
        "love_is_all_around": "achievement-84510",                                                   // 「知天命…」
        "for_the_love_of_godwin": "achievement-84512",                                               // 过量的思念
        "level_up": "achievement-84513",                                                             // 更上一层楼
        "beginners_luck": "achievement-84514",                                                       // 时也运也
        "taking_responsibility_for_your_actions": "achievement-84515",                               // 略表歉意
        "making_do": "achievement-84516",                                                            // 凑合…也能用
        "dear_daddy": "achievement-84518",                                                           // 「您好，亲爱的爸爸…」
        "marvelous_medicine": "achievement-84519",                                                   // 妙手怪医
        "in_the_name_of_favonius": "achievement-84520",                                              // 西风佑我
        "scholarly_pretensions": "achievement-84522",                                                // 学者与「学者」
        "poet_vs_paycheck": "achievement-84523",                                                     // 梦想与工作，诗与面包
        "alls_well_that_ends_well": "achievement-84524",                                             // 故人久未归
        "this_novel_is_amazing": "achievement-84525",                                                // 这本小说真厉害！
        "open_to_interpretation": "achievement-84526",                                               // 「…而尽人事。」
        "get_your_own_emergency_food": "achievement-84527",                                          // 这不是应急食品
        "hidden_in_plain_sight": "achievement-84528",                                                // 瞳孔中的伪装者
        "is_there_but_one_truth": "achievement-84529",                                               // 真相只有一个…？
        "liyue_ichiban": "achievement-84530",                                                        // 璃月一番
        "boom_shaka_laka_more_boom_shaka_laka": "achievement-84531",                                 // 噼咔，为什么又是噼咔
        "meal_for_two": "achievement-84532",                                                         // 双人餐行
        "a_question_of_diet": "achievement-84533",                                                   // 饮食问题
        "samurice": "achievement-84534",                                                             // 武士饭
        "sorry_for_the_trouble": "achievement-84535",                                                // 「给您添蘑菇了！」
        "samurai_gourmet": "achievement-84536",                                                      // 饮食武士
        "hello_anyone_in_here": "achievement-84537",                                                 // 喂——有人吗？
        "editorial_opinion": "achievement-84538",                                                    // 编辑部的一己之见
        "you_should_start_a_doushin_dojo": "achievement-84539",                                      // 同心训练家？
        "guess_who": "achievement-84540",                                                            // 猜猜我是谁？
        "well_at_least_it_ended": "achievement-84541",                                               // 至少有了个结局
        "her_and_her_cat": "achievement-84542",                                                      // 她和她的猫
        "aha_whats_on_the_hook": "achievement-84543",                                                // 啊哈…什么上钩了？
        "kalimis_fungus": "achievement-84544",                                                       // 卡里米之蕈兽
        "when_wealth_comes_a_knockin": "achievement-84545",                                          // 当财运来敲门
        "catch_me_ow_if_you_can": "achievement-84546",                                               // 捉猫记
        "principia_arithmetica": "achievement-84547",                                                // 推分算数原理
        "its_my_job": "achievement-84548",                                                           // 「为了工作。」
        "relaxation_therapy": "achievement-84549",                                                   // 放松疗法
        "up_by_the_roots": "achievement-84550",                                                      // 斩花除根
        "date_of_departure": "achievement-84551",                                                    // 出港日
        "dont_blame_the_mora": "achievement-84552",                                                  // 摩拉无罪
        "the_sky_is_vast_the_earth": "achievement-84553",                                            // 天有多高，地有多…
        "answer_time": "achievement-84554",                                                          // 结题时刻
        "the_random_circumstances_of_a_roses_blooming": "achievement-84555",                         // 蔷薇绽放的若干条件
        "where_have_you_gone_my_dream": "achievement-84556",                                         // 梦想，梦想！你们去了哪里？
        "non_obligatory_request": "achievement-84557",                                               // 非必要需求
        "the_ship_has_it": "achievement-84558",                                                      // 船说了算
        "whats_the_matter": "achievement-84559",                                                     // 问题何在？
        "scholarly_in_sumeru": "achievement-84560",                                                  // 须弥博学者
        "one_step_too_far": "achievement-84561",                                                     // 一步之遥
        "doctors_handwriting": "achievement-84562",                                                  // 医用笔迹
        "a_lingering_fragrance": "achievement-84563",                                                // 手有余香
        "swordseeker": "achievement-84564",                                                          // 四方求剑
        "to_walk_the_horizon": "achievement-84565",                                                  // 行万里路…？
        "office_on_the_avenue": "achievement-84566",                                                 // 大街上的办公室
        "not_your_average_joe": "achievement-84567",                                                 // 优选风味
        "aesthetic_critique": "achievement-84568",                                                   // 审美力批判
        "second_childhood": "achievement-84569",                                                     // 在童年
        "a_sudden_squall": "achievement-84570",                                                      // 一场风波
        "new_inspiration_new_products": "achievement-84571",                                         // 新灵感！新产品！
        "who_tells_you_the_truth": "achievement-84572",                                              // 谁来说出真相？
        "the_conformist": "achievement-84573",                                                       // 同流者
        "in_those_ruins_of_dreams": "achievement-84574",                                             // 在那梦中之墟…
        "saurians_cradle": "achievement-84575",                                                      // 龙的摇篮
        "natlan_academic": "achievement-84576",                                                      // 纳塔博学者
        "hora_come_here": "achievement-84578",                                                       // 「霍莱，过来——」
        "music_never_dies": "achievement-84579",                                                     // 音乐不灭！
        "victory_from_the_flying_leaves": "achievement-84580",                                       // 飞叶捎来的胜利
        "the_packages_returned": "achievement-84581",                                                // 原信奉还
        "inspiration_walk": "achievement-84582",                                                     // 妙手采风
        "citius_altius_fortius": "achievement-84583",                                                // 更高，更快，更强！
        "the_soaring_black_snow_swan": "achievement-84584",                                          // 翔舞翱天的黑雪鹄
        "nothing_to_lose_but_time": "achievement-85000",                                             // 除了时间，什么也没丢
        "interview_with_a_bygone_god": "achievement-85001",                                          // 与一位往昔神灵的谈话
        "crouching_dragon_hidden_chi": "achievement-85002",                                          // 卧龙藏螭
        "scourge_of_the_battlefield": "achievement-85003",                                           // 战祸不息
        "shadow_over_luhua_pool": "achievement-85004",                                               // 渌华池之影
        "ready_player_zero": "achievement-85005",                                                    // 零号玩家
        "trees_should_blend_their_roots_and_shade_for_that_is_where_the_home_is_made": "achievement-85006", // 盘木森森，荫蔽家庭
        "gears_of_destiny": "achievement-84025",                                                     // 命运初动
        "the_bandit_the_lunatic_and_the_pitch_black_enigma": "achievement-84029",                    // 贼寇、狂人与漆黑之谜
        "where_fate_comes_to_a_crossroads": "achievement-84030",                                     // 命运交叉的废都
        "sneering_at_the_power_of_the_gods": "achievement-84031",                                    // 将诸神的力量付之一笑
        "silence_you_raving_lunatic": "achievement-84032",                                           // 狂言破碎之时
        "we_will_be_reunited": "achievement-84033",                                                  // 我们终将重逢
        "the_gathering_storm": "achievement-84034",                                                  // 雷电将至
        "ready_fight": "achievement-84035",                                                          // 开战！
        "autumn_winds_scarlet_leaves": "achievement-84036",                                          // 振袖秋风问红叶
        "through_the_storm": "achievement-84037",                                                    // 朝着雷霆骤雨
        "hiiragi_sanjuuro": "achievement-84038",                                                     // 柊三十郎
        "the_aspirations_of_all": "achievement-84039",                                               // 所有人的愿望之诗
        "the_princess_behind_the_curtain": "achievement-84040",                                      // 屏风后的白鹭公主
        "omamori_justice_number_one": "achievement-84041",                                           // 御守、仁义、天下一
        "jailhouse_fiesta": "achievement-84042",                                                     // 牢屋敷花火祭
        "to_brave_the_lightnings_glow": "achievement-84043",                                         // 直面雷光
        "revolutionary_outlander": "achievement-84044",                                              // 异人一揆
        "the_immovable_god_and_the_eternal_euthymia": "achievement-84045",                           // 不动鸣神，恒常乐土
        "stillness_the_sublimation_of_shadow": "achievement-84046",                                  // 无念无想，泡影断灭
        "swordfish_ii": "achievement-84047",                                                         // SWORDFISH Ⅱ
        "though_their_wishes_be_like_morning_dew": "achievement-84048",                              // 虽是露水般的愿望…
        "fantabulous_firework_fiesta": "achievement-84049",                                          // 特大号花火祭
        "duel_before_the_throne": "achievement-84050",                                               // 御前生死斗
        "their_wishes": "achievement-84051",                                                         // 「他们」的愿望…
        "omnipresence_over_mortals": "achievement-84052",                                            // 千手百眼，天下人间
        "all_is_well": "achievement-84053",                                                          // 「诸事平安」
        "annas_adventures": "achievement-84054",                                                     // 安娜冒险记
        "prelude_to_the_journey": "achievement-84055",                                               // 远大前程
        "rise_of_the_jade_chamber": "achievement-84056",                                             // 群玉临空
        "majesty_of_the_deep": "achievement-84057",                                                  // 沧海生威
        "a_former_dream": "achievement-84058",                                                       // 前尘一梦
        "the_crane_returns_on_the_wind": "achievement-84059",                                        // 风起鹤归
        "when_one_gazes_into_the_abyss": "achievement-84060",                                        // 窥伺「深渊」时…
        "the_beautiful_and_damned": "achievement-84061",                                             // 美丽的与被诅咒的
        "the_will_to_live_and_the_depths_of_lamentation": "achievement-84062",                       // 生命意志与痛苦深渊
        "may_glory_go_with_you": "achievement-84063",                                                // 愿荣光同在
        "no_way_home": "achievement-84064",                                                          // 蹈刃不旋
        "layers_of_fear": "achievement-84065",                                                       // 层层惊骇
        "of_heart_and_soul": "achievement-84066",                                                    // 以魂证心
        "voice_of_akasha": "achievement-84067",                                                      // 阿卡西之声
        "the_merchant_and_the_gate_of_knowledge": "achievement-84068",                               // 商人与知识之门
        "the_house_of_canned_time": "achievement-84069",                                             // 罐装时光屋
        "through_mists_of_smoke_and_forests_dark": "achievement-84070",                              // 穿越烟帷与暗林
        "the_flavor_of_deja_vu": "achievement-84071",                                                // 负荷口味的既视感
        "even_paimon_wouldnt_eat_that": "achievement-84072",                                         // 派蒙都不吃！
        "all_dreams_must_end_with_an_awakening": "achievement-84073",                                // 是梦终将醒来
        "the_morn_a_thousand_roses_brings": "achievement-84074",                                     // 千朵玫瑰带来的黎明
        "the_soul_transposed": "achievement-84075",                                                  // 穿行躯壳之灵
        "triumph_of_the_imagination": "achievement-84076",                                           // 虚构的凯旋式
        "the_god_gazes_back": "achievement-84077",                                                   // 「神明」回以凝视
        "dreams_emptiness_deception": "achievement-84078",                                           // 迷梦与空幻与欺骗
        "desert_raider": "achievement-84079",                                                        // 沙海奇兵
        "when_the_dark_sun_passes": "achievement-84080",                                             // 残阳浩劫之后
        "king_deshret_and_the_three_magi": "achievement-84081",                                      // 赤土之王与三朝圣者
        "eremitis_ne_credite": "achievement-84082",                                                  // Eremitis ne credite
        "victory_road": "achievement-84083",                                                         // 胜利的方程式
        "the_longest_day": "achievement-84084",                                                      // 最长的一日
        "im_sorry_sir_but_youre_ineligible": "achievement-84085",                                    // …并非是适格者
        "akasha_pulses_the_kalpa_flame_rises": "achievement-84086",                                  // 虚空鼓动，劫火高扬
        "mystery_of_tatarasuna": "achievement-84087",                                                // 踏鞴之谜
        "echoes_of_history": "achievement-84088",                                                    // 历史的涟漪
        "parinama_fox_cat_bird_and_monster": "achievement-84089",                                    // 经变·狐猫鸟与怪
        "me_myself_but_not_i": "achievement-84090",                                                  // 如我是我非我相
        "inversion_of_genesis": "achievement-84091",                                                 // 倾落伽蓝
        "star_crossed_night": "achievement-84092",                                                   // 漫游星河之夜
        "the_sickness_unto_near_death": "achievement-84093",                                         // 尚未致死的疾病
        "the_far_side_of_fate": "achievement-84094",                                                 // 「命运」的彼岸
        "caribert": "achievement-84095",                                                             // 卡利贝尔
        "like_water_disappearing_into_water": "achievement-84096",                                   // 就像水消失在水中
        "a_detective_in_action": "achievement-84097",                                                // 行动派侦探出击
        "a_twist_of_great_magic": "achievement-84098",                                               // 逆转的大魔术
        "prelude_of_blancheur_and_noirceur": "achievement-84099",                                    // 白露与黑潮的序诗
        "lennek_en_folyoviz": "achievement-84300",                                                   // 我愿是急流
        "once_upon_a_time_in_fleuve_cendre": "achievement-84301",                                    // 灰河往事
        "tragedy_repeats_itself": "achievement-84302",                                               // 悲剧的复写
        "as_light_rain_falls_without_reason": "achievement-84303",                                   // 仿若无因飘落的轻雨
        "visitor_to_the_aquarium": "achievement-84304",                                              // 水族馆的来访者
        "a_vision_in_a_dream": "achievement-84305",                                                  // 梦寻幻景
        "fortress_corner_societys_rules": "achievement-84306",                                       // 角落社会的规则
        "to_the_stars_shining_in_the_depths": "achievement-84307",                                   // 向深水中的晨星
        "le_deluge": "achievement-84308",                                                            // 浪潮已至
        "the_secret_of_blue_water": "achievement-84309",                                             // 海底下的不可思议
        "out_of_the_aeons": "achievement-84310",                                                     // 万古的孑遗
        "cataclysms_quickening": "achievement-84311",                                                // 谕示胎动的终焉之刻
        "the_gulls_once_wept": "achievement-84312",                                                  // 群鸥曾呜咽
        "love_is_destructive": "achievement-84313",                                                  // Love is Destructive
        "the_stage_of_fate": "achievement-84314",                                                    // 命运的舞台
        "for_a_better_tomorrow": "achievement-84315",                                                // 为了美好的明天
        "masquerade_of_the_guilty": "achievement-84316",                                             // 罪人舞步旋
        "the_town_where_only_i_am_missing": "achievement-84317",                                     // 只有我消失的村落
        "long_awaited_moment": "achievement-84318",                                                  // 渴盼已久之时
        "the_proof_of_existence": "achievement-84319",                                               // 存在的证明
        "bedtime_story": "achievement-84320",                                                        // 睡前故事
        "land_of_saurians": "achievement-84321",                                                     // 龙的国度
        "where_all_glory_belongs": "achievement-84322",                                              // 一切荣光的归处
        "battlefield_of_ice_and_fire": "achievement-84323",                                          // 冰与火的战场
        "reunion": "achievement-84325",                                                              // 再相见
        "the_great_escape": "achievement-84324",                                                     // 逃出生天
        "black_stone_under_a_white_stone": "achievement-84326",                                      // 黑石湮落白石下
        "flowers_resplendent_on_the_sun_scorched_sojourn": "achievement-84327",                      // 荣花与炎日之途
        "ode_to_tumaini": "achievement-84328",                                                       // 「杜麦尼」的诗篇
        "the_general_in_his_labyrinth": "achievement-84329",                                         // 谜境中的将军
        "the_sacrifice_not_offered": "achievement-84330",                                            // 未奉献的牺牲
        "beyond_the_smoke_and_mirrors": "achievement-84331",                                         // 镜与谜烟的彼方
        "before_dawn_breaks": "achievement-84332",                                                   // 在夜明之前
        "the_victors_shall_burn_bright": "achievement-84333",                                        // 胜者重燃
        "the_rainbow_destined_to_burn": "achievement-84334",                                         // 命定将焚的虹光
        "a_small_step": "achievement-84335",                                                         // 小小的一步
        "all_fires_fuel_the_flame": "achievement-84336",                                             // 万火归一
        "moment_of_awakening": "achievement-84337",                                                  // 梦醒时分
        "unfinished_journey": "achievement-84338",                                                   // 羁旅未竟
        "the_war_to_end_war": "achievement-84339",                                                   // 终战之战
        "a_human_made_miracle": "achievement-84340",                                                 // 人创造的奇迹
        "incandescent_ode_of_resurrection": "achievement-84341",                                     // 炽烈的还魂诗
        "restless_as_a_child": "achievement-84342",                                                  // 如孩童的躁动般
        "walpurgis_game": "achievement-84343",                                                       // 瓦尔普吉斯的游戏
        "paralogism": "achievement-84344",                                                           // 悖理
        "before_the_dawn": "achievement-84345",                                                      // 未明之际
        "symphony_of_a_new_world": "achievement-84346",                                              // 新世界的交响
        "a_space_and_time_for_you": "achievement-84347",                                             // 你存在的时空
        "unimaginable_love": "achievement-84348",                                                    // 你所无法想象的爱
        "incomprehensible_fury": "achievement-84349",                                                // 你难以置信的愤怒
        "the_journey_home": "achievement-84350",                                                     // 归途
        "any_discounts_for_encounters_in_a_strange_land": "achievement-84351",                       // 异国相逢，优惠放送？
        "maidens_of_sonnet_and_song": "achievement-84352",                                           // 诗与歌的女儿们
        "the_maiden_beneath_the_moonlight": "achievement-84353",                                     // 月光下的少女
        "a_dance_of_snowy_tides_and_hoarfrost_groves": "achievement-84354",                          // 雪浪与苍林之舞
        "channels_are_king": "achievement-84355",                                                    // 「渠道」为王
        "every_lantern_casts_its_shadow": "achievement-84356",                                       // 灯也会有影子
        "sinners_descent": "achievement-84357",                                                      // 罪人降临
        "elegy_of_dust_and_lamplight": "achievement-84358",                                          // 尘与灯的挽歌
        "fire_suppression": "achievement-84359",                                                     // 火力压制
        "only_embers_remain": "achievement-84360",                                                   // 唯遗余烬
        "a_nation_that_doesnt_exist": "achievement-84361",                                           // 不存在的国土
        "moonless_night": "achievement-84362",                                                       // 无月之夜
        "game_of_blood_and_sand": "achievement-84363",                                               // 血与沙的游戏
        "before_the_moons_fell": "achievement-84364",                                                // 在月坠之前
        "an_elegy_for_faded_moonlight": "achievement-84365",                                         // 回望湮灭的月光
        "when_the_stone_is_lifted": "achievement-84370",                                             // 石头抬起时
        "like_an_illusory_dream": "achievement-84371",                                               // 如梦幻泡影
        "converging_paths": "achievement-84372",                                                     // 交汇的行迹
        "a_nocturne_of_the_far_north": "achievement-84373",                                          // 终北的夜行诗
        "an_important_day": "achievement-84366",                                                     // 重要的日子
        "a_traveler_on_a_winters_night": "achievement-84374",                                        // 如果在冬夜，一个旅人
        "moon_prayer_night": "achievement-84367",                                                    // 祈月之夜
        "the_wanderer_and_his_shadow": "achievement-84375",                                          // 漫游者和他的影子
        "between_the_eternal_and_the_ephemeral": "achievement-84368",                                // 在永远与须臾间
        "the_heretics_utopia": "achievement-84376",                                                  // 异端的「理想乡」
        "melting_moonlight_in_the_morning_mist": "achievement-84369",                                // 散于晨雾的月芒
        "moonlight_from_ages_long_past": "achievement-84377",                                        // 遥仰亘古的月色
        "when_the_new_moon_returns": "achievement-84378",                                            // 新月重临
        "sailing_toward_tomorrow": "achievement-84379",                                              // 向着未来启航
        "to_the_moon": "achievement-84380",                                                          // To the Moon
        "true_moon": "achievement-84381",                                                            // 真实之月
        "a_finality_for_the_anomalous": "achievement-84382",                                         // 留给异类的终末
        "upon_a_speck_in_the_eye_the_illusions_bloom": "achievement-84383",                          // 一翳在眼，空华乱坠
        "all_your_waves_and_breakers_have_swept_over_me": "achievement-84384",                       // 波浪洪涛，漫过我身
        "the_pen_uplifted_the_scrolls_dried": "achievement-84385",                                   // 笔已升起，卷轴已干
        "as_all_falls_to_emptiness": "achievement-84386",                                            // 身土坏空，五蕴识转
        "through_the_reed_fields_unto_aaru": "achievement-84387",                                    // 苇原行穿，一径阿如
        "to_conquer_the_depths_to_command_all_deceptions": "achievement-84388",                      // 能深巨海，能敌诡道
        "the_kalpa_flame_ravages_all": "achievement-84389",                                          // 劫火洞然，大千未坏
        "truth_amongst_the_pages_of_purana": "achievement-84390",                                    // 虚空劫灰往世书
        "blizzard_roaring_overture": "achievement-84391",                                            // 暴雪轰鸣的开幕
        "mystery_play_of_the_pale_star": "achievement-84392",                                        // 苍星的神秘剧
        "the_howling_gale": "achievement-84393",                                                     // 狂风呼啸
        "everwinter_without_mercy": "achievement-84394",                                             // 无神怜爱的雪国
        "waltz_of_love_or_regret": "achievement-84395",                                              // 爱或遗憾的圆舞
        "beyond_the_loop": "achievement-84396",                                                      // 闭环之外
        "the_three_deaths_of_fate": "achievement-84397",                                             // 「命运」的三种死亡
        "wraiths_nocturne": "achievement-84398",                                                     // 死魂灵的夜曲
        "the_deciding_factor": "achievement-84399",                                                  // 制胜的决定因素
        "the_seven": "achievement-84400",                                                            // 尘世七执政
        "what_is_born_must_perish": "achievement-84401",                                             // 生者必灭之理
        "white_night_like_a_dream_upon_waking": "achievement-84402",                                 // 白夜似梦初醒
        "nine_days_and_nine_nights_beneath_the_tree": "achievement-84403",                           // 树下的九日九夜
        "tea_for_four": "achievement-84404",                                                         // 四个人的茶会
        "and_with_the_end_destruction": "achievement-84405",                                         // 随尽末到来的毁灭
        "a_rekviem_for_the_underworld": "achievement-84406",                                         // 往冥府的安魂歌
        "dies_irae": "achievement-84407",                                                            // 震怒之日
        "the_reason_for_being_here": "achievement-84408",                                            // 存在于此的理由
        "hour_of_ruin": "achievement-84409",                                                         // 坏灭肇始之时
        "the_breeze_that_blows_toward_freedom": "achievement-84410",                                 // 吹向自由的流风
        "the_will_that_sustains_eternity": "achievement-84411",                                      // 维系永恒的意志
        "wisdom_has_no_answer": "achievement-84412",                                                 // 「智慧」没有答案
        "a_treasure_forged_by_victory": "achievement-84413",                                         // 胜利缔造的宝物
        "a_curse_not_born_of_love": "achievement-84414",                                             // 并非爱的诅咒
        "a_yesterday_sent_from_beyond": "achievement-84415",                                         // 寄自彼岸的昨日
        "fantastic_voyage_prologue": "achievement-84026",                                            // 美妙旅程：序
        "archaic_lord_of_lightning_and_blitz": "achievement-84100",                                  // 霹雳闪雷真君
        "the_power_of_luck": "achievement-84101",                                                    // 运气即实力！
        "evil_is_banished": "achievement-84104",                                                     // 诸邪退散
        "behold_mine_evil_espying_eye": "achievement-84028",                                         // 慧眼识妖！
        "red_hot_chili_popsicles": "achievement-84107",                                              // 辣椒英雄
        "a_line_that_may_be_crossed": "achievement-84102",                                           // 能跨越的边界线
        "an_idols_last_line_of_defense": "achievement-84108",                                        // 偶像的可靠防线
        "mondstadts_spiciest_surprise": "achievement-84105",                                         // 蒙德城的麻辣传说
        "a_maid_of_strength_and_virtue": "achievement-84103",                                        // 完美而坚强的女仆
        "for_i_am_duty_bound": "achievement-84106",                                                  // 「…因为羁绊。」
        "a_world_known_only_unto_roses": "achievement-84109",                                        // 只有玫瑰知道的世界
        "stress_relief": "achievement-84110",                                                        // 消除焦虑的最好办法
        "invulnerable_maid_knight": "achievement-84111",                                             // 女仆骑士不会受伤
        "mondstadts_note_taker_general": "achievement-84112",                                        // 蒙德做题王
        "diona_special_stirred_not_shaken": "achievement-84113",                                     // 迪奥娜特调，搅拌，不要摇
        "but_theres_a_catch": "achievement-84114",                                                   // 但是，代价是…
        "kitten_queen": "achievement-84115",                                                         // 猫咪殿下
        "everyones_happy": "achievement-84116",                                                      // 皆大欢喜
        "housekeeper_extraordinaire": "achievement-84117",                                           // 家政高手
        "from_the_sea_never_returning": "achievement-84118",                                         // 沧海不归客
        "taller_by_half": "achievement-84119",                                                       // 「高」人一等
        "mujina_class_ninja": "achievement-84120",                                                   // 貉级忍者
        "dish_effect_mobility_decreased": "achievement-84121",                                       // 料理效果：移动速度降低
        "general_of_watatsumi": "achievement-84125",                                                 // 海祇大将
        "changing_times": "achievement-84126",                                                       // 运势无常
        "to_tell_or_not_to_tell_that_is_the_question": "achievement-84127",                          // 说还是不说，这是个问题。
        "honorary_crux_member": "achievement-84122",                                                 // 南十字荣誉船员
        "wine_unburdens": "achievement-84123",                                                       // 洒下甘露三千担
        "guyun_buyers_club": "achievement-84124",                                                    // 孤云阁买家俱乐部
        "megrezs_companion_star": "achievement-84128",                                               // 天权伴星
        "youve_got_to_have_reserves": "achievement-84129",                                           // 有备才能无患
        "overprotectiveness": "achievement-84130",                                                   // 过当防卫
        "the_lingering_song": "achievement-84131",                                                   // 曲终人未散
        "may_this_moment_be_made_to_last": "achievement-84132",                                      // 愿此刻永恒
        "a_strict_master_trains_a_talented_pupil": "achievement-84133",                              // 严师出高徒
        "arataki_gang_chief_advisor": "achievement-84134",                                           // 荒泷派首席顾问
        "one_more_look": "achievement-84135",                                                        // 再看一眼！
        "upstairs": "achievement-84136",                                                             // 「楼上的区域…」
        "you_thought_we_were_for_real_eh": "achievement-84137",                                      // 你以为是本格吧？
        "an_ideal_detective_am_i": "achievement-84138",                                              // 吾乃完美真探！
        "sangonomiya_supplications": "achievement-84139",                                            // 珊瑚宫的祈祷
        "optimal_solution": "achievement-84140",                                                     // 最优解
        "to_you_in_a_hundred_years": "achievement-84141",                                            // 致一百年后的你
        "mechanics_from_beginner_to": "achievement-84142",                                           // 机关术：从入门到…？
        "the_name_is_layla": "achievement-84143",                                                    // 其名为「莱依拉」
        "shes_already_tense": "achievement-84144",                                                   // 她已经很紧张了
        "secret_of_seelie_and_the_star_lit_sky": "achievement-84145",                                // 仙灵与星空之秘
        "art_and_life": "achievement-84146",                                                         // 艺术与生活
        "school_days": "achievement-84147",                                                          // 学生时代
        "an_architects_romanticism": "achievement-84148",                                            // 建筑设计师的浪漫
        "make_merry": "achievement-84149",                                                           // 寻欢作乐
        "lucky_coin": "achievement-84150",                                                           // 幸运硬币
        "shh_listen": "achievement-84151",                                                           // 嘘…听！
        "indicators_of_fate": "achievement-84152",                                                   // 命运的示数
        "speedrun": "achievement-84153",                                                             // SPEEDRUN
        "decks_detectives": "achievement-84154",                                                     // DECKS & DETECTIVES
        "stories_along_the_way": "achievement-84155",                                                // 途中的见闻
        "you_came_you_saw_we_co_oped-0": "achievement-86001",                                        // 「来坦，来补，来输出」
        "you_came_you_saw_we_co_oped-1": "achievement-86002",                                        // 「来坦，来补，来输出」
        "you_came_you_saw_we_co_oped-2": "achievement-86003",                                        // 「来坦，来补，来输出」
        "i_came_i_saw_i_conquered-0": "achievement-86004",                                           // 「我来，我见，我征服」
        "i_came_i_saw_i_conquered-1": "achievement-86005",                                           // 「我来，我见，我征服」
        "i_came_i_saw_i_conquered-2": "achievement-86006",                                           // 「我来，我见，我征服」
        "thats_one_big_crystalfly-1": "achievement-86007",                                           // 「你家风晶蝶还蛮大的」
        "and_still_smiling": "achievement-86008",                                                    // 「…微笑就可以了。」
        "you_have_to_hit_the_pillars": "achievement-86009",                                          // 「原来那个柱子能打啊」
        "just_me_and_you_the_sky_so_blue_and_almost_getting_killed_by_a_cryo_regisvine": "achievement-86010", // 「急冻树、青空、南风」
        "this_is_fine": "achievement-86011",                                                         // 「This is fine」
        "a_fish_called_rhodeia": "achievement-86012",                                                // 一条名叫洛蒂娅的鱼
        "wolf_pact": "achievement-86013",                                                            // 狼族盟约
        "a_delusions_abilities_dont_decide_a_battles_outcome": "achievement-86021",                  // 邪眼的性能不是战力差距的决定因素
        "moving_mountains": "achievement-86015",                                                     // 「山动了」
        "blast_from_the_past": "achievement-86016",                                                  // 往日重现
        "put_on_ice": "achievement-86017",                                                           // 未来解冻计划
        "no_strings_attached_anymore": "achievement-86018",                                          // 一线断时…
        "operation_bonfire": "achievement-86019",                                                    // 篝火大作战
        "the_not_so_perpetual_mechanical_array": "achievement-86020",                                // 「机关阵列没有永恒」
        "our_hearts_as_one": "achievement-86022",                                                    // 心有灵犀一电通
        "water_basically": "achievement-86023",                                                      // 基本上都是水
        "dashing_through_the_snow_and_the_flames": "achievement-86024",                              // 越过冰霜与烈焰
        "the_whisperer_in_darkness": "achievement-86025",                                            // 暗夜呢喃
        "brave_the_lightnings_glow": "achievement-86026",                                            // 总有地上的生灵…
        "surpassing_the_ancients_wisdom": "achievement-86027",                                       // 超古代文明遗产
        "im_a_flexitarian": "achievement-86028",                                                     // 半素食主义
        "electric_shock_hazard": "achievement-86029",                                                // 谨防触电
        "end_of_the_eternal_return": "achievement-86030",                                            // 永劫回还的终末
        "ever_so_slightly_inferior": "achievement-86031",                                            // 略逊半筹
        "the_greenery_out_of_space": "achievement-86032",                                            // 奇境异草
        "dance_like_you_want_to_win": "achievement-86033",                                           // Dance Like You Want to Win!
        "desert_dwellers_rite_of_passage": "achievement-86034",                                      // 沙漠之民的成人礼
        "presumption_of_guilt": "achievement-86035",                                                 // 有罪推定
        "proof_of_the_reed_sea_conqueror": "achievement-86036",                                      // 苇海霸者之证
        "the_power_of_science_is_staggering": "achievement-86037",                                   // 科学的力量真伟大！
        "a_successful_hunt": "achievement-86038",                                                    // 一次成功的狩猎
        "do_you_believe_in_fields": "achievement-86039",                                             // 你相信「场力」吗？
        "pearl_diving": "achievement-86040",                                                         // 探海索珠
        "virtual_star_embryology": "achievement-86041",                                              // 虚造星光发生学
        "from_the_abysss_heart_i_stab_at_thee": "achievement-86042",                                 // 我自渊底刺向你
        "walking_on_water_and_striding_through_clouds": "achievement-86043",                         // 踏水穿云
        "sic_transit_gloria_mundi": "achievement-86044",                                             // 荣华易散
        "the_dark_side_of_the_balemoon": "achievement-86045",                                        // 另一侧的厄月
        "mountains_fall_apart": "achievement-86046",                                                 // 群山瓦解之日
        "sic_semper_tyrannis": "achievement-86047",                                                  // 「这便是暴君的结局」
        "instant_build_off": "achievement-86048",                                                    // 快速建造：关闭
        "once_again_i_have_cut_a_worthless": "achievement-86057",                                    // 又斩了无趣的…
        "shamans_final_trial": "achievement-86058",                                                  // 巫士的最终试炼
        "hic_fuerunt_dracones": "achievement-86051",                                                 // 「此处曾有龙」
        "morning_yet_on_creation_day": "achievement-86052",                                          // 创造日前的黎明
        "disunified_field_theory_of_the_secret_source": "achievement-86053",                         // 非统一秘源世界论
        "royal_fork": "achievement-86054",                                                           // 皇家捉双
        "into_the_breach": "achievement-86055",                                                      // 拳力以赴！
        "golden_autumn": "achievement-86056",                                                        // 最后的黄金之秋
        "tundra_restorer": "achievement-86059",                                                      // 冻原的修复师
        "then_ill_see_you_in_the_shadow_realm": "achievement-86062",                                 // 我们影域里见
        "veteran_shadowdiver": "achievement-86063",                                                  // 「影域老司机」
        "ace_of_survival": "achievement-86066",                                                      // 绝境的击坠王
        "tundra_gunsmith_i": "achievement-86067",                                                    // 冻原的枪匠·其一
        "tundra_gunsmith_ii": "achievement-86068",                                                   // 冻原的枪匠·其二
        "tundra_gunsmith_iii": "achievement-86069",                                                  // 冻原的枪匠·其三
        "tachanka": "achievement-86071",                                                             // 搭枪卡
        "its_high_n": "achievement-86072",                                                           // 午时已…
        "say_hello_to_my_little_friends": "achievement-86073",                                       // 跟我的伙计们打个招呼吧！
        "aiming_while_sliding_is_pure_fantasy": "achievement-86074",                                 // 滑铲瞄准根本就是天方夜谭
        "for_we_are_bound_by_the_sacred_light_spear": "achievement-86075",                           // 链接着所有人的神圣光矛
        "the_martial_art_of_grenade_launching": "achievement-86076",                                 // 百般武艺，此乃榴弹发射器！
        "warning_lightning_disaster_created": "achievement-86077",                                   // 警告，闪电灾厄正在生成…
        "500_grams_of_love": "achievement-86078",                                                    // 500克的爱
        "the_fall_of_being": "achievement-86079",                                                    // 此在的沉沦
        "twenty_six_penetration": "achievement-86080",                                               // 二十六，击穿了
        "then_dont_say_it": "achievement-86081",                                                     // 你不当讲！
        "refuse_falsehood_reveal_the_truth": "achievement-86082",                                    // 破邪显正
        "what_did_you_even_protect": "achievement-86083",                                            // 你都守护了什么
        "if_i_whet_my_glittering_sword": "achievement-86084",                                        // 「我若磨我闪亮的刀…」
        "independent_ignorance": "achievement-86085",                                                // 独生无明
        "immortality_severed": "achievement-86086",                                                  // 不灭已斩
        "endless_vitality": "achievement-86087",                                                     // 生生有息
        "continental_explorer_snow_blanketed_nation_ii": "achievement-86092",                        // 大地勘探·朔雪覆降之国·其二
        "across_the_icebound_snowscape_ii": "achievement-86093",                                     // 凌越冰封的雪境·其二
        "sanctuary_pilgrim_snow_blanketed_nation_ii": "achievement-86094",                           // 圣龛巡礼·朔雪覆降之国·其二
        "bounty_of_the_shadow_realm_snow_blanketed_nation_ii": "achievement-86095",                  // 影域馈赐·朔雪覆降之国·其二
        "the_tundra_will_guide_you_home_ii-0": "achievement-86096",                                  // 霜原引路人·其二
        "the_tundra_will_guide_you_home_ii-1": "achievement-86097",                                  // 霜原引路人·其二
        "the_tundra_will_guide_you_home_ii-2": "achievement-86098",                                  // 霜原引路人·其二
        "glacial_treasure_hunter_ii-0": "achievement-86099",                                         // 寒冬的寻宝者·其二
        "glacial_treasure_hunter_ii-1": "achievement-86100",                                         // 寒冬的寻宝者·其二
        "glacial_treasure_hunter_ii-2": "achievement-86101",                                         // 寒冬的寻宝者·其二
        "chillwinter_adventurer_ii-0": "achievement-86102",                                          // 寒冬的冒险家·其二
        "chillwinter_adventurer_ii-1": "achievement-86103",                                          // 寒冬的冒险家·其二
        "chillwinter_adventurer_ii-2": "achievement-86104",                                          // 寒冬的冒险家·其二
        "we_shall_not_rise_again_nor_see_each_other": "achievement-86105",                           // 不再复活，不再彼此相见
        "the_kantharos_runs_deep": "achievement-86106",                                              // 康塔罗斯的深杯
        "echoes_in_black": "achievement-86107",                                                      // 黑色回声
        "sosruko_here": "achievement-86108",                                                         // 索斯卢科在这里
        "might_i_suggest_this_one": "achievement-86109",                                             // 我推荐这个，您觉得呢？
        "urban_combat_specialist": "achievement-86110",                                              // 城市战专家
        "kurdalagons_breath": "achievement-86111",                                                   // 库尔达拉冈的吐息
        "super_shotgun": "achievement-86112",                                                        // 超级霰弹枪
        "rip_and_tear_until_it_is_done": "achievement-86113",                                        // 开火粉碎，直到一切结束。
        "though_he_was_no_giant": "achievement-86114",                                               // 尽管他并非巨人…
        "the_pied_piper": "achievement-86115",                                                       // 穿花衣的吹笛人
        "mimirs_well": "achievement-86116",                                                          // 密米尔之泉
        "the_king_of_roshambo": "achievement-86117",                                                 // 拳王
        "what_was_found_returned": "achievement-86118",                                              // 拾者归还
        // #endregion achievement
    },
    "achievement_group": {
        // 只决定收录与导出 ID；展示顺序由源数据的成就集合排序字段决定。
        // #region achievement_group
        "wonders_of_the_world": "achievement_group-0",                                               // 天地万象
        "memories_of_the_heart": "achievement_group-17",                                             // 心跳的记忆
        "mortal_travails_series_i": "achievement_group-1",                                           // 尘世巡游·第一辑
        "mortal_travails_series_ii": "achievement_group-22",                                         // 尘世巡游·第二辑
        "mortal_travails_series_iii": "achievement_group-32",                                        // 尘世巡游·第三辑
        "mortal_travails_series_iv": "achievement_group-43",                                         // 尘世巡游·第四辑
        "mortal_travails_series_v": "achievement_group-57",                                          // 尘世巡游·第五辑
        "mortal_travails_series_vi": "achievement_group-65",                                         // 尘世巡游·第六辑
        "mortal_travails_series_vii": "achievement_group-71",                                        // 尘世巡游·第七辑
        "the_art_of_adventure": "achievement_group-2",                                               // 冒险手艺
        "the_heros_journey": "achievement_group-3",                                                  // 英雄之旅
        "mondstadt_the_city_of_wind_and_song": "achievement_group-4",                                // 蒙德·风与牧歌的城邦
        "liyue_the_harbor_of_stone_and_contracts": "achievement_group-5",                            // 璃月·岩与契约的海港
        "elemental_specialist_series_i": "achievement_group-6",                                      // 元素专家·第一辑
        "elemental_specialist_series_ii": "achievement_group-36",                                    // 元素专家·第二辑
        "marksmanship": "achievement_group-7",                                                       // 神射手
        "challenger_series_i": "achievement_group-8",                                                // 挑战者·第一辑
        "challenger_series_ii": "achievement_group-14",                                              // 挑战者·第二辑
        "challenger_series_iii": "achievement_group-15",                                             // 挑战者·第三辑
        "challenger_series_iv": "achievement_group-20",                                              // 挑战者·第四辑
        "challenger_series_v": "achievement_group-29",                                               // 挑战者·第五辑
        "challenger_series_vi": "achievement_group-34",                                              // 挑战者·第六辑
        "challenger_series_vii": "achievement_group-39",                                             // 挑战者·第七辑
        "challenger_series_viii": "achievement_group-40",                                            // 挑战者·第八辑
        "challenger_series_ix": "achievement_group-49",                                              // 挑战者·第九辑
        "challenger_series_x": "achievement_group-59",                                               // 挑战者·第十辑
        "domains_and_spiral_abyss_series_i": "achievement_group-9",                                  // 秘境与深境螺旋·第一辑
        "olah_series_i": "achievement_group-10",                                                     // Olah！第一辑
        "snezhnaya_does_not_believe_in_tears_series_i": "achievement_group-11",                      // 至冬国不相信眼泪·第一辑
        "stone_harbors_nostalgia_series_i": "achievement_group-12",                                  // 岩港往事·第一辑
        "meetings_in_outrealm_series_i": "achievement_group-13",                                     // 异世相逢·第一辑
        "meetings_in_outrealm_series_ii": "achievement_group-21",                                    // 异世相逢·第二辑
        "meetings_in_outrealm_series_iii": "achievement_group-33",                                   // 异世相逢·第三辑
        "meetings_in_outrealm_series_iv": "achievement_group-44",                                    // 异世相逢·第四辑
        "meetings_in_outrealm_series_v": "achievement_group-53",                                     // 异世相逢·第五辑
        "meetings_in_outrealm_series_vi": "achievement_group-64",                                    // 异世相逢·第六辑
        "meetings_in_outrealm_series_vii": "achievement_group-72",                                   // 异世相逢·第七辑
        "visitors_on_the_icy_mountain": "achievement_group-16",                                      // 雪山上的来客
        "a_realm_beyond_series_i": "achievement_group-18",                                           // 世外洞天·第一辑
        "a_realm_beyond_series_ii": "achievement_group-19",                                          // 世外洞天·第二辑
        "a_realm_beyond_series_iii": "achievement_group-23",                                         // 世外洞天·第三辑
        "inazuma_the_islands_of_thunder_and_eternity_series_i": "achievement_group-24",              // 稻妻·雷与永恒的群岛·其之一
        "inazuma_the_islands_of_thunder_and_eternity_series_ii": "achievement_group-26",             // 稻妻·雷与永恒的群岛·其之二
        "the_chronicles_of_the_sea_of_fog": "achievement_group-27",                                  // 雾海纪行
        "teyvat_fishing_guide_series_i": "achievement_group-25",                                     // 提瓦特钓鱼指南·第一辑
        "the_light_of_day": "achievement_group-28",                                                  // 白昼之光
        "chasmlighter": "achievement_group-30",                                                      // 岩窟流明
        "sumeru_the_rainforest_of_lore": "achievement_group-31",                                     // 须弥·玄识深藏的雨林
        "sumeru_the_gilded_desert_series_i": "achievement_group-35",                                 // 须弥·饰金砂原·其之一
        "sumeru_the_gilded_desert_series_ii": "achievement_group-38",                                // 须弥·饰金砂原·其之二
        "achievement_group-genius_invokation_tcg": "achievement_group-37",                           // 七圣召唤
        "blessed_hamada": "achievement_group-41",                                                    // 佑灵砾漠
        "fontaine_dance_of_the_dew_white_springs_i": "achievement_group-42",                         // 枫丹·白露澈明的泉舞·其之一
        "fontaine_dance_of_the_dew_white_springs_ii": "achievement_group-45",                        // 枫丹·白露澈明的泉舞·其之二
        "fontaine_dance_of_the_dew_white_springs_iii": "achievement_group-46",                       // 枫丹·白露澈明的泉舞·其之三
        "chenyus_splendor": "achievement_group-47",                                                  // 沉玉成辉
        "rhapsodia_in_the_ancient_sea": "achievement_group-48",                                      // 古海狂诗
        "imaginarium_theater_the_first_folio": "achievement_group-50",                               // 幻想真境剧诗·第一辑
        "imaginarium_theater_the_second_folio": "achievement_group-52",                              // 幻想真境剧诗·第二辑
        "natlan_the_land_of_fire_and_competition_i": "achievement_group-51",                         // 纳塔·火与竞逐的盟地·其之一
        "natlan_the_land_of_fire_and_competition_ii": "achievement_group-55",                        // 纳塔·火与竞逐的盟地·其之二
        "duelist_series_i": "achievement_group-54",                                                  // 对决者·第一辑
        "duelist_series_ii": "achievement_group-56",                                                 // 对决者·第二辑
        "duelist_series_iii": "achievement_group-61",                                                // 对决者·第三辑
        "achievement_group-repertoire_of_myriad_melodies": "achievement_group-58",                   // 千音雅集
        "sacred_mountains_fading_glow": "achievement_group-60",                                      // 圣山残辉
        "a_summer_of_ash_and_prickly_pears": "achievement_group-62",                                 // 岩灰与刺梨的夏日
        "nod_krai_an_elysium_of_moonlight_and_wanderings_i": "achievement_group-63",                 // 挪德卡莱·月与浪迹的乐园·其之一
        "nod_krai_an_elysium_of_moonlight_and_wanderings_ii": "achievement_group-66",                // 挪德卡莱·月与浪迹的乐园·其之二
        "demon_mountains_breath": "achievement_group-67",                                            // 魔山风息
        "unfettered_crescent": "achievement_group-68",                                               // 无束的残月
        "snezhnaya_sacred_city_of_ice_and_pale_star_i": "achievement_group-69",                      // 至冬·冰与苍星的圣都·其之一
        "snezhnaya_sacred_city_of_ice_and_pale_star_ii": "achievement_group-73",                     // 至冬·冰与苍星的圣都·其之二
        "land_of_surging_shadows": "achievement_group-70",                                           // 浮涌的阴影之地
        "land_of_surging_shadows_ii": "achievement_group-74",                                        // 浮涌的阴影之地·其之二
        // #endregion achievement_group
    },
    "namecard": {
        // #region namecard
        "genshin_impact_a_new_world": "namecard-210001",                                             // 原神·印象
        "travel_notes_catch_the_wind": "namecard-210002",                                            // 纪行·捕风
        "amber_bunny": "namecard-210003",                                                            // 安柏·兔兔
        "klee_explosive": "namecard-210004",                                                         // 可莉·爆弹
        "diluc_flames": "namecard-210005",                                                           // 迪卢克·燃烧
        "razor_wolvensprint": "namecard-210006",                                                     // 雷泽·奔狼
        "venti_azure_sky": "namecard-210007",                                                        // 温迪·天青
        "jean_the_winds_course": "namecard-210008",                                                  // 琴·风向
        "barbara_flow": "namecard-210009",                                                           // 芭芭拉·流淌
        "kaeya_pavo_ocellus": "namecard-210010",                                                     // 凯亚·孔雀
        "lisa_tempus_fugit": "namecard-210011",                                                      // 丽莎·沙漏
        "sucrose_bio_alchemy": "namecard-210012",                                                    // 砂糖·创生
        "fischl_night_raven": "namecard-210013",                                                     // 菲谢尔·夜鸦
        "noelle_protector": "namecard-210014",                                                       // 诺艾尔·守护
        "mona_starry_sky": "namecard-210015",                                                        // 莫娜·天星
        "bennett_recognition": "namecard-210016",                                                    // 班尼特·认可
        "xiangling_fresh_from_the_pan": "namecard-210017",                                           // 香菱·出锅
        "xingqiu_rainbow": "namecard-210018",                                                        // 行秋·雨虹
        "qiqi_cold_storage": "namecard-210019",                                                      // 七七·冷藏
        "keqing_lightning_stiletto": "namecard-210020",                                              // 刻晴·雷楔
        "achievement_explorer": "namecard-210021",                                                   // 成就·游遍
        "achievement_virtuoso": "namecard-210022",                                                   // 成就·殊技
        "achievement_hero": "namecard-210023",                                                       // 成就·侠行
        "mondstadt_whistling_wind": "namecard-210024",                                               // 蒙德·风吟
        "liyue_stillness_of_stone": "namecard-210025",                                               // 璃月·岩寂
        "achievement_colors_of_the_rainbow": "namecard-210026",                                      // 成就·虹色
        "achievement_bowmaster": "namecard-210027",                                                  // 成就·强弓
        "achievement_challenger": "namecard-210028",                                                 // 成就·挑战
        "achievement_deep_dark": "namecard-210029",                                                  // 成就·深秘
        "achievement_hill_dwellers": "namecard-210030",                                              // 成就·山民
        "achievement_snowy_land": "namecard-210031",                                                 // 成就·雪乡
        "achievement_cliffhanger": "namecard-210032",                                                // 成就·合扇
        "achievement_reunion": "namecard-210033",                                                    // 成就·相逢
        "ningguang_phoenix": "namecard-210038",                                                      // 凝光·凤仪
        "beidou_weighing_anchor": "namecard-210039",                                                 // 北斗·拔锚
        "chongyun_spirit_blade": "namecard-210040",                                                  // 重云·灵刃
        "achievement_challenger_ii": "namecard-210041",                                              // 成就·挑战·其二
        "travel_notes_fading_star": "namecard-210042",                                               // 纪行·熄星
        "diona_meow": "namecard-210043",                                                             // 迪奥娜·呜喵
        "zhongli_planet_befall": "namecard-210044",                                                  // 钟离·天星
        "xinyan_songs_end": "namecard-210045",                                                       // 辛焱·唱罢
        "childe_foul_legacy": "namecard-210046",                                                     // 公子·魔装
        "mondstadt_heros_fame": "namecard-210047",                                                   // 蒙德·英名
        "mondstadt_blessing": "namecard-210048",                                                     // 蒙德·祝愿
        "liyue_a_thousand_ships": "namecard-210049",                                                 // 璃月·千帆
        "liyue_in_the_clouds": "namecard-210050",                                                    // 璃月·云间
        "achievement_challenger_iii": "namecard-210051",                                             // 成就·挑战·其三
        "achievement_snowy_summit": "namecard-210052",                                               // 成就·雪峰
        "ganyu_qilin": "namecard-210053",                                                            // 甘雨·麟迹
        "albedo_sun_blossom": "namecard-210054",                                                     // 阿贝多·阳花
        "travel_notes_chalk": "namecard-210055",                                                     // 纪行·白垩
        "frostbearing_ancient_tree": "namecard-210056",                                              // 忍冬·古树
        "celebration_hypostasis": "namecard-210057",                                                 // 庆典·无相
        "xiao_mask": "namecard-210058",                                                              // 魈·傩面
        "hu_tao_spirit_soother": "namecard-210059",                                                  // 胡桃·安神
        "travel_notes_mingxiao": "namecard-210060",                                                  // 纪行·明霄
        "celebration_lantern_light": "namecard-210061",                                              // 庆典·灯昼
        "celebration_mechanicus": "namecard-210062",                                                 // 庆典·棋谭
        "rosaria_indenture": "namecard-210063",                                                      // 罗莎莉亚·苦役
        "travel_notes_windblume": "namecard-210064",                                                 // 纪行·风花
        "celebration_feast": "namecard-210065",                                                      // 庆典·盛宴
        "celebration_shining_scale": "namecard-210066",                                              // 庆典·光鳞
        "celebration_fruit_of_wisdom": "namecard-210067",                                            // 庆典·慧果
        "celebration_peekaboo": "namecard-210068",                                                   // 庆典·躲猫
        "yanfei_impartial": "namecard-210069",                                                       // 烟绯·公正
        "eula_ice_sealed": "namecard-210070",                                                        // 优菈·冰印
        "travel_notes_sub_space_recreation": "namecard-210071",                                      // 纪行·绕尘
        "achievement_tea_time": "namecard-210072",                                                   // 成就·壶歌
        "kaedehara_kazuha_autumn_maple_viewing": "namecard-210073",                                  // 枫原万叶·秋山椛狩
        "travel_notes_midsummer": "namecard-210074",                                                 // 纪行·盛夏
        "achievement_vacation_home": "namecard-210075",                                              // 成就·旅居
        "celebration_vastness": "namecard-210076",                                                   // 庆典·浩瀚
        "celebration_kaboomball": "namecard-210077",                                                 // 庆典·魔球
        "celebration_battlesong": "namecard-210078",                                                 // 庆典·斗剧
        "inazuma_sacred_sakura": "namecard-210079",                                                  // 稻妻·神樱
        "travel_notes_grand_narukami_shrine": "namecard-210080",                                     // 纪行·鸣神大社
        "kamisato_ayaka_folding_fan": "namecard-210081",                                             // 神里绫华·扇子
        "yoimiya_auratus_spark": "namecard-210082",                                                  // 宵宫·琉金火花
        "sayu_muji_muji_daruma": "namecard-210083",                                                  // 早柚·不倒貉貉
        "inazuma_raiden_emblem": "namecard-210084",                                                  // 稻妻·雷电之纹
        "inazuma_kamisato_crest": "namecard-210085",                                                 // 稻妻·神里之纹
        "achievement_gate": "namecard-210086",                                                       // 成就·门扉
        "achievement_traversal": "namecard-210087",                                                  // 成就·遍历
        "achievement_stone_dragon": "namecard-210088",                                               // 成就·石龙
        "achievement_full_bloom": "namecard-210089",                                                 // 成就·繁花
        "inazuma_kujou_insignia": "namecard-210090",                                                 // 稻妻·九条之纹
        "celebration_wondrous_calculation": "namecard-210091",                                       // 庆典·妙算
        "raiden_shogun_enlightenment": "namecard-210092",                                            // 雷电将军·开眼
        "sangonomiya_kokomi_the_deep": "namecard-210093",                                            // 珊瑚宫心海·渊
        "kujou_sara_tengu": "namecard-210094",                                                       // 九条裟罗·天狗
        "aloy_dawn": "namecard-210095",                                                              // 埃洛伊·曙光记
        "travel_notes_moonchaser": "namecard-210096",                                                // 纪行·逐月
        "inazuma_sangonomiya_crest": "namecard-210097",                                              // 稻妻·珊瑚宫之纹
        "achievement_nails": "namecard-210098",                                                      // 成就·敲针
        "celebration_tuneful_delight": "namecard-210099",                                            // 庆典·倾耳
        "celebration_ikki": "namecard-210100",                                                       // 庆典·一揆
        "thoma_blazing_guard": "namecard-210101",                                                    // 托马·炎袖
        "travel_notes_heavenly_general": "namecard-210102",                                          // 纪行·神将
        "inazuma_eagleplume": "namecard-210103",                                                     // 稻妻·鹫羽
        "gorou_leisurely_hound": "namecard-210104",                                                  // 五郎·悠犬
        "itto_oni_face": "namecard-210105",                                                          // 一斗·鬼颜
        "travel_notes_lyratum": "namecard-210106",                                                   // 纪行·白英
        "shenhe_comb": "namecard-210107",                                                            // 申鹤·栉掠
        "yun_jin_rhyme": "namecard-210108",                                                          // 云堇·对韵
        "inazuma_tokoyo": "namecard-210109",                                                         // 稻妻·常世
        "travel_notes_flowing_hues": "namecard-210110",                                              // 纪行·流彩
        "celebration_binge_vessel": "namecard-210111",                                               // 庆典·觥筹
        "yae_miko_kitsune_dreaming": "namecard-210112",                                              // 八重神子·梦狐
        "travel_notes_awakening": "namecard-210113",                                                 // 纪行·蛰醒
        "kamisato_ayato_ripple": "namecard-210114",                                                  // 神里绫人·涟漪
        "lumens_stone_of_light": "namecard-210115",                                                  // 流明·辉石
        "achievement_thunderclap": "namecard-210116",                                                // 成就·雷音
        "achievement_chasm": "namecard-210117",                                                      // 成就·层岩
        "travel_notes_irodori": "namecard-210118",                                                   // 纪行·容彩
        "yelan_throw": "namecard-210119",                                                            // 夜兰·一掷
        "kuki_shinobu_net": "namecard-210120",                                                       // 久岐忍·络
        "travel_notes_divine_will": "namecard-210121",                                               // 纪行·天命
        "shikanoin_heizou_temari": "namecard-210122",                                                // 鹿野院平藏·鞠毬
        "travel_notes_azure_main": "namecard-210123",                                                // 纪行·海蓝
        "tighnari_dew_kissed": "namecard-210124",                                                    // 提纳里·沐露
        "collei_good_virtue": "namecard-210125",                                                     // 柯莱·豹蔚
        "dori_jinni": "namecard-210126",                                                             // 多莉·魔灯
        "travel_notes_woodlands": "namecard-210127",                                                 // 纪行·深林
        "achievement_roaming": "namecard-210128",                                                    // 成就·漫行
        "achievement_fated_encounter": "namecard-210129",                                            // 成就·逢缘
        "sumeru_shimmering_woods": "namecard-210130",                                                // 须弥·瑶林
        "sumeru_observance": "namecard-210131",                                                      // 须弥·照览
        "sumeru_unsullied": "namecard-210132",                                                       // 须弥·正明
        "travel_notes_returning_winds": "namecard-210133",                                           // 纪行·归风
        "cyno_silence": "namecard-210134",                                                           // 赛诺·幽缄
        "candace_gray_heron": "namecard-210135",                                                     // 坎蒂丝·苍鹭
        "nilou_lotus_dance": "namecard-210136",                                                      // 妮露·莲舞
        "achievement_seven_lights": "namecard-210137",                                               // 成就·七芒
        "sumeru_sandtreader": "namecard-210138",                                                     // 须弥·踏沙
        "achievement_mirrored_dreams": "namecard-210139",                                            // 成就·镜梦
        "nahida_crescent": "namecard-210140",                                                        // 纳西妲·仰月
        "layla_daydream": "namecard-210141",                                                         // 莱依拉·昼梦
        "travel_notes_fungus_land": "namecard-210142",                                               // 纪行·蕈原
        "wanderer_drifters_ballad": "namecard-210143",                                               // 流浪者·浮歌
        "faruzan_sealed_secret": "namecard-210144",                                                  // 珐露珊·封秘
        "achievement_invoker": "namecard-210145",                                                    // 成就·七圣
        "travel_notes_stellar_rivers": "namecard-210146",                                            // 纪行·灵津
        "alhaitham_enlightenment": "namecard-210147",                                                // 艾尔海森·诲明
        "yaoyao_yuegui": "namecard-210148",                                                          // 瑶瑶·月桂
        "celebration_lenticular_clouds": "namecard-210149",                                          // 庆典·岫云
        "travel_notes_rhythm_and_rhyme": "namecard-210150",                                          // 纪行·合韵
        "sumeru_sandstorm": "namecard-210151",                                                       // 须弥·砂岚
        "dehya_purifying_flame": "namecard-210152",                                                  // 迪希雅·净焰
        "mika_index": "namecard-210153",                                                             // 米卡·索引
        "travel_notes_artful_intent": "namecard-210154",                                             // 纪行·意巧
        "baizhu_relief": "namecard-210155",                                                          // 白术·祛风
        "kaveh_domed_court": "namecard-210156",                                                      // 卡维·穹庭
        "achievement_infinitum": "namecard-210157",                                                  // 成就·万种
        "achievement_transient_twilight": "namecard-210158",                                         // 成就·槿暮
        "sumeru_the_great_dream": "namecard-210159",                                                 // 须弥·大梦
        "sumeru_amrita": "namecard-210160",                                                          // 须弥·甘露
        "travel_notes_crown_of_glory": "namecard-210161",                                            // 纪行·荣冕
        "kirara_neko_box": "namecard-210162",                                                        // 绮良良·猫箱
        "travel_notes_secrets": "namecard-210163",                                                   // 纪行·秘典
        "travel_notes_vivid_illumination": "namecard-210164",                                        // 纪行·溢彩
        "lyney_pretense": "namecard-210165",                                                         // 林尼·弄假
        "lynette_earnestness": "namecard-210166",                                                    // 琳妮特·成真
        "freminet_progress": "namecard-210167",                                                      // 菲米尼·行进
        "fontaine_judgment": "namecard-210168",                                                      // 枫丹·审判
        "achievement_orbits": "namecard-210169",                                                     // 成就·轨迹
        "achievement_mariner": "namecard-210170",                                                    // 成就·游涉
        "fontaine_wondrous_machine": "namecard-210171",                                              // 枫丹·奇械
        "fontaine_big_news": "namecard-210172",                                                      // 枫丹·新闻
        "travel_notes_primordial_waters": "namecard-210173",                                         // 纪行·源水
        "neuvillette_surge": "namecard-210174",                                                      // 那维莱特·流澜
        "wriothesley_detention": "namecard-210175",                                                  // 莱欧斯利·缄锁
        "travel_notes_falling_star": "namecard-210176",                                              // 纪行·沉星
        "celebration_euphonia": "namecard-210177",                                                   // 庆典·奏雅
        "achievement_perpetual": "namecard-210178",                                                  // 成就·永续
        "fontaine_redemption": "namecard-210179",                                                    // 枫丹·罚赎
        "furina_banquet": "namecard-210180",                                                         // 芙宁娜·欢宴
        "charlotte_exclusive": "namecard-210181",                                                    // 夏洛蒂·独家
        "fontaine_completeness": "namecard-210182",                                                  // 枫丹·浑然
        "travel_notes_whirling_waltz": "namecard-210183",                                            // 纪行·旋舞
        "navia_rosula": "namecard-210184",                                                           // 娜维娅·刺玫
        "chevreuse_type_ii": "namecard-210185",                                                      // 夏沃蕾·贰型
        "travel_notes_time_inscribed": "namecard-210186",                                            // 纪行·时雕
        "xianyun_white_clouds": "namecard-210187",                                                   // 闲云·鹤云
        "gaming_man_chai": "namecard-210188",                                                        // 嘉明·文仔
        "achievement_adeptal_valley": "namecard-210189",                                             // 成就·仙谷
        "chenyu_rainjade_rite": "namecard-210190",                                                   // 沉玉·投珑
        "travel_notes_vibrant_harriers": "namecard-210191",                                          // 纪行·彩鹞
        "album_the_stellar_moments": "namecard-210192",                                              // 专辑·闪耀的群星
        "chiori_spectacular_sleeves": "namecard-210193",                                             // 千织·展袖
        "travel_notes_arcane_amassing": "namecard-210194",                                           // 纪行·魔萃
        "arlecchino_edict": "namecard-210195",                                                       // 阿蕾奇诺·法度
        "fontaine_attunement": "namecard-210196",                                                    // 枫丹·调律
        "achievement_whalewrangler": "namecard-210197",                                              // 成就·掣鲸
        "fontaine_lucine": "namecard-210198",                                                        // 枫丹·露泉
        "travel_notes_the_realms_rocked": "namecard-210199",                                         // 纪行·邦摇
        "clorinde_roleplay": "namecard-210200",                                                      // 克洛琳德·取人
        "sigewinne_treatment": "namecard-210201",                                                    // 希格雯·疗法
        "sethos_ba_fragment": "namecard-210202",                                                     // 赛索斯·跋灵
        "achievement_poetic_pages": "namecard-210203",                                               // 成就·诗页
        "travel_notes_simulnation": "namecard-210204",                                               // 纪行·衍演
        "emilie_base_note": "namecard-210205",                                                       // 艾梅莉埃·后调
        "travel_notes_fanciful_fabrication": "namecard-210206",                                      // 纪行·拟像
        "celebration_feast_ii": "namecard-210207",                                                   // 庆典·盛宴·其二
        "kinich_ajaw": "namecard-210208",                                                            // 基尼奇·阿乔
        "mualani_sharky": "namecard-210209",                                                         // 玛拉妮·鲨鲨
        "kachina_twirly": "namecard-210210",                                                         // 卡齐娜·转转
        "natlan_divine_army": "namecard-210211",                                                     // 纳塔·神军
        "natlan_fiery_dragon": "namecard-210212",                                                    // 纳塔·炎龙
        "achievement_endpoint": "namecard-210213",                                                   // 成就·尽头
        "achievement_feline_fortune": "namecard-210214",                                             // 成就·喵运
        "natlan_return_of_the_flame": "namecard-210215",                                             // 纳塔·归火
        "achievement_lord_of_the_night": "namecard-210216",                                          // 成就·夜主
        "travel_notes_primal_fire": "namecard-210217",                                               // 纪行·源火
        "celebration_crispy_and_sweet": "namecard-210218",                                           // 庆典·甘脆
        "xilonen_cue_point": "namecard-210219",                                                      // 希诺宁·律动
        "travel_notes_sabzeruz": "namecard-210220",                                                  // 纪行·神诞
        "chasca_fully_loaded": "namecard-210221",                                                    // 恰斯卡·全弹
        "ororon_nightshade": "namecard-210222",                                                      // 欧洛伦·夜翳
        "natlan_fleeting_dreams": "namecard-210223",                                                 // 纳塔·空梦
        "achievement_fighting_spirit": "namecard-210224",                                            // 成就·战意
        "travel_notes_spiritweaver": "namecard-210225",                                              // 纪行·灵织
        "mavuika_sun_crowned": "namecard-210226",                                                    // 玛薇卡·日冕
        "citlali_opalstar": "namecard-210227",                                                       // 茜特菈莉·白星
        "lan_yan_silver_swallow": "namecard-210228",                                                 // 蓝砚·银燕
        "achievement_all_seeing": "namecard-210229",                                                 // 成就·览尽
        "achievement_blaze": "namecard-210230",                                                      // 成就·灼燃
        "achievement_repertoire": "namecard-210231",                                                 // 成就·乐集
        "travel_notes_the_flame_renewed": "namecard-210232",                                         // 纪行·新火
        "yumemizuki_mizuki_nightmare_devourer": "namecard-210233",                                   // 梦见月瑞希·噩喰
        "celebration_scorch": "namecard-210234",                                                     // 庆典·炙热
        "travel_notes_wondrous_reverie": "namecard-210235",                                          // 纪行·绮梦
        "varesa_powerhouse": "namecard-210236",                                                      // 瓦雷莎·力源
        "iansan_unyielding": "namecard-210237",                                                      // 伊安珊·不懈
        "natlan_draconic_gaze": "namecard-210238",                                                   // 纳塔·眬瞳
        "achievement_tranquil_peace": "namecard-210239",                                             // 成就·寂宁
        "travel_notes_blooming_glory": "namecard-210240",                                            // 纪行·荣花
        "escoffier_charm": "namecard-210241",                                                        // 爱可菲·韵味
        "ifa_bro": "namecard-210242",                                                                // 伊法·哥们
        "travel_notes_balletica": "namecard-210243",                                                 // 纪行·舞剧
        "skirk_lone_shadow": "namecard-210244",                                                      // 丝柯克·孤影
        "dahlia_sacred_duty": "namecard-210245",                                                     // 塔利雅·天职
        "celebration_lavish_gala": "namecard-210246",                                                // 庆典·宴飨
        "travel_notes_speculation": "namecard-210247",                                               // 纪行·推想
        "ineffa_command": "namecard-210248",                                                         // 伊涅芙·指令
        "natlan_wheel_of_flame": "namecard-210249",                                                  // 纳塔·煅轮
        "natlan_chasing_the_wind": "namecard-210250",                                                // 纳塔·巡风
        "travel_notes_easy_breezy": "namecard-210251",                                               // 纪行·悠悠
        "celebration_tuna_on_rice": "namecard-210252",                                               // 庆典·鲔米
        "lauma_branched_antlers": "namecard-210253",                                                 // 菈乌玛·枝角
        "flins_oathkeepers_lantern": "namecard-210254",                                              // 菲林斯·誓灯
        "aino_whoopsie_ducksie": "namecard-210255",                                                  // 爱诺·哎鸭
        "nod_krai_moonlight": "namecard-210256",                                                     // 挪德卡莱·月色
        "nod_krai_sacred_realm": "namecard-210257",                                                  // 挪德卡莱·圣域
        "achievement_time_apart": "namecard-210258",                                                 // 成就·久别
        "travel_notes_glacial_moon": "namecard-210259",                                              // 纪行·冰月
        "celebration_sublime_flavors": "namecard-210260",                                            // 庆典·至味
        "nefer_secrets": "namecard-210261",                                                          // 奈芙尔·秘闻
        "travel_notes_bygone_ruins": "namecard-210262",                                              // 纪行·故墟
        "durin_radiant_heart": "namecard-210263",                                                    // 杜林·曜心
        "jahoda_helping_hand": "namecard-210264",                                                    // 雅珂达·帮手
        "travel_notes_blazing_snow": "namecard-210265",                                              // 纪行·炽雪
        "celebration_dream_reader": "namecard-210266",                                               // 庆典·梦读
        "columbina_someday": "namecard-210267",                                                      // 哥伦比娅·几时
        "zibai_veiled_vista": "namecard-210268",                                                     // 兹白·烟景
        "illuga_nightmare_songbird": "namecard-210269",                                              // 叶洛亚·魇莺
        "achievement_far_sighted": "namecard-210270",                                                // 成就·眺远
        "nod_krai_lantern_of_longest_night": "namecard-210271",                                      // 挪德卡莱·长灯
        "travel_notes_lanternlit_ode": "namecard-210272",                                            // 纪行·奔霄
        "varka_lead_wolf": "namecard-210273",                                                        // 法尔伽·头狼
        "travel_notes_northerly_winds": "namecard-210274",                                           // 纪行·北风
        "linnea_rattling_resonance": "namecard-210275",                                              // 莉奈娅·娑响
        "mondstadt_watchtower": "namecard-210276",                                                   // 蒙德·望楼
        "empty_temple_overflowing_memories": "namecard-210277",                                      // 空殿·满忆
        "travel_notes_homecoming": "namecard-210278",                                                // 纪行·逢归
        "nicole_heavenly_stairway": "namecard-210279",                                               // 尼可·天阶
        "lohen_benevolence": "namecard-210280",                                                      // 洛恩·仁蔼
        "prune_judgment": "namecard-210281",                                                         // 布伦妮·制裁
        "travel_notes_gift_of_splendor": "namecard-210283",                                          // 纪行·赠绮
        "sandrone_tea_break": "namecard-210284",                                                     // 桑多涅·茶歇
        "nod_krai_moonbright": "namecard-210285",                                                    // 挪德卡莱·皎皎
        "travel_notes_sunny_summer": "namecard-210286",                                              // 纪行·映夏
        "odette_the_singular_swan": "namecard-210287",                                               // 奥黛塔·鹄鸾
        "alyosha_sit": "namecard-210288",                                                            // 阿罗夏·坐下
        "achievement_resplendence": "namecard-210289",                                               // 成就·琪华
        "snezhnaya_long_night": "namecard-210290",                                                   // 至冬·长夜
        "achievement_treading_snow": "namecard-210291",                                              // 成就·涉雪
        "snezhnaya_fleeting_glimpses": "namecard-210292",                                            // 至冬·梭影
        "achievement_enigmatic_core": "namecard-210293",                                             // 成就·迷核
        "travel_notes_frostfarer": "namecard-210294",                                                // 纪行·霜游
        "vesna_revelry": "namecard-210295",                                                          // 薇斯纳·逸乐
        "vodyanitsa_whirlpool": "namecard-210296",                                                   // 沃雅妮莎·漩涡
        "snezhnaya_frostfall": "namecard-210297",                                                    // 至冬·冰沫
        "travel_notes_moontrace": "namecard-210298",                                                 // 纪行·溯月
        "mitya_scarf": "namecard-210299",                                                            // 米提亚·围巾
        "valeriy_rank": "namecard-210300",                                                           // 瓦列里·勋衔
        "snezhnaya_snow_wings": "namecard-210301",                                                   // 至冬·雪翼
        "achievement_stillness": "namecard-210302",                                                  // 成就·静谧
        "travel_notes_sacred_spirit": "namecard-210303",                                             // 纪行·灵圣
        // #endregion namecard
    },
    "profile_picture": {
        // 只决定收录与导出 ID；展示按源头像选择优先级排列。
        // #region profile_picture
        "profile_picture_1": "profile_picture-1",                                                    // {0}
        "profile_picture_2": "profile_picture-2",                                                    // {0}
        "as_heaven_and_earth_are_made_anew-0": "profile_picture-11",                                 // {0}·复地重天
        "as_heaven_and_earth_are_made_anew-1": "profile_picture-21",                                 // {0}·复地重天
        "profile_picture-amber": "profile_picture-100",                                              // 安柏
        "amber_100_outrider": "profile_picture-101",                                                 // 安柏·100%侦察骑士
        "kaeya": "profile_picture-200",                                                              // 凯亚
        "kaeya_sailwind_shadow": "profile_picture-201",                                              // 凯亚·帆影游风
        "lisa": "profile_picture-300",                                                               // 丽莎
        "lisa_a_sobriquet_under_shade": "profile_picture-301",                                       // 丽莎·叶隐芳名
        "barbara": "profile_picture-400",                                                            // 芭芭拉
        "barbara_summertime_sparkle": "profile_picture-401",                                         // 芭芭拉·闪耀协奏
        "razor": "profile_picture-500",                                                              // 雷泽
        "xiangling": "profile_picture-600",                                                          // 香菱
        "xiangling_new_years_cheer": "profile_picture-601",                                          // 香菱·岁夜欢哗
        "beidou": "profile_picture-700",                                                             // 北斗
        "xingqiu": "profile_picture-800",                                                            // 行秋
        "xingqiu_bamboo_rain": "profile_picture-801",                                                // 行秋·雨化竹身
        "ningguang": "profile_picture-900",                                                          // 凝光
        "ningguang_orchids_evening_gown": "profile_picture-901",                                     // 凝光·纱中幽兰
        "fischl": "profile_picture-1000",                                                            // 菲谢尔
        "fischl_ein_immernachtstraum": "profile_picture-1001",                                       // 菲谢尔·极夜真梦
        "bennett": "profile_picture-1100",                                                           // 班尼特
        "bennett_adventures_in_blazing_hue": "profile_picture-1101",                                 // 班尼特·炽绘奇旅
        "noelle": "profile_picture-1200",                                                            // 诺艾尔
        "chongyun": "profile_picture-1300",                                                          // 重云
        "sucrose": "profile_picture-1400",                                                           // 砂糖
        "jean": "profile_picture-1500",                                                              // 琴
        "jean_gunnhildrs_legacy": "profile_picture-1501",                                            // 琴·古恩希尔德的传承
        "jean_sea_breeze_dandelion": "profile_picture-1502",                                         // 琴·海风之梦
        "diluc": "profile_picture-1600",                                                             // 迪卢克
        "diluc_red_dead_of_night": "profile_picture-1601",                                           // 迪卢克·殷红终夜
        "qiqi": "profile_picture-1700",                                                              // 七七
        "mona": "profile_picture-1800",                                                              // 莫娜
        "mona_pact_of_stars_and_moon": "profile_picture-1801",                                       // 莫娜·星与月之约
        "keqing": "profile_picture-1900",                                                            // 刻晴
        "keqing_opulent_splendor": "profile_picture-1901",                                           // 刻晴·霓裾翩跹
        "venti": "profile_picture-2000",                                                             // 温迪
        "klee": "profile_picture-2100",                                                              // 可莉
        "klee_blossoming_starlight": "profile_picture-2101",                                         // 可莉·琪花星烛
        "diona": "profile_picture-2200",                                                             // 迪奥娜
        "tartaglia": "profile_picture-2300",                                                         // 达达利亚
        "xinyan": "profile_picture-2400",                                                            // 辛焱
        "zhongli": "profile_picture-2500",                                                           // 钟离
        "albedo": "profile_picture-2600",                                                            // 阿贝多
        "ganyu": "profile_picture-2700",                                                             // 甘雨
        "ganyu_twilight_blossom": "profile_picture-2701",                                            // 甘雨·玄玉瑶芳
        "xiao": "profile_picture-2800",                                                              // 魈
        "hu_tao": "profile_picture-2900",                                                            // 胡桃
        "hu_tao_cherries_snow_laden": "profile_picture-2901",                                        // 胡桃·宿雪桃红
        "rosaria": "profile_picture-3000",                                                           // 罗莎莉亚
        "rosaria_to_the_churchs_free_spirit": "profile_picture-3001",                                // 罗莎莉亚·致教会自由人
        "yanfei": "profile_picture-3100",                                                            // 烟绯
        "eula": "profile_picture-3200",                                                              // 优菈
        "kaedehara_kazuha": "profile_picture-3300",                                                  // 枫原万叶
        "kamisato_ayaka": "profile_picture-3400",                                                    // 神里绫华
        "kamisato_ayaka_springbloom_missive": "profile_picture-3401",                                // 神里绫华·花时来信
        "sayu": "profile_picture-3500",                                                              // 早柚
        "yoimiya": "profile_picture-3600",                                                           // 宵宫
        "aloy": "profile_picture-3700",                                                              // 埃洛伊
        "kujou_sara": "profile_picture-3800",                                                        // 九条裟罗
        "raiden_shogun": "profile_picture-3900",                                                     // 雷电将军
        "sangonomiya_kokomi": "profile_picture-4000",                                                // 珊瑚宫心海
        "thoma": "profile_picture-4100",                                                             // 托马
        "gorou": "profile_picture-4200",                                                             // 五郎
        "arataki_itto": "profile_picture-4300",                                                      // 荒泷一斗
        "yun_jin": "profile_picture-4400",                                                           // 云堇
        "shenhe": "profile_picture-4500",                                                            // 申鹤
        "shenhe_frostflower_dew": "profile_picture-4501",                                            // 申鹤·冷花幽露
        "yae_miko": "profile_picture-4600",                                                          // 八重神子
        "kamisato_ayato": "profile_picture-4700",                                                    // 神里绫人
        "yelan": "profile_picture-4800",                                                             // 夜兰
        "yelan_tranquil_banquet": "profile_picture-4801",                                            // 夜兰·静暇雅宴
        "kuki_shinobu": "profile_picture-4900",                                                      // 久岐忍
        "shikanoin_heizou": "profile_picture-5000",                                                  // 鹿野院平藏
        "collei": "profile_picture-5100",                                                            // 柯莱
        "tighnari": "profile_picture-5200",                                                          // 提纳里
        "dori": "profile_picture-5300",                                                              // 多莉
        "candace": "profile_picture-5400",                                                           // 坎蒂丝
        "cyno": "profile_picture-5500",                                                              // 赛诺
        "nilou": "profile_picture-5600",                                                             // 妮露
        "nilou_breeze_of_sabaa": "profile_picture-5601",                                             // 妮露·莎邦之息
        "nahida": "profile_picture-5700",                                                            // 纳西妲
        "layla": "profile_picture-5800",                                                             // 莱依拉
        "faruzan": "profile_picture-5900",                                                           // 珐露珊
        "profile_picture_6000": "profile_picture-6000",                                              // {0}
        "yaoyao": "profile_picture-6100",                                                            // 瑶瑶
        "yaoyao_rainlit_bamboo_reverie": "profile_picture-6101",                                     // 瑶瑶·聆雨听竹
        "alhaitham": "profile_picture-6200",                                                         // 艾尔海森
        "dehya": "profile_picture-6300",                                                             // 迪希雅
        "mika": "profile_picture-6400",                                                              // 米卡
        "kaveh": "profile_picture-6500",                                                             // 卡维
        "baizhu": "profile_picture-6600",                                                            // 白术
        "kirara": "profile_picture-6700",                                                            // 绮良良
        "kirara_phantom_in_boots": "profile_picture-6701",                                           // 绮良良·倩影游侠
        "lynette": "profile_picture-6800",                                                           // 琳妮特
        "lyney": "profile_picture-6900",                                                             // 林尼
        "freminet": "profile_picture-7000",                                                          // 菲米尼
        "neuvillette": "profile_picture-7100",                                                       // 那维莱特
        "neuvillette_melusent_gift": "profile_picture-7101",                                         // 那维莱特·莘露的赠礼
        "wriothesley": "profile_picture-7200",                                                       // 莱欧斯利
        "charlotte": "profile_picture-7300",                                                         // 夏洛蒂
        "charlotte_hurlock_variations": "profile_picture-7301",                                      // 夏洛蒂·赫尔洛克变奏曲
        "furina": "profile_picture-7400",                                                            // 芙宁娜
        "navia": "profile_picture-7500",                                                             // 娜维娅
        "chevreuse": "profile_picture-7600",                                                         // 夏沃蕾
        "gaming": "profile_picture-7700",                                                            // 嘉明
        "xianyun": "profile_picture-7800",                                                           // 闲云
        "chiori": "profile_picture-7900",                                                            // 千织
        "arlecchino": "profile_picture-8000",                                                        // 阿蕾奇诺
        "sethos": "profile_picture-8200",                                                            // 赛索斯
        "clorinde": "profile_picture-8100",                                                          // 克洛琳德
        "sigewinne": "profile_picture-8300",                                                         // 希格雯
        "emilie": "profile_picture-8400",                                                            // 艾梅莉埃
        "kachina": "profile_picture-8500",                                                           // 卡齐娜
        "mualani": "profile_picture-8600",                                                           // 玛拉妮
        "kinich": "profile_picture-8700",                                                            // 基尼奇
        "xilonen": "profile_picture-8800",                                                           // 希诺宁
        "ororon": "profile_picture-8900",                                                            // 欧洛伦
        "chasca": "profile_picture-9000",                                                            // 恰斯卡
        "citlali": "profile_picture-9100",                                                           // 茜特菈莉
        "citlali_whispers_of_stars_and_smoke": "profile_picture-9101",                               // 茜特菈莉·星与烟帷的夜语
        "mavuika": "profile_picture-9200",                                                           // 玛薇卡
        "lan_yan": "profile_picture-9300",                                                           // 蓝砚
        "yumemizuki_mizuki": "profile_picture-9400",                                                 // 梦见月瑞希
        "iansan": "profile_picture-9500",                                                            // 伊安珊
        "varesa": "profile_picture-9600",                                                            // 瓦雷莎
        "ifa": "profile_picture-9700",                                                               // 伊法
        "escoffier": "profile_picture-9800",                                                         // 爱可菲
        "dahlia": "profile_picture-9900",                                                            // 塔利雅
        "skirk": "profile_picture-10000",                                                            // 丝柯克
        "ineffa": "profile_picture-10100",                                                           // 伊涅芙
        "aino": "profile_picture-10200",                                                             // 爱诺
        "lauma": "profile_picture-10300",                                                            // 菈乌玛
        "flins": "profile_picture-10400",                                                            // 菲林斯
        "nefer": "profile_picture-10500",                                                            // 奈芙尔
        "durin": "profile_picture-10600",                                                            // 杜林
        "durin_toward_the_distant_horizon": "profile_picture-10601",                                 // 杜林·故事的远方
        "jahoda": "profile_picture-10700",                                                           // 雅珂达
        "columbina": "profile_picture-10800",                                                        // 哥伦比娅
        "illuga": "profile_picture-10900",                                                           // 叶洛亚
        "zibai": "profile_picture-11000",                                                            // 兹白
        "varka": "profile_picture-11100",                                                            // 法尔伽
        "linnea": "profile_picture-11200",                                                           // 莉奈娅
        "prune": "profile_picture-11300",                                                            // 布伦妮
        "nicole": "profile_picture-11400",                                                           // 尼可
        "lohen": "profile_picture-11500",                                                            // 洛恩
        "sandrone": "profile_picture-11600",                                                         // 桑多涅
        "alyosha": "profile_picture-11700",                                                          // 阿罗夏
        "odette": "profile_picture-11800",                                                           // 奥黛塔
        "vesna": "profile_picture-11900",                                                            // 薇斯纳
        "vodyanitsa": "profile_picture-12000",                                                       // 沃雅妮莎
        // "profile_picture_99999": "profile_picture-99999",                                            // (test)测试用头像名称 [不导出：测试条目]
        "valeriy": "profile_picture-12100",                                                          // 瓦列里
        "mitya": "profile_picture-12200",                                                            // 米提亚
        "hanachirusatos_mask": "profile_picture-100010",                                             // 花散里的面具
        "provisional_head_priestess_of_the_asase_shrine": "profile_picture-100020",                  // 浅濑神社的代宫司
        "the_thunderbird_and_the_boy": "profile_picture-100030",                                     // 雷鸟与少年
        "dainichi_mikoshi": "profile_picture-100040",                                                // 大日御舆
        "zhiqiongs_signature": "profile_picture-100050",                                             // 志琼的签名
        "arama": "profile_picture-100060",                                                           // 兰罗摩
        "jeht_and_benben": "profile_picture-100070",                                                 // 婕德与奔奔
        "mother_of_the_jinn": "profile_picture-100080",                                              // 镇灵之母
        "bloomguard_sorush": "profile_picture-100090",                                               // 花灵勇者·斯露莎
        "nice_to_meet_you": "profile_picture-100100",                                                // 很高兴见到你
        "ann_mary_ann": "profile_picture-100110",                                                    // 安与玛丽安
        "caterpillar": "profile_picture-100120",                                                     // 卡特皮拉
        "crest_of_artifice": "profile_picture-100130",                                               // 奇械纹章
        "the_formless_society": "profile_picture-100140",                                            // 无形学会
        "pahsiv": "profile_picture-100150",                                                          // 珀西芙！
        "rainjade_oblation": "profile_picture-100160",                                               // 祀珑典仪
        "profile_picture-monsieur_os": "profile_picture-100170",                                     // 呜斯先生
        "profile_picture-your_saurian_companion": "profile_picture-100180",                          // 你的龙伙伴！
        "last_hero_of_cinder_city": "profile_picture-100190",                                        // 烬城最后的勇者
        "silent_reverie_across_time": "profile_picture-100200",                                      // 漫古的思虑
        "till_we_meet_again": "profile_picture-100210",                                              // 终有重逢之日
        "the_scholar_who_crossed_the_mare_jivari": "profile_picture-100220",                         // 渡过烬海的学者
        "the_other_side_of_the_frostmoon": "profile_picture-100230",                                 // 另一侧的霜月
        "netochka": "profile_picture-100240",                                                        // 涅朵奇卡
        "arrow_of_terpikeraunas": "profile_picture-100250",                                          // 德肋庇革劳诺之箭
        "zeitlind": "profile_picture-100260",                                                        // 彩特琳德
        "nin_kiggia": "profile_picture-100270",                                                      // 宁希姬娅
        "a_hollow_dream_beyond_form": "profile_picture-100280",                                      // 无形空梦
        "aksinya": "profile_picture-100290",                                                         // 阿克西妮娅
        "the_shadow_of_pure_good": "profile_picture-100300",                                         // 纯善的残影
        "vigorous_yapping": "profile_picture-200010",                                                // 活力相谈
        "diligent_study": "profile_picture-200011",                                                  // 勤思勉学
        "default_manekin_avatar": "profile_picture-900001",                                          // 默认奇偶·男性头像
        "default_manekina_avatar": "profile_picture-900002",                                         // 默认奇偶·女性头像
        "avatar_info_error": "profile_picture-900003",                                               // 头像信息错误
        "custom_avatar": "profile_picture-900004",                                                   // 自定义头像
        // #endregion profile_picture
    },
    "profile_frame": {
        // 只决定收录与导出 ID；展示按源头像框选择优先级排列。
        // #region profile_frame
        "initial": "profile_frame-100000",                                                           // 本初
        "faint_glow": "profile_frame-100011",                                                        // 薄光
        "first_light": "profile_frame-100012",                                                       // 初辉
        "glimmering_glory": "profile_frame-100013",                                                  // 昭耀
        "brimming_spiritflow": "profile_frame-100014",                                               // 魄流盈
        "first_snow": "profile_frame-100018",                                                        // 初雪
        "crystalline_frost": "profile_frame-100019",                                                 // 霜凌
        "snowbound": "profile_frame-100020",                                                         // 覆雪
        "everwinter": "profile_frame-100021",                                                        // 永冬
        "keen_edge": "profile_frame-100015",                                                         // 锋锐
        "siege_breach": "profile_frame-100016",                                                      // 破垒
        "tempered_iron": "profile_frame-100017",                                                     // 铸炼
        // #endregion profile_frame
    },
    "expedition": {
        // #region expedition
        "whispering_woods": "expedition-101",                                                        // 低语森林
        "windrise": "expedition-102",                                                                // 风起地
        "dadaupa_gorge": "expedition-103",                                                           // 达达乌帕谷
        "stormbearer_mountains": "expedition-104",                                                   // 望风山地
        "expedition-wolvendom": "expedition-105",                                                    // 奔狼领
        "stormterrors_lair": "expedition-106",                                                       // 风龙废墟
        "dihua_marsh": "expedition-201",                                                             // 荻花洲
        "guili_plains": "expedition-202",                                                            // 归离原
        "yaoguang_shoal": "expedition-203",                                                          // 瑶光滩
        "guyun_stone_forest": "expedition-204",                                                      // 孤云阁
        "jueyun_karst": "expedition-205",                                                            // 绝云间
        "dunyu_ruins": "expedition-206",                                                             // 遁玉陵
        "jinren_island": "expedition-301",                                                           // 刃连岛
        "konda_village": "expedition-302",                                                           // 绀田村
        "byakko_plain": "expedition-303",                                                            // 白狐之野
        "expedition-tatarasuna": "expedition-304",                                                   // 踏鞴砂
        "nazuchi_beach": "expedition-305",                                                           // 名椎滩
        "musoujin_gorge": "expedition-306",                                                          // 无想刃狭间
        "mawtiyima_forest": "expedition-401",                                                        // 无郁稠林
        "chatrakam_cave": "expedition-402",                                                          // 茸蕈窟
        "ardravi_valley": "expedition-403",                                                          // 阿陀河谷
        "ashavan_realm": "expedition-404",                                                           // 善见地
        "chinvat_ravine": "expedition-405",                                                          // 离渡谷
        "avidya_forest": "expedition-406",                                                           // 道成林
        "elynas_ridge": "expedition-501",                                                            // 厄里那斯山脊
        "mont_esus": "expedition-502",                                                               // 芒索斯山麓
        "the_outskirts_of_poisson": "expedition-503",                                                // 白淞镇周边
        "salacia_plain": "expedition-504",                                                           // 塞洛海原
        "beryl_mountains": "expedition-505",                                                         // 苍晶山地
        "erinnyes": "expedition-506",                                                                // 伊黎耶岛
        "huitztli_hill": "expedition-601",                                                           // 柴薪之丘
        "tepeacac_rise": "expedition-602",                                                           // 隆崛坡
        "basin_of_unnumbered_flames": "expedition-603",                                              // 万火之瓯
        "ancestral_temple": "expedition-604",                                                        // 祖遗庙宇
        "coatepec_mountain": "expedition-605",                                                       // 踞石山
        "ameyalco_waters": "expedition-606",                                                         // 溶水域
        "paha_isle": "expedition-701",                                                               // 帕哈岛
        "hiisi_island": "expedition-702",                                                            // 希汐岛
        "expedition-kuuvahki_experimental_design_bureau": "expedition-703",                          // 月矩力试验设计局
        "blue_amber_lake": "expedition-704",                                                         // 蓝珀湖
        "starsand_shoal": "expedition-705",                                                          // 星砂滩
        "the_outskirts_of_nasha_town": "expedition-706",                                             // 那夏镇周边
        "volkodlak_tundra": "expedition-801",                                                        // 古兽冰原
        "flamefeather_valley": "expedition-802",                                                     // 焰羽谷
        "expedition-glupov": "expedition-803",                                                       // 格鲁波夫
        "fellfrost_peak": "expedition-804",                                                          // 霜殛寒峰
        "white_birch_snowgrave": "expedition-805",                                                   // 白桦雪葬地
        "everfrozen_earth": "expedition-806",                                                        // 永凝冻土
        // #endregion expedition
    },
    "gallant_path": {
        // #region gallant_path
        "sigurd": "gallant_path-101",                                                                // 西格德
        "crab_tsar": "gallant_path-102",                                                             // 「蟹沙皇」
        "raskolnikov": "gallant_path-103",                                                           // 拉斯科尔尼科夫
        "hexadecatonic_mandragora": "gallant_path-104",                                              // 十六倍曼陀草
        "hiljetta": "gallant_path-105",                                                              // 海捷德
        "the_homesick_lone_wolf": "gallant_path-106",                                                // 「望乡的孤狼」
        "churldric": "gallant_path-107",                                                             // 丘尔德里克
        "maha_vasudevayaputra": "gallant_path-108",                                                  // 「摩诃婆苏提婆耶弗太子」
        "mushteshir": "gallant_path-109",                                                            // 「穆什特希尔」
        "prism_slime": "gallant_path-110",                                                           // 虹彩史莱姆
        "churin": "gallant_path-201",                                                                // 丘林
        "bandersnatch": "gallant_path-202",                                                          // 斑劫
        "furiosa": "gallant_path-203",                                                               // 弗瑞奥萨
        "elder_blighttree": "gallant_path-204",                                                      // 厄生古树种
        "rowdy_beast_host": "gallant_path-205",                                                      // 喧闹兽众
        "ancient_ironquill": "gallant_path-206",                                                     // 太古硬猬兽
        // #endregion gallant_path
    },
    "loading_tip": {
        // #region loading_tip
        "mondstadt-0": "loading_tip-1001",                                                           // 蒙德城
        "liyue_harbor": "loading_tip-1002",                                                          // 璃月港
        "mondstadt-1": "loading_tip-1003",                                                           // 蒙德
        "liyue-0": "loading_tip-1004",                                                               // 璃月
        "forging-0": "loading_tip-1006",                                                             // 锻造
        "forging-1": "loading_tip-1007",                                                             // 锻造
        "forging-2": "loading_tip-1008",                                                             // 锻造
        "adventurers_guild-0": "loading_tip-1009",                                                   // 冒险家协会
        "adventurers_guild-1": "loading_tip-1010",                                                   // 冒险家协会
        "crafting-0": "loading_tip-1011",                                                            // 合成
        "crafting-1": "loading_tip-1012",                                                            // 合成
        "crafting-2": "loading_tip-1013",                                                            // 合成
        "stamina-0": "loading_tip-1014",                                                             // 体力
        "stamina-1": "loading_tip-1015",                                                             // 体力
        "stamina-2": "loading_tip-1016",                                                             // 体力
        "teleport_waypoints": "loading_tip-1017",                                                    // 传送锚点
        "cooking-0": "loading_tip-1018",                                                             // 烹饪
        "cooking-1": "loading_tip-1019",                                                             // 烹饪
        "cooking-2": "loading_tip-1020",                                                             // 烹饪
        "cooking-3": "loading_tip-1021",                                                             // 烹饪
        "cooking-4": "loading_tip-1022",                                                             // 烹饪
        "cooking-5": "loading_tip-1023",                                                             // 烹饪
        "cooking-6": "loading_tip-1024",                                                             // 烹饪
        "elemental_sigils-0": "loading_tip-1025",                                                    // 元素之印
        "elemental_sigils-1": "loading_tip-1026",                                                    // 元素之印
        "elemental_sigils-2": "loading_tip-1027",                                                    // 元素之印
        "paimon": "loading_tip-1028",                                                                // 派蒙
        "doors_of_resurrection": "loading_tip-1029",                                                 // 复苏之门
        "riding_the_wind": "loading_tip-1030",                                                       // 乘风而行
        "anemograna-0": "loading_tip-1031",                                                          // 风种子
        "treasure_hoarders": "loading_tip-1032",                                                     // 盗宝团
        "constellations": "loading_tip-1033",                                                        // 命之座
        "statues_lost_oculi-0": "loading_tip-1034",                                                  // 散失神瞳
        "statues_lost_oculi-1": "loading_tip-1035",                                                  // 散失神瞳
        "seelie-0": "loading_tip-1036",                                                              // 仙灵
        "an_ancient_tree": "loading_tip-1037",                                                       // 古树
        "loading_tip-original_resin-0": "loading_tip-1038",                                          // 原粹树脂
        "domains": "loading_tip-1039",                                                               // 秘境
        "petrified_tree": "loading_tip-1040",                                                        // 石化古树
        "loading_tip-original_resin-1": "loading_tip-1041",                                          // 原粹树脂
        "loading_tip-ley_line_blossom-0": "loading_tip-1042",                                        // 地脉之花
        "sourcing_items": "loading_tip-1043",                                                        // 物品
        "time-0": "loading_tip-1044",                                                                // 时间
        "ley_lines-0": "loading_tip-1045",                                                           // 地脉
        "weather": "loading_tip-1046",                                                               // 天气
        "slimes": "loading_tip-1047",                                                                // 史莱姆
        "elemental_monuments-0": "loading_tip-1048",                                                 // 元素方碑
        "elemental_monuments-1": "loading_tip-1049",                                                 // 元素方碑
        "exploration_and_adventure-0": "loading_tip-1050",                                           // 探索与冒险
        "exploration_and_adventure-1": "loading_tip-1051",                                           // 探索与冒险
        "exploration_and_adventure-2": "loading_tip-1052",                                           // 探索与冒险
        "exploration_and_adventure-3": "loading_tip-1053",                                           // 探索与冒险
        "exploration_and_adventure-4": "loading_tip-1054",                                           // 探索与冒险
        "exploration_and_adventure-5": "loading_tip-1055",                                           // 探索与冒险
        "exploration_and_adventure-6": "loading_tip-1056",                                           // 探索与冒险
        "exploration_and_adventure-7": "loading_tip-1057",                                           // 探索与冒险
        "dandelions": "loading_tip-1058",                                                            // 蒲公英
        "if_at_first_you_dont_succeed-0": "loading_tip-1059",                                        // 永不放弃
        "if_at_first_you_dont_succeed-1": "loading_tip-1060",                                        // 永不放弃
        "ley_line_disorder-0": "loading_tip-1065",                                                   // 地脉异常
        "ley_line_disorder-1": "loading_tip-1066",                                                   // 地脉异常
        "shrines_of_depths": "loading_tip-1067",                                                     // 地灵龛
        "elements-0": "loading_tip-1068",                                                            // 元素
        "elements-1": "loading_tip-1069",                                                            // 元素
        "elements-2": "loading_tip-1070",                                                            // 元素
        "elemental_reaction-0": "loading_tip-1071",                                                  // 元素反应
        "elemental_reaction-1": "loading_tip-1072",                                                  // 元素反应
        "elemental_reaction-2": "loading_tip-1073",                                                  // 元素反应
        "elemental_reaction-3": "loading_tip-1074",                                                  // 元素反应
        "elemental_reaction-4": "loading_tip-1075",                                                  // 元素反应
        "elemental_reaction-5": "loading_tip-1076",                                                  // 元素反应
        "elemental_reaction-6": "loading_tip-1077",                                                  // 元素反应
        "elemental_reaction-7": "loading_tip-1078",                                                  // 元素反应
        "elemental_reaction-8": "loading_tip-1079",                                                  // 元素反应
        "elemental_reaction-9": "loading_tip-1080",                                                  // 元素反应
        "elemental_reaction-10": "loading_tip-1081",                                                 // 元素反应
        "elemental_reaction-11": "loading_tip-1082",                                                 // 元素反应
        "elemental_reaction-12": "loading_tip-1083",                                                 // 元素反应
        "elemental_reaction-13": "loading_tip-1084",                                                 // 元素反应
        "elemental_reaction-14": "loading_tip-1085",                                                 // 元素反应
        "combat-0": "loading_tip-1086",                                                              // 战斗
        "leveling_up-0": "loading_tip-1087",                                                         // 角色培养
        "leveling_up-1": "loading_tip-1088",                                                         // 角色培养
        "artifacts-0": "loading_tip-1089",                                                           // 圣遗物
        "artifacts-1": "loading_tip-1090",                                                           // 圣遗物
        "artifacts-2": "loading_tip-1091",                                                           // 圣遗物
        "weapons-0": "loading_tip-1092",                                                             // 武器
        "weapons-1": "loading_tip-1093",                                                             // 武器
        "weapons-2": "loading_tip-1094",                                                             // 武器
        "weapons-3": "loading_tip-1095",                                                             // 武器
        "weapons-4": "loading_tip-1096",                                                             // 武器
        "mora-0": "loading_tip-1097",                                                                // 摩拉
        "mora-1": "loading_tip-1098",                                                                // 摩拉
        "spiral_abyss-0": "loading_tip-1099",                                                        // 深境螺旋
        "spiral_abyss-1": "loading_tip-1101",                                                        // 深境螺旋
        "spiral_abyss-2": "loading_tip-1102",                                                        // 深境螺旋
        "spiral_abyss-3": "loading_tip-1103",                                                        // 深境螺旋
        "spiral_abyss-4": "loading_tip-1104",                                                        // 深境螺旋
        "spiral_abyss-5": "loading_tip-1105",                                                        // 深境螺旋
        "spiral_abyss-6": "loading_tip-1106",                                                        // 深境螺旋
        "spiral_abyss-7": "loading_tip-1108",                                                        // 深境螺旋
        "geograna": "loading_tip-1109",                                                              // 岩种子
        "seelie-1": "loading_tip-1110",                                                              // 仙灵
        "loading_tip-ley_line_blossom-1": "loading_tip-1111",                                        // 地脉之花
        "destroying_items": "loading_tip-1113",                                                      // 摧毁物品
        "combat_talent": "loading_tip-1114",                                                         // 战斗天赋
        "world_quests-0": "loading_tip-1115",                                                        // 世界任务
        "world_quests-1": "loading_tip-1116",                                                        // 世界任务
        "expeditions": "loading_tip-1117",                                                           // 派遣
        "energy": "loading_tip-1118",                                                                // 元素能量
        "equipment_enhancement": "loading_tip-1119",                                                 // 装备强化
        "ruins_torches": "loading_tip-1120",                                                         // 遗迹火炬
        "infusion_stones": "loading_tip-1121",                                                       // 突变石
        "elemental_nodes": "loading_tip-1122",                                                       // 元素试炼仪
        "time-1": "loading_tip-1123",                                                                // 时间
        "co_op_mode-0": "loading_tip-1124",                                                          // 多人游戏
        "co_op_mode-1": "loading_tip-1125",                                                          // 多人游戏
        "co_op_mode-2": "loading_tip-1126",                                                          // 多人游戏
        "loading_tip-settings": "loading_tip-1127",                                                  // 设置
        "daily_commissions": "loading_tip-1128",                                                     // 每日委托
        "quests-0": "loading_tip-1129",                                                              // 任务
        "taking_photos": "loading_tip-1130",                                                         // 拍照
        "wind_gliders": "loading_tip-1131",                                                          // 风之翼
        "quests-1": "loading_tip-1132",                                                              // 任务
        "quests-2": "loading_tip-1133",                                                              // 任务
        "quests-3": "loading_tip-1134",                                                              // 任务
        "character_archive-0": "loading_tip-1135",                                                   // 角色图鉴
        "character_archive-1": "loading_tip-1136",                                                   // 角色图鉴
        "city_reputation_requests-0": "loading_tip-1137",                                            // 城市声望·居民请求
        "city_reputation_bounties-0": "loading_tip-1138",                                            // 城市声望·讨伐悬赏
        "city_reputation-0": "loading_tip-1139",                                                     // 城市声望
        "city_reputation-1": "loading_tip-1140",                                                     // 城市声望
        "exploration_and_adventure-8": "loading_tip-1141",                                           // 探索与冒险
        "city_reputation_requests-1": "loading_tip-1142",                                            // 城市声望·居民请求
        "city_reputation_bounties-1": "loading_tip-1143",                                            // 城市声望·讨伐悬赏
        "city_reputation-2": "loading_tip-1144",                                                     // 城市声望
        "city_reputation-3": "loading_tip-1145",                                                     // 城市声望
        "books": "loading_tip-1146",                                                                 // 书籍
        "adventurers_guild-2": "loading_tip-1147",                                                   // 冒险家协会
        "loading_tip-wolvendom": "loading_tip-1148",                                                 // 奔狼领
        "lupical": "loading_tip-1149",                                                               // 「卢皮卡」
        "dvalin": "loading_tip-1150",                                                                // 特瓦林
        "fatui-0": "loading_tip-1151",                                                               // 愚人众
        "gliding_license": "loading_tip-1152",                                                       // 飞行执照
        "millelith": "loading_tip-1153",                                                             // 千岩军
        "fatui-1": "loading_tip-1154",                                                               // 愚人众
        "abode": "loading_tip-1155",                                                                 // 「洞天」
        "mare_jivari": "loading_tip-1156",                                                           // 烬寂海
        "dangerous_flora-0": "loading_tip-1157",                                                     // 危险的植物
        "loading_tip-amber": "loading_tip-1158",                                                     // 琥珀
        "cocogoat": "loading_tip-1159",                                                              // 椰羊
        "liyue-1": "loading_tip-1160",                                                               // 璃月
        "combat-1": "loading_tip-1161",                                                              // 战斗
        "fatui-2": "loading_tip-1162",                                                               // 愚人众
        "abyss_order-0": "loading_tip-1163",                                                         // 深渊教团
        "abyss_order-1": "loading_tip-1164",                                                         // 深渊教团
        "wangshu_inn": "loading_tip-1165",                                                           // 望舒客栈
        "mondstadt-2": "loading_tip-1166",                                                           // 蒙德
        "fatui-3": "loading_tip-1167",                                                               // 愚人众
        "fatui-4": "loading_tip-1168",                                                               // 愚人众
        "qixing": "loading_tip-1169",                                                                // 「七星」
        "dangerous_flora-1": "loading_tip-1170",                                                     // 危险的植物
        "frostbearing_tree-0": "loading_tip-1171",                                                   // 忍冬之树
        "loading_tip-shields-0": "loading_tip-1172",                                                 // 护盾
        "adventurers_guild-3": "loading_tip-1173",                                                   // 冒险家协会
        "seelie-2": "loading_tip-1174",                                                              // 仙灵
        "loading_tip-subzero_climate-0": "loading_tip-1175",                                         // 极寒环境
        "loading_tip-scarlet_quartz-0": "loading_tip-1176",                                          // 深赤之石
        "loading_tip-subzero_climate-1": "loading_tip-1177",                                         // 极寒环境
        "dragonspine-0": "loading_tip-1178",                                                         // 龙脊雪山
        "loading_tip-scarlet_quartz-1": "loading_tip-1179",                                          // 深赤之石
        "the_fatui": "loading_tip-1180",                                                             // 愚人众
        "adventurers_guild-4": "loading_tip-1181",                                                   // 冒险家协会
        "dragonspine-1": "loading_tip-1182",                                                         // 龙脊雪山
        "loading_tip-subzero_climate-2": "loading_tip-1183",                                         // 极寒环境
        "loading_tip-scarlet_quartz-2": "loading_tip-1184",                                          // 深赤之石
        "anemograna-1": "loading_tip-1185",                                                          // 风种子
        "frostbearing_tree-1": "loading_tip-1186",                                                   // 忍冬之树
        "loading_tip-subzero_climate-3": "loading_tip-1187",                                         // 极寒环境
        "loading_tip-subzero_climate-4": "loading_tip-1188",                                         // 极寒环境
        "exploration_and_adventure-9": "loading_tip-1189",                                           // 探索与冒险
        "exploration_and_adventure-10": "loading_tip-1190",                                          // 探索与冒险
        "dragonspine-2": "loading_tip-1191",                                                         // 龙脊雪山
        "dragonspine-3": "loading_tip-1192",                                                         // 龙脊雪山
        "dragonspine-4": "loading_tip-1193",                                                         // 龙脊雪山
        "dragonspine-5": "loading_tip-1194",                                                         // 龙脊雪山
        "dragonspine-6": "loading_tip-1195",                                                         // 龙脊雪山
        "elemental_mastery": "loading_tip-1196",                                                     // 元素精通
        "loading_tip-shields-1": "loading_tip-1197",                                                 // 护盾
        "loading_tip-ancient_rime": "loading_tip-1198",                                              // 远古坚冰
        "frostbearing_tree-2": "loading_tip-1199",                                                   // 忍冬之树
        "world": "loading_tip-1200",                                                                 // 世界
        "elements-3": "loading_tip-1201",                                                            // 元素
        "loading_tip-geovishap-0": "loading_tip-1202",                                               // 岩龙蜥
        "loading_tip-geovishap-1": "loading_tip-1203",                                               // 岩龙蜥
        "wangsheng_funeral_parlor": "loading_tip-1204",                                              // 「往生堂」
        "the_yakshas-0": "loading_tip-1205",                                                         // 「仙众夜叉」
        "the_yakshas-1": "loading_tip-1206",                                                         // 「仙众夜叉」
        "abyss_order-2": "loading_tip-1207",                                                         // 深渊教团
        "combat-2": "loading_tip-1208",                                                              // 战斗
        "combat-3": "loading_tip-1209",                                                              // 战斗
        "quest": "loading_tip-1210",                                                                 // 任务
        "combat-4": "loading_tip-1211",                                                              // 战斗
        "loading_tip-adventure_rank": "loading_tip-1212",                                            // 冒险等阶
        "realm_layout": "loading_tip-1213",                                                          // 洞天形态
        "teapot_traveling_salesman": "loading_tip-1214",                                             // 周游壶灵
        "furnishings": "loading_tip-1215",                                                           // 摆设
        "wood": "loading_tip-1216",                                                                  // 木材
        "loading_tip-serenitea_pot-0": "loading_tip-1217",                                           // 尘歌壶
        "azhdaha": "loading_tip-1218",                                                               // 「若陀龙王」
        "golden_apple_archipelago-0": "loading_tip-1219",                                            // 金苹果群岛
        "golden_apple_archipelago-1": "loading_tip-1220",                                            // 金苹果群岛
        "map_tabs": "loading_tip-1222",                                                              // 地图页签
        "golden_apple_archipelago-2": "loading_tip-1223",                                            // 金苹果群岛
        "golden_apple_archipelago-3": "loading_tip-1224",                                            // 金苹果群岛
        "golden_apple_archipelago-4": "loading_tip-1225",                                            // 金苹果群岛
        "loading_tip-serenitea_pot-1": "loading_tip-1226",                                           // 尘歌壶
        "loading_tip-serenitea_pot-2": "loading_tip-1227",                                           // 尘歌壶
        "waverider": "loading_tip-1228",                                                             // 浪船
        "golden_apple_archipelago-5": "loading_tip-1229",                                            // 金苹果群岛
        "wind_blessed_harpasta": "loading_tip-1230",                                                 // 风佑之羽球
        "dodo_king": "loading_tip-1231",                                                             // 嘟嘟大魔王
        "inazuma-0": "loading_tip-1236",                                                             // 稻妻
        "vision_hunt_decree": "loading_tip-1237",                                                    // 「眼狩令」
        "inazuma-1": "loading_tip-1238",                                                             // 稻妻
        "forge": "loading_tip-1239",                                                                 // 锻造
        "cook": "loading_tip-1240",                                                                  // 烹饪
        "elemental_sigils-3": "loading_tip-1241",                                                    // 元素之印
        "loading_tip-electrograna-0": "loading_tip-1242",                                            // 雷种子
        "loading_tip-electrograna-1": "loading_tip-1243",                                            // 雷种子
        "loading_tip-electrograna-2": "loading_tip-1244",                                            // 雷种子
        "grand_narukami_shrine-0": "loading_tip-1245",                                               // 鸣神大社
        "city_reputation_requests-2": "loading_tip-1246",                                            // 城市声望·居民请求
        "city_reputation_bounties-2": "loading_tip-1247",                                            // 城市声望·讨伐悬赏
        "city_reputation-4": "loading_tip-1248",                                                     // 城市声望
        "city_reputation-5": "loading_tip-1249",                                                     // 城市声望
        "inazuma_city": "loading_tip-1250",                                                          // 稻妻城
        "inazuma-2": "loading_tip-1251",                                                             // 稻妻
        "inazuma-3": "loading_tip-1252",                                                             // 稻妻
        "inazuma-4": "loading_tip-1253",                                                             // 稻妻
        "inazuma-5": "loading_tip-1254",                                                             // 稻妻
        "kamera": "loading_tip-1255",                                                                // 「留影机」
        "special_temari": "loading_tip-1256",                                                        // 特制的「手鞠」
        "loading_tip-tatarasuna-0": "loading_tip-1257",                                              // 踏鞴砂
        "loading_tip-tatarasuna-1": "loading_tip-1258",                                              // 踏鞴砂
        "fatui-5": "loading_tip-1259",                                                               // 愚人众
        "inazuma-6": "loading_tip-1260",                                                             // 稻妻
        "grand_narukami_shrine-1": "loading_tip-1262",                                               // 鸣神大社
        "grand_narukami_shrine-2": "loading_tip-1263",                                               // 鸣神大社
        "grand_narukami_shrine-3": "loading_tip-1264",                                               // 鸣神大社
        "yashiro_commission": "loading_tip-1265",                                                    // 社奉行
        "inazuma-7": "loading_tip-1266",                                                             // 稻妻
        "vision": "loading_tip-1267",                                                                // 神之眼
        "inazuma-8": "loading_tip-1268",                                                             // 稻妻
        "inazuma-9": "loading_tip-1269",                                                             // 稻妻
        "inazuma-10": "loading_tip-1271",                                                            // 稻妻
        "inazuma-11": "loading_tip-1272",                                                            // 稻妻
        "kamuijima_cannon": "loading_tip-1273",                                                      // 「神居岛崩炮」
        "memento_lens": "loading_tip-1274",                                                          // 「留念镜」
        "adventure": "loading_tip-1275",                                                             // 冒险
        "watatsumi_island-0": "loading_tip-1276",                                                    // 海祇岛
        "seirai_island-0": "loading_tip-1277",                                                       // 清籁岛
        "plane_of_euthymia": "loading_tip-1278",                                                     // 「一心净土」
        "yashiori_island": "loading_tip-1279",                                                       // 八酝岛
        "shuumatsuban": "loading_tip-1280",                                                          // 「终末番」
        "fatui-6": "loading_tip-1281",                                                               // 愚人众
        "seirai_island-1": "loading_tip-1282",                                                       // 清籁岛
        "seirai_island-2": "loading_tip-1283",                                                       // 清籁岛
        "seirai_island-3": "loading_tip-1284",                                                       // 清籁岛
        "seirai_island-4": "loading_tip-1285",                                                       // 清籁岛
        "seirai_island-5": "loading_tip-1286",                                                       // 清籁岛
        "watatsumi_island-1": "loading_tip-1287",                                                    // 海祇岛
        "inazuma-12": "loading_tip-1288",                                                            // 稻妻
        "watatsumi_island-2": "loading_tip-1289",                                                    // 海祇岛
        "watatsumi_island-3": "loading_tip-1291",                                                    // 海祇岛
        "loading_tip-fishing-0": "loading_tip-1292",                                                 // 钓鱼
        "loading_tip-fishing-1": "loading_tip-1293",                                                 // 钓鱼
        "loading_tip-fishing-2": "loading_tip-1294",                                                 // 钓鱼
        "loading_tip-fishing-3": "loading_tip-1295",                                                 // 钓鱼
        "loading_tip-fishing-4": "loading_tip-1296",                                                 // 钓鱼
        "tsurumi_island-0": "loading_tip-1297",                                                      // 鹤观
        "tsurumi_island-1": "loading_tip-1298",                                                      // 鹤观
        "tsurumi_island-2": "loading_tip-1299",                                                      // 鹤观
        "loading_tip-the_rule_of_three": "loading_tip-1300",                                         // 「万事皆三」
        "tsurumi_island-3": "loading_tip-1301",                                                      // 鹤观
        "thunderbird-0": "loading_tip-1302",                                                         // 「雷鸟」
        "tsurumi_island-4": "loading_tip-1303",                                                      // 鹤观
        "tsurumi_island-5": "loading_tip-1304",                                                      // 鹤观
        "tsurumi_island-6": "loading_tip-1305",                                                      // 鹤观
        "thunderbird-1": "loading_tip-1306",                                                         // 「雷鸟」
        "tsurumi_island-7": "loading_tip-1307",                                                      // 鹤观
        "tsurumi_island-8": "loading_tip-1308",                                                      // 鹤观
        "onikabuto": "loading_tip-1309",                                                             // 鬼兜虫
        "loading_tip-omni_ubiquity_net-0": "loading_tip-1310",                                       // 「四方八方之网」
        "loading_tip-omni_ubiquity_net-1": "loading_tip-1311",                                       // 「四方八方之网」
        "loading_tip-omni_ubiquity_net-2": "loading_tip-1312",                                       // 「四方八方之网」
        "combat-5": "loading_tip-1313",                                                              // 战斗
        "enkanomiya-0": "loading_tip-1314",                                                          // 渊下宫
        "enkanomiya-1": "loading_tip-1315",                                                          // 渊下宫
        "bathysmal_vishap": "loading_tip-1316",                                                      // 深海龙蜥
        "enkanomiya-2": "loading_tip-1317",                                                          // 渊下宫
        "sinshades": "loading_tip-1318",                                                             // 罪影
        "bloodbranch_coral": "loading_tip-1319",                                                     // 血枝珊瑚
        "day_and_night_cycles": "loading_tip-1320",                                                  // 昼夜转换
        "key_sigils-0": "loading_tip-1321",                                                          // 键纹
        "key_sigils-1": "loading_tip-1322",                                                          // 键纹
        "sunfire_phantasms": "loading_tip-1323",                                                     // 阳炎之幻
        "the_encroaching_dark": "loading_tip-1324",                                                  // 黑雾侵蚀
        "loading_tip-bokuso_box": "loading_tip-1325",                                                // 睦疏之匣
        "statue_of_the_vassals": "loading_tip-1326",                                                 // 御使雕像
        "tokoyo_legume": "loading_tip-1327",                                                         // 常世之荚
        "corrupted_waypoints": "loading_tip-1328",                                                   // 污染的锚点
        "a_reach_too_far": "loading_tip-1329",                                                       // 手长莫及
        "gateway_offering": "loading_tip-1330",                                                      // 路飨祭
        "light_realm": "loading_tip-1331",                                                           // 光界
        "vassals_of_watatsumi": "loading_tip-1332",                                                  // 海祇御使
        "reptilians": "loading_tip-1333",                                                            // 蜥蜴人
        "the_chasm-0": "loading_tip-1334",                                                           // 层岩巨渊
        "dark_mud-0": "loading_tip-1335",                                                            // 「黑泥」
        "lumenstone-0": "loading_tip-1336",                                                          // 「流明石」
        "loading_tip-lumenstone_adjuvant-0": "loading_tip-1337",                                     // 「流明石触媒」
        "lumenstone-1": "loading_tip-1338",                                                          // 「流明石」
        "lumenstone-2": "loading_tip-1339",                                                          // 「流明石」
        "the_chasm-1": "loading_tip-1340",                                                           // 层岩巨渊
        "the_chasm_exploration_team": "loading_tip-1341",                                            // 「层岩巨渊勘探队」
        "the_chasm-2": "loading_tip-1342",                                                           // 层岩巨渊
        "fatui-7": "loading_tip-1343",                                                               // 愚人众
        "the_chasm-3": "loading_tip-1344",                                                           // 层岩巨渊
        "the_chasm-4": "loading_tip-1345",                                                           // 层岩巨渊
        "the_chasm-5": "loading_tip-1346",                                                           // 层岩巨渊
        "shroom_kin-0": "loading_tip-1347",                                                          // 蕈类
        "shroom_kin-1": "loading_tip-1348",                                                          // 蕈类
        "adventurers_guild-5": "loading_tip-1349",                                                   // 冒险家协会
        "dark_mud-1": "loading_tip-1350",                                                            // 「黑泥」
        "dark_mud-2": "loading_tip-1351",                                                            // 「黑泥」
        "loading_tip-lumenstone_adjuvant-1": "loading_tip-1352",                                     // 「流明石触媒」
        "loading_tip-lumenstone_adjuvant-2": "loading_tip-1353",                                     // 「流明石触媒」
        "the_chasm-6": "loading_tip-1354",                                                           // 层岩巨渊
        "the_chasm-7": "loading_tip-1355",                                                           // 层岩巨渊
        "spoutrock": "loading_tip-1356",                                                             // 喷气岩
        "the_chasm-8": "loading_tip-1357",                                                           // 层岩巨渊
        "loading_tip-lumenstone_adjuvant-3": "loading_tip-1358",                                     // 「流明石触媒」
        "the_chasm-9": "loading_tip-1359",                                                           // 层岩巨渊
        "the_chasm-10": "loading_tip-1360",                                                          // 层岩巨渊
        "seelie-3": "loading_tip-1361",                                                              // 仙灵
        "seven_star_array": "loading_tip-1362",                                                      // 「七星阵法」
        "adventurers_guild-6": "loading_tip-1363",                                                   // 冒险家协会
        "ministry_of_civil_affairs_specialist": "loading_tip-1364",                                  // 「总务司专员」
        "the_chasm-11": "loading_tip-1365",                                                          // 层岩巨渊
        "weasel_thief": "loading_tip-1366",                                                          // 盗宝鼬
        "mirage_exploration-0": "loading_tip-1367",                                                  // 探索幻境
        "cloudleisure_steps": "loading_tip-1368",                                                    // 悠悠云阶
        "miitoboru": "loading_tip-1369",                                                             // 「大肉丸」
        "mysterious_pool": "loading_tip-1370",                                                       // 奇妙的水池
        "night_ravens-0": "loading_tip-1371",                                                        // 夜鸦
        "gaze_of_the_deep": "loading_tip-1372",                                                      // 幽邃鸦眼
        "night_ravens-1": "loading_tip-1373",                                                        // 夜鸦
        "golden_apple_archipelago-6": "loading_tip-1374",                                            // 金苹果群岛
        "mirage_exploration-1": "loading_tip-1375",                                                  // 探索幻境
        "golden_apple_archipelago-7": "loading_tip-1376",                                            // 金苹果群岛
        "mirage_exploration-2": "loading_tip-1377",                                                  // 探索幻境
        "prismatic_rampart": "loading_tip-1378",                                                     // 斑彩箭台
        "melodic_omamori": "loading_tip-1379",                                                       // 流韵御守
        "golden_apple_archipelago-8": "loading_tip-1380",                                            // 金苹果群岛
        "golden_apple_archipelago-9": "loading_tip-1381",                                            // 金苹果群岛
        "mirage_exploration-3": "loading_tip-1382",                                                  // 探索幻境
        "elemental_reactions-0": "loading_tip-1383",                                                 // 元素反应
        "elemental_reactions-1": "loading_tip-1384",                                                 // 元素反应
        "elemental_reactions-2": "loading_tip-1385",                                                 // 元素反应
        "elemental_reactions-3": "loading_tip-1386",                                                 // 元素反应
        "elemental_reactions-4": "loading_tip-1387",                                                 // 元素反应
        "elemental_reactions-5": "loading_tip-1388",                                                 // 元素反应
        "elemental_reactions-6": "loading_tip-1389",                                                 // 元素反应
        "elemental_reactions-7": "loading_tip-1390",                                                 // 元素反应
        "sumeru-0": "loading_tip-1391",                                                              // 须弥
        "sumeru-1": "loading_tip-1392",                                                              // 须弥
        "sumeru-2": "loading_tip-1393",                                                              // 须弥
        "dendrograna-0": "loading_tip-1394",                                                         // 草种子
        "dendrograna-1": "loading_tip-1395",                                                         // 草种子
        "the_withering-0": "loading_tip-1396",                                                       // 死域
        "the_withering-1": "loading_tip-1397",                                                       // 死域
        "the_withering-2": "loading_tip-1398",                                                       // 死域
        "dendrograna-2": "loading_tip-1399",                                                         // 草种子
        "the_withering-3": "loading_tip-1400",                                                       // 死域
        "the_withering-4": "loading_tip-1401",                                                       // 死域
        "aranara-0": "loading_tip-1402",                                                             // 兰那罗
        "the_varuna_contraption-0": "loading_tip-1403",                                              // 「法留纳神机」
        "vamadha": "loading_tip-1404",                                                               // 「桓摩达」
        "ruin_golem-0": "loading_tip-1405",                                                          // 「遗迹巨像」
        "sumeru-3": "loading_tip-1406",                                                              // 须弥
        "aranara-1": "loading_tip-1407",                                                             // 兰那罗
        "aranara-2": "loading_tip-1408",                                                             // 兰那罗
        "aranara-3": "loading_tip-1409",                                                             // 兰那罗
        "sumeru-4": "loading_tip-1410",                                                              // 须弥
        "aranara-4": "loading_tip-1411",                                                             // 兰那罗
        "sumeru-5": "loading_tip-1412",                                                              // 须弥
        "nara_varuna": "loading_tip-1413",                                                           // 「那菈法留纳」
        "viparyas": "loading_tip-1414",                                                              // 「毗波耶」
        "sumeru-6": "loading_tip-1415",                                                              // 须弥
        "aranara-5": "loading_tip-1416",                                                             // 兰那罗
        "aranara-6": "loading_tip-1417",                                                             // 兰那罗
        "aranara-7": "loading_tip-1418",                                                             // 兰那罗
        "sumeru-7": "loading_tip-1419",                                                              // 须弥
        "sumeru-8": "loading_tip-1420",                                                              // 须弥
        "aranara-8": "loading_tip-1421",                                                             // 兰那罗
        "sumeru-9": "loading_tip-1422",                                                              // 须弥
        "sumeru-10": "loading_tip-1423",                                                             // 须弥
        "aranara-9": "loading_tip-1424",                                                             // 兰那罗
        "aranara-10": "loading_tip-1425",                                                            // 兰那罗
        "sumeru-11": "loading_tip-1426",                                                             // 须弥
        "sumeru-12": "loading_tip-1427",                                                             // 须弥
        "sumeru-13": "loading_tip-1428",                                                             // 须弥
        "aranara-11": "loading_tip-1429",                                                            // 兰那罗
        "sumeru-14": "loading_tip-1430",                                                             // 须弥
        "aranara-12": "loading_tip-1431",                                                            // 兰那罗
        "aranara-13": "loading_tip-1432",                                                            // 兰那罗
        "festival_utsava-0": "loading_tip-1433",                                                     // 「无忧节」
        "festival_utsava-1": "loading_tip-1434",                                                     // 「无忧节」
        "festival_utsava-2": "loading_tip-1435",                                                     // 「无忧节」
        "aranara-14": "loading_tip-1436",                                                            // 兰那罗
        "aranara-15": "loading_tip-1437",                                                            // 兰那罗
        "aranara-16": "loading_tip-1438",                                                            // 兰那罗
        "aranara-17": "loading_tip-1439",                                                            // 兰那罗
        "aranara-18": "loading_tip-1440",                                                            // 兰那罗
        "sumeru-15": "loading_tip-1441",                                                             // 须弥
        "vanarana-0": "loading_tip-1442",                                                            // 桓那兰那
        "vanarana-1": "loading_tip-1443",                                                            // 桓那兰那
        "vanarana-2": "loading_tip-1444",                                                            // 桓那兰那
        "aranara-19": "loading_tip-1445",                                                            // 兰那罗
        "seelie-4": "loading_tip-1446",                                                              // 「仙灵」
        "a_message_for_you-0": "loading_tip-1447",                                                   // 给「你」的信息
        "a_message_for_you-1": "loading_tip-1448",                                                   // 给「你」的信息
        "a_message_for_you-2": "loading_tip-1449",                                                   // 给「你」的信息
        "sumeru-16": "loading_tip-1450",                                                             // 须弥
        "sumeru-17": "loading_tip-1451",                                                             // 须弥
        "the_withering-5": "loading_tip-1452",                                                       // 死域
        "the_eremites-0": "loading_tip-1453",                                                        // 镀金旅团
        "kusava": "loading_tip-1454",                                                                // 「苦舍桓」
        "mawtiyima-0": "loading_tip-1455",                                                           // 「无郁夷摩」
        "mawtiyima-1": "loading_tip-1456",                                                           // 「无郁夷摩」
        "aranara-20": "loading_tip-1457",                                                            // 兰那罗
        "sumeru_city": "loading_tip-1458",                                                           // 须弥城
        "port_ormos": "loading_tip-1459",                                                            // 奥摩斯港
        "gandharva_ville": "loading_tip-1460",                                                       // 化城郭
        "sumeru-18": "loading_tip-1461",                                                             // 须弥
        "sumeru-19": "loading_tip-1462",                                                             // 须弥
        "sabzeruz_festival-0": "loading_tip-1463",                                                   // 「花神诞日」
        "sabzeruz_festival-1": "loading_tip-1464",                                                   // 「花神诞日」
        "the_eremites-1": "loading_tip-1465",                                                        // 镀金旅团
        "corps_of_thirty-0": "loading_tip-1466",                                                     // 「三十人团」
        "corps_of_thirty-1": "loading_tip-1467",                                                     // 「三十人团」
        "akasha-0": "loading_tip-1468",                                                              // 「虚空」
        "akasha-1": "loading_tip-1469",                                                              // 「虚空」
        "canned_knowledge-0": "loading_tip-1470",                                                    // 「罐装知识」
        "canned_knowledge-1": "loading_tip-1471",                                                    // 「罐装知识」
        "sumeru-20": "loading_tip-1472",                                                             // 须弥
        "sumeru-21": "loading_tip-1473",                                                             // 须弥
        "sumeru-22": "loading_tip-1474",                                                             // 须弥
        "irminsul-0": "loading_tip-1475",                                                            // 「世界树」
        "irminsul-1": "loading_tip-1476",                                                            // 「世界树」
        "eleazar-0": "loading_tip-1477",                                                             // 「魔鳞病」
        "forging-3": "loading_tip-1478",                                                             // 锻造
        "cooking-7": "loading_tip-1479",                                                             // 烹饪
        "elemental_reactions-8": "loading_tip-1480",                                                 // 元素反应
        "elemental_reactions-9": "loading_tip-1481",                                                 // 元素反应
        "elemental_reactions-10": "loading_tip-1482",                                                // 元素反应
        "aaru_village": "loading_tip-1483",                                                          // 阿如村
        "loading_tip-great_red_sand-0": "loading_tip-1484",                                          // 大赤沙海
        "loading_tip-great_red_sand-1": "loading_tip-1485",                                          // 大赤沙海
        "loading_tip-great_red_sand-2": "loading_tip-1486",                                          // 大赤沙海
        "loading_tip-great_red_sand-3": "loading_tip-1487",                                          // 大赤沙海
        "loading_tip-great_red_sand-4": "loading_tip-1488",                                          // 大赤沙海
        "the_mausoleum_of_king_deshret-0": "loading_tip-1489",                                       // 赤王陵
        "the_mausoleum_of_king_deshret-1": "loading_tip-1490",                                       // 赤王陵
        "the_mausoleum_of_king_deshret-2": "loading_tip-1491",                                       // 赤王陵
        "eye_of_the_sands": "loading_tip-1492",                                                      // 沙之眼
        "loading_tip-khaj_nisut-0": "loading_tip-1493",                                              // 圣显厅
        "loading_tip-khaj_nisut-1": "loading_tip-1494",                                              // 圣显厅
        "loading_tip-great_red_sand-5": "loading_tip-1495",                                          // 大赤沙海
        "loading_tip-great_red_sand-6": "loading_tip-1496",                                          // 大赤沙海
        "loading_tip-great_red_sand-7": "loading_tip-1497",                                          // 大赤沙海
        "the_eremites-2": "loading_tip-1498",                                                        // 镀金旅团
        "sumpter_beast_caravan": "loading_tip-1499",                                                 // 驮兽商队
        "the_wisdom_of_king_deshret-0": "loading_tip-1500",                                          // 赤王的智慧
        "the_wisdom_of_king_deshret-1": "loading_tip-1501",                                          // 赤王的智慧
        "the_wisdom_of_king_deshret-2": "loading_tip-1502",                                          // 赤王的智慧
        "loading_tip-scarlet_sand_slate-0": "loading_tip-1503",                                      // 赤沙石板
        "loading_tip-scarlet_sand_slate-1": "loading_tip-1504",                                      // 赤沙石板
        "fatui-8": "loading_tip-1505",                                                               // 愚人众
        "loading_tip-primal_construct-0": "loading_tip-1506",                                        // 元能构装体
        "loading_tip-primal_construct-1": "loading_tip-1507",                                        // 元能构装体
        "plinth_of_the_secret_rites": "loading_tip-1508",                                            // 秘仪台座
        "transparency_and_revelations": "loading_tip-1509",                                          // 透明与显形
        "replicator_keystone": "loading_tip-1510",                                                   // 拟构基石
        "primal_ember": "loading_tip-1511",                                                          // 元能火种
        "loading_tip-primal_obelisk": "loading_tip-1512",                                            // 元能尖碑
        "benben": "loading_tip-1513",                                                                // 「奔奔」
        "loading_tip-great_red_sand-8": "loading_tip-1514",                                          // 大赤沙海
        "loading_tip-great_red_sand-9": "loading_tip-1515",                                          // 大赤沙海
        "illusions": "loading_tip-1516",                                                             // 幻觉
        "ruin_golem-1": "loading_tip-1517",                                                          // 「遗迹巨像」
        "golden_rose-0": "loading_tip-1518",                                                         // 「金蔷薇」
        "golden_rose-1": "loading_tip-1519",                                                         // 「金蔷薇」
        "eleazar-1": "loading_tip-1520",                                                             // 「魔鳞病」
        "the_withering-6": "loading_tip-1521",                                                       // 死域
        "the_withering-7": "loading_tip-1522",                                                       // 死域
        "aranara-21": "loading_tip-1523",                                                            // 兰那罗
        "the_varuna_contraption-1": "loading_tip-1524",                                              // 「法留纳神机」
        "the_withering-8": "loading_tip-1525",                                                       // 死域
        "sabzeruz_festival-2": "loading_tip-1526",                                                   // 「花神诞日」
        "loading_tip-genius_invokation_tcg-0": "loading_tip-1527",                                   // 七圣召唤
        "loading_tip-genius_invokation_tcg-1": "loading_tip-1528",                                   // 七圣召唤
        "loading_tip-genius_invokation_tcg-2": "loading_tip-1529",                                   // 七圣召唤
        "loading_tip-genius_invokation_tcg-3": "loading_tip-1530",                                   // 七圣召唤
        "loading_tip-genius_invokation_tcg-4": "loading_tip-1531",                                   // 七圣召唤
        "loading_tip-genius_invokation_tcg-5": "loading_tip-1532",                                   // 七圣召唤
        "loading_tip-genius_invokation_tcg-6": "loading_tip-1533",                                   // 七圣召唤
        "loading_tip-genius_invokation_tcg-7": "loading_tip-1534",                                   // 七圣召唤
        "loading_tip-genius_invokation_tcg-8": "loading_tip-1535",                                   // 七圣召唤
        "loading_tip-genius_invokation_tcg-9": "loading_tip-1536",                                   // 七圣召唤
        "loading_tip-genius_invokation_tcg-10": "loading_tip-1537",                                  // 七圣召唤
        "loading_tip-genius_invokation_tcg-11": "loading_tip-1538",                                  // 七圣召唤
        "loading_tip-genius_invokation_tcg-12": "loading_tip-1539",                                  // 七圣召唤
        "loading_tip-genius_invokation_tcg-13": "loading_tip-1540",                                  // 七圣召唤
        "heated_battle_mode_omnipotent_guide": "loading_tip-1541",                                   // 热斗模式：万能向导
        "heated_battle_mode_the_profound_purpose_of_practice": "loading_tip-1542",                   // 热斗模式：修炼的奥义
        "heated_battle_mode_reinforcements": "loading_tip-1543",                                     // 热斗模式：全方位后援
        "desert_of_hadramaveth-0": "loading_tip-1544",                                               // 千壑沙地
        "desert_of_hadramaveth-1": "loading_tip-1545",                                               // 千壑沙地
        "desert_of_hadramaveth-2": "loading_tip-1546",                                               // 千壑沙地
        "desert_of_hadramaveth-3": "loading_tip-1547",                                               // 千壑沙地
        "mt_damavand-0": "loading_tip-1548",                                                         // 达马山
        "mt_damavand-1": "loading_tip-1549",                                                         // 达马山
        "mt_damavand-2": "loading_tip-1550",                                                         // 达马山
        "the_temples_forsaken-0": "loading_tip-1551",                                                // 神弃殿阁
        "the_temples_forsaken-1": "loading_tip-1552",                                                // 神弃殿阁
        "safhe_shatranj-0": "loading_tip-1553",                                                      // 「神的棋盘」
        "safhe_shatranj-1": "loading_tip-1554",                                                      // 「神的棋盘」
        "the_sands_of_three_canals-0": "loading_tip-1555",                                           // 「三运河之地」
        "the_sands_of_three_canals-1": "loading_tip-1556",                                           // 「三运河之地」
        "debris_of_panjvahe": "loading_tip-1557",                                                    // 「五绿洲」的孑遗
        "wenut-0": "loading_tip-1558",                                                               // 沙虫
        "wenut-1": "loading_tip-1559",                                                               // 沙虫
        "jinn-0": "loading_tip-1560",                                                                // 镇灵
        "jinn-1": "loading_tip-1561",                                                                // 镇灵
        "jinn-2": "loading_tip-1562",                                                                // 镇灵
        "jinn-3": "loading_tip-1563",                                                                // 镇灵
        "tanit_tribe-0": "loading_tip-1564",                                                         // 塔尼特部族
        "tanit_tribe-1": "loading_tip-1565",                                                         // 塔尼特部族
        "tanit_tribe-2": "loading_tip-1566",                                                         // 塔尼特部族
        "tanit_tribe-3": "loading_tip-1567",                                                         // 塔尼特部族
        "tanit_tribe-4": "loading_tip-1568",                                                         // 塔尼特部族
        "tanit_tribe-5": "loading_tip-1569",                                                         // 塔尼特部族
        "tanit_tribe-6": "loading_tip-1570",                                                         // 塔尼特部族
        "tanit_tribe-7": "loading_tip-1571",                                                         // 塔尼特部族
        "tanit_tribe-8": "loading_tip-1572",                                                         // 塔尼特部族
        "tanit_tribe-9": "loading_tip-1573",                                                         // 塔尼特部族
        "tanit_tribe-10": "loading_tip-1574",                                                        // 塔尼特部族
        "tanit_tribe-11": "loading_tip-1575",                                                        // 塔尼特部族
        "loading_tip-scarlet_sand_slate-2": "loading_tip-1576",                                      // 赤沙石板
        "mechanism_guards": "loading_tip-1577",                                                      // 机关守卫
        "jinn-4": "loading_tip-1578",                                                                // 镇灵
        "jinn-5": "loading_tip-1579",                                                                // 镇灵
        "the_eternal_oasis": "loading_tip-1580",                                                     // 「永恒绿洲」
        "ruin_golem-2": "loading_tip-1581",                                                          // 「遗迹巨像」
        "heated_battle_mode_tactical_formation": "loading_tip-1582",                                 // 热斗模式：列阵斗巧
        "pari-0": "loading_tip-1583",                                                                // 花灵
        "pari-1": "loading_tip-1584",                                                                // 花灵
        "pari-2": "loading_tip-1585",                                                                // 花灵
        "pari-3": "loading_tip-1586",                                                                // 花灵
        "the_sign_of_apaosha-0": "loading_tip-1587",                                                 // 「焚真之天象」
        "the_sign_of_apaosha-1": "loading_tip-1588",                                                 // 「焚真之天象」
        "yasnapati": "loading_tip-1589",                                                             // 谒颂主
        "khvarena": "loading_tip-1590",                                                              // 灵光
        "harvisptokhm-0": "loading_tip-1591",                                                        // 万种母树
        "harvisptokhm-1": "loading_tip-1592",                                                        // 万种母树
        "loading_tip-gray_crystals": "loading_tip-1593",                                             // 灰余晶
        "scions_of_the_khvarena": "loading_tip-1594",                                                // 灵光百种
        "loading_tip-nirodha_fruit": "loading_tip-1595",                                             // 苦离果
        "tunigi_hollow": "loading_tip-1596",                                                         // 荼泥黑渊
        "vourukasha_oasis-0": "loading_tip-1597",                                                    // 甘露花海
        "vourukasha_oasis-1": "loading_tip-1598",                                                    // 甘露花海
        "amrita": "loading_tip-1599",                                                                // 甘露活水
        "temir_mountains": "loading_tip-1600",                                                       // 铁穆山
        "order_of_skeptics-0": "loading_tip-1601",                                                   // 矫论团
        "order_of_skeptics-1": "loading_tip-1602",                                                   // 矫论团
        "korybantes-0": "loading_tip-1603",                                                          // 「俱利般地」
        "korybantes-1": "loading_tip-1604",                                                          // 「俱利般地」
        "nasuraia": "loading_tip-1605",                                                              // 「纳苏勒阿」
        "great_songs_of_khvarena": "loading_tip-1606",                                               // 灵光绝唱
        "rite_of_chinvat": "loading_tip-1607",                                                       // 离渡之仪
        "the_rite_of_ab_zohr": "loading_tip-1608",                                                   // 祭水之仪
        "twin_horned_chaplet-0": "loading_tip-1609",                                                 // 双角的花冠
        "twin_horned_chaplet-1": "loading_tip-1610",                                                 // 双角的花冠
        "cleansing_pilgrimage": "loading_tip-1611",                                                  // 净罪的巡礼路
        "hangeh_afrasiyab": "loading_tip-1612",                                                      // 逾渊地墟
        "azosite": "loading_tip-1613",                                                               // 「阿索斯物质」
        "defiled_chamber": "loading_tip-1614",                                                       // 「染境」
        "elemental_reactions-11": "loading_tip-1615",                                                // 元素反应
        "magic_invite": "loading_tip-1616",                                                          // 「神奇邀请函」
        "veluriyam_mirage": "loading_tip-1617",                                                      // 「琉形蜃境」
        "hydro_eidolons": "loading_tip-1618",                                                        // 「水形幻灵」
        "streaming_projectors": "loading_tip-1619",                                                  // 「聚流映灯」
        "choo_choo_cart": "loading_tip-1620",                                                        // 「呼呼飞车」
        "special_hide_and_seek": "loading_tip-1621",                                                 // 特别的「捉迷藏」
        "fairgrounds": "loading_tip-1622",                                                           // 「游园会」
        "hydro_creatures": "loading_tip-1623",                                                       // 水形动物
        "daiyas_three_day_reverie": "loading_tip-1624",                                              // 「黛依阿的三日遐想」
        "announcement_speakers": "loading_tip-1625",                                                 // 告示喇叭
        "source_of_all_waters-0": "loading_tip-1626",                                                // 万水之源
        "source_of_all_waters-1": "loading_tip-1627",                                                // 万水之源
        "source_of_all_waters-2": "loading_tip-1628",                                                // 万水之源
        "source_of_all_waters-3": "loading_tip-1629",                                                // 万水之源
        "great_terrestrial_lake-0": "loading_tip-1630",                                              // 陆上大湖
        "fontaine-0": "loading_tip-1631",                                                            // 枫丹
        "combat-6": "loading_tip-1632",                                                              // 战斗
        "combat-7": "loading_tip-1633",                                                              // 战斗
        "combat-8": "loading_tip-1634",                                                              // 战斗
        "combat-9": "loading_tip-1635",                                                              // 战斗
        "pneuma_and_ousia-0": "loading_tip-1636",                                                    // 芒性与荒性
        "pneuma_and_ousia-1": "loading_tip-1637",                                                    // 芒性与荒性
        "fontaine-1": "loading_tip-1638",                                                            // 枫丹
        "fontaine-2": "loading_tip-1639",                                                            // 枫丹
        "fontaine-3": "loading_tip-1640",                                                            // 枫丹
        "great_terrestrial_lake-1": "loading_tip-1641",                                              // 陆上大湖
        "fontaine-4": "loading_tip-1642",                                                            // 枫丹
        "great_terrestrial_lake-2": "loading_tip-1643",                                              // 陆上大湖
        "great_terrestrial_lake-3": "loading_tip-1644",                                              // 陆上大湖
        "pneuma_and_ousia-2": "loading_tip-1645",                                                    // 芒性与荒性
        "hydrogranum-0": "loading_tip-1646",                                                         // 水种子
        "hydrogranum-1": "loading_tip-1647",                                                         // 水种子
        "great_terrestrial_lake-4": "loading_tip-1648",                                              // 陆上大湖
        "fontaine-5": "loading_tip-1649",                                                            // 枫丹
        "court_of_fontaine": "loading_tip-1650",                                                     // 枫丹廷
        "forging-4": "loading_tip-1651",                                                             // 锻造
        "cooking-8": "loading_tip-1652",                                                             // 烹饪
        "elemental_sigils-4": "loading_tip-1653",                                                    // 元素之印
        "elemental_sigils-5": "loading_tip-1654",                                                    // 元素之印
        "city_reputation-6": "loading_tip-1655",                                                     // 城市声望
        "city_reputation-7": "loading_tip-1656",                                                     // 城市声望
        "city_reputation_requests-3": "loading_tip-1657",                                            // 城市声望·居民请求
        "city_reputation_bounties-3": "loading_tip-1658",                                            // 城市声望·讨伐悬赏
        "fontaine-6": "loading_tip-1659",                                                            // 枫丹
        "fontaine-7": "loading_tip-1660",                                                            // 枫丹
        "fontaine-8": "loading_tip-1661",                                                            // 枫丹
        "fontaine-9": "loading_tip-1662",                                                            // 枫丹
        "fontaine-10": "loading_tip-1663",                                                           // 枫丹
        "fontaine-11": "loading_tip-1664",                                                           // 枫丹
        "melusines-0": "loading_tip-1665",                                                           // 美露莘
        "melusines-1": "loading_tip-1666",                                                           // 美露莘
        "fontaine-12": "loading_tip-1667",                                                           // 枫丹
        "melusines-2": "loading_tip-1668",                                                           // 美露莘
        "melusines-3": "loading_tip-1669",                                                           // 美露莘
        "fortress_of_meropide-0": "loading_tip-1670",                                                // 梅洛彼得堡
        "fortress_of_meropide-1": "loading_tip-1671",                                                // 梅洛彼得堡
        "fortress_of_meropide-2": "loading_tip-1672",                                                // 梅洛彼得堡
        "credit_coupons-0": "loading_tip-1673",                                                      // 特许券
        "credit_coupons-1": "loading_tip-1674",                                                      // 特许券
        "welfare_meals-0": "loading_tip-1675",                                                       // 福利餐
        "welfare_meals-1": "loading_tip-1676",                                                       // 福利餐
        "pankration-0": "loading_tip-1677",                                                          // 「拳力斗技」
        "pankration-1": "loading_tip-1678",                                                          // 「拳力斗技」
        "rag_and_bone_shop": "loading_tip-1679",                                                     // 「破烂骨头商店」
        "welfare_meals-2": "loading_tip-1680",                                                       // 福利餐
        "fontaine_research_institute_of_kinetic_energy_engineering": "loading_tip-1681",             // 枫丹动能工程科学研究院
        "arkhium": "loading_tip-1682",                                                               // 始基矿
        "lord_artificer": "loading_tip-1683",                                                        // 「奇械公」
        "loading_tip-transformed_allogravity_condensed_water_body": "loading_tip-1684",              // 异变的「异重力凝水体」
        "loading_tip-stabilizer": "loading_tip-1685",                                                // 稳定器
        "energy_storage_device": "loading_tip-1686",                                                 // 储能装置
        "loading_tip-energy_transfer_terminal": "loading_tip-1687",                                  // 迁能终端
        "allogravity_condensed_water_body": "loading_tip-1688",                                      // 异重力凝水体
        "fontaine-13": "loading_tip-1689",                                                           // 枫丹
        "fontaine-14": "loading_tip-1690",                                                           // 枫丹
        "fontaine-15": "loading_tip-1691",                                                           // 枫丹
        "fontaine-16": "loading_tip-1692",                                                           // 枫丹
        "great_terrestrial_lake-5": "loading_tip-1693",                                              // 陆上大湖
        "fontaine-17": "loading_tip-1694",                                                           // 枫丹
        "fontaine-18": "loading_tip-1695",                                                           // 枫丹
        "fontaine-19": "loading_tip-1696",                                                           // 枫丹
        "heated_battle_mode_sprinting_stratagems": "loading_tip-1697",                               // 热斗模式：奇策竞驰
        "loading_tip-golden_carps_leap": "loading_tip-1698",                                         // 金鲤浮跃
        "loading_tip-wrathful_simulacrum": "loading_tip-1699",                                       // 「气鼓鼓仙像」
        "loading_tip-carefree_simulacrum": "loading_tip-1700",                                       // 「慢悠悠仙像」
        "loading_tip-flighty_simulacrum": "loading_tip-1701",                                        // 「轻飘飘仙像」
        "adeptal_energy-0": "loading_tip-1702",                                                      // 仙力
        "adeptal_energy-1": "loading_tip-1703",                                                      // 仙力
        "loading_tip-miasma-0": "loading_tip-1704",                                                  // 氲气
        "loading_tip-miasma-1": "loading_tip-1705",                                                  // 氲气
        "sacred_simulacra": "loading_tip-1706",                                                      // 仙像
        "qiaoying_village-0": "loading_tip-1707",                                                    // 翘英庄
        "qiaoying_village-1": "loading_tip-1708",                                                    // 翘英庄
        "qiaoying_village-2": "loading_tip-1709",                                                    // 翘英庄
        "qiaoying_village-3": "loading_tip-1710",                                                    // 翘英庄
        "qiaoying_village-4": "loading_tip-1711",                                                    // 翘英庄
        "yilong_wharf-0": "loading_tip-1712",                                                        // 遗珑埠
        "yilong_wharf-1": "loading_tip-1713",                                                        // 遗珑埠
        "yilong_wharf-2": "loading_tip-1714",                                                        // 遗珑埠
        "fujin-0": "loading_tip-1715",                                                               // 「浮锦」
        "fujin-1": "loading_tip-1716",                                                               // 「浮锦」
        "herblord": "loading_tip-1717",                                                              // 「药君」
        "the_mountain_lord": "loading_tip-1718",                                                     // 「山主」
        "adeptal_energy-2": "loading_tip-1719",                                                      // 仙力
        "suanni-0": "loading_tip-1720",                                                              // 「猊兽」
        "suanni-1": "loading_tip-1721",                                                              // 「猊兽」
        "wushou_dance": "loading_tip-1722",                                                          // 「舞兽戏」
        "chenyu_vale-0": "loading_tip-1723",                                                         // 沉玉谷
        "chenyu_vale-1": "loading_tip-1724",                                                         // 沉玉谷
        "chenyu_vale-2": "loading_tip-1725",                                                         // 沉玉谷
        "votive_rainjade": "loading_tip-1726",                                                       // 「祀珑」
        "spirit_carp": "loading_tip-1727",                                                           // 苍灵鲤
        "guhua_clan": "loading_tip-1728",                                                            // 古华派
        "bishui_river-0": "loading_tip-1729",                                                        // 碧水河
        "bishui_river-1": "loading_tip-1730",                                                        // 碧水河
        "bishui_river-2": "loading_tip-1731",                                                        // 碧水河
        "petrichor-0": "loading_tip-1732",                                                           // 佩特莉可镇
        "petrichor-1": "loading_tip-1733",                                                           // 佩特莉可镇
        "petrichor-2": "loading_tip-1734",                                                           // 佩特莉可镇
        "the_symphony-0": "loading_tip-1735",                                                        // 「乐章」
        "the_symphony-1": "loading_tip-1737",                                                        // 「乐章」
        "fortuna": "loading_tip-1738",                                                               // 「法图纳」
        "phobos-0": "loading_tip-1739",                                                              // 「福波斯」
        "phobos-1": "loading_tip-1740",                                                              // 「福波斯」
        "golem-0": "loading_tip-1741",                                                               // 魔像
        "golem-1": "loading_tip-1742",                                                               // 魔像
        "harmosts": "loading_tip-1743",                                                              // 调律师
        "remuria-0": "loading_tip-1745",                                                             // 雷穆利亚
        "remuria-1": "loading_tip-1746",                                                             // 雷穆利亚
        "machimos": "loading_tip-1747",                                                              // 马其莫斯
        "capitolium": "loading_tip-1748",                                                            // 卡皮托利姆
        "sea_of_bygone_eras-0": "loading_tip-1749",                                                  // 旧日之海
        "sea_of_bygone_eras-1": "loading_tip-1750",                                                  // 旧日之海
        "sea_of_bygone_eras-2": "loading_tip-1751",                                                  // 旧日之海
        "sea_of_bygone_eras-3": "loading_tip-1752",                                                  // 旧日之海
        "faded_castle-0": "loading_tip-1753",                                                        // 褪色城堡
        "faded_castle-1": "loading_tip-1754",                                                        // 褪色城堡
        "osse-0": "loading_tip-1755",                                                                // 小呜斯
        "loading_tip-monsieur_os": "loading_tip-1756",                                               // 呜斯先生
        "osse-1": "loading_tip-1757",                                                                // 「小呜斯」
        "loading_tip-ancient_autoharmonic_music_box": "loading_tip-1758",                            // 古老的自鸣音乐盒
        "scylla-0": "loading_tip-1759",                                                              // 斯库拉
        "scylla-1": "loading_tip-1760",                                                              // 斯库拉
        "scylla-2": "loading_tip-1761",                                                              // 斯库拉
        "loading_tip-washer_octopus": "loading_tip-1762",                                            // 螺帽章鱼
        "bayda_harbor": "loading_tip-1763",                                                          // 拜达港
        "bond_of_life": "loading_tip-1764",                                                          // 生命之契
        "imaginarium_theater-0": "loading_tip-1765",                                                 // 「幻想真境剧诗」
        "imaginarium_theater-1": "loading_tip-1766",                                                 // 「幻想真境剧诗」
        "imaginarium_theater-2": "loading_tip-1767",                                                 // 「幻想真境剧诗」
        "imaginarium_theater-3": "loading_tip-1768",                                                 // 「幻想真境剧诗」
        "wolfy-0": "loading_tip-1769",                                                               // 「小狼」
        "wolfy-1": "loading_tip-1770",                                                               // 「小狼」
        "wolfy-2": "loading_tip-1771",                                                               // 「小狼」
        "thespian_tricks-0": "loading_tip-1772",                                                     // 表演诀窍
        "thespian_tricks-1": "loading_tip-1773",                                                     // 表演诀窍
        "theater_lobby-0": "loading_tip-1774",                                                       // 剧演准备间
        "theater_lobby-1": "loading_tip-1775",                                                       // 剧演准备间
        "theater_lobby-2": "loading_tip-1776",                                                       // 剧演准备间
        "theater_lobby-3": "loading_tip-1777",                                                       // 剧演准备间
        "theater_lobby-4": "loading_tip-1778",                                                       // 剧演准备间
        "imaginarium_theater-4": "loading_tip-1779",                                                 // 「幻想真境剧诗」
        "imaginarium_theater-5": "loading_tip-1780",                                                 // 「幻想真境剧诗」
        "imaginarium_theater-6": "loading_tip-1781",                                                 // 「幻想真境剧诗」
        "imaginarium_theater-7": "loading_tip-1782",                                                 // 「幻想真境剧诗」
        "imaginarium_theater-8": "loading_tip-1783",                                                 // 「幻想真境剧诗」
        "imaginarium_theater-9": "loading_tip-1784",                                                 // 「幻想真境剧诗」
        "self_serve_divination_machine-0": "loading_tip-1785",                                       // 自助式运势占卜机
        "self_serve_divination_machine-1": "loading_tip-1786",                                       // 自助式运势占卜机
        "echoes": "loading_tip-1787",                                                                // 游迹
        "world_within_the_painting-0": "loading_tip-1788",                                           // 画中世界
        "world_within_the_painting-1": "loading_tip-1789",                                           // 画中世界
        "world_within_the_painting-2": "loading_tip-1790",                                           // 画中世界
        "a_marvelous_book_of_fairy_tales": "loading_tip-1791",                                       // 奇妙的童话书
        "simulanka": "loading_tip-1792",                                                             // 「希穆兰卡」
        "simulankas_greenery": "loading_tip-1793",                                                   // 「希穆兰卡」的花草树木
        "forest_of_blessings": "loading_tip-1794",                                                   // 「赐福森林」
        "magic_tonic": "loading_tip-1795",                                                           // 「魔水」
        "fading_disorder": "loading_tip-1796",                                                       // 褪色症
        "forest_fairy": "loading_tip-1799",                                                          // 森林仙子
        "hero": "loading_tip-1800",                                                                  // 勇者
        "abracadabra": "loading_tip-1801",                                                           // 「阿布拉卡达布拉」
        "constellation_metropole-0": "loading_tip-1802",                                             // 「星轨王城」
        "constellation_metropole-1": "loading_tip-1803",                                             // 「星轨王城」
        "gift_of_the_goddess_of_prophecy": "loading_tip-1804",                                       // 预言女神的礼物
        "king_of_constellation_metropole": "loading_tip-1805",                                       // 星轨王城国王
        "the_end_of_the_world-0": "loading_tip-1806",                                                // 世界尽头
        "the_end_of_the_world-1": "loading_tip-1807",                                                // 世界尽头
        "blessing_from_beyond_the_story": "loading_tip-1808",                                        // 「故事之外」的祝福
        "natlan-0": "loading_tip-1809",                                                              // 纳塔
        "natlan-1": "loading_tip-1810",                                                              // 纳塔
        "natlan-2": "loading_tip-1811",                                                              // 纳塔
        "loading_tip-phlogiston-0": "loading_tip-1812",                                              // 燃素
        "loading_tip-phlogiston-1": "loading_tip-1813",                                              // 燃素
        "yumkasaurus-0": "loading_tip-1814",                                                         // 匿叶龙
        "yumkasaurus-1": "loading_tip-1815",                                                         // 匿叶龙
        "koholasaurus": "loading_tip-1816",                                                          // 鳍游龙
        "loading_tip-spiritways": "loading_tip-1817",                                                // 游隙灵道
        "echoes_of_hardened_earth": "loading_tip-1818",                                              // 坚土的回声
        "tepetlisaurus": "loading_tip-1819",                                                         // 嵴锋龙
        "loading_tip-molten_fissures": "loading_tip-1820",                                           // 熔土裂隙
        "loading_tip-your_saurian_companion": "loading_tip-1821",                                    // 你的龙伙伴！
        "great_volcano_of_tollan": "loading_tip-1822",                                               // 图兰大火山
        "loading_tip-saurian_indwelling": "loading_tip-1823",                                        // 龙之魂附
        "saurian_spiritsconces": "loading_tip-1824",                                                 // 龙的魂烛
        "loading_tip-liquid_phlogiston": "loading_tip-1825",                                         // 液态燃素
        "solid_phlogiston": "loading_tip-1826",                                                      // 固态燃素
        "warriors_challenges": "loading_tip-1827",                                                   // 勇士的挑战
        "children_of_echoes-0": "loading_tip-1828",                                                  // 「回声之子」
        "children_of_echoes-1": "loading_tip-1829",                                                  // 「回声之子」
        "children_of_echoes-2": "loading_tip-1830",                                                  // 「回声之子」
        "children_of_echoes-3": "loading_tip-1831",                                                  // 「回声之子」
        "people_of_the_springs-0": "loading_tip-1832",                                               // 「流泉之众」
        "people_of_the_springs-1": "loading_tip-1833",                                               // 「流泉之众」
        "people_of_the_springs-2": "loading_tip-1834",                                               // 「流泉之众」
        "people_of_the_springs-3": "loading_tip-1835",                                               // 「流泉之众」
        "scions_of_the_canopy-0": "loading_tip-1836",                                                // 「悬木人」
        "scions_of_the_canopy-1": "loading_tip-1837",                                                // 「悬木人」
        "scions_of_the_canopy-2": "loading_tip-1838",                                                // 「悬木人」
        "scions_of_the_canopy-3": "loading_tip-1839",                                                // 「悬木人」
        "stadium_of_the_sacred_flame-0": "loading_tip-1840",                                         // 圣火竞技场
        "stadium_of_the_sacred_flame-1": "loading_tip-1841",                                         // 圣火竞技场
        "stadium_of_the_sacred_flame-2": "loading_tip-1842",                                         // 圣火竞技场
        "stadium_of_the_sacred_flame-3": "loading_tip-1843",                                         // 圣火竞技场
        "night_kingdom": "loading_tip-1844",                                                         // 「夜神之国」
        "tezcatepetonco_range": "loading_tip-1845",                                                  // 镜璧山
        "ochkanatlan": "loading_tip-1846",                                                           // 奥奇卡纳塔
        "loading_tip-scorchwind_conflux": "loading_tip-1847",                                        // 聚流焚风
        "loading_tip-iktomisaurs-0": "loading_tip-1848",                                             // 暝视龙
        "nightspirit_graffiti": "loading_tip-1849",                                                  // 「灵谜涂鸦」
        "loading_tip-nightspirit_sigils": "loading_tip-1850",                                        // 「灵谜纹」
        "loading_tip-iktomisaurs-1": "loading_tip-1851",                                             // 暝视龙
        "loading_tip-qucusaurs-0": "loading_tip-1852",                                               // 绒翼龙
        "loading_tip-qucusaurs-1": "loading_tip-1853",                                               // 绒翼龙
        "loading_tip-phlogiston_wind_tunnel": "loading_tip-1854",                                    // 燃蚀风洞
        "loading_tip-gaseous_phlogiston": "loading_tip-1855",                                        // 气态燃素
        "cocouik": "loading_tip-1856",                                                               // 「绿松石」
        "masters_of_the_night_wind-0": "loading_tip-1857",                                           // 「烟谜主」
        "masters_of_the_night_wind-1": "loading_tip-1858",                                           // 「烟谜主」
        "masters_of_the_night_wind-2": "loading_tip-1859",                                           // 「烟谜主」
        "flower_feather_clan-0": "loading_tip-1860",                                                 // 「花羽会」
        "flower_feather_clan-1": "loading_tip-1861",                                                 // 「花羽会」
        "flower_feather_clan-2": "loading_tip-1862",                                                 // 「花羽会」
        "pakpaka_flying_school": "loading_tip-1863",                                                 // 帕帕卡飞行学校
        "loading_tip-repertoire_of_myriad_melodies": "loading_tip-1864",                             // 千音雅集
        "energy_regeneration": "loading_tip-1865",                                                   // 恢复元素能量
        "loading_tip-heated_battle_mode_automatic_artistry-0": "loading_tip-1866",                   // 热斗模式：自行巧局
        "loading_tip-heated_battle_mode_automatic_artistry-1": "loading_tip-1867",                   // 热斗模式：自行巧局
        "loading_tip-heated_battle_mode_automatic_artistry-2": "loading_tip-1868",                   // 热斗模式：自行巧局
        "loading_tip-heated_battle_mode_automatic_artistry-3": "loading_tip-1869",                   // 热斗模式：自行巧局
        "charging_tatankasaurus-0": "loading_tip-1870",                                              // 突角龙疾驰
        "charging_tatankasaurus-1": "loading_tip-1871",                                              // 突角龙疾驰
        "charging_tatankasaurus-2": "loading_tip-1872",                                              // 突角龙疾驰
        "loading_tip-matador_monetoo": "loading_tip-1873",                                           // 挑逗幻写灵
        "loading_tip-secret_source_dragon_cannon": "loading_tip-1874",                               // 秘源龙首
        "loading_tip-geothermal_vent": "loading_tip-1875",                                           // 地热喷口
        "volcanic_eruption": "loading_tip-1876",                                                     // 火山喷发
        "falling_rocks_and_pulverite": "loading_tip-1877",                                           // 滚石与冲撞岩
        "the_lost_holy_city": "loading_tip-1878",                                                    // 失落的圣城
        "astral_assemblage": "loading_tip-1879",                                                     // 象拟聚星
        "changing_the_state_of_phlogiston": "loading_tip-1880",                                      // 燃素形态的转换
        "collective_of_plenty-0": "loading_tip-1881",                                                // 「沃陆之邦」
        "collective_of_plenty-1": "loading_tip-1882",                                                // 「沃陆之邦」
        "collective_of_plenty-2": "loading_tip-1883",                                                // 「沃陆之邦」
        "collective_of_plenty-3": "loading_tip-1884",                                                // 「沃陆之邦」
        "ley_lines-1": "loading_tip-1885",                                                           // 地脉
        "ley_line_disturbances": "loading_tip-1886",                                                 // 地脉紊乱
        "ley_lines_recognition": "loading_tip-1887",                                                 // 地脉的「认可」
        "honorance": "loading_tip-1888",                                                             // 「勋望」
        "loading_tip-asha-0": "loading_tip-1889",                                                    // 阿夏
        "loading_tip-asha-1": "loading_tip-1890",                                                    // 阿夏
        "loading_tip-asha-2": "loading_tip-1891",                                                    // 阿夏
        "tenochtzitoc": "loading_tip-1892",                                                          // 特诺奇兹托克
        "easybreeze_album": "loading_tip-1893",                                                      // 悠悠纪念册
        "easybreeze_market": "loading_tip-1894",                                                     // 悠悠集市
        "huha_hill": "loading_tip-1895",                                                             // 呼呼丘
        "wavey_bay": "loading_tip-1896",                                                             // 浪浪湾
        "villa_guiztli": "loading_tip-1897",                                                         // 刺梨镇
        "tete_isle": "loading_tip-1898",                                                             // 提提岛
        "a_corner_of_the_mare_jivari": "loading_tip-1899",                                           // 烬寂海一角
        "lunar_charged_and_thunderclouds": "loading_tip-1900",                                       // 月感电与雷暴云
        "nod_krai-0": "loading_tip-1901",                                                            // 挪德卡莱
        "kuuvahki-0": "loading_tip-1902",                                                            // 月矩力
        "loading_tip-kuuvahki_experimental_design_bureau": "loading_tip-1903",                       // 月矩力试验设计局
        "nasha_town": "loading_tip-1904",                                                            // 那夏镇
        "frostmoon_scions": "loading_tip-1905",                                                      // 霜月之子
        "moon_goddess-0": "loading_tip-1906",                                                        // 月神
        "moon_goddess-1": "loading_tip-1907",                                                        // 月神
        "reed_millers_great_treasure": "loading_tip-1908",                                           // 雷德·米勒的「伟大财宝」
        "fatui_oprichniki": "loading_tip-1909",                                                      // 愚人众特辖队
        "kuuvahki-1": "loading_tip-1910",                                                            // 月矩力
        "loading_tip-moonlanes": "loading_tip-1911",                                                 // 月灵旅路
        "kuuhenki": "loading_tip-1912",                                                              // 月灵
        "kuuvahki-2": "loading_tip-1913",                                                            // 月矩力
        "kuuvahki-3": "loading_tip-1914",                                                            // 月矩力
        "silvermoon_hall": "loading_tip-1915",                                                       // 银月之庭
        "proof_of_the_cognoscenti": "loading_tip-1916",                                              // 「识者之证」
        "lightkeepers-0": "loading_tip-1917",                                                        // 执灯人
        "the_wild_hunt": "loading_tip-1918",                                                         // 狂猎
        "clink_clank_krumkake_craftshop": "loading_tip-1919",                                        // 叮铃哐啷蛋卷工坊
        "fae-0": "loading_tip-1920",                                                                 // 妖精
        "fae-1": "loading_tip-1921",                                                                 // 妖精
        "piramida": "loading_tip-1922",                                                              // 皮拉米达城
        "curatorium_of_secrets": "loading_tip-1923",                                                 // 秘闻馆
        "court_of_the_first_edict": "loading_tip-1924",                                              // 初谕之庭
        "nod_krai-1": "loading_tip-1925",                                                            // 挪德卡莱
        "the_fantastic_lunar_bloom_reaction": "loading_tip-1926",                                    // 奇妙的月绽放…
        "elemental_reaction-15": "loading_tip-1927",                                                 // 元素反应
        "miliastra_wonderland-0": "loading_tip-1928",                                                // 千星奇域
        "miliastra_wonderland-1": "loading_tip-1929",                                                // 千星奇域
        "wonderland_stages-0": "loading_tip-1930",                                                   // 奇域关卡
        "wonderland_stages-1": "loading_tip-1931",                                                   // 奇域关卡
        "octavia": "loading_tip-1932",                                                               // 「欧科塔维亚」
        "manekins-0": "loading_tip-1933",                                                            // 奇偶
        "manekins-1": "loading_tip-1934",                                                            // 奇偶
        "manekins-2": "loading_tip-1935",                                                            // 奇偶
        "wonderland_creations": "loading_tip-1936",                                                  // 奇域造物
        "wonderland_cosmetics-0": "loading_tip-1937",                                                // 奇域装扮
        "wonderland_cosmetics-1": "loading_tip-1938",                                                // 奇域装扮
        "the_origins_of_wonderland_technology": "loading_tip-1939",                                  // 奇域技术的起源文明
        "the_amazing_lunar_crystallize_reaction": "loading_tip-1949",                                // 奇妙的月结晶…
        "kuuvahki-4": "loading_tip-1950",                                                            // 月矩力
        "kuuvahki-5": "loading_tip-1951",                                                            // 月矩力
        "mandragoras": "loading_tip-1952",                                                           // 曼陀草
        "slothsheep": "loading_tip-1953",                                                            // 獭懒羊
        "loading_tip-lunar_conflux_barrier": "loading_tip-1954",                                     // 月凝壁障
        "loading_tip-abyssal_riftlines-0": "loading_tip-1955",                                       // 深渊隙线
        "loading_tip-abyssal_riftlines-1": "loading_tip-1956",                                       // 深渊隙线
        "loading_tip-abyssal_riftlines-2": "loading_tip-1957",                                       // 深渊隙线
        "kipumaki_cliff": "loading_tip-1958",                                                        // 苦壑崖
        "the_torchforger": "loading_tip-1959",                                                       // 铸灯者
        "pillar_of_embla": "loading_tip-1960",                                                       // 厄布拉神柱
        "royal_court_of_the_seelie": "loading_tip-1961",                                             // 仙灵的王廷
        "lightkeepers-1": "loading_tip-1962",                                                        // 执灯人
        "dornman_port-0": "loading_tip-1963",                                                        // 荆夫港
        "dornman_port-1": "loading_tip-1964",                                                        // 荆夫港
        "dornman_port-2": "loading_tip-1965",                                                        // 荆夫港
        "dornman_port-3": "loading_tip-1966",                                                        // 荆夫港
        "millhaven": "loading_tip-1967",                                                             // 风车镇
        "knights_of_favonius-0": "loading_tip-1968",                                                 // 西风骑士团
        "knights_of_favonius-1": "loading_tip-1969",                                                 // 西风骑士团
        "temple_of_space-0": "loading_tip-1970",                                                     // 空之神殿
        "temple_of_space-1": "loading_tip-1971",                                                     // 空之神殿
        "temple_of_space-2": "loading_tip-1972",                                                     // 空之神殿
        "mahavaipulya_chamber": "loading_tip-1973",                                                  // 大方广
        "luyang_academy": "loading_tip-1974",                                                        // 麓阳书院
        "desert_pavilion": "loading_tip-1975",                                                       // 「沙上楼阁」
        "apathic_interval": "loading_tip-1976",                                                      // 无想之间
        "loading_tip-domain_keeper": "loading_tip-1977",                                             // 辖域守护者
        "dex": "loading_tip-1978",                                                                   // 「小右」
        "the_wondrous_stellar_conduct": "loading_tip-1979",                                          // 奇妙的星超导…
        "frost_moon": "loading_tip-1980",                                                            // 霜月
        "dark_kuuhenki": "loading_tip-1981",                                                         // 暗月灵
        "loading_tip-pioneer_source_structure": "loading_tip-1982",                                  // 先驱秘源造像
        "archaeolune_energy": "loading_tip-1983",                                                    // 古月力
        "high_speed_transit_station": "loading_tip-1984",                                            // 高速换行站
        "ungiens_circle": "loading_tip-1985",                                                        // 乌吉恩圈
        "moontide_sea": "loading_tip-1986",                                                          // 月荡海
        "dark_side_of_the_moon": "loading_tip-1987",                                                 // 月之暗面
        "archaeolune_storm": "loading_tip-1988",                                                     // 古月风暴
        "blackbody_containment": "loading_tip-1989",                                                 // 黑体物质笼
        "loading_tip-ancient_moon_pearl": "loading_tip-1990",                                        // 古月源珠
        "bubble_pool": "loading_tip-1991",                                                           // 浮沤泊
        "maggie_and_ungie": "loading_tip-1992",                                                      // 玛歌与乌吉
        "loading_tip-shoaling_kuuhenki": "loading_tip-1993",                                         // 群游月灵
        "space_lifeform_capture_station": "loading_tip-1994",                                        // 星空生物捕捉站
        "golden_hyperborea": "loading_tip-1995",                                                     // 黄金的亥珀波瑞亚
        "aberrant_chimeric_monsters": "loading_tip-1996",                                            // 异种合成魔兽
        "subzero_zone": "loading_tip-1997",                                                          // 极寒区
        "eye_of_graeae": "loading_tip-1998",                                                         // 「灰眸」
        "snezhnaya-0": "loading_tip-1999",                                                           // 至冬
        "snezhnaya-1": "loading_tip-2000",                                                           // 至冬
        "loading_tip-glupov": "loading_tip-2001",                                                    // 格鲁波夫
        "druzhna": "loading_tip-2002",                                                               // 冬契军
        "royal_energy_commission_of_snezhnaya": "loading_tip-2003",                                  // 至冬皇家能源协会
        "kresniks_torch": "loading_tip-2004",                                                        // 克什尼克之炬
        "kresnik_kristall": "loading_tip-2005",                                                      // 克什尼克晶矿
        "snezhnograd_veche": "loading_tip-2006",                                                     // 皇都评议会
        "the_korolevskiy_theater": "loading_tip-2007",                                               // 科洛列夫茨基剧院
        "the_trains_in_snezhnaya": "loading_tip-2008",                                               // 至冬的列车
        "loading_tip-your_train": "loading_tip-2009",                                                // 你的列车
        "tsaritsa-0": "loading_tip-2010",                                                            // 冰之女皇
        "tsaritsa-1": "loading_tip-2011",                                                            // 冰之女皇
        "novokitezhgrad": "loading_tip-2012",                                                        // 新基捷城
        "prime_ice_construct-0": "loading_tip-2013",                                                 // 臻冰造物
        "prime_ice_construct-1": "loading_tip-2014",                                                 // 臻冰造物
        "jack_frost": "loading_tip-2015",                                                            // 霜精
        "snowland_fae-0": "loading_tip-2016",                                                        // 雪国的妖精
        "snowland_fae-1": "loading_tip-2017",                                                        // 雪国的妖精
        "snowland_fae-2": "loading_tip-2018",                                                        // 雪国的妖精
        "shadow_realm-0": "loading_tip-2019",                                                        // 影域
        "shadow_realm-1": "loading_tip-2020",                                                        // 影域
        "firearm": "loading_tip-2021",                                                               // 枪械
        "loading_tip-fractured_ice_surfaces": "loading_tip-2022",                                    // 碎裂的冰面…
        "the_wondrous_stellar_swirl": "loading_tip-2023",                                            // 奇妙的星扩散…
        "elemental_reactions-12": "loading_tip-2024",                                                // 元素反应
        "trial_of_usurpation": "loading_tip-2025",                                                   // 「僭续试炼」
        "the_central_hub": "loading_tip-2030",                                                       // 「大枢纽」
        "port_belovodye": "loading_tip-2031",                                                        // 贝洛沃迪港
        "teplo_oasis": "loading_tip-2032",                                                           // 特普洛绿洲
        "old_kitezhgrad": "loading_tip-2033",                                                        // 旧基捷城
        "blightkristall": "loading_tip-2034",                                                        // 厄生晶矿
        "local_specialty_hunter": "loading_tip-2035",                                                // 特产猎手…
        "effects_of_the_holy_soil_phenomenon-0": "loading_tip-2026",                                 // 圣土化的影响…
        "effects_of_the_holy_soil_phenomenon-1": "loading_tip-2027",                                 // 圣土化的影响…
        "effects_of_the_holy_soil_phenomenon-2": "loading_tip-2028",                                 // 圣土化的影响…
        "novokitezhgrad-v7_2": "loading_tip-2029",                                                   // 新基捷城
        // #endregion loading_tip
    },
    "tutorial": {
        // #region tutorial
        "tutorial_1000": "tutorial-1000",                                                            //
        "tutorial_1001": "tutorial-1001",                                                            //
        "tutorial_1002": "tutorial-1002",                                                            //
        "tutorial_1003": "tutorial-1003",                                                            //
        "tutorial_1004": "tutorial-1004",                                                            //
        "tutorial_1005": "tutorial-1005",                                                            //
        "tutorial_1006": "tutorial-1006",                                                            //
        "tutorial_1007": "tutorial-1007",                                                            //
        "tutorial_101": "tutorial-101",                                                              //
        "tutorial_102": "tutorial-102",                                                              //
        "tutorial_1020": "tutorial-1020",                                                            //
        "theater_mechanicus": "tutorial-1021",                                                       // 机关棋谭
        "tutorial_1022": "tutorial-1022",                                                            //
        "tutorial_1023": "tutorial-1023",                                                            //
        "tutorial_1024": "tutorial-1024",                                                            //
        "tutorial_1025": "tutorial-1025",                                                            //
        "tutorial_1026": "tutorial-1026",                                                            //
        "tutorial_1027": "tutorial-1027",                                                            //
        "tutorial_1028": "tutorial-1028",                                                            //
        "sacred_sakuras_favor": "tutorial-1029",                                                     // 神樱眷顾
        "tutorial_103": "tutorial-103",                                                              //
        "theater_mechanicus_stage_of_wonders": "tutorial-1030",                                      // 机关棋谭·灵妙之局
        "shadow_of_the_ancients_survey": "tutorial-1032",                                            // 古时孤影·勘测
        "shadow_of_the_ancients_sampling": "tutorial-1033",                                          // 古时孤影·采样
        "shadow_of_the_ancients_anomalous_model_ruin_grader": "tutorial-1034",                       // 古时孤影·「遗迹重机特异体」
        "tuned_to_the_worlds_sounds": "tutorial-1035",                                               // 镜花听世
        "labyrinth_warriors-0": "tutorial-1036",                                                     // 谜境悬兵
        "labyrinth_warriors-1": "tutorial-1037",                                                     // 谜境悬兵
        "tutorial_1038": "tutorial-1038",                                                            //
        "tutorial_104": "tutorial-104",                                                              //
        "tutorial_105": "tutorial-105",                                                              //
        "tutorial_106": "tutorial-106",                                                              //
        "tutorial_107": "tutorial-107",                                                              //
        "tutorial_108": "tutorial-108",                                                              //
        "tutorial_109": "tutorial-109",                                                              //
        "tutorial_110": "tutorial-110",                                                              //
        "time_trial_game": "tutorial-1101",                                                          // 限时抵达游戏
        "place_of_interest_hiding_spot": "tutorial-1102",                                            // 「调查点·遁藏之地」
        "place_of_interest_den_of_thieves": "tutorial-1103",                                         // 「调查点·匪贼之窝」
        "about_rescuing_little_animals": "tutorial-1104",                                            // 关于解救小动物
        "about_the_ubiquity_net": "tutorial-1105",                                                   // 关于「四方之网」
        "the_great_gathering_gameplay_tutorial-0": "tutorial-1106",                                  // 玄璧云聚·玩法教学
        "the_great_gathering_gameplay_tutorial-1": "tutorial-1107",                                  // 玄璧云聚·玩法教学
        "the_great_gathering_gameplay_tutorial-2": "tutorial-1108",                                  // 玄璧云聚·玩法教学
        "the_great_gathering_gameplay_tutorial-3": "tutorial-1109",                                  // 玄璧云聚·玩法教学
        "tutorial_111": "tutorial-111",                                                              //
        "eight_locales_over_mountains_and_seas": "tutorial-1110",                                    // 山海八所巡礼
        "lumenstone_adjuvant_enhancement": "tutorial-1111",                                          // 流明石触媒强化
        "speedy_rhythm_scoring-0": "tutorial-1112",                                                  // 疾行节奏·计分游戏
        "speedy_rhythm_scoring-1": "tutorial-1113",                                                  // 疾行节奏·计分游戏
        "speedy_rhythm_scoring-2": "tutorial-1114",                                                  // 疾行节奏·计分游戏
        "speedy_rhythm_scoring-3": "tutorial-1115",                                                  // 疾行节奏·计分游戏
        "the_great_gathering_midpoint_interception": "tutorial-1116",                                // 玄璧云聚·中道断截
        "the_great_gathering_return_to_safe_harbor": "tutorial-1117",                                // 玄璧云聚·退藏于密
        "the_great_gathering_the_key_catch": "tutorial-1118",                                        // 玄璧云聚·纲举目张
        "wondrous_shadows-0": "tutorial-1119",                                                       // 灯中妙影
        "tutorial_112": "tutorial-112",                                                              //
        "wondrous_shadows-1": "tutorial-1120",                                                       // 灯中妙影
        "wondrous_shadows-2": "tutorial-1121",                                                       // 灯中妙影
        "tutorial_1122": "tutorial-1122",                                                            //
        "the_great_gathering_curio_salvage_and_interrogation_by_night": "tutorial-1123",             // 玄璧云聚·海中寻琦与质审夜客
        "tutorial_1124": "tutorial-1124",                                                            //
        "on_the_pulse_archery_game": "tutorial-1125",                                                // 应弦而砰·射击游戏
        "mixing_drinks-0": "tutorial-1126",                                                          // 调制饮品
        "tutorial_1127": "tutorial-1127",                                                            //
        "tutorial_1128": "tutorial-1128",                                                            //
        "preset_domains-0": "tutorial-1129",                                                         // 预拟秘境
        "tutorial_113": "tutorial-113",                                                              //
        "maximum_motivation_training_challenge": "tutorial-1130",                                    // 蹈厉奋发-历练挑战
        "the_almighty_arataki_great_and_glorious_drumalong_festival": "tutorial-1131",               // 荒泷极上盛世豪鼓大祭典
        "adding_notes": "tutorial-1132",                                                             // 音符的添加
        "timing-0": "tutorial-1133",                                                                 // 时间轴
        "rhythm_line-0": "tutorial-1134",                                                            // 节奏线
        "edit_and_trial-0": "tutorial-1135",                                                         // 编辑试玩
        "spices_from_the_west_northerly_search": "tutorial-1136",                                    // 有香自西来・寻味北地
        "normal_editing_tutorial": "tutorial-1137",                                                  // 普通编辑教程
        "advanced_editing_tutorial": "tutorial-1138",                                                // 详细编辑教程
        "lag_calibration_tutorial": "tutorial-1139",                                                 // 延迟校准教程
        "tutorial_114": "tutorial-114",                                                              //
        "import_function_tutorial": "tutorial-1140",                                                 // 导入功能教学
        "save_function_tutorial": "tutorial-1141",                                                   // 保存功能教学
        "sharing_function_tutorial": "tutorial-1142",                                                // 分享功能教学
        "confused_confuzzlement_treasure_hunt_gameplay": "tutorial-1143",                            // 迷迷糊糊-寻物游戏
        "direcliff_court": "tutorial-1144",                                                          // 危悬高峭之庭
        "kaleidoscope_cage": "tutorial-1145",                                                        // 千旋百转之笼
        "insurgent_twilight": "tutorial-1146",                                                       // 昏晓逆乱之地
        "utmost_deception": "tutorial-1147",                                                         // 奥诡孤谲之境
        "visit_the_realms_of_guile_and_war": "tutorial-1148",                                        // 造访「谲域战境」
        "transportation_test": "tutorial-1149",                                                      // 运行测试
        "tutorial_115": "tutorial-115",                                                              //
        "automated_charging": "tutorial-1150",                                                       // 自动充能
        "circulation_theory": "tutorial-1151",                                                       // 循环理论
        "emergency_escort": "tutorial-1152",                                                         // 紧急运输
        "continued_cleanup": "tutorial-1153",                                                        // 持续清理
        "a_muddy_bizarre_adventure-0": "tutorial-1154",                                              // 深泥奇谭
        "a_muddy_bizarre_adventure-1": "tutorial-1155",                                              // 深泥奇谭
        "a_muddy_bizarre_adventure-2": "tutorial-1156",                                              // 深泥奇谭
        "a_muddy_bizarre_adventure-3": "tutorial-1157",                                              // 深泥奇谭
        "about_symbols": "tutorial-1159",                                                            // 关于「符印」
        "tutorial_116": "tutorial-116",                                                              //
        "fantastic_compass": "tutorial-1160",                                                        // 「太威仪盘」
        "party_lineup_adjustment-0": "tutorial-1161",                                                // 队伍阵容调整
        "party_lineup_adjustment-1": "tutorial-1162",                                                // 队伍阵容调整
        "party_lineup_adjustment-2": "tutorial-1163",                                                // 队伍阵容调整
        "party_lineup_adjustment-3": "tutorial-1164",                                                // 队伍阵容调整
        "tutorial_1165": "tutorial-1165",                                                            //
        "about_lightshapers": "tutorial-1166",                                                       // 关于「束光装置」
        "tutorial_1167": "tutorial-1167",                                                            //
        "tutorial_1168": "tutorial-1168",                                                            //
        "tutorial_1169": "tutorial-1169",                                                            //
        "large_cryo_slime": "tutorial-117",                                                          // 大型冰史莱姆
        "tutorial_1170": "tutorial-1170",                                                            //
        "tutorial_1171": "tutorial-1171",                                                            //
        "tutorial_1172": "tutorial-1172",                                                            //
        "surfpiercer_gameplay_tutorial": "tutorial-1173",                                            // 逸速穿浪·玩法教学
        "tutorial_1174": "tutorial-1174",                                                            //
        "tutorial_1175": "tutorial-1175",                                                            //
        "tutorial_1176": "tutorial-1176",                                                            //
        "tutorial_1177": "tutorial-1177",                                                            //
        "tutorial_1178": "tutorial-1178",                                                            //
        "tutorial_1179": "tutorial-1179",                                                            //
        "tutorial_118": "tutorial-118",                                                              //
        "twang_bang_bang_shooting_game": "tutorial-1180",                                            // 弦声轰轰-射击游戏
        "tutorial_1181": "tutorial-1181",                                                            //
        "tutorial_1182": "tutorial-1182",                                                            //
        "tutorial_1183": "tutorial-1183",                                                            //
        "lost_riches-0": "tutorial-1184",                                                            // 秘宝迷踪
        "tutorial_1185": "tutorial-1185",                                                            //
        "tutorial_1186": "tutorial-1186",                                                            //
        "tutorial_1187": "tutorial-1187",                                                            //
        "tutorial_1188": "tutorial-1188",                                                            //
        "tutorial_1189": "tutorial-1189",                                                            //
        "tutorial_119": "tutorial-119",                                                              //
        "tutorial_1190": "tutorial-1190",                                                            //
        "casket_of_tomes": "tutorial-1191",                                                          // 「秘典之盒」
        "editing_decks": "tutorial-1192",                                                            // 关于牌组编辑…
        "tutorial_1193": "tutorial-1193",                                                            //
        "tutorial_1194": "tutorial-1194",                                                            //
        "tutorial_1195": "tutorial-1195",                                                            //
        "tutorial_1196": "tutorial-1196",                                                            //
        "tutorial_1197": "tutorial-1197",                                                            //
        "tutorial_1198": "tutorial-1198",                                                            //
        "tutorial_120": "tutorial-120",                                                              //
        "rhythm_of_the_great_dream-0": "tutorial-1201",                                              // 大梦的曲调
        "rhythm_of_vamadha-0": "tutorial-1204",                                                      // 桓摩的曲调
        "rhythm_of_the_gloomy_path-0": "tutorial-1205",                                              // 黯道的曲调
        "rhythm_of_the_beastly_trail-0": "tutorial-1206",                                            // 兽径的曲调
        "rhythm_of_the_sprout-0": "tutorial-1207",                                                   // 新芽的曲调
        "rhythm_of_the_source_water-0": "tutorial-1208",                                             // 源水的曲调
        "rhythm_of_revival-0": "tutorial-1209",                                                      // 苏生的曲调
        "tutorial_121": "tutorial-121",                                                              //
        "tutorial_1210": "tutorial-1210",                                                            //
        "tutorial_1211": "tutorial-1211",                                                            //
        "metamorphosis_of_wood": "tutorial-1212",                                                    // 化木成像
        "braving_the_elements": "tutorial-1213",                                                     // 履险如夷
        "behemoth_observation": "tutorial-1214",                                                     // 巨兽考察
        "snapshots": "tutorial-1215",                                                                // 掠影拾真
        "grove_dash": "tutorial-1216",                                                               // 树海疾行
        "dendro_sigils_and_the_tree_of_dreams": "tutorial-1217",                                     // 草之印与梦之树…
        "rhythm_of_revival-1": "tutorial-1218",                                                      // 苏生的曲调
        "rhythm_of_vamadha-1": "tutorial-1219",                                                      // 桓摩的曲调
        "tutorial_122": "tutorial-122",                                                              //
        "rhythm_of_the_gloomy_path-1": "tutorial-1220",                                              // 黯道的曲调
        "rhythm_of_the_beastly_trail-1": "tutorial-1221",                                            // 兽径的曲调
        "rhythm_of_the_sprout-1": "tutorial-1222",                                                   // 新芽的曲调
        "rhythm_of_the_source_water-1": "tutorial-1223",                                             // 源水的曲调
        "rhythm_of_the_great_dream-1": "tutorial-1224",                                              // 大梦的曲调
        "strange_arch": "tutorial-1225",                                                             // 奇异的圆拱…
        "dendrogranum": "tutorial-1226",                                                             // 草种子…
        "dreadful_withering": "tutorial-1227",                                                       // 可怕的死域…
        "dangers_within_the_withering_zone": "tutorial-1228",                                        // 死域中的危险…
        "lens_capable_of_detecting_the_withering": "tutorial-1229",                                  // 能发现死域的透镜…
        "tutorial_123": "tutorial-123",                                                              //
        "energy_block_inside_the_ruin_golem": "tutorial-1230",                                       // 遗迹巨像中的能量块…
        "four_leaf_sigil": "tutorial-1231",                                                          // 「四叶印」
        "clusterleaves_of_cultivation_and_four_leaf_sigils": "tutorial-1232",                        // 众叶觉蕊与四叶印…
        "bouncy_mushrooms": "tutorial-1233",                                                         // 充满弹性的蘑菇…
        "the_seen_and_unseen": "tutorial-1234",                                                      // 看得见与看不见…
        "tri_yana_seeds": "tutorial-1235",                                                           // 三乘种子…
        "seal_on_the_stone_pillar": "tutorial-1236",                                                 // 石柱的封印…
        "kusava_and_aranakin": "tutorial-1237",                                                      // 「苦舍桓」与兰纳真…
        "kusava_and_aragaru": "tutorial-1238",                                                       // 「苦舍桓」与兰迦鲁…
        "kusava_and_aranaga": "tutorial-1239",                                                       // 「苦舍桓」与兰纳迦…
        "tutorial_124": "tutorial-124",                                                              //
        "nurseries_in_the_wilds": "tutorial-1240",                                                   // 野外的苗圃…
        "activation_and_scorching": "tutorial-1241",                                                 // 活化与枯焦…
        "the_power_of_music": "tutorial-1242",                                                       // 音乐的力量…
        "powers_of_kusava_converge": "tutorial-1243",                                                // 「苦舍桓」，力量汇聚！
        "tutorial_1244": "tutorial-1244",                                                            //
        "bouncy_mushrooms_in_domains": "tutorial-1245",                                              // 秘境中的弹弹菇…
        "primeval_rosin_in_domains": "tutorial-1246",                                                // 秘境中的原始松脂…
        "a_strange_energy_extraction_device": "tutorial-1247",                                       // 奇怪的能量提取装置…
        "tutorial_1248": "tutorial-1248",                                                            //
        "tutorial_1249": "tutorial-1249",                                                            //
        "tutorial_125": "tutorial-125",                                                              //
        "tutorial_1250": "tutorial-1250",                                                            //
        "fungus_capture": "tutorial-1251",                                                           // 召捕灵蕈
        "coruscating_potential-0": "tutorial-1252",                                                  // 潜能焕发
        "contest_rules": "tutorial-1253",                                                            // 比赛规则
        "coordinated_assaults": "tutorial-1254",                                                     // 协同攻势
        "zone_defense": "tutorial-1255",                                                             // 要地防御
        "genius_invokation_tcg_system_tutorial": "tutorial-1256",                                    // 七圣召唤·系统教学
        "genius_invokation_tcg_tavern_challenges": "tutorial-1257",                                  // 七圣召唤·酒馆挑战
        "the_mysterious_control_unit": "tutorial-1258",                                              // 神秘的控制装置…
        "roadblocks": "tutorial-1259",                                                               // 拦路的屏障…
        "tutorial_126": "tutorial-126",                                                              //
        "conducting_primal_beams": "tutorial-1260",                                                  // 元能光束传导？
        "large_fan_blades": "tutorial-1261",                                                         // 巨大的扇叶…
        "obscuring_cells": "tutorial-1262",                                                          // 「隐视元件」
        "verity_cells": "tutorial-1263",                                                             // 「本相元件」
        "the_mysterious_replicator_keystones": "tutorial-1264",                                      // 神奇的「拟构基石」…
        "look_out_below": "tutorial-1265",                                                           // 注意脚下…
        "primal_embers": "tutorial-1266",                                                            // 「元能火种」
        "tutorial-primal_obelisk": "tutorial-1267",                                                  // 「元能尖碑」
        "loose_sand_piles": "tutorial-1268",                                                         // 松散的沙堆
        "primal_sandglass": "tutorial-1269",                                                         // 「元能沙钟」
        "tutorial_127": "tutorial-127",                                                              //
        "prism_of_khaj_nisut": "tutorial-1270",                                                      // 「圣显棱柱」
        "dodge_the_beams": "tutorial-1271",                                                          // 躲避激光！
        "pilot_the_ruin_golem": "tutorial-1272",                                                     // 驾驶遗迹巨像！
        "sudas_flow": "tutorial-1273",                                                               // 须陀流心
        "tutorial-great_red_sand": "tutorial-1274",                                                  // 大赤沙海
        "tutorial-khaj_nisut": "tutorial-1275",                                                      // 圣显厅
        "duat_hall": "tutorial-1276",                                                                // 渡厄厅
        "tutorial-scarlet_sand_slate": "tutorial-1277",                                              // 赤沙石板
        "increase_clearance_level": "tutorial-1278",                                                 // 权能升阶
        "scarlet_sand_slate_and_clearance_level": "tutorial-1279",                                   // 赤沙石板与权能升阶
        "large_geo_slime": "tutorial-128",                                                           // 大型岩史莱姆
        "tutorial_1280": "tutorial-1280",                                                            //
        "tutorial_1281": "tutorial-1281",                                                            //
        "hypostatic_symphony_dissonance": "tutorial-1282",                                           // 无相交响诗·离调
        "tutorial_1283": "tutorial-1283",                                                            //
        "misty_dungeon_realm_of_sand": "tutorial-1284",                                              // 迷城战线·沙域篇
        "tutorial_1285": "tutorial-1285",                                                            //
        "tutorial_1286": "tutorial-1286",                                                            //
        "genius_invokation_tcg_co_op_matches": "tutorial-1287",                                      // 七圣召唤·联机对局
        "special_training": "tutorial-1288",                                                         // 强化特训
        "across_the_wilderness": "tutorial-1289",                                                    // 跨野寻踪
        "tutorial_129": "tutorial-129",                                                              //
        "genius_invokation_tcg_guest_challenges": "tutorial-1290",                                   // 七圣召唤·来客挑战
        "coruscating_potential-1": "tutorial-1291",                                                  // 潜能焕发
        "coruscating_potential-2": "tutorial-1292",                                                  // 潜能焕发
        "coruscating_potential-3": "tutorial-1293",                                                  // 潜能焕发
        "tutorial_1294": "tutorial-1294",                                                            //
        "tutorial_1295": "tutorial-1295",                                                            //
        "tutorial_1296": "tutorial-1296",                                                            //
        "tutorial_1297": "tutorial-1297",                                                            //
        "pyro_abyss_mage": "tutorial-130",                                                           // 火深渊法师
        "radiant_sparks": "tutorial-1301",                                                           // 「光焰蹈跃」
        "warriors_spirit": "tutorial-1302",                                                          // 演武传心
        "paper_theater-0": "tutorial-1303",                                                          // 纸映成戏
        "paper_theater-1": "tutorial-1304",                                                          // 纸映成戏
        "paper_theater-2": "tutorial-1305",                                                          // 纸映成戏
        "paper_theater-3": "tutorial-1306",                                                          // 纸映成戏
        "paper_theater-4": "tutorial-1307",                                                          // 纸映成戏
        "paper_theater-5": "tutorial-1308",                                                          // 纸映成戏
        "paper_theater-6": "tutorial-1309",                                                          // 纸映成戏
        "cryo_abyss_mage": "tutorial-131",                                                           // 冰深渊法师
        "vigilance_at_sea": "tutorial-1311",                                                         // 「烟海梭巡」
        "launch_tube_and_fireworks": "tutorial-1314",                                                // 「烟花筒」与「烟花弹」
        "jinni_in_the_magic_bottle_liloupar-0": "tutorial-1315",                                     // 魔瓶镇灵·利露帕尔
        "jinni_in_the_magic_bottle_liloupar-1": "tutorial-1316",                                     // 魔瓶镇灵·利露帕尔
        "jinni_in_the_magic_bottle_liloupar-2": "tutorial-1317",                                     // 魔瓶镇灵·利露帕尔
        "behind_the_scenes": "tutorial-1318",                                                        // 灯后勤绩
        "tutorial_1319": "tutorial-1319",                                                            //
        "hydro_abyss_mage": "tutorial-132",                                                          // 水深渊法师
        "cascade_pools": "tutorial-1320",                                                            // 蓄水阶池
        "pipe_diverter_valve": "tutorial-1321",                                                      // 管道转向阀
        "weathered_obelisk": "tutorial-1322",                                                        // 风化的碑石
        "dual_phase_neverlight_cells_and_dual_phase_everlight_cells": "tutorial-1323",               // 二相噬光元件与二相恒光元件
        "manifestation_mechanism_and_signal_spirit": "tutorial-1324",                                // 具现机关与风之厄灵
        "wenut_attack": "tutorial-1325",                                                             // 沙虫的袭击…
        "weathered_rocks": "tutorial-1326",                                                          // 风化岩石
        "sandstorm_in_the_desert_of_hadramaveth": "tutorial-1327",                                   // 千壑沙地的沙暴气象…
        "rune_mechanisms_and_sand_piles": "tutorial-1328",                                           // 符文机关与沙堆
        "large_rune_mechanisms": "tutorial-1329",                                                    // 大型符文机关
        "tutorial_133": "tutorial-133",                                                              //
        "runic_window_and_runic_pane_switch": "tutorial-1330",                                       // 符文窗和符文窗板开关
        "the_unchanging_past": "tutorial-1331",                                                      // 不变的往昔…
        "small_atmospheric_vortex": "tutorial-1332",                                                 // 大气涡流·小型
        "large_atmospheric_vortex": "tutorial-1333",                                                 // 大气涡流·大型
        "jinn_shrine": "tutorial-1334",                                                              // 镇灵之龛
        "chess_pieces_and_activation_devices": "tutorial-1335",                                      // 「棋子」与「激活器件」
        "jinni_in_the_magic_bottle_liloupar_i": "tutorial-1336",                                     // 魔瓶镇灵·利露帕尔·一
        "jinni_in_the_magic_bottle_liloupar_ii": "tutorial-1337",                                    // 魔瓶镇灵·利露帕尔·二
        "jinni_in_the_magic_bottle_liloupar_iii": "tutorial-1338",                                   // 魔瓶镇灵·利露帕尔·三
        "rune_mechanisms_and_slide_rails": "tutorial-1339",                                          // 符文机关与滑轨
        "tutorial_134": "tutorial-134",                                                              //
        "tutorial_1340": "tutorial-1340",                                                            //
        "plumes_of_purifying_light_and_the_amrita_pool": "tutorial-1341",                            // 净光翎与甘露池…
        "tutorial_1342": "tutorial-1342",                                                            //
        "brewing_developments": "tutorial-1343",                                                     // 合剂演进
        "tutorial_1344": "tutorial-1344",                                                            //
        "tutorial_1345": "tutorial-1345",                                                            //
        "tutorial_1346": "tutorial-1346",                                                            //
        "fungus_mechanicus-0": "tutorial-1347",                                                      // 灵蕈棋阵
        "fulminating_sandstorm-0": "tutorial-1348",                                                  // 风沙轰鸣
        "fulminating_sandstorm-1": "tutorial-1349",                                                  // 风沙轰鸣
        "tutorial_135": "tutorial-135",                                                              //
        "fulminating_sandstorm-2": "tutorial-1350",                                                  // 风沙轰鸣
        "the_recollectors_path": "tutorial-1351",                                                    // 忆昔诸途巡历
        "tranquil_trail": "tutorial-1352",                                                           // 逐静蹊道
        "intrepid_impulse": "tutorial-1353",                                                         // 天英闪踪
        "reinforced_reminiscence": "tutorial-1354",                                                  // 重念景刻
        "fungus_mechanicus-1": "tutorial-1355",                                                      // 灵蕈棋阵
        "sunyata_flowers": "tutorial-1356",                                                          // 「净觉花」
        "amrita_mayflies": "tutorial-1357",                                                          // 「甘露游蜉」
        "ruebright_bloom": "tutorial-1359",                                                          // 「明芸花」
        "ruin_guard": "tutorial-136",                                                                // 遗迹守卫
        "special_four_leaf_sigil": "tutorial-1360",                                                  // 特殊的四叶印…
        "burgeoning_spirit": "tutorial-1361",                                                        // 蔓生灵心
        "tutorial-gray_crystals": "tutorial-1362",                                                   // 「灰余晶」
        "farrwick": "tutorial-1363",                                                                 // 「灵芯」
        "monster_from_the_gray_crystals": "tutorial-1364",                                           // 「灰余晶」中的魔物…
        "sorush_bloomguard_of_the_pari": "tutorial-1365",                                            // 斯露莎，花灵的「勇者」
        "plumes_of_purifying_light": "tutorial-1366",                                                // 「净光翎」
        "udumbara": "tutorial-1367",                                                                 // 「忧昙花」
        "the_purple_mist_in_the_swamp": "tutorial-1368",                                             // 沼泽中的紫雾…
        "tutorial-nirodha_fruit": "tutorial-1369",                                                   // 「苦离果」
        "tutorial_137": "tutorial-137",                                                              //
        "fulminating_sandstorm-3": "tutorial-1370",                                                  // 风沙轰鸣
        "soul_bell": "tutorial-1371",                                                                // 「灵宝铎」
        "fravashi_tree": "tutorial-1372",                                                            // 「灵谷木」
        "the_great_songs_of_khvarena": "tutorial-1373",                                              // 「灵光绝唱」
        "ruin_cannon": "tutorial-1374",                                                              // 遗迹重炮
        "bright_flame_altar": "tutorial-1375",                                                       // 「光明火坛」
        "khvarena_barrier": "tutorial-1376",                                                         // 灵光壁障
        "kory_drum": "tutorial-1377",                                                                // 俱利鼓
        "rune_mechanism": "tutorial-1378",                                                           // 秘文机关
        "lightcall_path": "tutorial-1379",                                                           // 浮光之路
        "tutorial_138": "tutorial-138",                                                              //
        "a_mysterious_energy_control_system": "tutorial-1380",                                       // 神秘的能源控制系统…
        "tutorial_1381": "tutorial-1381",                                                            //
        "tutorial_1382": "tutorial-1382",                                                            //
        "gadget_quickswap": "tutorial-1383",                                                         // 小道具快捷更换
        "flowing_joyspar": "tutorial-1384",                                                          // 流悦晶石
        "felicitous_joyspar": "tutorial-1385",                                                       // 酣悦晶石
        "mysterious_floating_stones_within_the_defiled_chambers": "tutorial-1386",                   // 「染境」中的神秘浮石…
        "mysterious_amrita_seal": "tutorial-1387",                                                   // 奇异的甘露封印…
        "mysterious_energy_receiver": "tutorial-1388",                                               // 神秘的能源接收装置…
        "defiled_beacon": "tutorial-1389",                                                           // 邪秽的信标
        "wooden_shield_hilichurl_guard": "tutorial-139",                                             // 木盾丘丘人
        "tutorial_140": "tutorial-140",                                                              //
        "preset_domains-1": "tutorial-1401",                                                         // 预拟秘境
        "tutorial_14017": "tutorial-14017",                                                          //
        "preset_domains-2": "tutorial-1402",                                                         // 预拟秘境
        "tutorial_14027": "tutorial-14027",                                                          //
        "preset_domains-3": "tutorial-1403",                                                         // 预拟秘境
        "preset_domains-4": "tutorial-1404",                                                         // 预拟秘境
        "preset_domains-5": "tutorial-1405",                                                         // 预拟秘境
        "preset_domains-6": "tutorial-1406",                                                         // 预拟秘境
        "tutorial_141": "tutorial-141",                                                              //
        "search_domains": "tutorial-1411",                                                           // 搜索秘境
        "domain_layout-0": "tutorial-1412",                                                          // 秘境结构
        "complete_challenge": "tutorial-1413",                                                       // 完成挑战
        "companions-0": "tutorial-1414",                                                             // 同行伙伴
        "artificer_buffs": "tutorial-1415",                                                          // 神工助益
        "artificer_level": "tutorial-1416",                                                          // 神工等阶
        "challenge_domains": "tutorial-1417",                                                        // 挑战秘境
        "custom_domains-0": "tutorial-1418",                                                         // 拟想秘境
        "tutorial-settings": "tutorial-1419",                                                        // 拟想配置
        "tutorial_142": "tutorial-142",                                                              //
        "tutorial_143": "tutorial-143",                                                              //
        "imaginarium_bastion_mechanicus": "tutorial-1431",                                           // 拟想·棋谭守拙记
        "imaginarium_cloudstrider": "tutorial-1432",                                                 // 拟想·履见青云记
        "imaginarium_nimbus_grasper": "tutorial-1433",                                               // 拟想·共揽诸云记
        "imaginarium_trove_sweeper": "tutorial-1434",                                                // 拟想·凌风寻宝记
        "imaginarium_heartrender": "tutorial-1435",                                                  // 拟想·持心破敌记
        "tutorial_144": "tutorial-144",                                                              //
        "artificer_level_details": "tutorial-1448",                                                  // 神工等阶说明
        "artificer_points": "tutorial-1449",                                                         // 神工点
        "tutorial_145": "tutorial-145",                                                              //
        "hide_walls": "tutorial-1450",                                                               // 隐藏墙壁
        "custom_domains-1": "tutorial-1451",                                                         // 拟想秘境
        "domain_layout-1": "tutorial-1452",                                                          // 秘境结构
        "hp_settings": "tutorial-1453",                                                              // 生命值配置
        "completion_criteria": "tutorial-1454",                                                      // 完成条件
        "area_challenge_settings": "tutorial-1455",                                                  // 区域挑战配置
        "companions-1": "tutorial-1456",                                                             // 同行伙伴
        "enemy_placement": "tutorial-1457",                                                          // 敌人布设
        "trigger": "tutorial-1458",                                                                  // 触引器
        "test_challenge": "tutorial-1459",                                                           // 试行挑战
        "wooden_shieldwall_mitachurl": "tutorial-146",                                               // 木盾丘丘暴徒
        "tutorial_1460": "tutorial-1460",                                                            //
        "tutorial_1461": "tutorial-1461",                                                            //
        "tutorial_1462": "tutorial-1462",                                                            //
        "tutorial_1463": "tutorial-1463",                                                            //
        "tutorial_1464": "tutorial-1464",                                                            //
        "perilous_expedition": "tutorial-1465",                                                      // 险途勘探
        "feast_of_the_departed_warriors-0": "tutorial-1466",                                         // 离垢者肃心旅宴
        "feast_of_the_departed_warriors-1": "tutorial-1467",                                         // 离垢者肃心旅宴
        "feast_of_the_departed_warriors-2": "tutorial-1468",                                         // 离垢者肃心旅宴
        "tutorial_147": "tutorial-147",                                                              //
        "tutorial_1470": "tutorial-1470",                                                            //
        "joyeux_voucher": "tutorial-1471",                                                           // 欢兴礼券
        "dance_of_flashing_thought": "tutorial-1472",                                                // 幽思闪念旋步舞
        "bing_bang_finchball-0": "tutorial-1473",                                                    // 哐哐当当雀雀球
        "the_pretty_finchball_takes_the_field-0": "tutorial-1474",                                   // 华丽雀雀球登场！
        "the_sticky_finchball_takes_the_field-0": "tutorial-1475",                                   // 贴贴雀雀球登场！
        "spino_blaster-0": "tutorial-1476",                                                          // 飞迸湍流大作战
        "nemesis_ball": "tutorial-1477",                                                             // 强劲对手球
        "self_destruct_protocol": "tutorial-1478",                                                   // 自爆指令
        "spino_blaster-1": "tutorial-1479",                                                          // 飞迸湍流大作战
        "eye_of_the_storm": "tutorial-148",                                                          // 狂风之核
        "spino_blaster-2": "tutorial-1480",                                                          // 飞迸湍流大作战
        "sojourns_of_the_barking_fox": "tutorial-1481",                                              // 吼吼小狐巡天记
        "tutorial_1482": "tutorial-1482",                                                            //
        "tutorial_1483": "tutorial-1483",                                                            //
        "tutorial_1484": "tutorial-1484",                                                            //
        "tutorial_1485": "tutorial-1485",                                                            //
        "tutorial_1486": "tutorial-1486",                                                            //
        "tutorial_1487": "tutorial-1487",                                                            //
        "tutorial_1488": "tutorial-1488",                                                            //
        "hydro_sigils_and_the_fountain_of_lucine": "tutorial-1489",                                  // 水之印与露景泉…
        "tutorial_149": "tutorial-149",                                                              //
        "tutorial_1490": "tutorial-1490",                                                            //
        "tutorial_1491": "tutorial-1491",                                                            //
        "tutorial_1492": "tutorial-1492",                                                            //
        "tutorial_1493": "tutorial-1493",                                                            //
        "tutorial_1494": "tutorial-1494",                                                            //
        "tutorial_1495": "tutorial-1495",                                                            //
        "tutorial_1496": "tutorial-1496",                                                            //
        "bing_bang_finchball-1": "tutorial-1497",                                                    // 哐哐当当雀雀球
        "studies_in_light_and_shadow_a_fontaine_of_enchantment": "tutorial-1498",                    // 光影研学·旖旎水界
        "dance_dance_resolution-0": "tutorial-1499",                                                 // 跃动节拍响应法
        "tutorial_150": "tutorial-150",                                                              //
        "dance_dance_resolution-1": "tutorial-1500",                                                 // 跃动节拍响应法
        "dance_dance_resolution-2": "tutorial-1501",                                                 // 跃动节拍响应法
        "torrential_turbulent_charge-0": "tutorial-1502",                                            // 湍流疾行冲锋赛
        "torrential_turbulent_charge-1": "tutorial-1503",                                            // 湍流疾行冲锋赛
        "relic_records_creations_of_the_hydro_nation-0": "tutorial-1504",                            // 「博物通志·水国寻迹」
        "relic_records_creations_of_the_hydro_nation-1": "tutorial-1505",                            // 「博物通志·水国寻迹」
        "relic_records_creations_of_the_hydro_nation-2": "tutorial-1506",                            // 「博物通志·水国寻迹」
        "relic_records_creations_of_the_hydro_nation-3": "tutorial-1507",                            // 「博物通志·水国寻迹」
        "maillardets_icewind_suite": "tutorial-1508",                                                // 梅雅德的「冰风组曲」
        "emperor_of_fire_and_iron-0": "tutorial-1509",                                               // 铁甲熔火帝皇
        "tutorial_1510": "tutorial-1510",                                                            //
        "target_ball": "tutorial-1511",                                                              // 标靶球
        "efficacy_testing_simulation_arena": "tutorial-1512",                                        // 效能模拟实战环
        "tutorial_1513": "tutorial-1513",                                                            //
        "tutorial_1514": "tutorial-1514",                                                            //
        "torrential_turbulent_charge-2": "tutorial-1515",                                            // 湍流疾行冲锋赛
        "fontaines_blessing": "tutorial-1520",                                                       // 枫丹的祝福
        "the_miraculous_antoine_roger_aircraft": "tutorial-1521",                                    // 神奇的「安东·罗杰飞行器」！
        "fontaines_currents": "tutorial-1522",                                                       // 枫丹的洋流…
        "pneumousia_relay": "tutorial-1523",                                                         // 芒荒中继桩
        "enhanced_pneumousia_amplifier": "tutorial-1524",                                            // 芒荒强效增幅器
        "pneumousia_block": "tutorial-1525",                                                         // 芒荒能量块
        "pneumousia_storage_box": "tutorial-1526",                                                   // 芒荒储物箱
        "beastly_rift": "tutorial-1527",                                                             // 兽境的裂隙
        "the_prisms_within_elynas_i": "tutorial-1528",                                               // 厄里那斯内的「棱晶」·一
        "the_prisms_within_elynas_ii": "tutorial-1529",                                              // 厄里那斯内的「棱晶」·二
        "miraculous_hydrograna": "tutorial-1530",                                                    // 神奇的水种子
        "water_volume_detection_crystals": "tutorial-1531",                                          // 水量侦测晶体
        "echoing_conch": "tutorial-1532",                                                            // 回响海螺
        "sonar_resonance_points": "tutorial-1533",                                                   // 音波共鸣点
        "narcissuss_evil_bubble_formations": "tutorial-1534",                                        // 「纳西索斯」的邪恶水泡阵地！
        "bubble_formation_but_its_not_evil_this_time": "tutorial-1535",                              // 水泡阵地，但这次并不邪恶！
        "high_pressure_water_vent": "tutorial-1536",                                                 // 高压水流溢口
        "fantastical_floating_ball": "tutorial-1537",                                                // 神奇的沉浮球…
        "abilities_of_the_transoceanic_sourcewater_and_xenochromatic_creatures": "tutorial-1538",    // 异海源水与异色生物的力量
        "xenochromatic_hunters_rays_ability": "tutorial-1539",                                       // 异色猎刀鳐的能力
        "xenochromatic_blubberbeasts_ability": "tutorial-1540",                                      // 异色膨膨兽的能力
        "xenochromatic_armored_crabs_ability": "tutorial-1541",                                      // 异色重甲蟹的能力
        "inspiration_eruption": "tutorial-1542",                                                     // 灵感喷激
        "mending_painting_prospects": "tutorial-1543",                                               // 寻景觅画
        "hundred_pace_hurling_rites-0": "tutorial-1544",                                             // 百步礼掷
        "about_the_multi_layered_map": "tutorial-1545",                                              // 关于分层地图
        "tutorial_1546": "tutorial-1546",                                                            //
        "tutorial_1547": "tutorial-1547",                                                            //
        "tutorial_1548": "tutorial-1548",                                                            //
        "bullet_barnacles": "tutorial-1549",                                                         // 子弹藤壶
        "tutorial_1550": "tutorial-1550",                                                            //
        "tutorial_1551": "tutorial-1551",                                                            //
        "the_peaks_and_troughs_of_life": "tutorial-1552",                                            // 人生的波峰与波谷
        "adventure_encounters": "tutorial-1553",                                                     // 冒险历练
        "bond_of_life_and_recovering_hp": "tutorial-1554",                                           // 「生命之契」与生命值恢复
        "tutorial_1555": "tutorial-1555",                                                            //
        "pneuma_ousia_and_their_mutual_annihilation": "tutorial-1556",                               // 芒性、荒性与其相互湮灭
        "multi_select_mode": "tutorial-1558",                                                        // 多选模式
        "tutorial_1559": "tutorial-1559",                                                            //
        "tutorial_1560": "tutorial-1560",                                                            //
        "graph_adversarial_technology_experiment_log": "tutorial-1561",                              // 图形对抗实验录
        "hundred_pace_hurling_rites-1": "tutorial-1562",                                             // 百步礼掷
        "hundred_pace_hurling_rites_i": "tutorial-1564",                                             // 百步礼掷·之一
        "hundred_pace_hurling_rites_ii": "tutorial-1565",                                            // 百步礼掷·之二
        "hundred_pace_hurling_rites_iii": "tutorial-1566",                                           // 百步礼掷·之三
        "hundred_pace_hurling_rites_iv": "tutorial-1567",                                            // 百步礼掷·之四
        "hundred_pace_hurling_rites_ritual_stage": "tutorial-1568",                                  // 百步礼掷·循礼之关
        "recovery_orb": "tutorial-1569",                                                             // 复苏水团
        "the_resilience_and_vitality_of_fontemer_seagrass": "tutorial-1570",                         // 原海海草的强韧生命力…
        "misty_dungeon_realm_of_water": "tutorial-1571",                                             // 迷城战线·水境篇
        "underwater_pneumousia_energies": "tutorial-1572",                                           // 水下的芒荒能量…
        "tutorial_1573": "tutorial-1573",                                                            //
        "tutorial-energy_transfer_terminal": "tutorial-1574",                                        // 迁能终端
        "fixed_storage_device_and_energy_transfer_device": "tutorial-1575",                          // 固定式储能装置与迁移式储能装置
        "tutorial-stabilizer": "tutorial-1576",                                                      // 稳定器
        "xenochromatic_jellyfishs_ability": "tutorial-1577",                                         // 异色水母的能力
        "red_meanies_and_mini_meanies": "tutorial-1578",                                             // 红恶棍与小小恶棍
        "tutorial-transformed_allogravity_condensed_water_body": "tutorial-1579",                    // 异变的「异重力凝水体」
        "experimental_focusing_mirror": "tutorial-1580",                                             // 实验型聚光镜
        "multidirectional_connection_control_drive_valve": "tutorial-1581",                          // 控制各方向连通路启闭的传动机阀
        "flying_energy_thief": "tutorial-1582",                                                      // 窃能飞贼
        "forging_press": "tutorial-1583",                                                            // 锻压装置
        "strange_eel": "tutorial-1584",                                                              // 奇怪的鳗鱼？
        "you_dont_need_that_much_water": "tutorial-1585",                                            // 不需要那么多水…
        "tutorial_1586": "tutorial-1586",                                                            //
        "tutorial_1587": "tutorial-1587",                                                            //
        "tutorial_160": "tutorial-160",                                                              //
        "motherboard_troubleshooting-0": "tutorial-1601",                                            // 主板调试问题集
        "motherboard_troubleshooting-1": "tutorial-1602",                                            // 主板调试问题集
        "motherboard_troubleshooting-2": "tutorial-1603",                                            // 主板调试问题集
        "motherboard_troubleshooting-3": "tutorial-1604",                                            // 主板调试问题集
        "motherboard_troubleshooting-4": "tutorial-1605",                                            // 主板调试问题集
        "motherboard_troubleshooting-5": "tutorial-1606",                                            // 主板调试问题集
        "motherboard_troubleshooting-6": "tutorial-1607",                                            // 主板调试问题集
        "tutorial_1608": "tutorial-1608",                                                            //
        "tutorial_1609": "tutorial-1609",                                                            //
        "tutorial_1610": "tutorial-1610",                                                            //
        "tutorial_1611": "tutorial-1611",                                                            //
        "tutorial_1612": "tutorial-1612",                                                            //
        "press_operation_and_widget_processing": "tutorial-1613",                                    // 操作机器锻打加工工件
        "pankration_ring_challenge": "tutorial-1614",                                                // 拳力斗技场挑战
        "tutorial_1615": "tutorial-1615",                                                            //
        "tutorial_1616": "tutorial-1616",                                                            //
        "tutorial_1617": "tutorial-1617",                                                            //
        "tutorial_1618": "tutorial-1618",                                                            //
        "dodocos_bomb_tastic_adventure-0": "tutorial-1619",                                          // 嘟嘟可轰轰奇遇记
        "tutorial_1620": "tutorial-1620",                                                            //
        "tutorial_1621": "tutorial-1621",                                                            //
        "tutorial_1622": "tutorial-1622",                                                            //
        "dodocos_bomb_tastic_adventure-1": "tutorial-1623",                                          // 嘟嘟可轰轰奇遇记
        "dodocos_bomb_tastic_adventure-2": "tutorial-1624",                                          // 嘟嘟可轰轰奇遇记
        "dodocos_bomb_tastic_adventure-3": "tutorial-1625",                                          // 嘟嘟可轰轰奇遇记
        "tutorial_1626": "tutorial-1626",                                                            //
        "tutorial_1627": "tutorial-1627",                                                            //
        "trounce_domain_quick_challenge": "tutorial-1628",                                           // 征讨领域·快速挑战
        "record_of_the_search_for_glory": "tutorial-1629",                                           // 参寻荣耀追游录
        "swipe_to_select_artifacts": "tutorial-1630",                                                // 滑动选择圣遗物
        "tutorial_1631": "tutorial-1631",                                                            //
        "purgation_counterstrike": "tutorial-1632",                                                  // 肃清邪物反击战
        "lost_riches-1": "tutorial-1633",                                                            // 秘宝迷踪
        "lost_riches-2": "tutorial-1634",                                                            // 秘宝迷踪
        "lost_riches-3": "tutorial-1635",                                                            // 秘宝迷踪
        "motherboard_troubleshooting-7": "tutorial-1636",                                            // 主板调试问题集
        "motherboard_troubleshooting-8": "tutorial-1637",                                            // 主板调试问题集
        "sword_of_narzissenkreuz": "tutorial-1638",                                                  // 水仙十字之剑
        "contaminated_bacterial_mats": "tutorial-1640",                                              // 污染菌毯
        "a_machine_with_xenochromatic_ball_octopus_abilities": "tutorial-1641",                      // 异色球球章鱼能力发生器？
        "the_abilities_of_the_xenochromatic_ball_octopus": "tutorial-1642",                          // 异色球球章鱼的能力
        "harmonious_reed_pipe": "tutorial-1643",                                                     // 谐律簧管
        "dew_bubbles": "tutorial-1644",                                                              // 清露泡沫
        "humongous_hat_jellyfish": "tutorial-1645",                                                  // 巨型帽子水母
        "floating_crystal_flowers_and_floating_crystal_platforms": "tutorial-1646",                  // 水晶浮游花与水晶浮游平台
        "potential_energy_orbs": "tutorial-1648",                                                    // 势能球
        "dangerous_autocannons": "tutorial-1649",                                                    // 危险的自动舰炮
        "operable_mechanism_regulating_valve": "tutorial-1650",                                      // 活动机关·调节阀
        "operable_mechanism_feather_valve": "tutorial-1651",                                         // 活动机关·弹性阀
        "operable_mechanism_track_assemblage": "tutorial-1652",                                      // 活动机关·轨道组合
        "operable_mechanism_eliphas_beam": "tutorial-1653",                                          // 活动机关·艾利法斯光束
        "operable_mechanism_lifting_column": "tutorial-1654",                                        // 活动机关·升降柱
        "operable_mechanism_track_assemblages_and_eliphas_beams": "tutorial-1655",                   // 活动机关·轨道组合与艾利法斯光束
        "operable_mechanism_vertical_lifting_columns_and_eliphas_beams": "tutorial-1656",            // 活动机关·垂直升降柱与艾利法斯光束
        "energy_flow_i": "tutorial-1658",                                                            // 能量流动·其一
        "energy_flow_ii": "tutorial-1660",                                                           // 能量流动·其二
        "a_huge_shell": "tutorial-1661",                                                             // 巨大的贝壳！
        "dance_of_resolute_will": "tutorial-1662",                                                   // 深念锐意旋步舞
        "thousand_pace_interdiction_arcminute_sharpshooting_zone-0": "tutorial-1663",                // 「千步拦射角分间」
        "thousand_pace_interdiction_arcminute_sharpshooting_zone-1": "tutorial-1664",                // 「千步拦射角分间」
        "thousand_pace_interdiction_arcminute_sharpshooting_zone-2": "tutorial-1665",                // 「千步拦射角分间」
        "thousand_pace_interdiction_arcminute_sharpshooting_zone-3": "tutorial-1666",                // 「千步拦射角分间」
        "trick_shots_tricky_lights": "tutorial-1667",                                                // 「幻光奇技实录」
        "tutorial_1668": "tutorial-1668",                                                            //
        "lil_fungis_fun_tastic_fiesta-0": "tutorial-1669",                                           // 小小灵蕈大幻戏
        "locking_artifacts": "tutorial-1670",                                                        // 圣遗物锁定
        "lil_fungis_fun_tastic_fiesta-1": "tutorial-1671",                                           // 小小灵蕈大幻戏
        "lil_fungis_fun_tastic_fiesta-2": "tutorial-1672",                                           // 小小灵蕈大幻戏
        "strange_samachurl_statue": "tutorial-1673",                                                 // 神秘的丘丘萨满雕像
        "the_tower_of_ipsissimuss_optical_couplers": "tutorial-1674",                                // 自体自身之塔的光耦合
        "triumphant_frenzy": "tutorial-1675",                                                        // 斗胜争驰
        "spirit_carp_and_votive_rainjade": "tutorial-1676",                                          // 苍灵鲤与祀珑…
        "tutorial_1677": "tutorial-1677",                                                            //
        "good_things_come_rolling_in": "tutorial-1678",                                              // 利事连连来
        "race_to_the_top": "tutorial-1679",                                                          // 时杰竞登高
        "to_pluck_good_fortune": "tutorial-1680",                                                    // 采青争吉兆
        "paper_shadows_a_foraging-0": "tutorial-1681",                                               // 纸影寻肴
        "tutorial_1682": "tutorial-1682",                                                            //
        "tutorial_1683": "tutorial-1683",                                                            //
        "tutorial_1684": "tutorial-1684",                                                            //
        "paper_shadows_a_foraging-1": "tutorial-1685",                                               // 纸影寻肴
        "paper_shadows_a_foraging-2": "tutorial-1686",                                               // 纸影寻肴
        "paper_shadows_a_foraging-3": "tutorial-1687",                                               // 纸影寻肴
        "the_great_fayz_reaction_debate-0": "tutorial-1688",                                         // 弘辩的溢神效应
        "jade_cascade": "tutorial-1689",                                                             // 锦玉悬瀑
        // "tutorial_1690": "tutorial-1690",                                                            // (test)氲气游丝 [不导出：测试条目]
        "tutorial-miasma": "tutorial-1691",                                                          // 氲气
        "millennia_of_history_have_their_eyes_on_us": "tutorial-1692",                               // 「数千年的历史正在注视着我们！」
        "jade_incense_cauldron": "tutorial-1693",                                                    // 玉鼎传香
        "scenes_of_flowing_lotuses": "tutorial-1694",                                                // 流莲光景
        "tutorial-flighty_simulacrum": "tutorial-1695",                                              // 「轻飘飘仙像」
        "tutorial-carefree_simulacrum": "tutorial-1696",                                             // 「慢悠悠仙像」
        "tutorial-wrathful_simulacrum": "tutorial-1697",                                             // 「气鼓鼓仙像」
        "tutorial-golden_carps_leap": "tutorial-1698",                                               // 金鲤浮跃
        "iridescent_cloud_striding-0": "tutorial-1699",                                              // 熠光云行
        "tutorial_170": "tutorial-170",                                                              //
        "iridescent_cloud_striding-1": "tutorial-1700",                                              // 熠光云行
        "iridescent_cloud_striding-2": "tutorial-1701",                                              // 熠光云行
        "iridescent_cloud_striding-3": "tutorial-1702",                                              // 熠光云行
        "iridescent_cloud_striding-4": "tutorial-1703",                                              // 熠光云行
        "wind_oh_wind": "tutorial-1704",                                                             // 「风啊风啊」
        "cabbage_attack": "tutorial-1705",                                                           // 卷心菜砸击！
        "sextuple_sized_sunsettias": "tutorial-1706",                                                // 六倍大日落果！
        "the_mighty_mysterious_mystifying_megachurl": "tutorial-1707",                               // 厉厉害害的神神秘秘大大丘丘！
        "eye_of_upano": "tutorial-1708",                                                             // 「乌帕诺之眼」
        "the_eye_of_upanos_abilities": "tutorial-1709",                                              // 「乌帕诺之眼」的能力…
        "receiver_of_friends_from_afar": "tutorial-1710",                                            // 有朋自远方来
        "test_details-0": "tutorial-1711",                                                           // 测试说明
        "standard_testing_details": "tutorial-1712",                                                 // 常规测试说明
        "stress_testing_details": "tutorial-1713",                                                   // 压力测试说明
        "limit_testing_details": "tutorial-1714",                                                    // 极限测试说明
        "operation_overload": "tutorial-1715",                                                       // 过载效应
        "frigid_frost": "tutorial-1716",                                                             // 冰极效应
        "aggressive_ablation": "tutorial-1717",                                                      // 消融效应
        "testing_info_standard_testing_first_round": "tutorial-1718",                                // 测试说明 - 常规测试·初回
        "testing_info_stress_testing_first_round": "tutorial-1719",                                  // 测试说明 - 压力测试·初回
        "testing_info_standard_testing_second_round-0": "tutorial-1720",                             // 测试说明 - 常规测试·次回
        // "testing_info_standard_testing_second_round-1": "tutorial-1721",                             // 测试说明 - 常规测试·次回 [不导出：测试条目]
        "testing_info_limit_testing": "tutorial-1722",                                               // 测试说明-极限测试
        "test_details-1": "tutorial-1723",                                                           // 测试说明
        "a_samachurls_sharp_senses": "tutorial-1724",                                                // 丘丘萨满的敏锐直觉…
        "tutorial_1725": "tutorial-1725",                                                            //
        "concocting_potions": "tutorial-1726",                                                       // 炼制药剂
        "stacking_ingredients": "tutorial-1727",                                                     // 叠放药材
        "quick_concoctions": "tutorial-1728",                                                        // 快速炼制
        "cultivating_ingredients": "tutorial-1729",                                                  // 培育药材
        "analyzing_ingredients": "tutorial-1730",                                                    // 药材研析
        "selling_potions": "tutorial-1731",                                                          // 药剂销售
        "distributors": "tutorial-1732",                                                             // 经销商
        "custom_orders": "tutorial-1733",                                                            // 特别订单
        "alchemy_exams": "tutorial-1734",                                                            // 炼金考核
        "operations_handbook": "tutorial-1735",                                                      // 经营手册
        "enhancing_potions": "tutorial-1736",                                                        // 药剂改良
        "specially_shaped_saurian_search-0": "tutorial-1737",                                        // 殊形之龙参寻战记
        "trillion_trinket_trawl": "tutorial-1738",                                                   // 百万奇饰大搜罗
        "a_meeting_of_melodies": "tutorial-1739",                                                    // 声韵律动大交流
        "tutorial_1740": "tutorial-1740",                                                            //
        "journey_through_hilinigmatic_terrain": "tutorial-1741",                                     // 「奇境谜丘探幽行」
        "vibro_crystal_harmonics_methods_and_principles-0": "tutorial-1742",                         // 振晶映射的方式与原理
        "tutorial_1743": "tutorial-1743",                                                            //
        "tutorial_1744": "tutorial-1744",                                                            //
        "tutorial_1745": "tutorial-1745",                                                            //
        "windtrace_seekers_and_strategy": "tutorial-1746",                                           // 风行迷踪·谋策之局
        "tutorial_1747": "tutorial-1747",                                                            //
        "tutorial_1748": "tutorial-1748",                                                            //
        "tutorial_1749": "tutorial-1749",                                                            //
        "tutorial_1750": "tutorial-1750",                                                            //
        "tutorial_1751": "tutorial-1751",                                                            //
        "accelerated_cultivation": "tutorial-1752",                                                  // 加速培育
        "tutorial_1753": "tutorial-1753",                                                            //
        "tutorial_1754": "tutorial-1754",                                                            //
        "the_great_fayz_reaction_debate-1": "tutorial-1755",                                         // 弘辩的溢神效应
        "the_great_fayz_reaction_debate-2": "tutorial-1756",                                         // 弘辩的溢神效应
        "the_great_fayz_reaction_debate-3": "tutorial-1757",                                         // 弘辩的溢神效应
        "tutorial_1759": "tutorial-1759",                                                            //
        "tutorial_1760": "tutorial-1760",                                                            //
        "tutorial_1761": "tutorial-1761",                                                            //
        "tutorial_1762": "tutorial-1762",                                                            //
        "tutorial_1763": "tutorial-1763",                                                            //
        "tutorial_1764": "tutorial-1764",                                                            //
        "tutorial_1765": "tutorial-1765",                                                            //
        "tutorial_1767": "tutorial-1767",                                                            //
        "a_shining_talking_cat": "tutorial-1768",                                                    // 会发光又会说话的猫？
        "tutorial_1769": "tutorial-1769",                                                            //
        "xtreme_carnival_ensemble": "tutorial-1770",                                                 // 极意狂欢大合奏
        "the_might_of_the_ancient_symphony": "tutorial-1771",                                        // 古老的「乐章」之力
        "prince_of_dragonborn_scylla": "tutorial-1772",                                              // 龙裔的亲王·斯库拉
        "tutorial-ancient_autoharmonic_music_box": "tutorial-1773",                                  // 古老的自鸣音乐盒
        "resonant_anemone": "tutorial-1774",                                                         // 共鸣海葵
        "dragonborn_suppressing_shackles": "tutorial-1775",                                          // 镇压龙裔的锁链
        "autoharmonic_reed_pipes": "tutorial-1777",                                                  // 「自鸣簧管」
        "swaying_eels_in_the_coral_reefs": "tutorial-1778",                                          // 珊瑚礁里的摇曳鳗鳗
        "the_auric_anglerfish": "tutorial-1779",                                                     // 黄金大鮟鱇！
        "wonderchime_flowers_and_allochromatic_anemones": "tutorial-1780",                           // 妙音花与异彩海葵
        "tutorial-washer_octopus": "tutorial-1781",                                                  // 螺帽章鱼
        "mysterious_grimoires": "tutorial-1782",                                                     // 神出鬼没的魔导书
        "a_mysterious_bookshelf_full_of_grimoires": "tutorial-1783",                                 // 装满魔导书的神秘书柜？
        "an_unpredictable_stage": "tutorial-1784",                                                   // 无法预测的舞台！
        "imaginarium_theater_begin_challenge": "tutorial-1785",                                      // 幻想真境剧诗·开启挑战
        "imaginarium_theater_performance_events-0": "tutorial-1786",                                 // 幻想真境剧诗·演出事件
        "imaginarium_theater_party_setup": "tutorial-1787",                                          // 幻想真境剧诗·队伍配置
        "tutorial_1788": "tutorial-1788",                                                            //
        "concoction_opportunities": "tutorial-1789",                                                 // 炼制机会
        "potion_efficacy_grade_and_level": "tutorial-1790",                                          // 药剂功效、品阶和等级
        "potion_characteristics": "tutorial-1791",                                                   // 药剂特征
        "combination_potions": "tutorial-1792",                                                      // 复合药剂
        "vibro_crystal_harmonics_methods_and_principles-1": "tutorial-1793",                         // 振晶映射的方式与原理
        "tutorial_1794": "tutorial-1794",                                                            //
        "specially_shaped_saurian_search-1": "tutorial-1795",                                        // 殊形之龙参寻战记
        "mutual_security_enhancing_simulation-0": "tutorial-1796",                                   // 安固诸方之述演
        "mutual_security_enhancing_simulation-1": "tutorial-1797",                                   // 安固诸方之述演
        "mutual_security_enhancing_simulation-2": "tutorial-1798",                                   // 安固诸方之述演
        "mutual_security_enhancing_simulation-3": "tutorial-1799",                                   // 安固诸方之述演
        "tutorial_180": "tutorial-180",                                                              //
        "mutual_security_enhancing_simulation-4": "tutorial-1800",                                   // 安固诸方之述演
        "mutual_security_enhancing_simulation-5": "tutorial-1801",                                   // 安固诸方之述演
        "mutual_security_enhancing_simulation-6": "tutorial-1802",                                   // 安固诸方之述演
        "mutual_security_enhancing_simulation-7": "tutorial-1803",                                   // 安固诸方之述演
        "endless_forms_most_martial": "tutorial-1804",                                               // 「纷变繁相豪武谭」
        "tutorial_1805": "tutorial-1805",                                                            //
        "spino_doubleblaster-0": "tutorial-1806",                                                    // 飞迸湍流二重奏
        "spino_doubleblaster-1": "tutorial-1807",                                                    // 飞迸湍流二重奏
        "spino_doubleblaster-2": "tutorial-1808",                                                    // 飞迸湍流二重奏
        "spino_doubleblaster-3": "tutorial-1809",                                                    // 飞迸湍流二重奏
        "tutorial_181": "tutorial-181",                                                              //
        "spino_doubleblaster-4": "tutorial-1810",                                                    // 飞迸湍流二重奏
        "spino_doubleblaster-5": "tutorial-1811",                                                    // 飞迸湍流二重奏
        "spino_doubleblaster-6": "tutorial-1812",                                                    // 飞迸湍流二重奏
        "tenacious_blubberballs-0": "tutorial-1813",                                                 // 坚韧膨膨球
        "tenacious_blubberballs-1": "tutorial-1814",                                                 // 坚韧膨膨球
        "energy_amplifier_lemma": "tutorial-1815",                                                   // 导能原盘·引理
        "metropole_trials-0": "tutorial-1816",                                                       // 星轨王城的试炼
        "tutorial_1817": "tutorial-1817",                                                            //
        "record_of_reflective_writing-0": "tutorial-1818",                                           // 绎思振笔集
        "record_of_reflective_writing-1": "tutorial-1819",                                           // 绎思振笔集
        "tutorial_182": "tutorial-182",                                                              //
        "record_of_reflective_writing-2": "tutorial-1820",                                           // 绎思振笔集
        "record_of_reflective_writing-3": "tutorial-1821",                                           // 绎思振笔集
        "record_of_reflective_writing-4": "tutorial-1824",                                           // 绎思振笔集
        "tutorial_1825": "tutorial-1825",                                                            //
        "tutorial_1826": "tutorial-1826",                                                            //
        "imaginarium_theater_thespian_trove": "tutorial-1827",                                       // 幻想真境剧诗·剧演嘉奖
        "imaginarium_theater_challenge_rewards": "tutorial-1828",                                    // 幻想真境剧诗·挑战奖励
        "tutorial_1829": "tutorial-1829",                                                            //
        "tutorial_183": "tutorial-183",                                                              //
        "outside_the_canvas_inside_the_lens_dew_kissed_chapter": "tutorial-1830",                    // 画外旅照·浮露之章
        "boreal_flurry-0": "tutorial-1831",                                                          // 北风闪尘吹流
        "tutorial_1832": "tutorial-1832",                                                            //
        "figurine_fabrication": "tutorial-1833",                                                     // 巧像摹刻
        "flying_hatters_trick": "tutorial-1834",                                                     // 飞帽匠戏法
        "flying_hatters_trick_a_light_glimmer": "tutorial-1835",                                     // 飞帽匠戏法·轻快闪亮
        "flying_hatters_trick_goodly_gathering": "tutorial-1836",                                    // 飞帽匠戏法·热闹聚会
        "flying_hatters_trick_puzzling_identity": "tutorial-1837",                                   // 飞帽匠戏法·身份谜题
        "metropole_trials-1": "tutorial-1838",                                                       // 星轨王城的试炼
        "envisaged_echoes": "tutorial-1839",                                                         // 绘想游迹
        "bing_bang_finchball_free_easy_fun": "tutorial-1840",                                        // 哐哐当当雀雀球·自娱自乐
        "bing_bang_finchball_hardly_even_hardball": "tutorial-1841",                                 // 哐哐当当雀雀球·伙伴共乐
        "the_sticky_finchball_takes_the_field-1": "tutorial-1842",                                   // 贴贴雀雀球登场！
        "the_pretty_finchball_takes_the_field-1": "tutorial-1843",                                   // 华丽雀雀球登场！
        "the_solitary_finchball_takes_the_field": "tutorial-1844",                                   // 孤独雀雀球登场！
        "tutorial_1845": "tutorial-1845",                                                            //
        "tutorial_1846": "tutorial-1846",                                                            //
        "tutorial_1847": "tutorial-1847",                                                            //
        "tutorial_1848": "tutorial-1848",                                                            //
        "tutorial_1849": "tutorial-1849",                                                            //
        "tutorial_1850": "tutorial-1850",                                                            //
        "tutorial_1851": "tutorial-1851",                                                            //
        "tutorial_1852": "tutorial-1852",                                                            //
        "tutorial_1853": "tutorial-1853",                                                            //
        "finchball_archive": "tutorial-1854",                                                        // 雀雀球图鉴
        "traces_of_artistry_of_aspects_vivid-0": "tutorial-1855",                                    // 绮绘的踪绪·本貌明彩
        "traces_of_artistry_blazing_extremes": "tutorial-1856",                                      // 绮绘的踪绪·迸烈极态
        "excerpts_of_bliss": "tutorial-1857",                                                        // 悠乐片段
        "fabricating": "tutorial-1858",                                                              // 摹刻
        "jocund_letters": "tutorial-1859",                                                           // 轻愉信笺
        "joyous_letters": "tutorial-1860",                                                           // 欢跃信笺
        // "tutorial_1861": "tutorial-1861",                                                            // （test）累积历练点 [不导出：测试条目]
        "finchball_101": "tutorial-1862",                                                            // 雀雀球基础操作
        "tutorial_1863": "tutorial-1863",                                                            //
        "tutorial_1864": "tutorial-1864",                                                            //
        "configure_party_order": "tutorial-1865",                                                    // 管理队伍顺序
        "tutorial-phlogiston": "tutorial-1866",                                                      // 燃素
        "obtaining_phlogiston": "tutorial-1867",                                                     // 获取燃素…
        "tutorial-saurian_indwelling": "tutorial-1868",                                              // 龙之魂附
        "tepetlisaurs": "tutorial-1869",                                                             // 嵴锋龙
        "yumkasaurs": "tutorial-1870",                                                               // 匿叶龙
        "koholasaurs": "tutorial-1871",                                                              // 鳍游龙
        "tutorial-spiritways": "tutorial-1872",                                                      // 游隙灵道
        "spiritdoors": "tutorial-1873",                                                              // 灵道刻印门
        "the_mighty_challenging_spiritway": "tutorial-1874",                                         // 充满挑战的游隙灵道…
        "tutorial-molten_fissures": "tutorial-1875",                                                 // 熔土裂隙
        "tutorial-liquid_phlogiston": "tutorial-1876",                                               // 液态燃素
        "buried": "tutorial-1877",                                                                   // 被掩埋起来的…
        "drop_down_solid_phlogiston_nail": "tutorial-1878",                                          // 落下吧，固态燃素钉柱！
        "relay_balls": "tutorial-1879",                                                              // 「传接球」
        "ball_path_converters": "tutorial-1880",                                                     // 「球路转换器」
        "all_purifying_sacred_flame": "tutorial-1881",                                               // 净化一切的圣火啊…
        "removable_grappling_hooks": "tutorial-1882",                                                // 可拆卸牵引钩
        "coilgrass_sigils": "tutorial-1883",                                                         // 「卷叶符印」
        "flamegranates": "tutorial-1884",                                                            // 火榴果
        "phlogiston_engravings_and_unveiling_scripts": "tutorial-1885",                              // 燃素刻录与揭录文
        "monetoo": "tutorial-1886",                                                                  // 幻写灵
        "o_nightsoul_inscribe_your_shadow_in_this_place": "tutorial-1887",                           // 夜魂啊，在此铭记你的影子…
        "jet_set_eddies": "tutorial-1888",                                                           // 射流漩涡
        "humans_and_saurians_one_heart_and_one_mind": "tutorial-1889",                               // 人与龙，心意相通！
        "cracked_rocks": "tutorial-1890",                                                            // 有裂痕的岩石…
        "spores_of_repose": "tutorial-1891",                                                         // 托身叶孢子
        "iridescent_beams": "tutorial-1892",                                                         // 镌光集束
        "unstable_phlogiston_crystals": "tutorial-1893",                                             // 不稳定的固态燃素结晶…
        "replica_relay_balls": "tutorial-1894",                                                      // 「传接球」仿造品？
        "dodocos_boom_bastic_escapades_tutorial-0": "tutorial-1895",                                 // 嘟嘟可砰砰历险记教学
        "tutorial_1896": "tutorial-1896",                                                            //
        "tutorial_1897": "tutorial-1897",                                                            //
        "tutorial_1898": "tutorial-1898",                                                            //
        "tutorial_1899": "tutorial-1899",                                                            //
        "tutorial_190": "tutorial-190",                                                              //
        "tutorial_1900": "tutorial-1900",                                                            //
        "of_thorns_and_crowns-0": "tutorial-1902",                                                   // 荆棘与勋冠
        "boreal_flurry-1": "tutorial-1903",                                                          // 北风闪尘吹流
        "interreflection_of_reality_and_dreams": "tutorial-1904",                                    // 交映现实与梦
        "shadow_of_the_knights_blade": "tutorial-1905",                                              // 骑士的剑影
        "tutorial_1906": "tutorial-1906",                                                            //
        "tutorial_1907": "tutorial-1907",                                                            //
        "pyro_sigils_and_the_tablet_of_tona": "tutorial-1908",                                       // 火之印与煅石之轮
        "tutorial_1909": "tutorial-1909",                                                            //
        "about_lost_oculi": "tutorial-191",                                                          // 关于「散失神瞳」
        "mementos_of_teyvat": "tutorial-1910",                                                       // 提瓦特忆画
        "dodocos_boom_bastic_escapades_tutorial-1": "tutorial-1911",                                 // 嘟嘟可砰砰历险记教学
        "dodocos_boom_bastic_escapades_tutorial-2": "tutorial-1912",                                 // 嘟嘟可砰砰历险记教学
        "dodocos_boom_bastic_escapades_tutorial-3": "tutorial-1913",                                 // 嘟嘟可砰砰历险记教学
        "traces_of_artistry_of_aspects_vivid-1": "tutorial-1914",                                    // 绮绘的踪绪·本貌明彩
        "feast_of_pursuit": "tutorial-1915",                                                         // 攻逐飨会
        "warriors_challenge": "tutorial-1916",                                                       // 勇士的挑战
        "tutorial_1917": "tutorial-1917",                                                            //
        "tutorial_1918": "tutorial-1918",                                                            //
        "tutorial_1919": "tutorial-1919",                                                            //
        "anemoculi": "tutorial-192",                                                                 // 「散失的风神瞳」
        "tutorial_1920": "tutorial-1920",                                                            //
        "oculus_resonance_stone-0": "tutorial-1921",                                                 // 神瞳共鸣石
        "oculus_resonance_stone-1": "tutorial-1922",                                                 // 神瞳共鸣石
        "oculus_resonance_stone-2": "tutorial-1923",                                                 // 神瞳共鸣石
        "oculus_resonance_stone-3": "tutorial-1924",                                                 // 神瞳共鸣石
        "oculus_resonance_stone-4": "tutorial-1925",                                                 // 神瞳共鸣石
        "oculus_resonance_stone-5": "tutorial-1926",                                                 // 神瞳共鸣石
        "treasure_compass-0": "tutorial-1927",                                                       // 寻宝罗盘
        "tribal_secret_spaces": "tutorial-1928",                                                     // 部族秘藏之所
        "imaginarium_theater_brilliant_blessings": "tutorial-1929",                                  // 幻想真境剧诗·辉彩祝福
        // "tutorial_1930": "tutorial-1930",                                                            // TEST合成台·自动选择进度 [不导出：测试条目]
        "tutorial_1931": "tutorial-1931",                                                            //
        "tutorial_1932": "tutorial-1932",                                                            //
        "of_thorns_and_crowns-1": "tutorial-1933",                                                   // 荆棘与勋冠
        "of_thorns_and_crowns-2": "tutorial-1934",                                                   // 荆棘与勋冠
        "aphid_treasure_trace": "tutorial-1935",                                                     // 寻溯蜜虫之宝
        "tutorial_1936": "tutorial-1936",                                                            //
        "tutorial_1937": "tutorial-1937",                                                            //
        "rocking_carriage-0": "tutorial-1938",                                                       // 花车摇曳
        "rocking_carriage-1": "tutorial-1939",                                                       // 花车摇曳
        "rocking_carriage-2": "tutorial-1940",                                                       // 花车摇曳
        "rocking_carriage-3": "tutorial-1941",                                                       // 花车摇曳
        "rocking_carriage-4": "tutorial-1942",                                                       // 花车摇曳
        "tutorial_1943": "tutorial-1943",                                                            //
        "tutorial_1944": "tutorial-1944",                                                            //
        "tutorial_1945": "tutorial-1945",                                                            //
        "tutorial_1946": "tutorial-1946",                                                            //
        "battlefield_map": "tutorial-1947",                                                          // 战场情报地图
        "tutorial_1948": "tutorial-1948",                                                            //
        "tutorial_1949": "tutorial-1949",                                                            //
        "search_for_lost_spirits": "tutorial-1950",                                                  // 迷途灵性的搜觅
        "tutorial_1951": "tutorial-1951",                                                            //
        "tutorial_1952": "tutorial-1952",                                                            //
        "tutorial_1953": "tutorial-1953",                                                            //
        "reminiscent_regimen_thrill": "tutorial-1954",                                               // 追想练行·烈趣篇
        "drawing_combat_units_and_stratagems-0": "tutorial-1955",                                    // 抽选交战单位和战斗策略
        "preparation_phase-0": "tutorial-1956",                                                      // 准备阶段
        "battle_phase-0": "tutorial-1957",                                                           // 战斗阶段
        "strategic_countering-0": "tutorial-1958",                                                   // 压制策略
        "exercise_surging_storm": "tutorial-1959",                                                   // 狂风猛进之述演
        "upgrading_units": "tutorial-1960",                                                          // 单位升阶
        "deployed_lineup": "tutorial-1961",                                                          // 出战阵容
        "switching_units-0": "tutorial-1962",                                                        // 退换单位
        "victory_conditions": "tutorial-1963",                                                       // 获胜规则
        "primal_flame_resonance": "tutorial-1964",                                                   // 源火共鸣
        "drills_by_lamplight": "tutorial-1965",                                                      // 灯下演武
        "tutorial_1966": "tutorial-1966",                                                            //
        "restoring_fragmented_records": "tutorial-1967",                                             // 破碎旧录之规复
        "evil_banisher": "tutorial-1968",                                                            // 斥逐与驱散恶客
        "tutorial_1969": "tutorial-1969",                                                            //
        "treasure_compass-1": "tutorial-1970",                                                       // 寻宝罗盘
        "cocouik_s_rings_of_light": "tutorial-1971",                                                 // 「绿松石」的光环
        "radiant_pillars": "tutorial-1972",                                                          // 辉光柱石
        "radiant_fragments": "tutorial-1973",                                                        // 辉光碎屑
        "abyssal_blight": "tutorial-1974",                                                           // 深渊秽露
        "malignant_abyssal_blight": "tutorial-1975",                                                 // 强大的深渊秽露
        "ancient_inscribed_rings": "tutorial-1976",                                                  // 古老的刻录环…
        "abyssal_vortices": "tutorial-1977",                                                         // 深渊涡旋
        "chuulel_light_core": "tutorial-1978",                                                       // 统御光核
        "crackling_mysterious_firestone": "tutorial-1979",                                           // 劈里啪啦的神秘火石
        "altar_of_primal_flame_on_the_tonatiuh": "tutorial-1980",                                    // 天蛇船上的源火祭坛？
        "ancient_mechanisms_on_the_tonatiuh": "tutorial-1981",                                       // 天蛇船上的古代机关
        "tutorial-qucusaurs": "tutorial-1982",                                                       // 绒翼龙
        "recon_rings_and_recon_targets": "tutorial-1983",                                            // 游击环与游击标靶
        "tutorial-phlogiston_wind_tunnel": "tutorial-1984",                                          // 燃蚀风洞
        "tutorial-gaseous_phlogiston": "tutorial-1985",                                              // 气态燃素
        "tutorial-scorchwind_conflux": "tutorial-1986",                                              // 聚流焚风
        "hot_phlogiston_balloon": "tutorial-1987",                                                   // 燃素热气球
        "tutorial-iktomisaurs": "tutorial-1988",                                                     // 暝视龙
        "nightspirit_graffiti_and_nightspirit_bodies": "tutorial-1989",                              // 「灵谜涂鸦」与「灵谜体」…
        "tutorial-nightspirit_sigils": "tutorial-1990",                                              // 「灵谜纹」
        "how_to_jump_good": "tutorial-1991",                                                         // 腾跃更高的技巧…
        "painted_stones": "tutorial-1992",                                                           // 染绘石
        "kuntur_and_rumi": "tutorial-1993",                                                          // 「昆图尔」和「茹米」
        "hued_monetoo": "tutorial-1994",                                                             // 蕴色幻写灵
        "pale_mist": "tutorial-1995",                                                                // 失色的迷雾…
        "strange_mechanism_components": "tutorial-1996",                                             // 奇怪的机关组件
        "sealed_flamecrystals": "tutorial-1997",                                                     // 固锁的炎晶
        "secret_source_sentinels": "tutorial-1998",                                                  // 秘源哨机
        "on_the_trail_of_behemoths-0": "tutorial-1999",                                              // 凶魁巨怪觇候录
        "tutorial-heated_battle_mode_automatic_artistry": "tutorial-2000",                           // 热斗模式：自行巧局
        "super_awesomesauce_laser": "tutorial-2001",                                                 // 「超能特攻光线」
        "tutorial_2002": "tutorial-2002",                                                            //
        "tutorial_2003": "tutorial-2003",                                                            //
        "tutorial_2004": "tutorial-2004",                                                            //
        "tutorial_2005": "tutorial-2005",                                                            //
        "special_elemental_sight": "tutorial-2006",                                                  // 特殊的元素视野…
        "naughty_monetoo": "tutorial-2007",                                                          // 顽皮幻写灵
        "on_the_trail_of_behemoths-1": "tutorial-2008",                                              // 凶魁巨怪觇候录
        "tutorial_2009": "tutorial-2009",                                                            //
        "tutorial_201": "tutorial-201",                                                              //
        "tutorial_2010": "tutorial-2010",                                                            //
        "immortal_combat": "tutorial-2011",                                                          // 八奇乱斗
        "tutorial_2012": "tutorial-2012",                                                            //
        "tutorial_2013": "tutorial-2013",                                                            //
        "tutorial_2014": "tutorial-2014",                                                            //
        "tutorial_2015": "tutorial-2015",                                                            //
        "tutorial_2016": "tutorial-2016",                                                            //
        "tutorial_2017": "tutorial-2017",                                                            //
        "tutorial_2018": "tutorial-2018",                                                            //
        "tutorial_2019": "tutorial-2019",                                                            //
        "tutorial_202": "tutorial-202",                                                              //
        "tutorial_2020": "tutorial-2020",                                                            //
        "tutorial_2021": "tutorial-2021",                                                            //
        "tutorial_2022": "tutorial-2022",                                                            //
        "tutorial_2023": "tutorial-2023",                                                            //
        "tutorial_2024": "tutorial-2024",                                                            //
        "tutorial_2025": "tutorial-2025",                                                            //
        "emblem_of_steadfast_valor-0": "tutorial-2026",                                              // 衔勇诚砺之证
        "emblem_of_steadfast_valor-1": "tutorial-2027",                                              // 衔勇诚砺之证
        "emblem_of_steadfast_valor-2": "tutorial-2028",                                              // 衔勇诚砺之证
        "emblem_of_steadfast_valor-3": "tutorial-2029",                                              // 衔勇诚砺之证
        "solid_phlogiston_in_the_flying_area": "tutorial-2030",                                      // 飞行场地内的固态燃素
        "tutorial-repertoire_of_myriad_melodies": "tutorial-2031",                                   // 千音雅集
        "metronome": "tutorial-2032",                                                                // 节拍器
        "radiant_spincrystals": "tutorial-2033",                                                     // 「旋曜玉帛」
        // "tutorial_2034": "tutorial-2034",                                                            // TEST角色的圣遗物推荐信息 [不导出：测试条目]
        "festive_travel_journal": "tutorial-2035",                                                   // 节庆旅纪
        "custom_gift_envelope": "tutorial-2036",                                                     // 如意祝柬
        "send_and_receive_gift_envelopes": "tutorial-2037",                                          // 寄取祝柬
        "tutorial_2038": "tutorial-2038",                                                            //
        "tutorial_2039": "tutorial-2039",                                                            //
        "flamestriders_and_spiritways": "tutorial-2040",                                             // 驰轮车与游隙灵道
        "tutorial_2042": "tutorial-2042",                                                            //
        "tutorial_2043": "tutorial-2043",                                                            //
        "staff_master_who_only_uses_basic_horizontal_sweeps": "tutorial-2044",                       // 「只会朴实平扫的棍术高手」
        "staff_master_who_waves_a_flaming_torch_about_non_stop": "tutorial-2045",                    // 「拿着火把挥个不停的棍术高手」
        "mumbly_bumbly_red_hot_mage": "tutorial-2046",                                               // 「不知道在嘀咕什么总之很烫的法师」
        "bouncy_energetic_mage_whos_actually_freezing_cold": "tutorial-2047",                        // 「蹦蹦跳跳很有活力其实很冷的法师」
        "big_guy_said_to_be_solid_as_a_mini_mountain": "tutorial-2048",                              // 「传说和小山一样难以撼动的大家伙」
        "shuyus_baffling_beetle_battle_bowl": "tutorial-2049",                                       // 漱玉工奇斗虫大玄境
        "single_notes": "tutorial-2050",                                                             // 单音
        "long_notes": "tutorial-2051",                                                               // 长音
        "arpeggios": "tutorial-2052",                                                                // 琶音
        "playing_between_the_long_notes": "tutorial-2053",                                           // 长音期间的演奏
        "reel_ad_venture": "tutorial-2054",                                                          // 剪影辑帧
        "song_rewards": "tutorial-2055",                                                             // 歌曲奖励
        "performance_tutorial": "tutorial-2056",                                                     // 演奏教学
        "invasive_fish_wrangler": "tutorial-2057",                                                   // 异域鱼鱼追渔行动
        "travelers_tales_anthology_chapter": "tutorial-2058",                                        // 游逸旅闻·诗汇之章
        "heron_spiral_downlight_a_thousand_wondrous_vistas": "tutorial-2059",                        // 转鹭筒灯-「千般好景」
        "realm_of_tempered_valor": "tutorial-2060",                                                  // 征战勇者淬炼之界
        "tutorial_2061": "tutorial-2061",                                                            //
        "tutorial_2062": "tutorial-2062",                                                            //
        "tutorial_2063": "tutorial-2063",                                                            //
        "tutorial_2064": "tutorial-2064",                                                            //
        "tutorial_2065": "tutorial-2065",                                                            //
        "tutorial_2066": "tutorial-2066",                                                            //
        // "tutorial_2067": "tutorial-2067",                                                            // （test）培养计划 [不导出：测试条目]
        "bloomflower_trials_offensive_battles-0": "tutorial-2068",                                   // 荣花演武·进攻战
        "bloomflower_trials_defensive_battles-0": "tutorial-2069",                                   // 荣花演武·守备战
        "bloomflower_trials": "tutorial-2070",                                                       // 荣花演武
        "bloomflower_trials_defensive_battles-1": "tutorial-2071",                                   // 荣花演武·守备战
        "bloomflower_trials_defensive_battles-2": "tutorial-2072",                                   // 荣花演武·守备战
        "bloomflower_trials_defensive_battles-3": "tutorial-2073",                                   // 荣花演武·守备战
        "tutorial_2075": "tutorial-2075",                                                            //
        "tutorial_2076": "tutorial-2076",                                                            //
        "tutorial_2077": "tutorial-2077",                                                            //
        "tutorial_2078": "tutorial-2078",                                                            //
        "tutorial_2079": "tutorial-2079",                                                            //
        "tutorial_2080": "tutorial-2080",                                                            //
        "tutorial_2081": "tutorial-2081",                                                            //
        "tutorial_2082": "tutorial-2082",                                                            //
        "tutorial_2083": "tutorial-2083",                                                            //
        "tutorial_2084": "tutorial-2084",                                                            //
        "tutorial_2085": "tutorial-2085",                                                            //
        "tutorial_2086": "tutorial-2086",                                                            //
        "tutorial_2087": "tutorial-2087",                                                            //
        // "tutorial_2088": "tutorial-2088",                                                            // （test）时间轴玩法第一关 [不导出：测试条目]
        // "tutorial_2089": "tutorial-2089",                                                            // （test）时间轴玩法第三关 [不导出：测试条目]
        // "tutorial_2090": "tutorial-2090",                                                            // （test）插片玩法第一关 [不导出：测试条目]
        // "tutorial_2091": "tutorial-2091",                                                            // （test）插片玩法第二关 [不导出：测试条目]
        // "tutorial_2092": "tutorial-2092",                                                            // （test）插片玩法第三关 [不导出：测试条目]
        "tutorial_2093": "tutorial-2093",                                                            //
        "tutorial_2094": "tutorial-2094",                                                            //
        "tutorial_2095": "tutorial-2095",                                                            //
        "tutorial_2096": "tutorial-2096",                                                            //
        "tutorial_2097": "tutorial-2097",                                                            //
        "tutorial_2098": "tutorial-2098",                                                            //
        "tutorial_2099": "tutorial-2099",                                                            //
        "tutorial_2100": "tutorial-2100",                                                            //
        "tutorial_2101": "tutorial-2101",                                                            //
        "tutorial_2102": "tutorial-2102",                                                            //
        "tutorial_2103": "tutorial-2103",                                                            //
        "tutorial_2104": "tutorial-2104",                                                            //
        "tutorial_2105": "tutorial-2105",                                                            //
        "tutorial_2106": "tutorial-2106",                                                            //
        "tutorial_2107": "tutorial-2107",                                                            //
        "tutorial_2108": "tutorial-2108",                                                            //
        "tutorial_2109": "tutorial-2109",                                                            //
        "tutorial_211": "tutorial-211",                                                              //
        "saurian_treasure_seeker-0": "tutorial-2110",                                                // 龙龙寻宝
        "saurian_treasure_seeker-1": "tutorial-2111",                                                // 龙龙寻宝
        "saurian_treasure_seeker-2": "tutorial-2112",                                                // 龙龙寻宝
        "saurian_treasure_seeker-3": "tutorial-2113",                                                // 龙龙寻宝
        "saurian_treasure_seeker-4": "tutorial-2114",                                                // 龙龙寻宝
        "saurian_treasure_seeker-5": "tutorial-2115",                                                // 龙龙寻宝
        "saurian_treasure_seeker-6": "tutorial-2116",                                                // 龙龙寻宝
        "saurian_treasure_seeker-7": "tutorial-2117",                                                // 龙龙寻宝
        "saurian_treasure_seeker-8": "tutorial-2118",                                                // 龙龙寻宝
        "saurian_treasure_seeker-9": "tutorial-2119",                                                // 龙龙寻宝
        "tutorial_212": "tutorial-212",                                                              //
        "tutorial_2120": "tutorial-2120",                                                            //
        "saurian_treasure_seeker-10": "tutorial-2121",                                               // 龙龙寻宝
        "saurian_treasure_seeker-11": "tutorial-2122",                                               // 龙龙寻宝
        "tutorial_2123": "tutorial-2123",                                                            //
        "unlimited_fighting_championship": "tutorial-2124",                                          // 无极限超激格斗赛
        "tutorial_2125": "tutorial-2125",                                                            //
        "tutorial_2126": "tutorial-2126",                                                            //
        "chronicle_of_shifting_stratagems": "tutorial-2127",                                         // 机谋变策战记
        "tatankasaurus": "tutorial-2128",                                                            // 突角龙
        "tutorial-matador_monetoo": "tutorial-2129",                                                 // 挑逗幻写灵
        "tutorial-secret_source_dragon_cannon": "tutorial-2130",                                     // 秘源龙像…首？
        "ring_of_speed": "tutorial-2131",                                                            // 驱速之环
        "pulverite": "tutorial-2132",                                                                // 冲撞岩
        "coagulated_pedestal": "tutorial-2133",                                                      // 固凝台座
        "coagulation_pearl": "tutorial-2134",                                                        // 固凝珠
        "oozing_core": "tutorial-2135",                                                              // 「淤泥悬核」
        "the_twisted_dark_mud": "tutorial-2136",                                                     // 扭曲的「黑泥」…
        "secret_source_beam_cannon": "tutorial-2137",                                                // 秘源的光束炮
        "tutorial-geothermal_vent": "tutorial-2138",                                                 // 地热喷口
        "quirky_quaking_arena": "tutorial-2139",                                                     // 奇逸角技隆隆擂台
        "swift_runner_strike_like_flame": "tutorial-2140",                                           // 「疾驰·如火焰般侵攻」
        "wavechaser_heart_of_the_wrathful_tides": "tutorial-2141",                                   // 「逐浪·于怒涛的心脏」
        "chilling_frost_astride_the_vast_waters": "tutorial-2142",                                   // 「霜寒·行走在辽阔水面」
        "soar_amidst_steep_cliffs": "tutorial-2143",                                                 // 「飞越·穿梭于峭岫之间」
        "bloomflower_trials_defensive_battles-4": "tutorial-2144",                                   // 荣花演武·守备战
        "bloomflower_trials_defensive_battles-5": "tutorial-2145",                                   // 荣花演武·守备战
        "bloomflower_trials_defensive_battles-6": "tutorial-2146",                                   // 荣花演武·守备战
        "bloomflower_trials_offensive_battles-1": "tutorial-2147",                                   // 荣花演武·进攻战
        "bloomflower_trials_offensive_battles-2": "tutorial-2148",                                   // 荣花演武·进攻战
        "tribal_challenge_people_of_the_springs-0": "tutorial-2149",                                 // 部族挑战·「流泉之众」
        "tribal_challenge_people_of_the_springs-1": "tutorial-2150",                                 // 部族挑战·「流泉之众」
        "tribal_challenge_scions_of_the_canopy-0": "tutorial-2151",                                  // 部族挑战·「悬木人」
        "tribal_challenge_scions_of_the_canopy-1": "tutorial-2152",                                  // 部族挑战·「悬木人」
        "tribal_challenge_flower_feather_clan-0": "tutorial-2153",                                   // 部族挑战·「花羽会」
        "tribal_challenge_flower_feather_clan-1": "tutorial-2154",                                   // 部族挑战·「花羽会」
        "adaptation_in_a_realm_mercurial": "tutorial-2155",                                          // 「应变·于变化莫测之境」
        "wheel_function_adjustment": "tutorial-2156",                                                // 轮盘功能调整
        "tutorial_2157": "tutorial-2157",                                                            //
        "rhythm_ball_stage_1": "tutorial-2158",                                                      // 节拍撞球-第1关拍脸
        "rhythm_ball_stage_2": "tutorial-2159",                                                      // 节拍撞球-第2关拍脸
        "rhythm_ball_stage_3": "tutorial-2160",                                                      // 节拍撞球-第3关拍脸
        "rhythm_boss-0": "tutorial-2161",                                                            // 节拍首领
        "rhythm_boss-1": "tutorial-2162",                                                            // 节拍首领
        "tutorial_2163": "tutorial-2163",                                                            //
        "rhythm_boss-2": "tutorial-2164",                                                            // 节拍首领
        "operation_downpour_simulation-0": "tutorial-2165",                                          // 雨阵奔流之述演
        "operation_downpour_simulation-1": "tutorial-2166",                                          // 雨阵奔流之述演
        "tutorial_2167": "tutorial-2167",                                                            //
        "human_and_saurian_as_one": "tutorial-2168",                                                 // 人与龙，意念如一！
        "tutorial-asha": "tutorial-2169",                                                            // 阿夏
        "graffiti": "tutorial-2170",                                                                 // 涂鸦
        "brewblossoms": "tutorial-2171",                                                             // 醅幽花
        "abnormal_brewblossom": "tutorial-2172",                                                     // 异常的醅幽花
        "brewblossom_aphid": "tutorial-2173",                                                        // 醅幽蜜虫
        // "tutorial_2174": "tutorial-2174",                                                            // 测试正文，临时占位图 [不导出：测试条目]
        "dance_off_stage": "tutorial-2175",                                                          // 热舞乐台
        "saurian_staff_test_run": "tutorial-2176",                                                   // 龙龙员工试运行
        "saurian_staff_test_run_cruise_ship": "tutorial-2177",                                       // 龙龙员工试运行·游览船
        "asha_speedrun": "tutorial-2178",                                                            // 阿夏快跑
        "ceremony_of_dazzling_colors": "tutorial-2179",                                              // 炫色的仪典
        "cruise_ship_target_practice": "tutorial-2180",                                              // 游船打靶
        "soulsniper_sights_locked_n_loaded": "tutorial-2181",                                        // 灵枪瞄具，装载！
        "long_range_assault_mode_move_out": "tutorial-2182",                                         // 远距离打击模式，启动！
        "rainbow_beams": "tutorial-2183",                                                            // 缤纷射线
        "colorful_return_to_sender": "tutorial-2184",                                                // 原彩送还
        "dangerous_molten_color_balloons": "tutorial-2185",                                          // 危险的熔颜气球！
        "bakunawa": "tutorial-2186",                                                                 // 巴窟纳瓦
        // "tutorial_2187": "tutorial-2187",                                                            // 测试正文，临时占位图 [不导出：测试条目]
        "the_twilight_cruise": "tutorial-2188",                                                      // 暝导游船
        "mellow_manor": "tutorial-2189",                                                             // 悠悠慢庄园
        "tutorial_2190": "tutorial-2190",                                                            //
        "tutorial_2191": "tutorial-2191",                                                            //
        "artifact_reshaping": "tutorial-2192",                                                       // 圣遗物重塑
        "legends_ablaze_cross_border_brawl": "tutorial-2201",                                        // 炽烈传说·跨界乱斗
        "trails_of_glimmering_obsidian_rules": "tutorial-2202",                                      // 黑曜石的曳光迹·规则说明
        "the_great_steam_swept_charge_rules": "tutorial-2203",                                       // 滚滚蒸汽大冲锋·规则说明
        "distant_dialogue_of_tides_and_tempests_rules": "tutorial-2204",                             // 阵风与骇浪遥谈·规则说明
        "a_battle_of_brains_versus_brawn_rules": "tutorial-2205",                                    // 澄澈力量对智策·规则说明
        "ascension_of_the_brave_rules": "tutorial-2206",                                             // 大地勇士的攀升·规则说明
        "tutorial_2207": "tutorial-2207",                                                            //
        "tutorial_2208": "tutorial-2208",                                                            //
        "tutorial_2209": "tutorial-2209",                                                            //
        "tutorial_221": "tutorial-221",                                                              //
        "tutorial_2210": "tutorial-2210",                                                            //
        "tutorial_2211": "tutorial-2211",                                                            //
        "tutorial_2212": "tutorial-2212",                                                            //
        "tutorial_2213": "tutorial-2213",                                                            //
        "tutorial_2214": "tutorial-2214",                                                            //
        "tutorial_2215": "tutorial-2215",                                                            //
        "tutorial_2216": "tutorial-2216",                                                            //
        "tutorial_2217": "tutorial-2217",                                                            //
        "operation_downpour_simulation-2": "tutorial-2218",                                          // 雨阵奔流之述演
        "tutorial_222": "tutorial-222",                                                              //
        "operation_downpour_simulation-3": "tutorial-2220",                                          // 雨阵奔流之述演
        "operation_downpour_simulation-4": "tutorial-2221",                                          // 雨阵奔流之述演
        "operation_downpour_simulation-5": "tutorial-2222",                                          // 雨阵奔流之述演
        "operation_downpour_simulation-6": "tutorial-2223",                                          // 雨阵奔流之述演
        "operation_downpour_simulation-7": "tutorial-2224",                                          // 雨阵奔流之述演
        "eclectic_escapades": "tutorial-2225",                                                       // 缤纷蹈险奇行
        "movie_masterpieces_stealth-0": "tutorial-2226",                                             // 妙影名篇·潜行
        "movie_masterpieces_obstacle_course": "tutorial-2227",                                       // 妙影名篇·越障
        "movie_masterpieces_pursuit": "tutorial-2228",                                               // 妙影名篇·追击
        "movie_masterpieces_barrage_evasion": "tutorial-2229",                                       // 妙影名篇·躲避弹幕
        "movie_masterpieces_collection_and_confrontation": "tutorial-2230",                          // 妙影名篇·收集与周旋
        "movie_masterpieces_beam_evasion": "tutorial-2231",                                          // 妙影名篇·躲避射线
        "movie_masterpieces_stealth-1": "tutorial-2232",                                             // 妙影名篇·潜行
        "tutorial_2233": "tutorial-2233",                                                            //
        "tutorial_2234": "tutorial-2234",                                                            //
        "tutorial_2235": "tutorial-2235",                                                            //
        "fearsome_ferocious_firepower-0": "tutorial-2236",                                           // 轰隆轰隆缤纷火力
        "fearsome_ferocious_firepower-1": "tutorial-2237",                                           // 轰隆轰隆缤纷火力
        "fearsome_ferocious_firepower-2": "tutorial-2238",                                           // 轰隆轰隆缤纷火力
        "fearsome_ferocious_firepower-3": "tutorial-2239",                                           // 轰隆轰隆缤纷火力
        "fearsome_ferocious_firepower-4": "tutorial-2240",                                           // 轰隆轰隆缤纷火力
        "tutorial_2241": "tutorial-2241",                                                            //
        "tutorial_2242": "tutorial-2242",                                                            //
        "operation_downpour_simulation-8": "tutorial-2243",                                          // 雨阵奔流之述演
        "fruit_supplement_survey-0": "tutorial-2244",                                                // 茹果食补大调研
        "fruit_supplement_survey-1": "tutorial-2245",                                                // 茹果食补大调研
        "fruit_supplement_survey-2": "tutorial-2246",                                                // 茹果食补大调研
        "fruit_supplement_survey-3": "tutorial-2247",                                                // 茹果食补大调研
        "fruit_supplement_survey-4": "tutorial-2248",                                                // 茹果食补大调研
        "fruit_supplement_survey-5": "tutorial-2249",                                                // 茹果食补大调研
        "stygian_onslaught-0": "tutorial-2250",                                                      // 幽境危战
        "stygian_onslaught_challenges-0": "tutorial-2251",                                           // 幽境危战·挑战中
        "stygian_onslaught_challenges-1": "tutorial-2252",                                           // 幽境危战·挑战中
        "reminiscent_regimen_frenzy": "tutorial-2253",                                               // 追想练行·豪斗篇
        "small_chromafish": "tutorial-2254",                                                         // 小游彩鱼
        "colossal_chromafish": "tutorial-2255",                                                      // 大游彩鱼
        "trail_of_chroma": "tutorial-2256",                                                          // 游彩的行迹
        "stygian_onslaught-1": "tutorial-2257",                                                      // 幽境危战
        // "tutorial_2258": "tutorial-2258",                                                            // TEST角色的圣遗物推荐信息 [不导出：测试条目]
        "data_speculation": "tutorial-2259",                                                         // 数据推想
        "tutorial_2260": "tutorial-2260",                                                            //
        "companion_caper_chronicles-0": "tutorial-2261",                                             // 伙伴冒险大战记
        "companion_caper_chronicles-1": "tutorial-2262",                                             // 伙伴冒险大战记
        "companion_caper_chronicles-2": "tutorial-2263",                                             // 伙伴冒险大战记
        "companion_caper_chronicles-3": "tutorial-2264",                                             // 伙伴冒险大战记
        "companion_caper_chronicles-4": "tutorial-2265",                                             // 伙伴冒险大战记
        "companion_caper_chronicles-5": "tutorial-2266",                                             // 伙伴冒险大战记
        "tutorial_2267": "tutorial-2267",                                                            //
        "travelers_tales_gilded_chapter": "tutorial-2268",                                           // 游逸旅闻·鎏溢之章
        "companion_caper_chronicles-6": "tutorial-2269",                                             // 伙伴冒险大战记
        "dodocos_blow_up_erative_bomb_nanza": "tutorial-2270",                                       // 嘟嘟可爆轰大乱斗
        "fearsome_ferocious_firepower-5": "tutorial-2271",                                           // 轰隆轰隆缤纷火力
        "tutorial_2272": "tutorial-2272",                                                            //
        "shattered_spatial_rift": "tutorial-2273",                                                   // 碎裂的空间裂隙
        "strikers_through_the_storm_ambush": "tutorial-2274",                                        // 急风狙击·伏击
        "strikers_through_the_storm_assault": "tutorial-2275",                                       // 急风狙击·来袭
        "strikers_through_the_storm_duel": "tutorial-2276",                                          // 急风狙击·对决
        "a_feast_for_the_senses": "tutorial-2277",                                                   // 炫音爆光
        "dirty_marks": "tutorial-2278",                                                              // 脏污
        "foamflower_fields": "tutorial-2279",                                                        // 沫彩花海
        "selenic_chronicles": "tutorial-2280",                                                       // 伴月纪闻
        "tutorial_2281": "tutorial-2281",                                                            //
        "mementos_of_teyvat_prelude_of_the_frozen_veil": "tutorial-2282",                            // 提瓦特忆画·雪幕前事
        "tutorial_2283": "tutorial-2283",                                                            //
        "tutorial_2284": "tutorial-2284",                                                            //
        "tutorial_2285": "tutorial-2285",                                                            //
        "tutorial_2286": "tutorial-2286",                                                            //
        "forensic_imaging_device": "tutorial-2287",                                                  // 综像勘录仪
        "forensic_imaging_device_wide_area_evidence_collection": "tutorial-2288",                    // 综像勘录仪·广域取证
        "with_flying_graffiti_colors": "tutorial-2289",                                              // 飞漆溅彩
        "with_flying_graffiti_colors_vibrant_fruit": "tutorial-2290",                                // 飞漆溅彩·叠色果实
        "travels_are_fuller_with_friends": "tutorial-2291",                                          // 遥遥同旅
        "with_flying_graffiti_colors_shiny_fruit": "tutorial-2292",                                  // 飞漆溅彩·射线果实
        "with_flying_graffiti_colors_molten_color_balloons": "tutorial-2293",                        // 飞漆溅彩·熔颜气球
        "tutorial_2294": "tutorial-2294",                                                            //
        "airborne_asha": "tutorial-2295",                                                            // 「飘飘巡风阿夏」
        "faded_starbloom_seed": "tutorial-2296",                                                     // 失色的萌星花种子
        "tutorial_2297": "tutorial-2297",                                                            //
        "tutorial_2298": "tutorial-2298",                                                            //
        "arcana_challenge": "tutorial-2299",                                                         // 圣牌挑战
        // "tutorial_2300": "tutorial-2300",                                                            // (test) 挪德卡莱磁力说明 [不导出：测试条目]
        // "tutorial_2301": "tutorial-2301",                                                            // (test) 磁力植被说明 [不导出：测试条目]
        // "tutorial_2302": "tutorial-2302",                                                            // (test) 愚人众飞行器说明 [不导出：测试条目]
        // "tutorial_2303": "tutorial-2303",                                                            // (test) 月矩力轨道说明 [不导出：测试条目]
        "tutorial_2305": "tutorial-2305",                                                            //
        "quietly_now_sneaky_sneaking_sneaks-0": "tutorial-2306",                                     // 静音！谍械潜行！
        "quietly_now_sneaky_sneaking_sneaks-1": "tutorial-2307",                                     // 静音！谍械潜行！
        "tutorial_2308": "tutorial-2308",                                                            //
        "tutorial_2309": "tutorial-2309",                                                            //
        "tutorial_231": "tutorial-231",                                                              //
        "tutorial_2310": "tutorial-2310",                                                            //
        "tutorial_2311": "tutorial-2311",                                                            //
        "tutorial_2312": "tutorial-2312",                                                            //
        "the_enigmatic_kuuvahki": "tutorial-2313",                                                   // 神秘的月矩力…
        "plants_affected_by_kuuvahki": "tutorial-2314",                                              // 受月矩力影响的植物
        "assembly_modules": "tutorial-2315",                                                         // 组合模块
        "bobik_the_super_strong": "tutorial-2316",                                                   // 非常强壮的博比克
        "amazing_bots": "tutorial-2317",                                                             // 奇妙的显像机关
        "youre_gonna_need_more_bots": "tutorial-2318",                                               // 需要更多显像机关…
        "kuuvahki_dewdrops": "tutorial-2319",                                                        // 月矩露滴
        "tutorial_232": "tutorial-232",                                                              //
        "tutorial-moonlanes": "tutorial-2320",                                                       // 月灵旅路
        "clever_little_sniffer_moles": "tutorial-2321",                                              // 聪明的嗅嗅鼹鼠
        "watch_out_for_bullets": "tutorial-2322",                                                    // 小心弹丸！
        "hazardous_device_alert": "tutorial-2323",                                                   // 危险装置的首脑！
        "jump_higher": "tutorial-2324",                                                              // 跳得更高
        "strong_kuuvahki_environment": "tutorial-2325",                                              // 强月矩力环境
        "be_careful_when_carrying_kuuvahki_relay_mechanisms": "tutorial-2326",                       // 小心携带月矩力中继机关
        "the_different_forms_of_kuuhenki": "tutorial-2327",                                          // 月灵的不同样态
        // "tutorial_2328": "tutorial-2328",                                                            // test 赋磁（植被） [不导出：测试条目]
        "entering_an_empowered_state": "tutorial-2329",                                              // 进入赋能状态
        "tutorial_233": "tutorial-233",                                                              //
        "kuuvahki_experimental_design_bureau_alarms": "tutorial-2330",                               // 月矩力试验设计局的警报
        "dangerous_data_gathering": "tutorial-2331",                                                 // 危险的数据采集工作
        "recon_bots": "tutorial-2333",                                                               // 侦察单元
        "rippleweeds": "tutorial-2334",                                                              // 洵波草
        "stellafruit": "tutorial-2335",                                                              // 「星星果」
        "cleaning_bots": "tutorial-2336",                                                            // 清理单元
        "of_barrier_generators_and_id_cards": "tutorial-2337",                                       // 屏障发生器与识别卡
        "tideseal_stones": "tutorial-2338",                                                          // 汐印石
        "the_moon_mirror": "tutorial-2339",                                                          // 盈月之镜
        "tutorial_234": "tutorial-234",                                                              //
        "the_moon_mirrors_different_forms": "tutorial-2340",                                         // 盈月之镜的不同样态
        "rock_crab-0": "tutorial-2341",                                                              // 岩居蟹
        "atapetra_conch": "tutorial-2342",                                                           // 古石螺
        "quietly_now_sneaky_sneaking_sneaks-2": "tutorial-2343",                                     // 静音！谍械潜行！
        "workshops_trove": "tutorial-2344",                                                          // 工坊秘藏
        "with_flying_graffiti_colors_mysterious_bubbles": "tutorial-2345",                           // 飞漆溅彩·神秘气泡
        "tutorial_2346": "tutorial-2346",                                                            //
        "tutorial_2347": "tutorial-2347",                                                            //
        "seek_and_find_machines_on_the_fritz": "tutorial-2348",                                      // 寻踪！故障机器！
        "lunar_arcana_case": "tutorial-2349",                                                        // 月谕之匣
        "tutorial_235": "tutorial-235",                                                              //
        "imaginarium_theater_performance_events-1": "tutorial-2350",                                 // 幻想真境剧诗·演出事件
        "luna_sigils_and_meeting_points": "tutorial-2351",                                           // 月之印与聚所
        "marking_the_lost_oculi": "tutorial-2353",                                                   // 标示散失的神瞳
        "clues_to_hidden_treasure": "tutorial-2354",                                                 // 隐藏宝藏的线索
        "mysterious_mists_and_viridescent_mossballs": "tutorial-2355",                               // 神秘的气团与青青苔球
        "tutorial_2356": "tutorial-2356",                                                            //
        "mixing_drinks-1": "tutorial-2357",                                                          // 调制饮品
        "tutorial_2358": "tutorial-2358",                                                            //
        "tutorial_2359": "tutorial-2359",                                                            //
        "electro_hypostasis": "tutorial-236",                                                        // 无相之雷
        "tutorial_2360": "tutorial-2360",                                                            //
        "travel_accounts": "tutorial-2361",                                                          // 游逸旅账
        "curatorium_of_secrets_intel_hunt": "tutorial-2362",                                         // 「秘闻馆」的情报追索
        "boom_blast_power_test": "tutorial-2363",                                                    // 轰隆！测试威力！
        "pursue_and_strike_the_out_of_control_flier-0": "tutorial-2364",                             // 追击！失控飞兵！
        "kuuvahki_experimental_design_bureau_surrounding_waters": "tutorial-2365",                   // 月矩力试验设计局·周边水域
        "kuuvahki_experimental_design_bureau_low_altitude_airspace": "tutorial-2366",                // 月矩力试验设计局·低空空域
        "barrowmoss_barrens_low_altitude_airspace": "tutorial-2367",                                 // 苔骨荒原·低空空域
        "mechanical_puzzle_parsing_paradigm-0": "tutorial-2368",                                     // 机关破谜范式
        "mechanical_puzzle_parsing_paradigm-1": "tutorial-2369",                                     // 机关破谜范式
        "tutorial_237": "tutorial-237",                                                              //
        "mechanical_puzzle_parsing_paradigm-2": "tutorial-2370",                                     // 机关破谜范式
        "mechanical_puzzle_parsing_paradigm-3": "tutorial-2371",                                     // 机关破谜范式
        "mechanical_puzzle_parsing_paradigm-4": "tutorial-2372",                                     // 机关破谜范式
        "traveling_around_using_patches_of_mist": "tutorial-2373",                                   // 借助小小气团漫游
        "tutorial_2374": "tutorial-2374",                                                            //
        "tutorial_2375": "tutorial-2375",                                                            //
        "lightgleaners_journey-0": "tutorial-2376",                                                  // 旅途拾光集
        "lightgleaners_journey-1": "tutorial-2377",                                                  // 旅途拾光集
        "lightgleaners_journey-2": "tutorial-2378",                                                  // 旅途拾光集
        "lightgleaners_journey-3": "tutorial-2379",                                                  // 旅途拾光集
        "tutorial_238": "tutorial-238",                                                              //
        "lightgleaners_journey-4": "tutorial-2380",                                                  // 旅途拾光集
        "dance_dance_dynamic_disco": "tutorial-2381",                                                // 跃跃律动舞力聚会
        "dazzling_moon_of_metztli-0": "tutorial-2382",                                               // 流泉醉月
        "sleep_after_the_toil": "tutorial-2383",                                                     // 勤倦之畛
        "all_the_pretty_courses": "tutorial-2384",                                                   // 舒翼乘云
        "tutorial_2385": "tutorial-2385",                                                            //
        "tutorial_2386": "tutorial-2386",                                                            //
        "tutorial_2387": "tutorial-2387",                                                            //
        "tutorial_2388": "tutorial-2388",                                                            //
        "tutorial_2389": "tutorial-2389",                                                            //
        "ruin_hunter": "tutorial-239",                                                               // 遗迹猎者
        "tutorial_2390": "tutorial-2390",                                                            //
        "tutorial_2391": "tutorial-2391",                                                            //
        "empowered_state_and_bipolar_objects": "tutorial-2392",                                      // 赋能状态与「双极」物件
        "empowered_state_and_unipolar_objects": "tutorial-2393",                                     // 赋能状态与「单极」物件
        "pursue_and_strike_the_out_of_control_flier-1": "tutorial-2394",                             // 追击！失控飞兵！
        "pursue_and_strike_the_out_of_control_flier-2": "tutorial-2395",                             // 追击！失控飞兵！
        "same_colors_repel_opposite_colors_attract": "tutorial-2396",                                // 同色相斥，异色相吸
        "rock_crab-1": "tutorial-2397",                                                              // 岩居蟹
        "tutorial_2398": "tutorial-2398",                                                            //
        "tutorial_2399": "tutorial-2399",                                                            //
        "tutorial_240": "tutorial-240",                                                              //
        "tutorial_2400": "tutorial-2400",                                                            //
        "tutorial_2401": "tutorial-2401",                                                            //
        "tutorial_2402": "tutorial-2402",                                                            //
        "tutorial_2403": "tutorial-2403",                                                            //
        "saurian_sojourn": "tutorial-2404",                                                          // 龙龙同游
        "diving_under_roiling_waves": "tutorial-2405",                                               // 潜游于沸波间
        "climbing_up_precipitous_cliffs": "tutorial-2406",                                           // 攀援于悬岩间
        "swinging_across_narrow_passes": "tutorial-2407",                                            // 钩连于关隘间
        "gazing_into_shadowed_chambers": "tutorial-2408",                                            // 凝睇于暗室间
        "charging_through_immovable_rocks": "tutorial-2409",                                         // 冲撞于顽石间
        "tutorial_241": "tutorial-241",                                                              //
        "trial_of_valor": "tutorial-2410",                                                           // 斗魂试炼
        "ruins_exploration_fieldwise_center": "tutorial-2411",                                       // 参究故墟·稳健知行
        "skillful_scouting-0": "tutorial-2412",                                                      // 伙伴侦察妙法
        "skillful_scouting-1": "tutorial-2413",                                                      // 伙伴侦察妙法
        "safe_engagement_training": "tutorial-2414",                                                 // 安全接敌实训
        "skillful_scouting-2": "tutorial-2415",                                                      // 伙伴侦察妙法
        "dazzling_moon_of_metztli-1": "tutorial-2416",                                               // 流泉醉月
        "dazzling_moon_of_metztli-2": "tutorial-2417",                                               // 流泉醉月
        "dazzling_moon_of_metztli-3": "tutorial-2418",                                               // 流泉醉月
        "rock_shield_hilichurl_guard": "tutorial-242",                                               // 岩盾丘丘人
        "leap_floating_bubbles": "tutorial-2421",                                                    // 「跃动！浮流的泡泡」
        "traverse_treacherous_terrain": "tutorial-2422",                                             // 「穿梭！起伏的险地」
        "smash_unrelenting_struggle": "tutorial-2423",                                               // 「碰撞！不息的角力」
        "hide_blazing_eruption": "tutorial-2424",                                                    // 「潜伏！炽烈的喷发」
        "tutorial_2425": "tutorial-2425",                                                            //
        "tutorial_2426": "tutorial-2426",                                                            //
        "tutorial_2427": "tutorial-2427",                                                            //
        "frontier_recon": "tutorial-2428",                                                           // 前哨龙迹
        "shutterflash_memory_hunt": "tutorial-2429",                                                 // 瞬影旅集
        "rock_shieldwall_mitachurl": "tutorial-243",                                                 // 岩盾丘丘暴徒
        "tutorial_2431": "tutorial-2431",                                                            //
        "tutorial_2432": "tutorial-2432",                                                            //
        "tutorial_2433": "tutorial-2433",                                                            //
        "tutorial_2434": "tutorial-2434",                                                            //
        "skillful_scouting-3": "tutorial-2435",                                                      // 伙伴侦察妙法
        "skillful_scouting-4": "tutorial-2436",                                                      // 伙伴侦察妙法
        "co_op_ensemble": "tutorial-2437",                                                           // 多人演奏
        "tutorial_2438": "tutorial-2438",                                                            //
        "rotation_mode": "tutorial-2439",                                                            // 旋转模式
        "tutorial_244": "tutorial-244",                                                              //
        // "tutorial_2440": "tutorial-2440",                                                            // TEST雀雀弹球关卡3教学 [不导出：测试条目]
        // "tutorial_2441": "tutorial-2441",                                                            // TEST雀雀弹球关卡4教学 [不导出：测试条目]
        // "tutorial_2442": "tutorial-2442",                                                            // TEST雀雀弹球关卡5教学 [不导出：测试条目]
        "bing_bang_finchball-2": "tutorial-2443",                                                    // 哐哐当当雀雀球
        "tutorial_2444": "tutorial-2444",                                                            //
        "potion_concoction": "tutorial-2445",                                                        // 药剂配置
        "jade_pitching_i": "tutorial-2446",                                                          // 飞玉趣掷·之一
        "jade_pitching_ii": "tutorial-2447",                                                         // 飞玉趣掷·之二
        // "tutorial_2448": "tutorial-2448",                                                            // TEST雀雀弹球关卡6教学 [不导出：测试条目]
        // "tutorial_2449": "tutorial-2449",                                                            // TEST雀雀弹球关卡7教学 [不导出：测试条目]
        "tutorial_245": "tutorial-245",                                                              //
        // "tutorial_2450": "tutorial-2450",                                                            // TEST雀雀弹球关卡8教学 [不导出：测试条目]
        // "tutorial_2451": "tutorial-2451",                                                            // TEST嘟嘟可弹球教学 [不导出：测试条目]
        // "tutorial_2452": "tutorial-2452",                                                            // （test）6.2杜林个人线-望远镜操作教学 [不导出：测试条目]
        "spatial_dragging_in_the_temple": "tutorial-2453",                                           // 神殿中的空间操纵
        "spatial_dragging": "tutorial-2454",                                                         // 空间操纵
        "extraordinary_relic_display_case": "tutorial-2455",                                         // 奇妙的文物展柜…
        "path_bridging_vertical": "tutorial-2456",                                                   // 桥路须通·垂直
        "path_bridging_horizontal": "tutorial-2457",                                                 // 桥路须通·水平
        "spatial_dragging_rotation": "tutorial-2458",                                                // 空间操纵：旋转
        "restoration_core": "tutorial-2459",                                                         // 「复原核心」
        "tutorial_246": "tutorial-246",                                                              //
        "books_of_billions": "tutorial-2460",                                                        // 其数千亿之书…
        "wonderland_in_a_book": "tutorial-2461",                                                     // 不可思议的书中之国
        "building_towers_on_sand": "tutorial-2462",                                                  // 沙上筑塔
        "segment_domain_keeper_suppression_type": "tutorial-2463",                                   // 切片辖域守护者·镇压型
        "afars_avian": "tutorial-2464",                                                              // 「阿法尔之鸟」
        "world_in_a_painting": "tutorial-2465",                                                      // 画中天
        "inked": "tutorial-2466",                                                                    // 洇墨…
        "the_unbroken_sea": "tutorial-2467",                                                         // 无间之海
        "maranasati_casket": "tutorial-2468",                                                        // 死随念棺
        "fantastic_elemental_cubes": "tutorial-2469",                                                // 奇妙的「元素立方」
        "tutorial_247": "tutorial-247",                                                              //
        "segment_domain_keeper_transport_type": "tutorial-2470",                                     // 切片辖域守护者·运输型
        "the_little_witchs_dictionary": "tutorial-2471",                                             // 小魔女辞典
        "specialization_effect": "tutorial-2472",                                                    // 特化效果
        "snowtrace": "tutorial-2473",                                                                // 雪白迷踪
        "dodocos_boom_bastic_holiday-0": "tutorial-2474",                                            // 嘟嘟可砰砰假日
        "dodocos_boom_bastic_holiday-1": "tutorial-2475",                                            // 嘟嘟可砰砰假日
        "dodocos_boom_bastic_holiday-2": "tutorial-2476",                                            // 嘟嘟可砰砰假日
        "vigorous_brushstrokes": "tutorial-2477",                                                    // 笔腾墨跃
        "great_zhanzhu_lanterns_and_floating_xiao_lanterns": "tutorial-2478",                        // 「大詹灯」与「浮霄笼」
        "how_to_destroy_great_zhanzhu_lanterns-0": "tutorial-2479",                                  // 击破「大詹灯」的方法
        "anemo_hypostasis": "tutorial-248",                                                          // 无相之风
        "dodge_the_great_zhanzhu_lanterns": "tutorial-2480",                                         // 躲开「大詹灯」！
        "how_to_destroy_great_zhanzhu_lanterns-1": "tutorial-2481",                                  // 击破「大詹灯」的方法
        "floating_xiao_lanterns": "tutorial-2482",                                                   // 「浮霄笼」
        "xiao_in_memorys_light": "tutorial-2483",                                                    // 回忆之中的魈…
        "jet_set_eddies_in_memorys_light": "tutorial-2484",                                          // 回忆之中的射流漩涡…
        "mualani_in_memorys_light": "tutorial-2485",                                                 // 回忆之中的玛拉妮
        "gaming_in_memorys_light": "tutorial-2486",                                                  // 回忆之中的嘉明
        "varesa_in_memorys_light": "tutorial-2487",                                                  // 回忆之中的瓦雷莎
        "xianyun_in_memorys_light": "tutorial-2488",                                                 // 回忆之中的闲云
        "wishes_contended_fortunes_won": "tutorial-2489",                                            // 如意斗彩
        "geo_hypostasis": "tutorial-249",                                                            // 无相之岩
        "jade_pitching_iii": "tutorial-2490",                                                        // 飞玉趣掷·之三
        "jade_pitching": "tutorial-2491",                                                            // 飞玉趣掷
        "tutorial_2495": "tutorial-2495",                                                            //
        "tutorial_2496": "tutorial-2496",                                                            //
        "tutorial_2497": "tutorial-2497",                                                            //
        "tutorial_2498": "tutorial-2498",                                                            //
        "tutorial_2499": "tutorial-2499",                                                            //
        "geo_samachurl": "tutorial-250",                                                             // 岩丘丘萨满
        "special_xiao_lanterns-0": "tutorial-2500",                                                  // 特殊的霄灯…
        "greetings": "tutorial-2501",                                                                // 祝词
        "operation_stronghold_defense": "tutorial-2502",                                             // 据点防卫总动员
        "got_em_mechanism_supplies": "tutorial-2503",                                                // 收集！机关补给品
        "transformation_a_cunning_new_trick": "tutorial-2504",                                       // 幻变？狡猾的新伎俩
        "energy_a_reliable_partner": "tutorial-2505",                                                // 能量！可靠的好伙伴
        "traps_the_key_to_stopping_enemies": "tutorial-2506",                                        // 陷阱？阻敌的关键
        "showdown_endless_foes_incoming": "tutorial-2507",                                           // 决战！无尽来敌！
        "drawing_combat_units_and_stratagems-1": "tutorial-2508",                                    // 抽选交战单位和战斗策略
        "preparation_phase-1": "tutorial-2509",                                                      // 准备阶段
        "unlocking_domains": "tutorial-251",                                                         // 秘境解锁
        "battle_phase-1": "tutorial-2510",                                                           // 战斗阶段
        "strategic_countering-1": "tutorial-2511",                                                   // 压制策略
        "endless_wargame": "tutorial-2512",                                                          // 不息推演
        "moonlit_patrol_exercise": "tutorial-2513",                                                  // 月引周巡之述演
        "combat_rules": "tutorial-2514",                                                             // 战斗规则
        "combat_strategies": "tutorial-2515",                                                        // 作战策略
        "formation_enhancement": "tutorial-2516",                                                    // 阵列强化
        "victory_rules": "tutorial-2517",                                                            // 胜利规则
        "switching_units-1": "tutorial-2518",                                                        // 退换单位
        "endless_calculation": "tutorial-2519",                                                      // 不息演算
        "tutorial_252": "tutorial-252",                                                              //
        "tutorial_2520": "tutorial-2520",                                                            //
        "tutorial_2521": "tutorial-2521",                                                            //
        "malleable_platform": "tutorial-2522",                                                       // 可塑方台
        "tutorial_2523": "tutorial-2523",                                                            //
        "tutorial_2524": "tutorial-2524",                                                            //
        "the_moonlit_adeptuss_trail": "tutorial-2525",                                               // 月映仙踪
        "tutorial_2526": "tutorial-2526",                                                            //
        "chapter_of_truth": "tutorial-2527",                                                         // 至真之章
        "auspicious_treasure_tree": "tutorial-2528",                                                 // 「吉事宝树」
        "tutorial_2529": "tutorial-2529",                                                            //
        "tutorial_253": "tutorial-253",                                                              //
        "tutorial_2530": "tutorial-2530",                                                            //
        "tutorial_2531": "tutorial-2531",                                                            //
        "the_things_that_coexist_with_kuuvahki": "tutorial-2532",                                    // 与月矩力共生的事物…
        "fallowed_blighted_and_suffused": "tutorial-2533",                                           // 失活、枯萎与充盈…
        "marvelous_mandragoras": "tutorial-2534",                                                    // 奇妙的曼陀草
        "mysterious_slothsheep": "tutorial-2535",                                                    // 神秘的獭懒羊
        "glimmerfruit": "tutorial-2536",                                                             // 朏耀果
        "intricate_blooms": "tutorial-2537",                                                         // 璇珑花
        "tutorial-lunar_conflux_barrier": "tutorial-2538",                                           // 月凝壁障
        "spirit_blooms_with_shields": "tutorial-2539",                                               // 拥有护盾的灵域花…
        "tutorial_254": "tutorial-254",                                                              //
        "springy_flexible_cottonspring_flowers": "tutorial-2540",                                    // 充满弹性的棉韧花…
        "super_sharp_spireblooms": "tutorial-2541",                                                  // 十分锋利的锋萼花…
        "the_solaris_core_and_nycalyx": "tutorial-2542",                                             // 「阳矩蕊」与「阴矩萼」
        "tutorial-abyssal_riftlines": "tutorial-2543",                                               // 深渊隙线
        "the_evil_eye_of_blightseep": "tutorial-2544",                                               // 湮晦的魔眼…
        "abyssal_fog_barriers": "tutorial-2545",                                                     // 深渊的雾障
        "blightseep_fields": "tutorial-2546",                                                        // 湮晦之域
        "overflowing_abyssal_power": "tutorial-2547",                                                // 流溢的深渊之力…
        "aedons_power": "tutorial-2548",                                                             // 阿咚的力量…
        "the_shattered_barrier_core": "tutorial-2549",                                               // 破碎的结界晶核
        "show_cursor": "tutorial-255",                                                               // 呼出鼠标
        "kipumaki_cliff_where_the_wild_hunt_lurks": "tutorial-2550",                                 // 狂猎盘踞的苦壑崖…
        "ancient_sealing_array": "tutorial-2551",                                                    // 古老的封印阵…
        "lakeside_prisms": "tutorial-2552",                                                          // 湖畔的棱晶
        "let_clanging_iron_coins_fall_and_halt_right_at_its_feet": "tutorial-2553",                  // 铁钱叮咚驻其足…
        "rocks_enveloped_in_kuuvahki": "tutorial-2554",                                              // 被月矩力包裹的石块…
        "tutorial_2555": "tutorial-2555",                                                            //
        "tutorial_2558": "tutorial-2558",                                                            //
        "tutorial_2559": "tutorial-2559",                                                            //
        "tutorial_256": "tutorial-256",                                                              //
        "receive_likes": "tutorial-2560",                                                            // 获得赞赏…
        "tutorial_2561": "tutorial-2561",                                                            //
        "a_closer_look": "tutorial-2562",                                                            // 胜景细览
        "photo_fun_tour": "tutorial-2563",                                                           // 捕摄趣游
        "special_xiao_lanterns-1": "tutorial-2564",                                                  // 特殊的霄灯…
        // "tutorial_2565": "tutorial-2565",                                                            // (test) 北风与罗兰意识空间说明 [不导出：测试条目]
        "favonius_falcons_recon_log-0": "tutorial-2566",                                             // 西风迅鹰侦战录
        "favonius_falcons_recon_log-1": "tutorial-2567",                                             // 西风迅鹰侦战录
        "favonius_falcons_recon_log-2": "tutorial-2568",                                             // 西风迅鹰侦战录
        "echoes_of_memory": "tutorial-2569",                                                         // 错忆寻迹
        "elemental_crucible": "tutorial-257",                                                        // 原素烘炉
        "lionfangs_radiant_onslaught": "tutorial-2570",                                              // 狮牙辉影疾斗
        "tutorial_2571": "tutorial-2571",                                                            //
        "pneumousia_barrage_countermeasure": "tutorial-2572",                                        // 芒荒弹雨响应法
        "a_chat_over_fine_drinks": "tutorial-2573",                                                  // 闲叙邀佳酌
        "spirit_envoy_championship": "tutorial-2574",                                                // 「灵使竞冠祭礼」
        "linneas_naturalist_archive": "tutorial-2575",                                               // 莉奈娅的博物图鉴
        "archaeolune_energy_and_archaeolune_ripples": "tutorial-2576",                               // 古月力与古月波纹
        "tutorial_2577": "tutorial-2577",                                                            //
        "tutorial_2578": "tutorial-2578",                                                            //
        // "tutorial_2579": "tutorial-2579",                                                            // (test) 空之神殿升级说明 [不导出：测试条目]
        "fatui_skirmisher_cryogunner_legionnaire": "tutorial-258",                                   // 愚人众先遣队·冰铳重卫士
        // "tutorial_2580": "tutorial-2580",                                                            // (test) 罗盘定位神瞳说明 [不导出：测试条目]
        "tutorial_2581": "tutorial-2581",                                                            //
        "low_gravity_state": "tutorial-2582",                                                        // 低重力态
        "weightless_state": "tutorial-2583",                                                         // 失重态
        "hypergravity_state": "tutorial-2584",                                                       // 超重态
        "circular_gravity_state": "tutorial-2585",                                                   // 环形重力态
        "exhaustion_and_incapacitation": "tutorial-2586",                                            // 疲惫与失能
        "lunar_sea_incapacitation": "tutorial-2587",                                                 // 月海失能
        "archaeolune_storm_incapacitation": "tutorial-2588",                                         // 古月风暴失能
        "archaeolune_energy_and_moonlight_dash": "tutorial-2589",                                    // 古月力与月光冲锋
        "fatui_skirmisher_hydrogunner_legionnaire": "tutorial-259",                                  // 愚人众先遣队·水铳重卫士
        "knotted_moonlit_vines": "tutorial-2590",                                                    // 淤结的月光藤蔓
        "archaeolune_energy_node": "tutorial-2591",                                                  // 古月力节点
        "wondrous_black_kuuhenki": "tutorial-2592",                                                  // 神奇的黑月灵
        "ungie": "tutorial-2593",                                                                    // 「乌吉」
        "tutorial-shoaling_kuuhenki": "tutorial-2594",                                               // 群游月灵
        "archaeolune_energy_affinitive_materials": "tutorial-2595",                                  // 古月力亲和物质
        "archaeolune_energy_surge": "tutorial-2596",                                                 // 古月力喷涌
        "tutorial-pioneer_source_structure": "tutorial-2597",                                        // 先驱秘源造像
        "pioneer_source_structure_edict_module": "tutorial-2598",                                    // 先驱秘源造像·宣谕模块
        "pioneer_source_structure_stasis_module": "tutorial-2599",                                   // 先驱秘源造像·静滞模块
        "fatui_skirmisher_electrohammer_vanguard": "tutorial-260",                                   // 愚人众先遣队·雷锤前锋军
        "storm_occlusion_field": "tutorial-2600",                                                    // 风暴阻滞力场
        "pioneer_source_structure_transmission_module": "tutorial-2601",                             // 先驱秘源造像·传输模块
        "pioneer_source_structure_annihilation_module": "tutorial-2602",                             // 先驱秘源造像·歼灭模块
        "ancient_moon_pearl_launcher": "tutorial-2603",                                              // 古月源珠发射器
        "tutorial-ancient_moon_pearl-0": "tutorial-2605",                                            // 古月源珠
        "ancient_moon_pearl_power_station": "tutorial-2606",                                         // 古月源珠供能基站
        "archaeolune_energy_pathway": "tutorial-2607",                                               // 古月力通路
        "ungiens_circle_power_engine": "tutorial-2608",                                              // 乌吉恩圈·动力引擎
        "terminal": "tutorial-2609",                                                                 // 「终端」
        "fatui_skirmisher_geochanter_bracer": "tutorial-261",                                        // 愚人众先遣队·岩使游击兵
        "skymount": "tutorial-2610",                                                                 // 天攀艏
        "warden_of_the_flame_sebu_nis_ili_rabuti_lu_tamati": "tutorial-2611",                        // 「火种的捍卫者，塞卜·尼什·伊里拉布提·卢·塔马提」
        "gravimeter": "tutorial-2612",                                                               // 重力仪
        "backup_power_generator": "tutorial-2613",                                                   // 备用能源发生器
        "archaeolune_energy_barrier-0": "tutorial-2614",                                             // 古月力屏障
        "material_storage_chest": "tutorial-2615",                                                   // 质料贮存箱
        "high_speed_transit_lane": "tutorial-2616",                                                  // 高速换行通道
        "floating_stones_in_the_moontide_sea": "tutorial-2617",                                      // 月荡海的浮石
        "kaleidoscopic_color_chase": "tutorial-2618",                                                // 斑斓色彩追逐战
        "thwack_n_smack_defense_bots-0": "tutorial-2619",                                            // 噼里啪啦守卫团
        "fatui_skirmisher_anemoboxer_vanguard": "tutorial-262",                                      // 愚人众先遣队·风拳前锋军
        "thwack_n_smack_defense_bots-1": "tutorial-2620",                                            // 噼里啪啦守卫团
        "thwack_n_smack_defense_bots-2": "tutorial-2621",                                            // 噼里啪啦守卫团
        "archaeolune_energy_barrier-1": "tutorial-2622",                                             // 古月力屏障
        "tutorial_2623": "tutorial-2623",                                                            //
        "tutorial_2624": "tutorial-2624",                                                            //
        "tutorial_2625": "tutorial-2625",                                                            //
        "tutorial_2626": "tutorial-2626",                                                            //
        "tutorial_2627": "tutorial-2627",                                                            //
        "fire_support_assault": "tutorial-2628",                                                     // 火力遥援突击战
        "tutorial-ancient_moon_pearl-1": "tutorial-2629",                                            // 古月源珠
        "fatui_skirmisher_pyroslinger_bracer": "tutorial-263",                                       // 愚人众先遣队·火铳游击兵
        "surveying_mapping_studies": "tutorial-2630",                                                // 测定摹绘研学
        // "tutorial_2631": "tutorial-2631",                                                            // (test)家园负荷教学 [不导出：测试条目]
        "rapid_capture-0": "tutorial-2632",                                                          // 速摄快镜
        "rapid_capture-1": "tutorial-2633",                                                          // 速摄快镜
        "rapid_capture-2": "tutorial-2634",                                                          // 速摄快镜
        "rapid_capture-3": "tutorial-2635",                                                          // 速摄快镜
        "rapid_capture-4": "tutorial-2636",                                                          // 速摄快镜
        "rapid_capture-5": "tutorial-2637",                                                          // 速摄快镜
        "rapid_capture-6": "tutorial-2638",                                                          // 速摄快镜
        "cryo_regisvine": "tutorial-264",                                                            // 急冻树
        "fantasy_realm_performance": "tutorial-2641",                                                // 幻想虚境剧演
        "segment_domain_keeper_organization_type": "tutorial-2642",                                  // 切片辖域守护者·整理型
        "restoration_core_apparitions": "tutorial-2643",                                             // 「复原核心」的虚像
        "breaking_through_the_cocoon": "tutorial-2644",                                              // 破茧而行
        "segment_domain_keeper_patrol_type": "tutorial-2645",                                        // 切片辖域守护者·巡查型
        "segment_domain_keeper_stealth_type": "tutorial-2646",                                       // 切片辖域守护者·隐身型
        "segment_domain_keeper_concealed_type": "tutorial-2647",                                     // 切片辖域守护者·隐匿型
        "mnemonic_clusters_and_memory_factors-0": "tutorial-2648",                                   // 技忆团块与摹忆因子
        // "tutorial_2649": "tutorial-2649",                                                            // （test）空之神殿变为可联机状态 [不导出：测试条目]
        "pyro_regisvine": "tutorial-265",                                                            // 爆炎树
        "segment_domain_keeper_projectile_type": "tutorial-2650",                                    // 切片辖域守护者·抛射型
        "mnemonic_clusters_and_memory_factors-1": "tutorial-2651",                                   // 技忆团块与摹忆因子
        "segment_domain_treasure_compass": "tutorial-2652",                                          // 切片辖域寻宝罗盘
        "the_complete_arc": "tutorial-2653",                                                         // 起承转合
        "tutorial_2654": "tutorial-2654",                                                            //
        "tutorial_2655": "tutorial-2655",                                                            //
        "luna_sigils_and_ancient_moons_remnants": "tutorial-2656",                                   // 月之印与古月遗痕
        "dance_dance_easy_breezy_disco": "tutorial-2657",                                            // 悠悠律动舞力聚会
        "geovishap_hatchling": "tutorial-266",                                                       // 幼岩龙蜥
        "thwack_n_smack_defense_bots-3": "tutorial-2662",                                            // 噼里啪啦守卫团
        "thwack_n_smack_defense_bots-4": "tutorial-2663",                                            // 噼里啪啦守卫团
        "thwack_n_smack_defense_bots-5": "tutorial-2664",                                            // 噼里啪啦守卫团
        "tutorial_2665": "tutorial-2665",                                                            //
        "tutorial_2666": "tutorial-2666",                                                            //
        "dodocos_bomb_rally_ruckus-0": "tutorial-2667",                                              // 嘟嘟可满垒大传球
        "genas_great_escape-0": "tutorial-2668",                                                     // 礼貉出逃记
        "genas_great_escape-1": "tutorial-2669",                                                     // 礼貉出逃记
        "tutorial_267": "tutorial-267",                                                              //
        "genas_great_escape-2": "tutorial-2670",                                                     // 礼貉出逃记
        "genas_great_escape-3": "tutorial-2671",                                                     // 礼貉出逃记
        "genas_great_escape-4": "tutorial-2672",                                                     // 礼貉出逃记
        "tutorial_2673": "tutorial-2673",                                                            //
        "special_story_mode_save_point": "tutorial-2674",                                            // 特殊剧情模式保存点
        "trials_of_the_brave_warrior": "tutorial-2675",                                              // 勇锐魁杰试炼战记
        "a_little_walk_home-0": "tutorial-2676",                                                     // 团团月桂手牵手
        "a_little_walk_home-1": "tutorial-2677",                                                     // 团团月桂手牵手
        "a_little_walk_home-2": "tutorial-2678",                                                     // 团团月桂手牵手
        "a_little_walk_home-3": "tutorial-2679",                                                     // 团团月桂手牵手
        "oceanids": "tutorial-268",                                                                  // 纯水精灵
        "operation_deep_dive_treasure-0": "tutorial-2680",                                           // 巡渊探宝行动
        "operation_deep_dive_treasure-1": "tutorial-2681",                                           // 巡渊探宝行动
        "operation_deep_dive_treasure-2": "tutorial-2682",                                           // 巡渊探宝行动
        "kaleido_catch": "tutorial-2683",                                                            // 荟集彩鳞
        "aquarium_curio_ledger": "tutorial-2684",                                                    // 水族馆·珍品营商录
        // "tutorial_2685": "tutorial-2685",                                                            // （test）绘想游记 [不导出：测试条目]
        "guiding_notes": "tutorial-2686",                                                            // 向导笔记
        "tutorial_2688": "tutorial-2688",                                                            //
        "tutorial_2689": "tutorial-2689",                                                            //
        "ice_shieldwall_mitachurl": "tutorial-269",                                                  // 冰盾丘丘暴徒
        "tutorial_2690": "tutorial-2690",                                                            //
        "how_to_remove_a_prime_ice_construct": "tutorial-2691",                                      // 「臻冰造物」的拆除
        "how_to_build_a_prime_ice_construct": "tutorial-2692",                                       // 「臻冰造物」的凝造
        "about_prime_ice_constructs": "tutorial-2693",                                               // 关于「臻冰造物」…
        "prime_ice_construct_basic_heat_source": "tutorial-2694",                                    // 臻冰造物·简易暖源
        "the_bitter_cold_of_the_land_of_ice_and_snow": "tutorial-2695",                              // 冰雪之国的极寒
        "call_the_train": "tutorial-2696",                                                           // 召唤列车
        "tactical_maneuvers_within_the_shadow_realm": "tutorial-2697",                               // 影域之中的战术动作
        // "tutorial_2698": "tutorial-2698",                                                            // （test）滑铲 [不导出：测试条目]
        // "tutorial_2699": "tutorial-2699",                                                            // （test）越障 [不导出：测试条目]
        "ruin_grader": "tutorial-270",                                                               // 遗迹重机
        // "tutorial_2700": "tutorial-2700",                                                            // （test）瞄准&射击 [不导出：测试条目]
        // "tutorial_2701": "tutorial-2701",                                                            // （test）换弹 [不导出：测试条目]
        "ammo_drops": "tutorial-2702",                                                               // 「弹药」的掉落…
        // "tutorial_2703": "tutorial-2703",                                                            // （test）弹药箱&散装弹药 [不导出：测试条目]
        // "tutorial_2704": "tutorial-2704",                                                            // （test）枪械技能 [不导出：测试条目]
        // "tutorial_2705": "tutorial-2705",                                                            // （test）投掷物 [不导出：测试条目]
        "firearm_accessories": "tutorial-2706",                                                      // 枪械的配件…
        "prime_ice_construct_launching_platform": "tutorial-2707",                                   // 臻冰造物·发射台
        "single_use_construct_blueprint": "tutorial-2708",                                           // 一次性的造物蓝图…
        // "tutorial_2709": "tutorial-2709",                                                            // （test）雪球通道 [不导出：测试条目]
        "tutorial-geovishap": "tutorial-271",                                                        // 岩龙蜥
        // "tutorial_2710": "tutorial-2710",                                                            // （test）雪球加速坡 [不导出：测试条目]
        // "tutorial_2711": "tutorial-2711",                                                            // （test）冰墩 [不导出：测试条目]
        "rotary_mechanism": "tutorial-2712",                                                         // 转轮机关
        "tsars_white_birch": "tutorial-2713",                                                        // 沙皇白桦
        "monument_of_the_entwined_tsars_white_birch": "tutorial-2714",                               // 沙皇白桦缠绕之碑
        "prime_ice_freezing_cloud": "tutorial-2715",                                                 // 臻冰冷冻云
        // "tutorial_2716": "tutorial-2716",                                                            // （test）圣水大厅雕像-冰雕像 [不导出：测试条目]
        // "tutorial_2717": "tutorial-2717",                                                            // （test）可拦截浮冰&臻冰冰柱 [不导出：测试条目]
        // "tutorial_2718": "tutorial-2718",                                                            // （test）锁链发生机关 [不导出：测试条目]
        "prime_ice_construct_cube": "tutorial-2719",                                                 // 臻冰造物·立方
        "primo_geovishap": "tutorial-272",                                                           // 古岩龙蜥
        "mini_kresniks_torch": "tutorial-2720",                                                      // 小型克什尼克之炬
        "meltable_ice_snow": "tutorial-2721",                                                        // 可被消融的冰雪…
        "cover_firing_from_cover_mechanics": "tutorial-2722",                                        // 掩体与掩体后射击
        "freeze_mark": "tutorial-2723",                                                              // 凝滞印
        "shadow_realm_core": "tutorial-2724",                                                        // 影域核心
        "prime_ice_construct_link_mechanism": "tutorial-2725",                                       // 臻冰造物·连索机关
        "prime_ice_construct_grappling_gun": "tutorial-2726",                                        // 臻冰造物·钩镰炮
        "prime_ice_construct_snowball_launcher": "tutorial-2727",                                    // 臻冰造物·雪球发射器
        "rumblebranch": "tutorial-2728",                                                             // 雷殛寒枝
        "prime_ice_construct_blockade_spikes": "tutorial-2729",                                      // 臻冰造物·封锁尖刺
        "tutorial_273": "tutorial-273",                                                              //
        "gate_of_the_sprouting_tsars_white_birch": "tutorial-2730",                                  // 沙皇白桦生长之门
        "prime_ice_cloud_platform": "tutorial-2731",                                                 // 臻冰冷冻云台
        // "tutorial_2732": "tutorial-2732",                                                            // （test）拒绝的刺 [不导出：测试条目]
        "prototype_kresniks_torch": "tutorial-2733",                                                 // 克什尼克之炬原型机
        "statue_of_the_cemetery_guardian": "tutorial-2734",                                          // 看守陵园的雕像
        // "tutorial_2735": "tutorial-2735",                                                            // （test）旋转塔 [不导出：测试条目]
        "chandelier_in_the_hall": "tutorial-2736",                                                   // 礼堂的吊灯
        // "tutorial_2737": "tutorial-2737",                                                            // （test）可安装植物钩子 [不导出：测试条目]
        "mechanisms_concerning_ice_sculpting_and_shadow": "tutorial-2738",                           // 冰雕与光影的机关
        "a_little_walk_home-4": "tutorial-2739",                                                     // 团团月桂手牵手
        "tutorial_274": "tutorial-274",                                                              //
        "a_little_walk_home-5": "tutorial-2740",                                                     // 团团月桂手牵手
        "operation_deep_dive_treasure_items-0": "tutorial-2741",                                     // 巡渊探宝行动·道具
        "operation_deep_dive_treasure_healing_potion": "tutorial-2742",                              // 巡渊探宝行动·疗愈药剂
        "operation_deep_dive_treasure_agility_potion": "tutorial-2743",                              // 巡渊探宝行动·迅捷药剂
        "operation_deep_dive_treasure_assault_potion": "tutorial-2744",                              // 巡渊探宝行动·猛攻药剂
        "operation_deep_dive_treasure_restorative_potion": "tutorial-2745",                          // 巡渊探宝行动·修复药剂
        "operation_deep_dive_treasure_vitality_potion": "tutorial-2746",                             // 巡渊探宝行动·充沛药剂
        "operation_deep_dive_treasure_combat_capability": "tutorial-2747",                           // 巡渊探宝行动·战斗能力
        "operation_deep_dive_treasure_armored_shield-0": "tutorial-2748",                            // 巡渊探宝行动·重甲护盾
        "operation_deep_dive_treasure_fontemer_water_blades-0": "tutorial-2749",                     // 巡渊探宝行动·原海水刃
        "tutorial_275": "tutorial-275",                                                              //
        "operation_deep_dive_treasure_orb_rush-0": "tutorial-2750",                                  // 巡渊探宝行动·球球激流
        "operation_deep_dive_treasure_hat_bomb-0": "tutorial-2751",                                  // 巡渊探宝行动·帽子炸弹
        "operation_deep_dive_treasure_blubberbeast_sonar-0": "tutorial-2752",                        // 巡渊探宝行动·膨膨音波
        "tutorial_2753": "tutorial-2753",                                                            //
        "dragons_and_serpents_were_once_one_and_the_same-0": "tutorial-2754",                        // 「龙蛇本一体…」
        "dragons_and_serpents_were_once_one_and_the_same-1": "tutorial-2755",                        // 「龙蛇本一体…」
        "operation_deep_dive_treasure_armored_shield-1": "tutorial-2756",                            // 巡渊探宝行动·重甲护盾
        "operation_deep_dive_treasure_fontemer_water_blades-1": "tutorial-2757",                     // 巡渊探宝行动·原海水刃
        "operation_deep_dive_treasure_orb_rush-1": "tutorial-2758",                                  // 巡渊探宝行动·球球激流
        "operation_deep_dive_treasure_hat_bomb-1": "tutorial-2759",                                  // 巡渊探宝行动·帽子炸弹
        "abyss_herald_wicked_torrents": "tutorial-276",                                              // 深渊使徒·激流
        "operation_deep_dive_treasure_blubberbeast_sonar-1": "tutorial-2760",                        // 巡渊探宝行动·膨膨音波
        "floating_ooze": "tutorial-2761",                                                            // 彩浮沤
        "moonglow_frostfin_whale": "tutorial-2762",                                                  // 月芒霜鳍鲸
        "tutorial_2763": "tutorial-2763",                                                            //
        "tutorial_2764": "tutorial-2764",                                                            //
        "dodocos_bomb_rally_ruckus-1": "tutorial-2765",                                              // 嘟嘟可满垒大传球
        "witchs_revelation": "tutorial-2766",                                                        // 「魔女的谕示」
        "tutorial_2767": "tutorial-2767",                                                            //
        "final_long_range_sightlines-0": "tutorial-2768",                                            // 最终远射瞄准线
        "final_long_range_sightlines-1": "tutorial-2769",                                            // 最终远射瞄准线
        "abyss_lector_violet_lightning": "tutorial-277",                                             // 深渊咏者·紫电
        "final_long_range_sightlines-2": "tutorial-2770",                                            // 最终远射瞄准线
        "final_long_range_sightlines-3": "tutorial-2771",                                            // 最终远射瞄准线
        "sandrones_portable_tea_table": "tutorial-2772",                                             // 桑多涅的便携茶桌
        "special_recruitment_project_cycle_training": "tutorial-2773",                               // 「特殊招募计划」·周期训演
        "secret_tsarist_assignment": "tutorial-2774",                                                // 冰宫密令
        "operation_deep_dive_treasure_commission_target": "tutorial-2775",                           // 巡渊探宝行动·委托目标
        "operation_deep_dive_treasure_regular_capture": "tutorial-2776",                             // 巡渊探宝行动·普通捕获
        "operation_deep_dive_treasure_inventory_management": "tutorial-2777",                        // 巡渊探宝行动·背包管理
        "operation_deep_dive_treasure_nemesis_capture": "tutorial-2778",                             // 巡渊探宝行动·捕获强敌
        "operation_deep_dive_treasure_search_containers": "tutorial-2779",                           // 巡渊探宝行动·搜索容器
        "cryo_hypostasis": "tutorial-278",                                                           // 无相之冰
        "operation_deep_dive_treasure_items-1": "tutorial-2780",                                     // 巡渊探宝行动·道具
        "operation_deep_dive_treasure_rendezvous_point": "tutorial-2781",                            // 巡渊探宝行动·接应点
        "operation_deep_dive_treasure_failed_return": "tutorial-2782",                               // 巡渊探宝行动·失败带出
        "operation_deep_dive_treasure_pollution_phase": "tutorial-2783",                             // 巡渊探宝行动·污染阶段
        "operation_deep_dive_treasure_occupancy_capacity": "tutorial-2784",                          // 巡渊探宝行动·占据能力
        "operation_deep_dive_treasure-3": "tutorial-2785",                                           // 巡渊探宝行动
        "operation_deep_dive_treasure-4": "tutorial-2786",                                           // 巡渊探宝行动
        "decorate_venue": "tutorial-2787",                                                           // 装点场馆
        "the_self_proclaimed_lord_of_scrapland": "tutorial-2788",                                    // 废弃金属自封爵士
        "hunterknight_gunsmith_twins": "tutorial-2789",                                              // 双生猎骑士枪匠
        "tutorial_279": "tutorial-279",                                                              //
        "legris_the_faux_holy_sword": "tutorial-2790",                                               // 伪装圣剑勒格里斯
        "grease_stained_lyas": "tutorial-2791",                                                      // 油染的莉亚丝
        "blubberbearer_recruit": "tutorial-2792",                                                    // 「阵线驻者膨膨新兵」
        "combat_abilities": "tutorial-2793",                                                         // 战斗能力
        "trial_of_the_bastion-0": "tutorial-2794",                                                   // 禁界拟想阵地战
        "trial_of_the_bastion-1": "tutorial-2795",                                                   // 禁界拟想阵地战
        "trial_of_the_bastion-2": "tutorial-2796",                                                   // 禁界拟想阵地战
        "trial_of_the_bastion_surprise_opponent": "tutorial-2799",                                   // 禁界拟想阵地战·惊喜敌人
        "mirror_maiden": "tutorial-280",                                                             // 愚人众·藏镜仕女
        "trial_of_the_bastion_airborne_opponent": "tutorial-2800",                                   // 禁界拟想阵地战·空中敌人
        "pagoda_stack": "tutorial-2801",                                                             // 齿轮堆栈塔
        "about_eye_of_graeae-0": "tutorial-2802",                                                    // 关于「灰眸」…
        "firearms_and_tactical_gear_loadout": "tutorial-2803",                                       // 枪械与战术装备的配备
        "prime_ice_construct_archive": "tutorial-2804",                                              // 臻冰造物图鉴
        // "test_goggles_chat_tutorial": "tutorial-2805",                                               // (test)眼镜聊天教学 [不导出：测试条目]
        // "test_train_tutorial": "tutorial-2806",                                                      // (test)火车教学 [不导出：测试条目]
        "random_water_zone_buff": "tutorial-2807",                                                   // 随机水域增益
        "can_the_treasure_compass_track_shadow_wingdrops": "tutorial-2808",                          // 寻宝罗盘可以标记「影生翼滴」？
        "about_eye_of_graeae-1": "tutorial-2809",                                                    // 关于「灰眸」…
        "pyro_hypostasis": "tutorial-281",                                                           // 无相之火
        "about_snowballs": "tutorial-2810",                                                          // 关于雪球…
        "prime_ice_construct_assault_type_snowball_launcher": "tutorial-2811",                       // 臻冰造物·攻击型雪球发射器
        "the_unstable_environment_within_the_shadow_realm": "tutorial-2812",                         // 影域中的混乱环境…
        "about_shadow_wingdrops": "tutorial-2813",                                                   // 关于「影生翼滴」…
        "shadow_wingdrop_and_shadow_realm_analyzer": "tutorial-2814",                                // 「影生翼滴」与影域解析装置
        "holes_in_the_shadow_realm": "tutorial-2815",                                                // 影域的孔洞
        "about_the_resonant_pillars_at_the_tidesong_cavern": "tutorial-2816",                        // 关于汐歌洞窟的应声柱…
        "shadow_realm_barrier_shadow_realm_vault": "tutorial-2817",                                  // 影域屏障与保管库
        "tutorial-your_train": "tutorial-2818",                                                      // 自己的列车…
        "firearm_workbench": "tutorial-2819",                                                        // 枪械整备台
        "perpetual_mechanical_array": "tutorial-282",                                                // 恒常机关阵列
        "tutorial-fractured_ice_surfaces": "tutorial-2820",                                          // 碎裂的冰面
        "specialized_frag_crystals_within_the_shadow_realm": "tutorial-2821",                        // 影域特化榴晶
        "crafted_by_someone_else": "tutorial-2822",                                                  // 其他人制造的…？
        "tutorial_2823": "tutorial-2823",                                                            //
        "great_expeditionist_challenge": "tutorial-2824",                                            // 险境征者竞锋大赛
        "snezhnaya_adventure_journal": "tutorial-2825",                                              // 至冬冒险笔记
        "cryo_sigil_and_meeting_point": "tutorial-2826",                                             // 冰之印与聚所
        // "tutorial_2827": "tutorial-2827",                                                            // （test）选人玩法，占位图 [不导出：测试条目]
        "mental_deduction": "tutorial-2828",                                                         // 脑内推演
        // "tutorial_2829": "tutorial-2829",                                                            // （test）死亡推理，占位图 [不导出：测试条目]
        "hydro_hypostasis": "tutorial-283",                                                          // 无相之水
        "edge_of_survival": "tutorial-2830",                                                         // 绝境攻炼
        "exaiphanes_blade_enhancement": "tutorial-2831",                                             // 「星锋剑」的强化
        "trigger_reflex_trial": "tutorial-2832",                                                     // 射术反应战
        "maze_of_frost_and_foresight-0": "tutorial-2833",                                            // 冰雪迷宫探行推演
        "maze_of_frost_and_foresight-1": "tutorial-2834",                                            // 冰雪迷宫探行推演
        "maze_of_frost_and_foresight-2": "tutorial-2835",                                            // 冰雪迷宫探行推演
        "maze_of_frost_and_foresight-3": "tutorial-2836",                                            // 冰雪迷宫探行推演
        "prime_ice_construct_text_sign": "tutorial-2837",                                            // 臻冰造物·文字标识
        "prime_ice_construct_storage_device": "tutorial-2838",                                       // 臻冰造物·寄物装置
        "prime_ice_construct_ambient_bollard": "tutorial-2839",                                      // 臻冰造物·氛围桩
        "thunder_manifestation": "tutorial-284",                                                     // 雷音权现
        "roly_poly_domain_raid": "tutorial-2840",                                                    // 攻夺圆滚滚秘境
        "precision_express_handling-0": "tutorial-2841",                                             // 程准列车驭法
        "precision_express_handling-1": "tutorial-2842",                                             // 程准列车驭法
        "precision_express_handling-2": "tutorial-2843",                                             // 程准列车驭法
        "tutorial_2848": "tutorial-2848",                                                            //
        "mutual_aid_in_bloom_into_the_frostlands": "tutorial-2849",                                  // 新芽相助·初探雪原
        "hydro_specter": "tutorial-285",                                                             // 水飘浮灵
        "into_the_snowland_photography_target": "tutorial-2850",                                     // 初探雪原·留影目标
        "into_the_snowland_snowballs_a_rollin": "tutorial-2851",                                     // 初探雪原·滚滚雪球
        "precision_express_handling-3": "tutorial-2852",                                             // 程准列车驭法
        "precision_express_handling-4": "tutorial-2853",                                             // 程准列车驭法
        "tutorial_2854": "tutorial-2854",                                                            //
        "tutorial_2855": "tutorial-2855",                                                            //
        "tutorial_2856": "tutorial-2856",                                                            //
        "geo_specter": "tutorial-286",                                                               // 岩飘浮灵
        "anemo_specter": "tutorial-287",                                                             // 风飘浮灵
        "tutorial_2872": "tutorial-2872",                                                            //
        "dance_course": "tutorial-2873",                                                             // 舞蹈教习
        "prime_ice_construct_image_sign": "tutorial-2874",                                           // 臻冰造物·图案标识
        "tutorial_2875": "tutorial-2875",                                                            //
        "tutorial_2876": "tutorial-2876",                                                            //
        "resonant_pillars_and_tidal_resonance_conches": "tutorial-2877",                             // 应声柱与音汐海螺…
        "stellar_conduct_and_firearms": "tutorial-2878",                                             // 「星超导」与枪械…
        "offense_and_defense_of_the_jack_frost_village": "tutorial-2879",                            // 霜精村落的攻防…
        "tutorial_288": "tutorial-288",                                                              //
        "access_to_the_vault": "tutorial-2880",                                                      // 保管库的权限…
        "tutorial_2881": "tutorial-2881",                                                            //
        "sending_and_receiving_prime_ice_constructs": "tutorial-2882",                               // 臻冰造物的推送与接收…
        "tutorial_2883": "tutorial-2883",                                                            //
        "druzhna_special_dispatch_order": "tutorial-2886",                                           // 「冬契军特别调遣令」
        "rumblebranch_and_starlight_prism": "tutorial-2888",                                         // 雷殛寒枝与星辉棱晶…
        // "tutorial_2889": "tutorial-2889",                                                            // (test)臻冰通讯器 [不导出：测试条目]
        "rockfond_rifthound_whelp": "tutorial-289",                                                  // 嗜岩·兽境幼兽
        "predictive_victory_dynamics": "tutorial-2890",                                              // 判测胜券本征
        "a_special_phonograph": "tutorial-2891",                                                     // 特别留声装置…？
        "tutorial_2892": "tutorial-2892",                                                            //
        "tutorial_2893": "tutorial-2893",                                                            //
        "banner_against_the_dark": "tutorial-2895",                                                  // 纸映幡旗祓祟演义
        "the_great_chase_and_dispelling-0": "tutorial-2896",                                         // 驱邪追巡传
        "severe_corruption": "tutorial-2897",                                                        // 严重侵染…
        "errant_balefires": "tutorial-2898",                                                         // 邪障游火
        "the_great_chase_and_dispelling-1": "tutorial-2899",                                         // 驱邪追巡传
        "thundercraven_rifthound_whelp": "tutorial-290",                                             // 嗜雷·兽境幼兽
        "the_great_chase_and_dispelling-2": "tutorial-2900",                                         // 驱邪追巡传
        "spiritshot_salvo": "tutorial-2901",                                                         // 符箓灵弹巧阵
        "about_spiritshots": "tutorial-2902",                                                        // 关于灵弹…
        "about_battle_talismans": "tutorial-2903",                                                   // 关于战符…
        "about_spells": "tutorial-2904",                                                             // 关于术法…
        "directional_wards": "tutorial-2905",                                                        // 定向护罩
        "enemy_combinations": "tutorial-2906",                                                       // 组合敌人
        "endless_onslaught": "tutorial-2907",                                                        // 无尽邃战
        "rockfond_rifthound": "tutorial-291",                                                        // 嗜岩·兽境猎犬
        "tutorial_2913": "tutorial-2913",                                                            //
        "tutorial_2914": "tutorial-2914",                                                            //
        "carefree_snowball_fight": "tutorial-2916",                                                  // 无忧无虑大雪仗
        "tutorial_2917": "tutorial-2917",                                                            //
        "thundercraven_rifthound": "tutorial-292",                                                   // 嗜雷·兽境猎犬
        "golden_wolflord": "tutorial-293",                                                           // 黄金王兽
        // "test_title": "tutorial-300",                                                                // 测试标题 [不导出：测试条目]
        "cryo_specter": "tutorial-3001",                                                             // 冰飘浮灵
        "electro_specter": "tutorial-3002",                                                          // 雷飘浮灵
        "pyro_specter": "tutorial-3003",                                                             // 火飘浮灵
        "primordial_bathysmal_vishap": "tutorial-3004",                                              // 深海龙蜥·原种
        "rimebiter_bathysmal_vishap": "tutorial-3005",                                               // 深海龙蜥·啮冰
        "bolteater_bathysmal_vishap": "tutorial-3006",                                               // 深海龙蜥·吞雷
        "abyss_lector_fathomless_flames": "tutorial-3007",                                           // 深渊咏者·渊火
        "shadowy_husk_standard_bearer": "tutorial-3008",                                             // 黯色空壳·旗令
        "shadowy_husk_line_breaker": "tutorial-3009",                                                // 黯色空壳·破阵
        "tutorial_301": "tutorial-301",                                                              //
        "shadowy_husk_defender": "tutorial-3010",                                                    // 黯色空壳·近卫
        "ruin_serpent": "tutorial-3011",                                                             // 遗迹巨蛇
        "black_serpent_knight_windcutter": "tutorial-3012",                                          // 黑蛇骑士·斩风之剑
        "dendro_specter": "tutorial-3013",                                                           // 草飘浮灵
        "fungus": "tutorial-3014",                                                                   // 蕈兽
        "jadeplume_terrorshroom": "tutorial-3015",                                                   // 翠翎恐蕈
        "ruin_drake_earthguard": "tutorial-3016",                                                    // 遗迹龙兽·地巡
        "ruin_drake_skywatch": "tutorial-3017",                                                      // 遗迹龙兽·空巡
        "eremite_desert_clearwater": "tutorial-3018",                                                // 镀金旅团·沙中净水
        "eremite_sunfrost": "tutorial-3019",                                                         // 镀金旅团·炽阳凝冰
        "tutorial_302": "tutorial-302",                                                              //
        "eremite_daythunder": "tutorial-3020",                                                       // 镀金旅团·白日鸣雷
        "electro_regisvine": "tutorial-3021",                                                        // 掣电树
        "aeonblight_drake": "tutorial-3022",                                                         // 兆载永劫龙兽
        "tutorial-primal_construct": "tutorial-3023",                                                // 元能构装体
        "algorithm_of_semi_intransient_matrix_of_overseer_network": "tutorial-3024",                 // 半永恒统辖矩阵
        "eremite_stone_enchanter": "tutorial-3025",                                                  // 镀金旅团·魔岩役使
        "eremite_galehunter": "tutorial-3026",                                                       // 镀金旅团·灵风猎手
        "dendro_hypostasis": "tutorial-3027",                                                        // 无相之草
        "consecrated_red_vulture": "tutorial-3028",                                                  // 圣骸赤鹫
        "consecrated_scorpion": "tutorial-3029",                                                     // 圣骸毒蝎
        "about_hydro": "tutorial-303",                                                               // 水元素附着
        "consecrated_flying_serpent": "tutorial-3030",                                               // 圣骸飞蛇
        "setekh_wenut": "tutorial-3031",                                                             // 风蚀沙虫
        "eremite_scorching_loremaster": "tutorial-3032",                                             // 镀金旅团·炽沙叙事人
        "eremite_floral_ring_dancer": "tutorial-3033",                                               // 镀金旅团·叶轮舞者
        "black_serpent_knight_rockbreaker_ax": "tutorial-3034",                                      // 黑蛇骑士·摧岩之钺
        "abyss_herald_frost_fall": "tutorial-3035",                                                  // 深渊使徒·霜落
        "consecrated_horned_crocodile": "tutorial-3036",                                             // 圣骸角鳄
        "consecrated_fanged_beast": "tutorial-3037",                                                 // 圣骸牙兽
        "anemo_hilichurl_rogue": "tutorial-3038",                                                    // 丘丘风行游侠
        "hydro_hilichurl_rogue": "tutorial-3039",                                                    // 丘丘水行游侠
        "about_cryo": "tutorial-304",                                                                // 冰元素附着
        "iniquitous_baptist": "tutorial-3040",                                                       // 深罪浸礼者
        "icewind_suite_dirge_of_coppelia": "tutorial-3041",                                          // 冰风组曲·歌裴莉娅的葬送
        "icewind_suite_nemesis_of_coppelius": "tutorial-3042",                                       // 冰风组曲·科培琉司的劫罚
        "icewind_suite": "tutorial-3043",                                                            // 冰风组曲
        "large_shatterstone_breacher_primus": "tutorial-3044",                                       // 大型碎石隙境原体
        "shatterstone_breacher_primus": "tutorial-3045",                                             // 碎石隙境原体
        "large_overgrown_breacher_primus": "tutorial-3046",                                          // 大型狂蔓隙境原体
        "overgrown_breacher_primus": "tutorial-3047",                                                // 狂蔓隙境原体
        "recon_log_mek": "tutorial-3048",                                                            // 机关·侦察记录型
        "arithmetic_enhancer_mek": "tutorial-3049",                                                  // 机关·算力增幅器
        "about_pyro": "tutorial-305",                                                                // 火元素附着
        "underwater_survey_mek": "tutorial-3050",                                                    // 机关·水下勘测型
        "geological_survey_mek": "tutorial-3051",                                                    // 机关·地质勘探型
        "underwater_patrol_mek": "tutorial-3052",                                                    // 机关·水下巡游型
        "nimble_harvester_mek": "tutorial-3053",                                                     // 机关·灵活采集型
        "assault_specialist_mek": "tutorial-3054",                                                   // 攻坚特化型机关
        "suppression_specialist_mek": "tutorial-3055",                                               // 压制特化型机关
        "annihilation_specialist_mek": "tutorial-3056",                                              // 歼灭特化型机关
        "area_alert_mek": "tutorial-3057",                                                           // 机关·区域警戒型
        "construction_specialist_mek": "tutorial-3058",                                              // 建造特化型机关
        "sternshield_crab": "tutorial-3059",                                                         // 坚盾重甲蟹
        "about_geo_crystallize": "tutorial-306",                                                     // 岩元素附着：晶化
        "bubbler_seahorse": "tutorial-3060",                                                         // 泡泡雄海马
        "cherubic_sea_hare": "tutorial-3061",                                                        // 大天使海兔
        "emperor_of_fire_and_iron-1": "tutorial-3062",                                               // 铁甲熔火帝皇
        "deepwater_assault_mek": "tutorial-3063",                                                    // 机关·深海攻击型
        "frost_operative": "tutorial-3064",                                                          // 愚人众·霜役人
        "wind_operative": "tutorial-3065",                                                           // 愚人众·风役人
        "millennial_pearl_seahorse": "tutorial-3066",                                                // 千年珍珠骏麟
        "experimental_field_generator": "tutorial-3067",                                             // 实验性场力发生装置
        "hydro_tulpa": "tutorial-3068",                                                              // 水形幻人
        "local_legend": "tutorial-3069",                                                             // 「地方传奇」
        "elemental_reaction_frozen": "tutorial-307",                                                 // 元素反应：冻结
        "solitary_suanni": "tutorial-3070",                                                          // 隐山猊兽
        "xuanwen_beast": "tutorial-3071",                                                            // 玄文兽
        "legatus_golem": "tutorial-3072",                                                            // 魔像督军
        "praetorian_golem": "tutorial-3073",                                                         // 魔像禁卫
        "void_ward": "tutorial-3074",                                                                // 虚界力护罩
        "rock_cavernous_wayob_manifestation": "tutorial-3075",                                       // 窟岩·大灵显化身
        "flow_inverted_wayob_manifestation": "tutorial-3076",                                        // 溯流·大灵显化身
        "foliar_swift_wayob_manifestation": "tutorial-3077",                                         // 疾叶·大灵显化身
        "eroding_avatar_of_lava": "tutorial-3078",                                                   // 熔岩游像·蚀土者
        "secret_source_automaton_hunter_seeker": "tutorial-3079",                                    // 秘源机兵·寻捕械
        "freezing_water_surfaces": "tutorial-308",                                                   // 冻结水面…
        "goldflame_qucusaur_tyrant": "tutorial-3080",                                                // 金焰绒翼龙暴君
        "gluttonous_yumkasaur_mountain_king": "tutorial-3081",                                       // 贪食匿叶龙山王
        "secret_source_automaton_configuration_device": "tutorial-3082",                             // 秘源机兵·构型械
        "tenebrous_mimiflora": "tutorial-3083",                                                      // 深邃拟覆叶
        "biting_cold_wayob_manifestation": "tutorial-3084",                                          // 凛冽·大灵显化身
        "burning_aflame_wayob_manifestation": "tutorial-3085",                                       // 焚燃·大灵显化身
        "tenebrous_papilla": "tutorial-3086",                                                        // 深邃摹结株
        "wayward_hermetic_spiritspeaker": "tutorial-3087",                                           // 灵觉隐修的迷者
        "furnace_shell_mountain_weasel": "tutorial-3088",                                            // 炉壳山鼬
        "lava_dragon_statue": "tutorial-3089",                                                       // 熔岩辉龙像
        "elemental_reaction_vaporize_i": "tutorial-309",                                             // 元素反应：蒸发·一
        "thundering_wayob_manifestation": "tutorial-3090",                                           // 雳震·大灵显化身
        "secret_source_automaton_overseer_device": "tutorial-3091",                                  // 秘源机兵·统御械
        "frostnight_scion": "tutorial-3092",                                                         // 霜夜灵嗣
        "wilderness_ghoul": "tutorial-3093",                                                         // 荒野的幽魂…
        "fatui_oprichnik": "tutorial-3094",                                                          // 愚人众特辖队
        "landcruiser": "tutorial-3095",                                                              // 巡陆艇
        "radiant_beast": "tutorial-3096",                                                            // 蕴光的魔物…
        "knuckle_duckle": "tutorial-3097",                                                           // 重拳出击鸭
        "radiant_moonfly": "tutorial-3098",                                                          // 蕴光月幻蝶
        "frostnight_herra": "tutorial-3099",                                                         // 霜夜巡天灵主
        "elemental_reaction_melt_i": "tutorial-310",                                                 // 元素反应：融化·一
        "super_heavy_landrover_mechanized_fortress": "tutorial-3100",                                // 超重型陆巡舰·机动战垒
        "fisher_of_hidden_depths": "tutorial-3101",                                                  // 深黯钓客
        "lord_of_the_hidden_depths_whisperer_of_nightmares": "tutorial-3102",                        // 深黯魇语之主
        "radiant_moongecko": "tutorial-3103",                                                        // 蕴光月守宫
        "layered_shields_and_layered_wards": "tutorial-3104",                                        // 层页护盾与层页护罩
        "tutorial-domain_keeper": "tutorial-3105",                                                   // 辖域守护者
        "watcher_fallen_vigil": "tutorial-3106",                                                     // 守望者·堕天
        "precursors_secret_source_matrix_of_overseer_network": "tutorial-3107",                      // 先驱秘源统辖阵列
        "affected_by_the_stellar_glimmer_reaction": "tutorial-3108",                                 // 被星烁反应影响到的…
        "leshy": "tutorial-3109",                                                                    // 树妖
        "elemental_reaction_vaporize_ii": "tutorial-311",                                            // 元素反应：蒸发·二
        "immortal_construct": "tutorial-3110",                                                       // 不灭衍生造物
        "chimeric_winged_lion": "tutorial-3111",                                                     // 嵌合翼骏狮
        "snegoviks_ice_coffin": "tutorial-3112",                                                     // 雪精的「冰棺」…
        "guardian_blade_of_drifting_snow": "tutorial-3113",                                          // 游雪的护刃
        "elemental_reaction_melt_ii": "tutorial-312",                                                // 元素反应：融化·二
        "elemental_reaction_electro_charged_i": "tutorial-313",                                      // 元素反应：感电·一
        "elemental_reaction_electro_charged_ii": "tutorial-314",                                     // 元素反应：感电·二
        "elemental_reaction_electro_charged_water": "tutorial-315",                                  // 元素反应：水面感电
        "elemental_reaction_overloaded": "tutorial-316",                                             // 元素反应：超载
        "elemental_reaction_superconduct": "tutorial-317",                                           // 元素反应：超导
        "elemental_reaction_burning": "tutorial-318",                                                // 元素反应：燃烧
        "elemental_reaction_swirl": "tutorial-319",                                                  // 元素反应：扩散
        "hp_too_low": "tutorial-320",                                                                // 生命值过低
        "tutorial_321": "tutorial-321",                                                              //
        "tutorial_322": "tutorial-322",                                                              //
        "tutorial_323": "tutorial-323",                                                              //
        "tutorial_324": "tutorial-324",                                                              //
        "elemental_burst": "tutorial-325",                                                           // 元素爆发
        "obtaining_energy": "tutorial-326",                                                          // 获取元素能量…
        "an_unstoppable_force": "tutorial-327",                                                      // 无坚不摧！
        "tutorial-shields": "tutorial-328",                                                          // 护盾…
        "attacking_weak_spots_i": "tutorial-329",                                                    // 弱点打击·一
        "attacking_weak_spots_ii": "tutorial-330",                                                   // 弱点打击·二
        "tutorial_331": "tutorial-331",                                                              //
        "placing_elemental_skills": "tutorial-332",                                                  // 元素战技还能这样用？
        "wind_currents": "tutorial-333",                                                             // 风场
        "tutorial_334": "tutorial-334",                                                              //
        "anemogranum": "tutorial-335",                                                               // 风种子…
        "miraculous_anemograna_i": "tutorial-336",                                                   // 神奇的风种子·一
        "miraculous_anemograna_ii": "tutorial-337",                                                  // 神奇的风种子·二
        "mysterious_seelie": "tutorial-338",                                                         // 神秘的仙灵
        "elemental_reaction_crystallize": "tutorial-339",                                            // 元素反应：结晶
        "plunging_attacks": "tutorial-340",                                                          // 下落攻击
        "warming_seelie": "tutorial-341",                                                            // 温暖仙灵
        "tutorial-scarlet_quartz": "tutorial-342",                                                   // 深赤之石
        "tutorial-ancient_rime": "tutorial-343",                                                     // 古代坚冰
        "snowstorms": "tutorial-344",                                                                // 暴风雪
        "tutorial-subzero_climate": "tutorial-345",                                                  // 极寒环境…
        "elemental_infusion": "tutorial-346",                                                        // 元素附魔
        "mysterious_memento_lens": "tutorial-347",                                                   // 神秘的「留念镜」…
        "excessive_electro": "tutorial-348",                                                         // 过量的「雷元素」…
        "thunder_sphere": "tutorial-349",                                                            // 「雷极」
        "kamuijima_cannon_i": "tutorial-350",                                                        // 「神居岛崩炮」·一
        "kamuijima_cannon_ii": "tutorial-351",                                                       // 「神居岛崩炮」·二
        "marvelous_installation": "tutorial-352",                                                    // 奇妙的装置…
        "inexplicable_barrier": "tutorial-353",                                                      // 莫名其妙的屏障…
        "tutorial-electrograna": "tutorial-354",                                                     // 雷种子…
        "kujirais_temaria_game": "tutorial-355",                                                     // 鲸井家的手鞠游戏
        "lightning_strike_probe": "tutorial-356",                                                    // 雷霆探针
        "electric_conduction": "tutorial-357",                                                       // 电气传导？
        "lightning_struck_tree": "tutorial-358",                                                     // 「雳木」
        "phase_gate": "tutorial-359",                                                                // 「相位之门」
        "mysterious_pillars": "tutorial-360",                                                        // 神秘的基柱…
        "electric_lamps": "tutorial-361",                                                            // 「电灯台」
        "the_warding_stones_of_seirai": "tutorial-362",                                              // 清籁的「镇石」
        "ishine_script": "tutorial-363",                                                             // 「石根文字」
        "tsurumi_islands_stormstones": "tutorial-364",                                               // 鹤观的「雷石」
        "mysterious_carvings": "tutorial-365",                                                       // 神秘的刻像
        "tsurumi_islands_perches": "tutorial-366",                                                   // 鹤观的「栖木」…
        "places_of_essence_worship": "tutorial-367",                                                 // 精华拜受处
        "triangular_mechanisms": "tutorial-368",                                                     // 三角的机关…
        "daises_of_day_and_night": "tutorial-369",                                                   // 日夜之台
        "tutorial-of_sun_and_moon": "tutorial-370",                                                  // 日月回轮
        "ghostfish": "tutorial-371",                                                                 // 冥鱼
        "key_sigil": "tutorial-372",                                                                 // 键纹
        "the_ominous_dark_mud": "tutorial-373",                                                      // 诡异的「黑泥」…
        "cage_shaped_geo_formations": "tutorial-374",                                                // 「笼状『岩元素』聚合物」？
        "unique_rock_pillars": "tutorial-375",                                                       // 奇特的岩柱
        "unique_rocks": "tutorial-376",                                                              // 奇特的岩石
        "oozing_concretions": "tutorial-377",                                                        // 「淤泥涌口」
        "blooming_light": "tutorial-378",                                                            // 纯光绽放
        "mysterious_mailbox_in_vanarana": "tutorial-379",                                            // 桓那兰那的神秘「邮箱」…
        "elemental_reaction_catalyze": "tutorial-380",                                               // 元素反应：激化
        "elemental_reaction_bloom": "tutorial-381",                                                  // 元素反应：绽放
        "nightsoul_burst": "tutorial-382",                                                           // 「夜魂迸发」
        "nightsoul_transmission": "tutorial-383",                                                    // 夜魂传递
        "natlans_nightsouls_blessing": "tutorial-384",                                               // 纳塔的夜魂加持
        "elemental_reaction_lunar_charged": "tutorial-385",                                          // 元素反应：月感电
        "elemental_reaction_lunar_bloom": "tutorial-386",                                            // 元素反应：月绽放
        "moonsign": "tutorial-387",                                                                  // 月兆
        "verdant_dew": "tutorial-388",                                                               // 草露
        "elemental_reaction_lunar_crystallize": "tutorial-389",                                      // 元素反应：月结晶
        "elemental_reaction_stellar_conduct": "tutorial-390",                                        // 元素反应：星超导
        "elemental_reaction_stellar_swirl": "tutorial-391",                                          // 元素反应：星扩散
        "starlight_prism": "tutorial-392",                                                           // 星辉棱晶
        "world_level_increase_i": "tutorial-400",                                                    // 世界等级提升·一
        "world_level_increase_ii-0": "tutorial-401",                                                 // 世界等级提升·二
        "world_level_increase_ii-1": "tutorial-402",                                                 // 世界等级提升·二
        "world_level_increase_ii-2": "tutorial-403",                                                 // 世界等级提升·二
        "world_level_increase_ii-3": "tutorial-404",                                                 // 世界等级提升·二
        "world_level_increase_ii-4": "tutorial-405",                                                 // 世界等级提升·二
        "world_level_increase_ii-5": "tutorial-406",                                                 // 世界等级提升·二
        "world_level_increase_ii-6": "tutorial-407",                                                 // 世界等级提升·二
        "tutorial-adventure_rank": "tutorial-408",                                                   // 冒险等阶
        "world_level_adjustment": "tutorial-409",                                                    // 世界等级调整
        "tutorial-serenitea_pot": "tutorial-410",                                                    // 尘歌壶
        "collecting_wood": "tutorial-411",                                                           // 获取「木材」
        "tutorial-fishing": "tutorial-412",                                                          // 钓鱼
        "ornamental_fish": "tutorial-413",                                                           // 观赏鱼
        "capacities_of_the_catch": "tutorial-414",                                                   // 钓获的作用
        "genius_invokation_tcg_rules": "tutorial-415",                                               // 《七圣召唤》规则概述
        "view_genius_invokation_tcg_rules": "tutorial-416",                                          // 查看《七圣召唤》的规则
        "smoldering_flames": "tutorial-500",                                                         // 阴燃之火
        "condensed_ice": "tutorial-501",                                                             // 凝结之冰
        "engulfing_storm": "tutorial-502",                                                           // 嗜能之雷
        "slowing_water": "tutorial-503",                                                             // 迟滞之水
        "tutorial-original_resin": "tutorial-601",                                                   // 原粹树脂
        "tutorial-ley_line_blossom": "tutorial-602",                                                 // 地脉之花
        "nre_menu_30": "tutorial-701",                                                               // 叁零式·便携营养袋
        "portable_waypoint": "tutorial-702",                                                         // 口袋锚点
        "wind_catcher": "tutorial-703",                                                              // 捕风瓶
        "parametric_transformer_ii": "tutorial-704",                                                 // 参量质变仪·二
        "parametric_transformer_i": "tutorial-705",                                                  // 参量质变仪·一
        "tutorial-omni_ubiquity_net": "tutorial-706",                                                // 四方八方之网
        "launch_tube": "tutorial-707",                                                               // 「烟花筒」
        "tutorial-lumenstone_adjuvant": "tutorial-708",                                              // 流明石触媒
        "fishing_line_stabilizer": "tutorial-709",                                                   // 鱼线稳定器
        "crystalfly_trap": "tutorial-710",                                                           // 晶蝶诱捕装置
        "special_analysis_zoom_lens": "tutorial-711",                                                // 「特殊分析变焦镜头」
        "nightwind_horn": "tutorial-712",                                                            // 晚风圆号
        "artifact_definition_and_extraction": "tutorial-713",                                        // 圣遗物的定义与萃取
        "playing_the_ukulele": "tutorial-714",                                                       // 悠可琴的演奏
        "playing_the_lingering_euphonia": "tutorial-715",                                            // 「余音」的演奏
        "masterless_stella_fortuna": "tutorial-716",                                                 // 无主的命星
        "gliding_challenge": "tutorial-801",                                                         // 飞行挑战
        "lost_riches_tutorial-0": "tutorial-802",                                                    // 秘宝迷踪教学
        "co_op_challenge_tutorial": "tutorial-803",                                                  // 多人挑战教学
        "lost_riches_tutorial-1": "tutorial-804",                                                    // 秘宝迷踪教学
        "frostbearing_tree_crimson_agate": "tutorial-805",                                           // 忍冬之树·绯红玉髓
        "frostbearing_tree_crimson_wish": "tutorial-806",                                            // 忍冬之树·绯红之愿
        "bullseye_balloons": "tutorial-807",                                                         // 百发百中
        "floral_freefall": "tutorial-808",                                                           // 风中万花
        "ballads_of_breeze-0": "tutorial-809",                                                       // 风物之歌
        "peculiar_mystery": "tutorial-810",                                                          // 深秘奇趣
        "tutorial_811": "tutorial-811",                                                              //
        "windtrace": "tutorial-812",                                                                 // 风行迷踪
        "never_ending_battle": "tutorial-813",                                                       // 无尽骤战
        "main_cannon_make_ready_fire": "tutorial-814",                                               // 「战船？主炮！开火啦！」
        "whirlpool_off_to_starboard_full_speed_ahead": "tutorial-815",                               // 「漩涡？竞速！冲浪啦！」
        "harpastum_bombs_loaded_blow_em_away": "tutorial-816",                                       // 「羽球？爆弹！炸飞啦！」
        "the_mystical_waverider": "tutorial-817",                                                    // 神奇的「浪船」…
        "sea_fog": "tutorial-818",                                                                   // 海上浓雾
        "tutorial_819": "tutorial-819",                                                              //
        "interacting_with_rings": "tutorial-820",                                                    // 「魔环」的交互方法
        "dodo_kings_painted_walls": "tutorial-821",                                                  // 「大魔王的彩绘墙」
        "wind_blessed_harpastum": "tutorial-822",                                                    // 「风佑之羽球」
        "bolt_blitz": "tutorial-823",                                                                // 奔霆腾闪
        "lightning_round": "tutorial-824",                                                           // 疾雷攻逐
        "weaving_lightning": "tutorial-825",                                                         // 电威横织
        "automaton_front": "tutorial-826",                                                           // 机巧阵陔
        "lost_riches_treasure_search-0": "tutorial-827",                                             // 秘宝迷踪·寻宝
        "lost_riches_challenge": "tutorial-828",                                                     // 秘宝迷踪·挑战
        "lost_riches_treasure_search-1": "tutorial-829",                                             // 秘宝迷踪·寻宝
        "lost_riches_secret_trove": "tutorial-830",                                                  // 秘宝迷踪·密藏
        "lunar_realm_special_fishing_training": "tutorial-831",                                      // 月中王国·钓鱼特训
        "hyakunin_ikki": "tutorial-832",                                                             // 百人一揆
        "born_of_the_snow": "tutorial-833",                                                          // 诞于雪中
        "agility_training": "tutorial-834",                                                          // 疾行特训
        "tracker_training": "tutorial-835",                                                          // 觅踪特训
        "combat_training": "tutorial-836",                                                           // 战斗特训
        "fellflower_challenge": "tutorial-837",                                                      // 魔花挑战
        "a_study_in_potions": "tutorial-838",                                                        // 魔药研析
        "flameplume_starflowers_production_challenge": "tutorial-839",                               // 焰羽星花·制作挑战
        "oceanic_defender": "tutorial-842",                                                          // 武卫重溟
        "bokuso_box_i": "tutorial-843",                                                              // 睦疏之匣·其一
        "bokuso_box_ii": "tutorial-844",                                                             // 睦疏之匣·其二
        "three_realms_gateway_offering-0": "tutorial-845",                                           // 三界路飨祭
        "tutorial-bokuso_box": "tutorial-846",                                                       // 睦疏之匣
        "guiding_light": "tutorial-847",                                                             // 引导光路
        "illusory_stairways": "tutorial-848",                                                        // 胧幻登梯
        "the_rite_of_diffusal": "tutorial-849",                                                      // 逐雾之仪
        "illusory_platforms": "tutorial-850",                                                        // 胧幻平台
        "three_realms_gateway_offering-1": "tutorial-851",                                           // 三界路飨祭
        "vibro_crystal_harmonics_methods_and_principles-2": "tutorial-852",                          // 振晶映射的方式与原理
        "the_moon_and_stars_inscribe": "tutorial-853",                                               // 月章星句
        "theater_mechanicus_stage_of_brilliance": "tutorial-854",                                    // 机关棋谭·巧策之局
        "the_floral_courtyard": "tutorial-855",                                                      // 花影瑶庭
        "clash_of_lone_blades": "tutorial-856",                                                      // 孤剑争逐
        "evermotion_mechanical_painting_part_collection": "tutorial-857",                            // 恒动械画·组合零件
        "core_of_the_apparatus": "tutorial-858",                                                     // 炉心机造
        "evermotion_mechanical_painting_combining": "tutorial-859",                                  // 恒动械画·拼接械画
        "tablet_analytics": "tutorial-860",                                                          // 片剂深研
        "reminiscent_regimen_start_matching": "tutorial-861",                                        // 追想练行·联机匹配
        "tutorial_862": "tutorial-862",                                                              //
        "tutorial_863": "tutorial-863",                                                              //
        "tutorial_864": "tutorial-864",                                                              //
        "tutorial_865": "tutorial-865",                                                              //
        "immernachtreich_keep_nachtrabens_regard": "tutorial-866",                                   // 幽夜高城·夜鸦凝视
        "tutorial_867": "tutorial-867",                                                              //
        "tutorial_868": "tutorial-868",                                                              //
        "fayz_trials": "tutorial-869",                                                               // 溢神的论证
        "reminiscent_regimen_convoy": "tutorial-870",                                                // 追想练行·护航
        "reminiscent_regimen_raid": "tutorial-871",                                                  // 追想练行·急袭
        "reminiscent_regimen_descent": "tutorial-872",                                               // 追想练行·垂降
        "reminiscent_regimen": "tutorial-873",                                                       // 追想练行
        "misty_hills_foggy_vales_special_skills": "tutorial-874",                                    // 烟山雾阁·特殊战技
        "the_islands_stirring_strings_melodic_blooms": "tutorial-875",                               // 鸣弦列岛·音律花
        "temple_of_the_star_latitudes_astral_harmonics": "tutorial-876",                             // 星纬殿堂·星象共鸣
        "fecund_blessings-0": "tutorial-877",                                                        // 丰饶的祝愿
        "shop_colors": "tutorial-878",                                                               // 坊店的彩段
        "highwind_trial": "tutorial-879",                                                            // 高风的演试
        "autumn_crisis_expulsion": "tutorial-880",                                                   // 秋野防灾记·驱逐阶段
        "autumn_crisis_capture": "tutorial-881",                                                     // 秋野防灾记·捕获阶段
        "autumn_crisis_uproot": "tutorial-882",                                                      // 秋野防灾记·根除阶段
        "autumn_crisis-0": "tutorial-883",                                                           // 秋野防灾记
        "autumn_crisis-1": "tutorial-884",                                                           // 秋野防灾记
        "autumn_crisis-2": "tutorial-885",                                                           // 秋野防灾记
        "fecund_blessings-1": "tutorial-886",                                                        // 丰饶的祝愿
        "fecund_blessings-2": "tutorial-887",                                                        // 丰饶的祝愿
        "wind_chaser": "tutorial-888",                                                               // 徇察五风
        "windstopper_hub": "tutorial-889",                                                           // 止风枢
        "windproof_terrace": "tutorial-890",                                                         // 避风台
        "windward_terrace": "tutorial-891",                                                          // 迎风台
        "driftwind_platform": "tutorial-892",                                                        // 浮风台
        "windchurner_nexus": "tutorial-893",                                                         // 鼓风枢
        "charity_and_creativity-0": "tutorial-894",                                                  // 义卖与妙想
        "charity_and_creativity-1": "tutorial-895",                                                  // 义卖与妙想
        "charity_and_creativity-2": "tutorial-896",                                                  // 义卖与妙想
        "search_for_future_stars": "tutorial-897",                                                   // 寻找「未来星」
        "outside_the_canvas_inside_the_lens_greenery_chapter": "tutorial-898",                       // 画外旅照·青植之篇
        "tutorial-second_blooming": "tutorial-899",                                                  // 蔷薇再开时
        "meteorite_shard": "tutorial-900",                                                           // 陨星碎屑
        "meteorite_remains": "tutorial-901",                                                         // 陨星残骸
        "fallen_star": "tutorial-902",                                                               // 天降之星
        "tutorial_903": "tutorial-903",                                                              //
        "tutorial_904": "tutorial-904",                                                              //
        "frostborn_miracle": "tutorial-905",                                                         // 霜覆的奇迹之树
        "wishful_drops_tutorial": "tutorial-906",                                                    // 纯水之愿教学
        "places_of_interest_tutorial-0": "tutorial-907",                                             // 调查点教学
        "battlefront_misty_dungeon": "tutorial-909",                                                 // 迷城战线
        "trail_of_delicacies": "tutorial-910",                                                       // 珍肴霞踪
        "cuisine_machine_test_run": "tutorial-911",                                                  // 初试神机
        "misty_dungeon_realm_of_light": "tutorial-912",                                              // 迷城战线·光界篇
        "places_of_interest_tutorial-1": "tutorial-913",                                             // 调查点教学
        "charity_and_creativity-3": "tutorial-914",                                                  // 义卖与妙想
        "charity_and_creativity-4": "tutorial-915",                                                  // 义卖与妙想
        "akitsu_kimodameshi": "tutorial-916",                                                        // 秋津森夜试胆会
        "tutorial_917": "tutorial-917",                                                              //
        "tutorial_918": "tutorial-918",                                                              //
        "tutorial_919": "tutorial-919",                                                              //
        "tutorial_920": "tutorial-920",                                                              //
        "tutorial_921": "tutorial-921",                                                              //
        "tutorial_922": "tutorial-922",                                                              //
        "tutorial_923": "tutorial-923",                                                              //
        "tutorial_924": "tutorial-924",                                                              //
        "tutorial_925": "tutorial-925",                                                              //
        "tutorial_926": "tutorial-926",                                                              //
        "tutorial_927": "tutorial-927",                                                              //
        "tutorial_928": "tutorial-928",                                                              //
        "tutorial_929": "tutorial-929",                                                              //
        "tutorial_930": "tutorial-930",                                                              //
        "tutorial_931": "tutorial-931",                                                              //
        "tutorial_932": "tutorial-932",                                                              //
        "tutorial_933": "tutorial-933",                                                              //
        "tutorial_934": "tutorial-934",                                                              //
        "tutorial_935": "tutorial-935",                                                              //
        "tutorial_936": "tutorial-936",                                                              //
        "almighty_arataki_extraordinary_and_exhilarating_extreme_beetle_brawl": "tutorial-937",      // 荒泷极意堂堂斗虫大试合
        "mallet_the_smasher": "tutorial-938",                                                        // 「裂甲碎石小头槌」
        "triple_strike_gunblade_mage": "tutorial-939",                                               // 「三段击铳剑法师」
        "super_heavy_defensive_formation": "tutorial-940",                                           // 「本阵戍守重步卒」
        "whirling_wrecker_wheel": "tutorial-941",                                                    // 「超威势滚滚飞轮」
        "ironclad_beetle_king": "tutorial-942",                                                      // 「金刚身怒面虫王」
        "normal_editing": "tutorial-943",                                                            // 普通编辑
        "advanced_editing": "tutorial-944",                                                          // 详细编辑
        "lag_calibration": "tutorial-945",                                                           // 延迟校准
        "import_score": "tutorial-946",                                                              // 导入曲谱
        "save_score": "tutorial-947",                                                                // 保存曲谱
        "share_score": "tutorial-948",                                                               // 分享曲谱
        "breezy_snapshots": "tutorial-949",                                                          // 风物留影
        "ballads_of_breeze-1": "tutorial-950",                                                       // 风物之歌
        "add_note": "tutorial-951",                                                                  // 添加音符
        "timing-1": "tutorial-952",                                                                  // 时间轴
        "rhythm_line-1": "tutorial-953",                                                             // 节奏线
        "edit_and_trial-1": "tutorial-954",                                                          // 编辑试玩
        "floral_pursuit-0": "tutorial-955",                                                          // 万风逐花
        "mimetic_replication": "tutorial-956",                                                       // 「仿生摹行」
        "shroomboar_lag_calibration": "tutorial-957",                                                // 「仿生摹行·蕈猪」·校准延迟
        "weasel_lag_calibration": "tutorial-958",                                                    // 「仿生摹行·鼬类」·校准延迟
        "fish_lag_calibration": "tutorial-959",                                                      // 「仿生摹行·鱼类」·校准延迟
        "in_truths_steps": "tutorial-960",                                                           // 「追溯求真」
        "antiquity_hunt": "tutorial-961",                                                            // 「究古考察」
        "gathering_of_stars": "tutorial-962",                                                        // 「明星聚画」
        "project_connectivity": "tutorial-963",                                                      // 「通路计划」
        "concocted_reaction": "tutorial-964",                                                        // 「药剂应对法」
        "floral_pursuit-1": "tutorial-965",                                                          // 万风逐花
        "floral_pursuit-2": "tutorial-966",                                                          // 万风逐花
        "floral_pursuit-3": "tutorial-967",                                                          // 万风逐花
        "mimetic_replication_shroomboar": "tutorial-968",                                            // 「仿生摹行·蕈猪」
        "mimetic_replication_weasel": "tutorial-969",                                                // 「仿生摹行·鼬类」
        "mimetic_replication_fish": "tutorial-970",                                                  // 「仿生摹行·鱼类」
        "a_tour_of_wonders": "tutorial-971",                                                         // 诸景巡礼
        "zero_hour_invokation": "tutorial-972",                                                      // 零时召唤
        "evermotion_mechanical_painting_invoker": "tutorial-973",                                    // 恒动械画·七圣之篇
        "heart_of_the_dice": "tutorial-974",                                                         // 妙骰战法
        "claw_convoy": "tutorial-975",                                                               // 伴爪同行
        "fayz_trials_hypothesis": "tutorial-976",                                                    // 溢神的猜想
        "radiant_harvest": "tutorial-977",                                                           // 集光撷彩
        "arataki_blazing_armor_beetle_battle_boot_camp": "tutorial-978",                             // 荒泷甲光烈烈斗虫大修行
        "every_move_has_its_trick": "tutorial-979",                                                  // 「招招式式有门道」
        "critters_and_crawlies": "tutorial-980",                                                     // 「猫猫狗狗虫虫」
        "absolute_dominance": "tutorial-981",                                                        // 「绝对性能优势」
        "ironclad_beetle_king_back_in_action": "tutorial-982",                                       // 总算痊愈的「金刚身怒面虫王」
        "bloom_pruner": "tutorial-983",                                                              // 「花羽叶月神机」
        "into_the_frame": "tutorial-984",                                                            // 「巧像入帧」
        "xtreme_drive": "tutorial-985",                                                              // 「极限驱策法」
        "countering_electro_bullet_attacks": "tutorial-986",                                         // 应对雷弹攻击
        "countering_jetstream_attacks": "tutorial-987",                                              // 应对喷流攻击
        "filming_theme_directed_by_furina": "tutorial-988",                                          // 芙宁娜导演的摄影题
        "decorating_the_fluffy_feline_home": "tutorial-989",                                         // 布置软绵绵喵屋
        "playing_with_the_cats": "tutorial-990",                                                     // 与猫猫一起玩耍
        "feline_fortress_furrdyssey": "tutorial-991",                                                // 茸茸城堡大喵险
        "flows_true_form_children_of_echoes": "tutorial-992",                                        // 奔流真形·回声之子
        "flows_true_form_scions_of_the_canopy": "tutorial-993",                                      // 奔流真形·悬木人
        "flows_true_form_people_of_the_springs": "tutorial-994",                                     // 奔流真形·流泉之众
        "blightkristall_fissures": "tutorial-2857",                                                  // 灾厄水晶上的裂口…
        "rapid_fire_autocannon_force_field_shield": "tutorial-2858",                                 // 力场防盾型速射机炮
        "cannon_overheating": "tutorial-2859",                                                       // 机炮的过载…
        "objects_illuminated_by_luminous_light": "tutorial-2860",                                    // 荧光映照之物
        "light_focusing_pedestal": "tutorial-2861",                                                  // 聚光台座
        "refraction_mechanisms": "tutorial-2862",                                                    // 折光机关
        "kristallfly": "tutorial-2863",                                                              // 晶萤
        "dim_crystal_flora": "tutorial-2864",                                                        // 黯淡的析晶植被
        "hanging_lamp_crystals": "tutorial-2865",                                                    // 悬挂的灯晶…
        "prime_ice_construct_luminous_lamp_crystal": "tutorial-2866",                                // 臻冰造物·荧光灯晶
        "prime_ice_construct_pickaxe": "tutorial-2867",                                              // 臻冰造物·矿镐
        "starlight_prism_and_prime_ice_pickaxe": "tutorial-2868",                                    // 星辉棱晶与臻冰矿镐
        "using_the_cutter_storing_materials": "tutorial-2869",                                       // 切割机的使用：材料入库
        "ways_to_rescue_the_trapped_miners": "tutorial-2870",                                        // 解救被困矿工的办法…
        "the_caverns_crystal_walls_and_reflection": "tutorial-2885",                                 // 洞窟的晶壁与反射
        "set_lock_plan_minor_affix_settings": "tutorial-2887",                                       // 套装锁定方案·追加属性设置
        "cut_and_cut_again": "tutorial-2908",                                                        // 切割、还是切割！
        "the_sealed_gate": "tutorial-2909",                                                          // 被封锁的大门…
        "light_channeling_pathways": "tutorial-2910",                                                // 递光的通路
        "the_shotguns_shield": "tutorial-2911",                                                      // 霰弹枪的防盾
        "smashing_blocks": "tutorial-2918",                                                          // 粉碎方块
        "block_traits": "tutorial-2919",                                                             // 方块的特性
        "diggytrons_motivation": "tutorial-2920",                                                    // 「挖挖机关」的「干劲」
        "cave_in_warning": "tutorial-2921",                                                          // 塌方预警
        "el_capoctus_joquiratto_and_speedy_wanderer": "tutorial-2922",                               // 「乔克力老大」和「疾速游者」
        "light_revealed_chests": "tutorial-2925",                                                    // 光映的宝箱
        "blightkristall_growth_sites": "tutorial-2926",                                              // 灾厄晶矿生长点…
        "using_the_cutter_placing_and_building": "tutorial-2927",                                    // 切割机的使用：放置与搭建
        "codebreaking": "tutorial-2928",                                                             // 暗码破译
        "securing_air_supremacy": "tutorial-2931",                                                   // 攻固空权
        "the_grand_defense": "tutorial-2932",                                                        // 全域镇卫
        "change_outfit": "tutorial-2933",                                                            // 替换装扮
        "frames_of_fierce_splendor": "tutorial-2937",                                                // 厉影定格录
        "emergency_rescue": "tutorial-2940",                                                         // 急刻进救
        "stress_block_smashing_project": "tutorial-2961",                                            // 压力方块粉碎计划
        "tactical_sweep": "tutorial-2963",                                                           // 定策巡剿
        "maryyushkas_antykvariat": "tutorial-2964",                                                  // 玛柳什卡珍宝屋
        "nahidas_domain": "tutorial-2971",                                                           // 纳西妲地城
        // 7.2 无标题图示/正文；保留源 ID，注释只用于目录维护。
        "tutorial_2924": "tutorial-2924",                                                            // 晶矿图示
        "tutorial_2929": "tutorial-2929",                                                            // 覆于尘与雪 · 线索图示之一
        "tutorial_2930": "tutorial-2930",                                                            // 覆于尘与雪 · 线索图示之二
        "tutorial_2934": "tutorial-2934",                                                            // 监测装置的能量与激活
        "tutorial_2936": "tutorial-2936",                                                            // 覆于尘与雪 · 任务图示
        "tutorial_2965": "tutorial-2965",                                                            // 雷电将军适应原始雷元素力
        "tutorial_2966": "tutorial-2966",                                                            // 雷电影释放原始雷元素力
        "tutorial_2968": "tutorial-2968",                                                            // 游隙灵道的三页说明
        // "tutorial_2640": "tutorial-2640",                                                          // 仅简中测试文案：蓄力霰弹枪
        // "tutorial_2884": "tutorial-2884",                                                          // 仅简中测试文案：翻越掩体
        // "tutorial_2912": "tutorial-2912",                                                          // 仅简中测试文案：可破坏的罐子
        // "tutorial_2923": "tutorial-2923",                                                          // 三页正文已收录于「压力方块粉碎计划」2961
        // "tutorial_2935": "tutorial-2935",                                                          // 正文已收录于「臻冰造物·矿镐」2867
        // "tutorial_2938": "tutorial-2938",                                                          // 正文已收录于「绝境攻炼」2939
        // "tutorial_2960": "tutorial-2960",                                                          // 两页正文已收录于「压力方块粉碎计划」2961
        // "tutorial_2969": "tutorial-2969",                                                          // 已收录于 2968 第二页
        // "tutorial_2970": "tutorial-2970",                                                          // 已收录于 2968 第三页
        "icebound_reflection": "tutorial-3114",                                                      // 冰结镜映体
        "wavebinder": "tutorial-3115",                                                               // 浪涛锚定者
        "edge_of_survival-0": "tutorial-2939",                                                       // 绝境攻炼
        // #endregion tutorial
    },
    "graeae_message": {
        // #region graeae_message
        // "graeae_message-topic_1001": "graeae_message-1001", // [不导出：无可用话题文本]
        // "graeae_message-topic_1002": "graeae_message-1002", // [不导出：无可用话题文本]
        // "graeae_message-topic_1": "graeae_message-1", // [不导出：无可用话题文本]
        // "graeae_message-topic_2": "graeae_message-2", // [不导出：无可用话题文本]
        "graeae_message-unknown_signal-3": "graeae_message-3", // 未知者通讯
        "graeae_message-unknown_signal-4": "graeae_message-4", // 未知者通讯
        "graeae_message-regarding_the_giant_figure_by_the_sea": "graeae_message-5", // 关于海边出现的巨大身影…
        "graeae_message-about_the_eye_of_graeaes_mission": "graeae_message-6", // 关于「灰眸」的使命…
        "graeae_message-messages_in_the_eye_of_graeae": "graeae_message-7", // 关于「灰眸」讯息…
        "graeae_message-regarding_the_building_entombed_in_ice": "graeae_message-9", // 关于被冰封的建筑…
        "graeae_message-regarding_the_reliefs_and_the_offering_ritual": "graeae_message-10", // 关于浮雕和奉献的仪式…
        "graeae_message-regarding_the_buttons_that_jack_frosts_love": "graeae_message-11", // 关于霜精们喜欢的纽扣…
        "graeae_message-regarding_the_snezhnaya_royal_railway_transport_bureau": "graeae_message-12", // 关于至冬皇家轨道运输局…
        "graeae_message-regarding_the_jack_frosts_homeland-13": "graeae_message-13", // 关于霜精的故乡…
        "graeae_message-regarding_jack_frosts": "graeae_message-14", // 关于霜精…
        "graeae_message-regarding_the_legendary_thiefs_treasure": "graeae_message-15", // 关于「大盗宝藏」…
        "graeae_message-regarding_pavlinas_experiments": "graeae_message-16", // 关于帕芙琳娜的实验…
        "graeae_message-regarding_hvergelmirs_past_status": "graeae_message-17", // 关于过去的「谧源所」…
        "graeae_message-tell_me_about_koshchei": "graeae_message-18", // 关于卡谢伊…
        "graeae_message-tell_me_about_aksinya": "graeae_message-19", // 关于阿克西妮娅…
        "graeae_message-about_the_firearms": "graeae_message-20", // 关于「枪械」…
        "graeae_message-regarding_the_snegurochka_and_their_princess": "graeae_message-21", // 关于雪孃与雪孃王公…
        "graeae_message-house_of_hesperides_map": "graeae_message-22", // 「赫斯珀利德斯之馆地图」
        "graeae_message-regarding_trains": "graeae_message-23", // 关于列车…
        "graeae_message-regarding_fluctuations_when_prime_ice_constructs_are_made": "graeae_message-24", // 关于臻冰造物时的波动…
        "graeae_message-regarding_snezhnayas_temperature_levels": "graeae_message-28", // 关于至冬的寒冷分级…
        "graeae_message-regarding_the_trains_new_functions": "graeae_message-43", // 关于列车的新增功能…
        "graeae_message-regarding_the_jack_frosts_homeland-45": "graeae_message-45", // 关于霜精的故乡…
        "about_the_shadow_realm_at_the_central_hub": "graeae_message-46",            // 关于「大枢纽」的影域…
        "about_novokitezhgrad": "graeae_message-47",                                 // 关于新基捷城…
        "about_the_strange_yellow_crystal": "graeae_message-48",                     // 关于奇怪的黄色晶矿…
        "about_old_kitezhgrad": "graeae_message-49",                                 // 关于旧基捷城…
        "about_the_skeletal_remains_in_the_palace_of_glacial_reflections": "graeae_message-50", // 关于「冰映之镜宫」的骨骸…
        // #endregion graeae_message
    },
    "lunar_arcana": {
        // #region lunar_arcana
        "lunar_arcanum_i_the_magician": "lunar_arcana-1",                    // 月谕圣牌·一·魔法师
        "lunar_arcanum_ii_the_high_priestess": "lunar_arcana-2",             // 月谕圣牌·二·女祭司
        "lunar_arcanum_iii_the_empress": "lunar_arcana-3",                   // 月谕圣牌·三·女皇
        "lunar_arcanum_iv_the_emperor": "lunar_arcana-4",                    // 月谕圣牌·四·皇帝
        "lunar_arcanum_v_the_hierophant": "lunar_arcana-5",                  // 月谕圣牌·五·圣职者
        "lunar_arcanum_vi_the_lovers": "lunar_arcana-6",                     // 月谕圣牌·六·恋人
        "lunar_arcanum_vii_the_chariot": "lunar_arcana-7",                   // 月谕圣牌·七·战车
        "lunar_arcanum_viii_strength": "lunar_arcana-8",                     // 月谕圣牌·八·力量
        "lunar_arcanum_ix_the_hermit": "lunar_arcana-9",                     // 月谕圣牌·九·隐者
        "lunar_arcanum_x_the_wheel_of_fortune": "lunar_arcana-10",           // 月谕圣牌·十·命运之轮
        "lunar_arcanum_xi_justice": "lunar_arcana-11",                       // 月谕圣牌·十一·正义
        "lunar_arcanum_xii_the_hanged_man": "lunar_arcana-12",               // 月谕圣牌·十二·倒吊人
        "lunar_arcanum_xiii_death": "lunar_arcana-13",                       // 月谕圣牌·十三·死神
        "lunar_arcanum_xiv_temperance": "lunar_arcana-14",                   // 月谕圣牌·十四·节制
        "lunar_arcanum_xv_the_devil": "lunar_arcana-15",                     // 月谕圣牌·十五·魔鬼
        "lunar_arcanum_xvi_the_tower": "lunar_arcana-16",                    // 月谕圣牌·十六·塔
        "lunar_arcanum_xvii_the_star": "lunar_arcana-17",                    // 月谕圣牌·十七·星
        "lunar_arcanum_xviii_the_moon": "lunar_arcana-18",                   // 月谕圣牌·十八·月亮
        "lunar_arcanum_xix_the_sun": "lunar_arcana-19",                      // 月谕圣牌·十九·太阳
        "lunar_arcanum_xx_judgment": "lunar_arcana-20",                      // 月谕圣牌·二十·审判
        "lunar_arcanum_xxi_the_world": "lunar_arcana-21",                    // 月谕圣牌·二十一·世界
        "lunar_arcanum_xxii_the_fool": "lunar_arcana-22",                    // 月谕圣牌·二十二·愚者
        // #endregion lunar_arcana
    },
};

export default data;
