/** @type {import('./data').ReadableDirectory} */
// 按源文档历史大致分期，不等同于实际开放日期；导出列表按分期倒序，同期沿用此处顺序。
// 武器与圣遗物故事、书籍图鉴正文不在此目录收录；非图鉴的现场阅读物仍保留。
const data = {
    // #region readables:1.x 1.x 早期（1.4 及以前）
    "incomplete_poem_part_1": "Document 100110",                                 // 诗篇断章（上）
    "incomplete_poem_part_2": "Document 100111",                                 // 诗篇断章（中）
    "incomplete_poem_part_3": "Document 100112",                                 // 诗篇断章（下）

    "treasure_clue_i": "Document 100171",                                        // 宝藏的线索（一）
    "treasure_clue_ii": "Document 100172",                                       // 宝藏的线索（二）
    "treasure_map-0": "Document 100173",                                         // 藏宝图

    "of_mountains_and_seas-0": "Document 100245",                                // 山与海之书
    "of_mountains_and_seas-1": "Document 100617",                                // 山与海之书

    "treasure_map_of_lone_gorge-0": "Document 100392",                           // 孤峡的藏宝图
    "treasure_map_of_lone_gorge-1": "Document 100393",                           // 孤峡的藏宝图
    "treasure_map_of_lone_gorge-2": "Document 100394",                           // 孤峡的藏宝图

    "treasure_map_of_giants_steps-0": "Document 100414",                         // 巨阶的藏宝图
    "treasure_map_of_giants_steps-1": "Document 100415",                         // 巨阶的藏宝图
    "treasure_map_of_giants_steps-2": "Document 100416",                         // 巨阶的藏宝图

    "treasure_map_of_the_vast_blue-0": "Document 100417",                        // 汪洋的藏宝图
    "treasure_map_of_the_vast_blue-1": "Document 100418",                        // 汪洋的藏宝图
    "treasure_map_of_the_vast_blue-2": "Document 100419",                        // 汪洋的藏宝图

    "transcription_from_a_stone_tablet-0": "Document 100460",                    // 从石碑上抄下来的文字
    "transcription_from_a_stone_tablet-1": "Document 100461",                    // 从石碑上抄下来的文字
    "transcription_from_a_stone_tablet-2": "Document 100462",                    // 从石碑上抄下来的文字
    "transcription_from_a_stone_tablet-3": "Document 100463",                    // 从石碑上抄下来的文字
    "transcription_from_a_stone_tablet-4": "Document 100464",                    // 从石碑上抄下来的文字
    "transcription_from_a_ruin-0": "Document 100465",                            // 从遗迹中抄下来的文字
    "transcription_from_a_ruin-1": "Document 100466",                            // 从遗迹中抄下来的文字

    "black_and_white_sketch": "Document 100537",                                 // 黑白的画稿
    "color_sketch": "Document 100538",                                           // 彩色的画稿
    "nameless_sketch": "Document 100539",                                        // 无名的画稿

    "meadow_of_gems-0": "Document 100639",                                       // 珠玑宝矿
    "meadow_of_gems-1": "Document 100715",                                       // 珠玑宝矿

    "ancient_investigation_journal_part_i": "Document 100645",                   // 古老的考察日志·其之一
    "ancient_investigation_journal_part_ii": "Document 100692",                  // 古老的考察日志·其之二
    "ancient_investigation_journal_part_iii": "Document 100693",                 // 古老的考察日志·其之三

    "kamera_picture-0": "Document 100707",                                       // 「留影机」印出的画
    "kamera_picture-1": "Document 100708",                                       // 「留影机」印出的画

    // 其他阅读物
    "along_with_divinity_prologue": "Document 100181",                           // 与神性同行·序言
    "good_hunters_daily_recommendation": "Document 100184",                      // 猎鹿人今日推荐
    "dawn_winery_recruitment_guide": "Document 100185",                          // 晨曦酒庄招募书
    "letter_from_the_abyss_order": "Document 100214",                            // 来自深渊教团的信
    "1000_years_of_loneliness": "Document 100222",                               // 千年孤独
    "gliding_instruction_manual": "Document 100236",                             // 飞行指南
    "letter_to_the_treasure_hoarders": "Document 100242",                        // 给盗宝团的信
    "godwins_letter": "Document 100348",                                         // 古德温的信
    "klees_notebook": "Document 100350",                                         // 可莉的本子
    "draffs_letter": "Document 100352",                                          // 杜拉夫的信
    "saras_letter": "Document 100354",                                           // 莎拉的信
    "quinns_special": "Document 100357",                                         // 昆恩的特调酒
    "margarets_special": "Document 100358",                                      // 玛格丽特的特调酒
    "jacks_special": "Document 100359",                                          // 杰克的特调酒
    "draffs_special": "Document 100360",                                         // 杜拉夫的特调酒
    "first_apprentice_of_guhua": "Document 100387",                              // 《古华派的大师兄》
    "verses_of_equilibrium": "Document 100401",                                  // 玑衡经
    "stone_tablet_compilations_vol_i": "Document 100404",                        // 石书辑录·卷一
    "humor_from_tianheng": "Document 100405",                                    // 天衡绝倒集
    "history_of_kings_and_clans_prologue": "Document 100409",                    // 列王与宗室史·序
    "biography_of_gunnhildr": "Document 100410",                                 // 古恩希尔德小传
    "teyvat_wilderness_survivalists_recipes": "Document 100413",                 // 提瓦特野外救急食谱
    "yakshas_the_guardian_adepti": "Document 100426",                            // 护法仙众夜叉录
    "witness_sigil": "Document 100427",                                          // 降魔印
    "my_treasure": "Document 100431",                                            // 我的宝物
    "letter_from_starsnatcher": "Document 100452",                               // 掇星攫辰天君的信
    "draft_lines_of_hilichurlian_poetry": "Document 100469",                     // 存疑的丘丘人语单句
    "linlings_anthology_of_selected_poetry": "Document 100484",                  // 霖铃精选诗集
    "ragged_notebook-0": "Document 100562",                                      // 残破的笔记
    "knights_of_favonius_handbook_5th_edition": "Document 100564",               // 骑士团指导手册·第五版
    "thick_notebook": "Document 100601",                                         // 厚厚的笔记
    "an_atoz_guide_to_general_goods": "Document 100616",                         // 百货名鉴纵览
    "thankyou_letter": "Document 100703",                                        // 感谢信
    "treasure_map-1": "Document 100711",                                         // 藏宝图
    "strange_note": "Document 100712",                                           // 奇怪的纸条
    "lost_adventure_notebook": "Document 100740",                                // 遗落的冒险家笔记
    "watch_out": "Document 100763",                                              // 「小心！」
    "notes_of_some_kind": "Document 100767",                                     // 似乎是笔记？
    "wings_of_first_flight": "Document 140001",                                  // 初始之翼
    "wings_of_companionship": "Document 140002",                                 // 守候之翼
    "wings_of_descension": "Document 140003",                                    // 降临之翼
    "wings_of_azure_wind": "Document 140004",                                    // 苍天清风之翼
    "wings_of_golden_flight": "Document 140005",                                 // 金琮天行之翼
    "wings_of_concealing_snow": "Document 140006",                               // 雪隐之翼
    "wings_of_feasting": "Document 140007",                                      // 飨宴之翼
    // #endregion readables:1.x

    // #region readables:1.5 1.5 前后

    "handy_handbook_of_hilichurlian": "Document 100788",                         // 丘丘语速查手册
    // #endregion readables:1.5

    // #region readables:1.6 1.6 前后
    "minacious_isle_mural": "Document 100841",                                   // 「危危岛」的壁画
    "broken_isle_mural": "Document 100842",                                      // 「破破岛」的壁画
    "nameless_island_mural": "Document 100843",                                  // 无名岛屿的壁画
    "twinning_isle_mural": "Document 100844",                                    // 「双双岛」的壁画
    "nameless_islet_mural": "Document 100851",                                   // 无名小岛的壁画

    // 其他阅读物
    "slightly_damaged_wooden_plank": "Document 100832",                          // 有些残破的木板
    "somewhat_rotten_wooden_plank": "Document 100833",                           // 略有腐坏的木板
    "illegible_notes": "Document 100845",                                        // 笔迹已经模糊的笔记
    "summertime_sparkle": "Document 340000",                                     // 闪耀协奏
    "sea_breeze_dandelion": "Document 340001",                                   // 海风之梦
    // #endregion readables:1.6

    // #region readables:2.0 2.0 前后
    "fortune_slip-0": "Document 100798",                                         // 「御神签」
    "fortune_slip-1": "Document 100799",                                         // 「御神签」
    "fortune_slip-2": "Document 100800",                                         // 「御神签」
    "fortune_slip-3": "Document 100801",                                         // 「御神签」
    "fortune_slip-4": "Document 100802",                                         // 「御神签」
    "fortune_slip-5": "Document 100803",                                         // 「御神签」
    "fortune_slip-6": "Document 100804",                                         // 「御神签」
    "fortune_slip-7": "Document 100805",                                         // 「御神签」
    "fortune_slip-8": "Document 100806",                                         // 「御神签」
    "fortune_slip-9": "Document 100868",                                         // 「御神签」
    "fortune_slip-10": "Document 100869",                                        // 「御神签」
    "fortune_slip-11": "Document 100870",                                        // 「御神签」
    "fortune_slip-12": "Document 100871",                                        // 「御神签」
    "fortune_slip-13": "Document 100872",                                        // 「御神签」
    "fortune_slip-14": "Document 100873",                                        // 「御神签」
    "fortune_slip-15": "Document 100874",                                        // 「御神签」

    "strange_fortune_slip-0": "Document 100807",                                 // 诡谲的「御神签」
    "strange_fortune_slip-1": "Document 100808",                                 // 诡谲的「御神签」
    "strange_fortune_slip-2": "Document 100809",                                 // 诡谲的「御神签」
    "strange_fortune_slip-3": "Document 100810",                                 // 诡谲的「御神签」

    "pharmacists_notebook_i": "Document 100971",                                 // 药师的笔记本·一
    "pharmacists_notebook_ii": "Document 100972",                                // 药师的笔记本·二
    "pharmacists_notebook_iii": "Document 100973",                               // 药师的笔记本·三

    // 其他阅读物
    "yellowed_letter": "Document 100891",                                        // 泛黄的信件
    "the_seventh_samurai_script": "Document 100905",                             // 《第七个武士》台本
    "a_note_left_by_someone": "Document 100907",                                 // 某人留下的纸条
    "lightlyperfumed_letter": "Document 100916",                                 // 略带香味的书信
    "family_letter": "Document 100969",                                          // 一封家信
    "tattered_letter": "Document 100970",                                        // 残破的信笺
    "unsealed_letter": "Document 100974",                                        // 开封的信笺
    "inaba_tousaburou_kyuuzous_final_words": "Document 100975",                  // 稻叶藤三郎久藏 绝笔
    "kamuijima_cannon_map": "Document 100978",                                   // 「神居岛崩炮」位置图
    "incomplete_notes": "Document 100986",                                       // 残缺的笔记
    "tattered_paper": "Document 100987",                                         // 破烂的纸条
    "sangonomiya_chronicles": "Document 101528",                                 // 珊瑚宫记
    "sacred_sakura_cleansing_summary": "Document 101537",                        // 神樱大祓要略
    "wings_of_the_stormstrider": "Document 140008",                              // 雷腾云奔之翼
    // #endregion readables:2.0

    // #region readables:2.1 2.1 前后
    "picture_commemorating_seirai_island": "Document 100988",                    // 「清籁岛」的记录画片
    "picture_commemorating_seirai_island_ii": "Document 100989",                 // 「清籁岛」的记录画片·之二
    "picture_commemorating_seirai_island_iii": "Document 100990",                // 「清籁岛」的记录画片·之三
    "picture_commemorating_seirai_island_iv": "Document 100991",                 // 「清籁岛」的记录画片·之四

    // 其他阅读物
    "rinzous_letter": "Document 100899",                                         // 林藏的信
    "secret_notes": "Document 100979",                                           // 秘密笔记
    "fujiwara_toshikos_treasure_map": "Document 100992",                         // 藤原俊子的「宝图」
    "official_tenryou_commission_document": "Document 101543",                   // 天领奉行上奏公文
    "drifting_bottle_with_letter": "Document 101559",                            // 装有信件的漂流瓶
    "onibudou": "Document 101560",                                               // 鬼武道
    "wings_of_shimmering_galaxy": "Document 140009",                             // 星汉灿烂之翼
    // #endregion readables:2.1

    // #region readables:2.2 2.2 前后
    "a_treasure_map_left_for_shitoki": "Document 101580",                        // 留给岻伽的「藏宝图」
    "a_preliminary_study_of_sangonomiya_folk_belief": "Document 101596",         // 珊瑚宫民间信仰初勘
    "the_life_of_mouun_the_shrine_maiden": "Document 101597",                    // 巫女曚云小传
    "debates_on_the_viceroy_of_the_east": "Document 101598",                     // 「东王」史辩
    // #endregion readables:2.2

    // #region readables:2.3 2.3 前后
    "the_serpent_and_drakes_of_tokoyokoku-0": "Document 100929",                 // 常世国龙蛇传
    "scrawled_treasure_map": "Document 101590",                                  // 十分潦草的藏宝图
    "mysterious_flyer": "Document 101606",                                       // 谜之传单
    "neatlywritten_note-0": "Document 101616",                                   // 字迹工整的信
    // #endregion readables:2.3

    // #region readables:2.4 2.4 前后
    "rigorous_schedule": "Document 101607",                                      // 严谨的日程安排表
    "simple_schedule": "Document 101608",                                        // 简要的日程安排表
    "records_of_a_changing_village": "Document 101613",                          // 村庄变迁记录
    "ragged_notebook-1": "Document 101614",                                      // 残破的笔记
    "mountainous_miscellany": "Document 101615",                                 // 山石杂谈
    "a_note_someone_stuffed_you": "Document 101660",                             // 被人塞在身上的纸片
    "special_fortune_slip": "Document 101664",                                   // 特别的「御神签」
    "beautifullywritten_note": "Document 101670",                                // 字迹娟秀的留信
    "lyudochkas_letter": "Document 101672",                                      // 柳达希卡的信
    "fatui_code_sheet": "Document 101674",                                       // 「愚人众暗语表」
    "lyudochkas_fortune_slip": "Document 101679",                                // 柳达希卡的签文
    "orchids_evening_gown": "Document 340002",                                   // 纱中幽兰
    "opulent_splendor": "Document 340003",                                       // 霓裾翩跹
    // #endregion readables:2.4

    // #region readables:2.5 2.5 前后
    "draft_manuscript_of_hyakunin_ikki_the_greatest_battle": "Document 100246",  // 《百人一揆～最强武斗大会篇～》样稿
    "tsumis_map": "Document 101706",                                             // 阿祇的地图
    "gunnhildrs_legacy": "Document 340006",                                      // 古恩希尔德的传承
    "100_outrider": "Document 340007",                                           // 100%侦察骑士
    "pact_of_stars_and_moon": "Document 340008",                                 // 星与月之约
    "to_the_churchs_free_spirit": "Document 340009",                             // 致教会自由人
    // #endregion readables:2.5

    // #region readables:2.6 2.6 前后
    "the_five_kasens_splendor_suikou": "Document 101727",                        // 《五歌仙容彩·翠光篇》
    "the_five_kasens_splendor_aoi_no_okina": "Document 101728",                  // 《五歌仙容彩·葵之翁篇》
    "the_five_kasens_splendor_akahito": "Document 101729",                       // 《五歌仙容彩·赤人篇》
    "the_five_kasens_splendor_sumizome-0": "Document 101730",                    // 《五歌仙容彩·墨染篇》
    "the_five_kasens_splendor_sumizome-1": "Document 101731",                    // 《五歌仙容彩·墨染篇》

    "lets_go_dodoco-0": "Document 101769",                                       // 出发吧！嘟嘟可
    "lets_go_dodoco-1": "Document 101797",                                       // 出发吧！嘟嘟可

    "mysterious_letter-0": "Document 101783",                                    // 神秘的信笺
    "mysterious_letter-1": "Document 101784",                                    // 神秘的信笺
    "mysterious_letter-2": "Document 101785",                                    // 神秘的信笺
    "mysterious_letter-3": "Document 101786",                                    // 神秘的信笺
    "mysterious_letter-4": "Document 101787",                                    // 神秘的信笺
    "mysterious_letter-5": "Document 101788",                                    // 神秘的信笺
    "mysterious_letter-6": "Document 101789",                                    // 神秘的信笺
    "mysterious_letter-7": "Document 101790",                                    // 神秘的信笺
    "mysterious_letter-8": "Document 101791",                                    // 神秘的信笺
    "mysterious_letter-9": "Document 101792",                                    // 神秘的信笺
    "mysterious_letter-10": "Document 101793",                                   // 神秘的信笺
    "mysterious_letter-11": "Document 101794",                                   // 神秘的信笺

    // 其他阅读物
    "treasure_hoarders_treasure_map": "Document 101621",                         // 盗宝团的藏宝图
    "bedrock_key_location_diagram": "Document 101666",                           // 「磐键」位置示意图
    "yanbos_note": "Document 101711",                                            // 彦博的字条
    "nikolays_letter": "Document 101712",                                        // 尼古拉的信
    "zhiqiongs_letter": "Document 101724",                                       // 志琼的信
    "arrival_schedule": "Document 101725",                                       // 到港时刻表
    "five_kasen_summary": "Document 101726",                                     // 五歌仙资料汇总
    "ancient_forging_blueprint": "Document 101732",                              // 古老的锻造图谱
    "kaedehara_yoshinoris_letter": "Document 101733",                            // 枫原义庆的信
    "shogun_almighty_reborn_as_raiden_with_unlimited_power": "Document 101767",  // 转生成雷电将军，然后天下无敌
    "pretty_please_kitsune_guuji": "Document 101768",                            // 拜托了我的狐仙宫司
    // #endregion readables:2.6

    // #region readables:2.7 2.7 前后
    "some_persons_notes-0": "Document 101862",                                   // 似乎是什么人手写的笔记…
    "some_persons_notes-1": "Document 101863",                                   // 似乎是什么人手写的笔记…
    "some_persons_notes-2": "Document 101864",                                   // 似乎是什么人手写的笔记…
    "some_persons_notes-3": "Document 101865",                                   // 似乎是什么人手写的笔记…
    "some_persons_notes-4": "Document 101894",                                   // 似乎是什么人手写的笔记…

    // 其他阅读物
    "the_almighty_arataki_great_and_glorious_drumalong_festival": "Document 101716", // 荒泷盛世豪鼓大祭典！
    "worksite_records": "Document 101717",                                       // 工地记录
    // #endregion readables:2.7

    // #region readables:2.8 2.8 前后
    "old_notes-0": "Document 101721",                                            // 陈旧的笔记
    "old_notes-3": "Document 101735",                                            // 陈旧的笔记
    "old_notes-1": "Document 101722",                                            // 陈旧的笔记
    "old_notes-4": "Document 101736",                                            // 陈旧的笔记
    "old_notes-2": "Document 101723",                                            // 陈旧的笔记
    "old_notes-5": "Document 101737",                                            // 陈旧的笔记

    "mushounin_script-0": "Document 101765",                                     // 《无生忍》台本
    "mushounin_script-1": "Document 101780",                                     // 《无生忍》台本
    "mushounin_script-2": "Document 101781",                                     // 《无生忍》台本

    "akos_treasure_location_1": "Document 101770",                               // 赤穗秘宝所藏·其一
    "akos_treasure_location_2": "Document 101771",                               // 赤穗秘宝所藏·其二
    "akos_treasure_location_3": "Document 101772",                               // 赤穗秘宝所藏·其三
    "akos_treasure_location_4": "Document 101773",                               // 赤穗秘宝所藏·其四

    "route_log_i": "Document 101799",                                            // 循路留书·其一
    "route_log_ii": "Document 101800",                                           // 循路留书·其二

    // 其他阅读物
    "a_complete_chart_of_akos_treasure": "Document 101760",                      // 秘宝所藏之海图·全
    "outlander_brigade_when_the_wind_of_death_blew_towards_the_blond_samurai_script": "Document 101764", // 《异邦人喧哗旅：吹向金发武士的死亡之风》台本
    "sea_route_log": "Document 101798",                                          // 航路留书
    "elegantlywritten_note": "Document 101838",                                  // 一份字迹优美的笔记
    "a_letter": "Document 101839",                                               // 一封信
    "a_note": "Document 101866",                                                 // 一张纸条
    "forensic_office_research_log_excerpt": "Document 101893",                   // 法医室的研究日志内页
    "old_yellowed_notes": "Document 101899",                                     // 老旧发黄的笔记
    "mysterious_letter-12": "Document 101900",                                   // 神秘来信
    "a_seemingly_waterproof_note": "Document 101901",                            // 一份似乎能防水的笔记
    "reddyed_fabric": "Document 101943",                                         // 染红的布料
    "silver_pocket_watch": "Document 101945",                                    // 镀银怀表
    "persikovs_manuscript": "Document 101964",                                   // 佩尔西科夫的手稿
    "twilight_theater_heads_notes": "Document 101993",                           // 暮夜剧团团长的手稿
    "red_dead_of_night": "Document 340004",                                      // 殷红终夜
    "ein_immernachtstraum": "Document 340005",                                   // 极夜真梦
    // #endregion readables:2.8

    // #region readables:3.0 3.0 前后
    "strange_parchment": "Document 120009",                                      // 诡异的羊皮卷
    "unsealed_parchment": "Document 120032",                                     // 启封的羊皮卷
    "guiding_parchment": "Document 120033",                                      // 引路的羊皮卷
    "whispering_parchment": "Document 120034",                                   // 低语的羊皮卷
    "mysterious_parchment": "Document 120035",                                   // 神秘的羊皮卷

    // 其他阅读物
    "emergency_adjustment_plan": "Document 101833",                              // 「紧急调整计划图」
    "informant_code_chart": "Document 101934",                                   // 线人暗号表
    "treasure_map_in_a_box": "Document 101967",                                  // 箱底的藏宝图
    "unsigned_note": "Document 101995",                                          // 没有署名的纸条
    "ragged_records-0": "Document 101996",                                       // 残破的记录
    "employers_orders": "Document 101999",                                       // 雇主的命令
    "a_song_from_somewhere": "Document 120017",                                  // 来自何处的歌
    "the_shepherd_and_the_magic_bottle": "Document 120018",                      // 牧童与魔瓶的故事
    "the_lay_of_alahmar": "Document 120021",                                     // 阿赫玛尔的故事
    "an_ode_to_soullight": "Document 120028",                                    // 灵光颂
    "ancient_work_log": "Document 120036",                                       // 古老的工作日志
    "akademiya_investigation_teams_interim_report": "Document 120037",           // 教令院考察队临时报告
    "zandiks_note-0": "Document 120038",                                         // 赞迪克的笔记
    "sohrehs_note": "Document 120039",                                           // 索赫蕾的笔记
    "sumeru_investigation_teams_note": "Document 120040",                        // 须弥考察队的笔记
    "dissection_records": "Document 120041",                                     // 解剖记录
    "ragged_attendance_record": "Document 120042",                               // 残破的出勤记录
    "an_elegantlywritten_note": "Document 120059",                               // 字迹优雅的笔记本
    "wings_of_the_forest": "Document 140010",                                    // 森郁花繁之翼
    // #endregion readables:3.0

    // #region readables:3.1 3.1 前后
    "transparent_ruins_record_i": "Document 101988",                             // 透明遗迹的记录·其一
    "transparent_ruins_record_ii": "Document 120029",                            // 透明遗迹的记录·其二
    "transparent_ruins_record_iii": "Document 120030",                           // 透明遗迹的记录·其三
    "record_of_lambdevourer_rock": "Document 101989",                            // 吞羊岩的记录
    "record_of_the_tomb_of_carouses": "Document 101990",                         // 饱饮之陵的记录
    "record_of_aarus_shut": "Document 101992",                                   // 阿如的倒影的记录

    "samails_missive-0": "Document 120080",                                      // 萨梅尔的留言
    "samails_missive-1": "Document 120081",                                      // 萨梅尔的留言

    "vaguelyreadable_inscription-0": "Document 120128",                          // 依稀可以辨认的铭文
    "vaguelyreadable_inscription-1": "Document 120129",                          // 依稀可以辨认的铭文
    "vaguelyreadable_inscription-2": "Document 120130",                          // 依稀可以辨认的铭文
    "vaguelyreadable_inscription-3": "Document 120131",                          // 依稀可以辨认的铭文
    "vaguelyreadable_inscription-4": "Document 120132",                          // 依稀可以辨认的铭文
    "vaguelyreadable_inscription-5": "Document 120133",                          // 依稀可以辨认的铭文
    "vaguelyreadable_inscription-6": "Document 120134",                          // 依稀可以辨认的铭文
    "vaguelyreadable_inscription-7": "Document 120135",                          // 依稀可以辨认的铭文
    "vaguelyreadable_inscription-8": "Document 120136",                          // 依稀可以辨认的铭文
    "vaguelyreadable_inscription-9": "Document 120137",                          // 依稀可以辨认的铭文

    // 其他阅读物
    "soheils_old_notes": "Document 101991",                                      // 索赫尔的考古笔记
    "medical_records": "Document 120047",                                        // 病历记录
    "diagnostic_report": "Document 120048",                                      // 诊断报告
    "ancient_map": "Document 120114",                                            // 古旧地图
    "sealed_materials_the_court_of_desolation": "Document 120116",               // 封藏资料「归寂之庭」
    "incomplete_medical_records": "Document 120138",                             // 残缺的诊疗记录
    "zandiks_note-1": "Document 120139",                                         // 赞迪克的笔记
    "someones_diary-0": "Document 120140",                                       // 不知何人的日记
    "ragged_records-1": "Document 120141",                                       // 残破的记录
    // #endregion readables:3.1

    // #region readables:3.2 3.2 前后
    "haniyyahs_notes_first_part": "Document 120153",                             // 海妮耶的笔记 第一段
    "haniyyahs_notes_second_part": "Document 120154",                            // 海妮耶的笔记 第二段
    "haniyyahs_notes": "Document 120159",                                        // 海妮耶的笔记

    // 其他阅读物
    "event_notice": "Document 120152",                                           // 活动公告
    "cynos_missive": "Document 120156",                                          // 赛诺的来信
    "mysterious_fatui_letter": "Document 120161",                                // 神秘的愚人众信件
    "derived_contents": "Document 120180",                                       // 解读出的内容
    "xudongs_letter": "Document 120181",                                         // 旭东的信
    // #endregion readables:3.2

    // #region readables:3.3 3.3 前后
    "a_brief_analysis_of_possible_events_of_historical_importance_in_the_tatarasuna_area-0": "Document 120163", // 《有关稻妻踏鞴砂地区可能存在的重大历史事件简析》
    "a_brief_analysis_of_possible_events_of_historical_importance_in_the_tatarasuna_area-1": "Document 120165", // 《有关稻妻踏鞴砂地区可能存在的重大历史事件简析》

    "the_isle_of_darkling_clouds-0": "Document 120164",                          // 《黯云之岛》
    "the_isle_of_darkling_clouds-1": "Document 120166",                          // 《黯云之岛》
    // #endregion readables:3.3

    // #region readables:3.4 3.4 前后
    "pathfinders_log_i": "Document 120145",                                      // 远途勘探者留书·其一
    "pathfinders_log_ii": "Document 120146",                                     // 远途勘探者留书·其二
    "pathfinders_log_iii": "Document 120147",                                    // 远途勘探者留书·其三
    "pathfinders_log_iv": "Document 120148",                                     // 远途勘探者留书·其四
    "pathfinders_log_v": "Document 120149",                                      // 远途勘探者留书·其五
    "pathfinders_log_vi": "Document 120150",                                     // 远途勘探者留书·其六

    "records_of_gurabad_part_i": "Document 120182",                              // 居尔城记事·其一
    "records_of_gurabad_part_ii": "Document 120183",                             // 居尔城记事·其二
    "records_of_gurabad_part_iii": "Document 120184",                            // 居尔城记事·其三
    "records_of_gurabad_part_iv": "Document 120185",                             // 居尔城记事·其四
    "records_of_gurabad_part_v": "Document 120186",                              // 居尔城记事·其五

    "records_of_mt_damavand_part_i": "Document 120188",                          // 达马山记事·其一
    "records_of_mt_damavand_part_ii": "Document 120189",                         // 达马山记事·其二
    "records_of_mt_damavand_part_iii": "Document 120190",                        // 达马山记事·其三

    "dogma_of_the_brass_mask_part_i": "Document 120191",                         // 「黄铜面具」的教导·其一
    "dogma_of_the_brass_mask_part_ii": "Document 120192",                        // 「黄铜面具」的教导·其二
    "dogma_of_the_brass_mask_part_iii": "Document 120193",                       // 「黄铜面具」的教导·其三

    "records_of_the_ancient_oases_part_i": "Document 120194",                    // 古绿洲记事·其一
    "records_of_the_ancient_oases_part_ii": "Document 120195",                   // 古绿洲记事·其二
    "records_of_the_ancient_oases_part_iii": "Document 120196",                  // 古绿洲记事·其三
    "records_of_the_ancient_oases_part_iv": "Document 120197",                   // 古绿洲记事·其四
    "records_of_the_ancient_oases_part_v": "Document 120198",                    // 古绿洲记事·其五
    "records_of_the_ancient_oases_part_vi": "Document 120199",                   // 古绿洲记事·其六
    "records_of_the_ancient_oases_part_vii": "Document 120237",                  // 古绿洲记事·其七
    "records_of_the_ancient_oases_part_viii": "Document 120238",                 // 古绿洲记事·其八
    "records_of_the_ancient_oases_part_ix": "Document 120239",                   // 古绿洲记事·其九
    "records_of_the_ancient_oases_part_x": "Document 120240",                    // 古绿洲记事·其十

    "kapitanporuchik_zoya_snezhevnas_report_i": "Document 120204",               // 佐娅·雪奈茨芙娜大尉的行动报告·其一
    "kapitanporuchik_zoya_snezhevnas_report_ii": "Document 120205",              // 佐娅·雪奈茨芙娜大尉的行动报告·其二
    "kapitanporuchik_zoya_snezhevnas_report_iii": "Document 120206",             // 佐娅·雪奈茨芙娜大尉的行动报告·其三

    "damaged_records_i": "Document 120207",                                      // 残损的记录·其一
    "damaged_records_ii": "Document 120208",                                     // 残损的记录·其二

    "akademiya_emblemmarked_contract-0": "Document 120213",                      // 印有教令院徽记的约契
    "akademiya_emblemmarked_contract-1": "Document 120242",                      // 印有教令院徽记的约契
    "akademiya_emblemmarked_contract-2": "Document 120243",                      // 印有教令院徽记的约契

    "vaguelyreadable_inscription-10": "Document 120226",                         // 依稀可以辨认的铭文
    "vaguelyreadable_inscription-11": "Document 120227",                         // 依稀可以辨认的铭文
    "vaguelyreadable_inscription-12": "Document 120228",                         // 依稀可以辨认的铭文
    "vaguelyreadable_inscription-13": "Document 120229",                         // 依稀可以辨认的铭文
    "vaguelyreadable_inscription-14": "Document 120230",                         // 依稀可以辨认的铭文
    "vaguelyreadable_inscription-15": "Document 120231",                         // 依稀可以辨认的铭文
    "vaguelyreadable_inscription-16": "Document 120232",                         // 依稀可以辨认的铭文
    "vaguelyreadable_inscription-17": "Document 120233",                         // 依稀可以辨认的铭文

    // 其他阅读物
    "internal_withdrawal_document": "Document 120142",                           // 内部撤离行动公文
    "preliminary_test_on_experimental_subject": "Document 120143",               // 关于实验用个体的初步检测
    "transfer_notification": "Document 120144",                                  // 转移通知文件
    "note_regarding_an_exchange_of_goods": "Document 120151",                    // 关于货物交易的回函
    "damaged_stone_slate": "Document 120187",                                    // 破损的石板
    "conscription_slate": "Document 120200",                                     // 征发令石板
    "tanit_emblemmarked_records": "Document 120209",                             // 印有塔尼特徽记的记录
    "fatui_letter": "Document 120210",                                           // 愚人众信件
    "an_abandoned_letter": "Document 120211",                                    // 一封遗留的书信
    "zandiks_note-2": "Document 120212",                                         // 赞迪克的笔记
    "restored_blueprints_of_a_mechanical_behemoths_power_system": "Document 120214", // 巨大机械的能源系统复原图
    "secret_letter_to_aderfi": "Document 120215",                                // 给阿德菲的密信
    "neat_note": "Document 120218",                                              // 整洁的字条
    "jehts_letter": "Document 120219",                                           // 婕德的信
    "ufairahs_notes": "Document 120220",                                         // 优菲的笔记
    "crumpled_namelist": "Document 120235",                                      // 被揉皱的名单
    "warehouse_inventory_records": "Document 120236",                            // 仓库物资订单
    "employment_code_of_conduct_tablet": "Document 120241",                      // 雇佣守则石板
    "tribe_merchants_letter": "Document 120248",                                 // 部族行商的信件
    "jehts_note": "Document 120249",                                             // 婕德的便条
    "letter_from_kuki_shinobu": "Document 120256",                               // 久岐忍的来信
    "springbloom_missive": "Document 340010",                                    // 花时来信
    "a_sobriquet_under_shade": "Document 340011",                                // 叶隐芳名
    // #endregion readables:3.4

    // #region readables:3.5 3.5 前后
    "winescented_letter": "Document 120244",                                     // 沾有酒香的信
    "title_ff1f_ff1f_ff1f-0": "Document 120260",                                 // (test)提纳里的来信
    "title_ff1f_ff1f_ff1f-1": "Document 120261",                                 // (test)阿贝多的来信
    "title_ff1f_ff1f_ff1f-2": "Document 120262",                                 // (test)砂糖的来信
    "title_ff1f_ff1f_ff1f-3": "Document 120263",                                 // (test)丽莎的来信
    "title_ff1f_ff1f_ff1f-4": "Document 120264",                                 // (test)可莉的来信
    "title_ff1f_ff1f_ff1f-5": "Document 120265",                                 // (test)柯莱的来信
    "title_ff1f_ff1f_ff1f-6": "Document 120266",                                 // (test)莫娜的来信
    "title_ff1f_ff1f_ff1f-7": "Document 120267",                                 // (test)班尼特的来信
    "title_ff1f_ff1f_ff1f-8": "Document 120268",                                 // (test)安柏的来信
    "title_ff1f_ff1f_ff1f-9": "Document 120269",                                 // (test)米卡的来信
    "title_ff1f_ff1f_ff1f-10": "Document 120270",                                // (test)赛诺的来信
    "title_ff1f_ff1f_ff1f-11": "Document 120271",                                // (test)罗莎莉亚的来信
    "title_ff1f_ff1f_ff1f-12": "Document 120272",                                // (test)雷泽的来信
    "missive_from_sumeru": "Document 120295",                                    // 来自须弥境内的信件
    "inazuman_mail_from_afar": "Document 120296",                                // 来自稻妻的长途信件
    "food_and_lodging_arrangements": "Document 120297",                          // 来宾食宿安排
    "wings_of_the_starlit_feast": "Document 140011",                             // 星筵之翼
    // #endregion readables:3.5

    // #region readables:3.6 3.6 前后
    "korybantes_score_vijnana": "Document 120301",                               // 俱利般地谱·识
    "korybantes_score_samjna": "Document 120302",                                // 俱利般地谱·想
    "korybantes_score_rupa": "Document 120303",                                  // 俱利般地谱·色
    "korybantes_score_sankhara": "Document 120304",                              // 俱利般地谱·行
    "korybantes_score_vedana": "Document 120305",                                // 俱利般地谱·受

    "competition_scores-0": "Document 120331",                                   // 赛事积分
    "competition_scores-1": "Document 120332",                                   // 赛事积分
    "competition_scores-2": "Document 120333",                                   // 赛事积分
    "competition_scores-3": "Document 120334",                                   // 赛事积分

    "akademiya_investigation_teams_logs_i": "Document 120357",                   // 教令院调查团的日志·其一
    "akademiya_investigation_teams_logs_ii": "Document 120358",                  // 教令院调查团的日志·其二
    "akademiya_investigation_teams_logs_iii": "Document 120349",                 // 教令院调查团的日志·其三
    "akademiya_investigation_teams_logs_iv": "Document 120350",                  // 教令院调查团的日志·其四

    "records_of_unknown_attribution_i": "Document 120360",                       // 不知何人的记录·其一
    "records_of_unknown_attribution_ii": "Document 120353",                      // 不知何人的记录·其二

    "pages_from_some_lost_notes_i": "Document 120361",                           // 遗落的笔记残页·其一
    "pages_from_some_lost_notes_ii": "Document 120362",                          // 遗落的笔记残页·其二

    "nameless_researchers_notes_i": "Document 120365",                           // 无名学者的记事·其一
    "nameless_researchers_notes_ii": "Document 120366",                          // 无名学者的记事·其二
    "nameless_researchers_notes_iii": "Document 120367",                         // 无名学者的记事·其三
    "nameless_researchers_notes_iv": "Document 120368",                          // 无名学者的记事·其四

    "mercenarys_aged_notes_i": "Document 120369",                                // 古旧的佣兵笔记·其一
    "mercenarys_aged_notes_ii": "Document 120370",                               // 古旧的佣兵笔记·其二
    "mercenarys_aged_notes_iii": "Document 120371",                              // 古旧的佣兵笔记·其三
    "mercenarys_aged_notes_iv": "Document 120372",                               // 古旧的佣兵笔记·其四

    // 其他阅读物
    "schematic_clipped_inside_notes": "Document 120274",                         // 夹在笔记中的示意图
    "renes_investigation_notes": "Document 120275",                              // 雷内的调查笔记
    "notes_left_by_someone": "Document 120276",                                  // 某人留下的笔记
    "ancient_volume-0": "Document 120277",                                       // 古老的书卷
    "adventurers_experience": "Document 120292",                                 // 「冒险家的经验」
    "picture_left_by_the_wisdom_seelie": "Document 120293",                      // 「知慧仙灵」留下的画片
    "in_pursuit_of_the_lost_inscription": "Document 120316",                     // 失落铭文之探求
    "someones_journal": "Document 120324",                                       // 某人的日志
    "someones_memo": "Document 120325",                                          // 某人的备忘
    "tabletop_documents": "Document 120328",                                     // 桌上的资料
    "old_papers": "Document 120329",                                             // 陈旧的纸张
    "unclear_notes": "Document 120330",                                          // 模糊的笔记
    "nameless_adventurers_notes": "Document 120345",                             // 无名冒险家的记录
    "ancient_engineering_notes": "Document 120346",                              // 古老的工程记录
    "ragged_engineering_notes": "Document 120347",                               // 残破的工程记录
    "someones_abandoned_letter": "Document 120348",                              // 何人遗留的信件
    "barelylegible_bulletin": "Document 120351",                                 // 难以辨识的布告
    "ancient_journal": "Document 120352",                                        // 古旧的日记
    "soiled_orders": "Document 120359",                                          // 污损的命令书
    "bizarre_transcript": "Document 120363",                                     // 怪异的抄本
    "teachings_of_the_skeptics": "Document 120364",                              // 矫论团的教谕
    "khvarena_monument_inscription": "Document 120373",                          // 灵光碑文
    // #endregion readables:3.6

    // #region readables:3.7 3.7 前后
    "king_of_invokations": "Document 120336",                                    // 《召唤王》
    // #endregion readables:3.7

    // #region readables:3.8 3.8 前后
    "scattered_yet_wellpreserved_pages_i": "Document 120252",                    // 散落在地却又保存完好的手记残页·其一
    "scattered_yet_wellpreserved_pages_ii": "Document 120253",                   // 散落在地却又保存完好的手记残页·其二
    "scattered_yet_wellpreserved_pages_iii": "Document 120254",                  // 散落在地却又保存完好的手记残页·其三
    "scattered_yet_wellpreserved_pages_iv": "Document 120255",                   // 散落在地却又保存完好的手记残页·其四

    "note_in_a_tattered_bag": "Document 120306",                                 // 残破布袋中的留言
    "a_letter_with_lovely_handwriting": "Document 120307",                       // 字迹秀美的信件
    "journal_with_juvenile_handwriting": "Document 120308",                      // 字迹稚嫩的日记

    // 其他阅读物
    "there_seems_to_be_a_message_written_on_the_paper_the_font_has_a_flourish_to_it_and_the_humor_penetrates_through_the_back_of_the_paper": "Document 120310", // 似乎有着一股穿透纸背的谐谑感的花体字留言
    "absolutionseekers_testament": "Document 120462",                            // 负罪求赎者所遗
    "blossoming_starlight": "Document 340012",                                   // 琪花星烛
    "sailwind_shadow": "Document 340013",                                        // 帆影游风
    // #endregion readables:3.8

    // #region readables:4.0 4.0 前后

    "ancient_log-0": "Document 120477",                                          // 古老的日志
    "ancient_log-1": "Document 120478",                                          // 古老的日志
    "ancient_log-2": "Document 120479",                                          // 古老的日志
    "ancient_log-3": "Document 120480",                                          // 古老的日志
    "ancient_log-4": "Document 120481",                                          // 古老的日志

    "enigmatic_page_i": "Document 120577",                                       // 神秘的书页·其一
    "enigmatic_page_ii": "Document 120578",                                      // 神秘的书页·其二
    "enigmatic_page_iii": "Document 120579",                                     // 神秘的书页·其三
    "enigmatic_page_iv": "Document 120580",                                      // 神秘的书页·其四
    "enigmatic_page_v": "Document 120581",                                       // 神秘的书页·其五
    "enigmatic_page_vi": "Document 120582",                                      // 神秘的书页·其六
    "enigmatic_page_vii": "Document 120583",                                     // 神秘的书页·其七
    "enigmatic_page_viii": "Document 120584",                                    // 神秘的书页·其八
    "enigmatic_page_ix": "Document 120585",                                      // 神秘的书页·其九
    "enigmatic_page_x": "Document 120586",                                       // 神秘的书页·其十
    "enigmatic_page_xi": "Document 120587",                                      // 神秘的书页·其十一
    "enigmatic_page_xii": "Document 120588",                                     // 神秘的书页·其十二
    "enigmatic_page_xiii": "Document 120589",                                    // 神秘的书页·其十三

    // 其他阅读物
    "vigneires_notebook": "Document 120399",                                     // 薇涅尔的笔记本
    "ancient_investigative_report": "Document 120483",                           // 古老的调查报告
    "ancient_natural_history_excerpts": "Document 120484",                       // 古老的博物志节选
    "ancient_notes-0": "Document 120485",                                        // 古老的记事
    "navigation_log_fragment": "Document 120531",                                // 航海日志残片
    "damaged_diary": "Document 120532",                                          // 残损的日志
    "scattered_page": "Document 120590",                                         // 散落的书页
    "a_story": "Document 120592",                                                // 一个故事
    "wings_of_merciful_wrathful_waters": "Document 140012",                      // 慈水怒涛之翼
    // #endregion readables:4.0

    // #region readables:4.2 4.1–4.2 前后（缺 4.1 独立快照）

    "kevins_letter-0": "Document 120546",                                        // 凯万的信
    "kevins_letter-1": "Document 120551",                                        // 凯万的信

    "poem_on_fallen_leaf-0": "Document 120605",                                  // 落叶上的诗
    "poem_on_fallen_leaf-1": "Document 120607",                                  // 落叶上的诗

    "poetry_riddle_on_a_lantern-0": "Document 120608",                           // 灯笼上的诗谜
    "poetry_riddle_on_a_lantern-1": "Document 120609",                           // 灯笼上的诗谜

    "on_the_truths_hidden_by_the_fontaine_research_institute-0": "Document 120612", // 《有关枫丹科学院隐瞒之真相》
    "on_the_truths_hidden_by_the_fontaine_research_institute-1": "Document 120613", // 《有关枫丹科学院隐瞒之真相》

    "liams_ballad-0": "Document 120621",                                         // 利亚姆的高歌
    "liams_ballad-1": "Document 120629",                                         // 利亚姆的高歌
    "rocky_avildsens_disappearance-0": "Document 120622",                        // 罗基·艾威尔森的失落
    "rocky_avildsens_disappearance-1": "Document 120630",                        // 罗基·艾威尔森的失落
    "athoss_confession-0": "Document 120623",                                    // 阿托斯的供词
    "athoss_confession-1": "Document 120631",                                    // 阿托斯的供词
    "parkers_hopes-0": "Document 120624",                                        // 帕克的期冀
    "parkers_hopes-1": "Document 120632",                                        // 帕克的期冀
    "barrows_expectations-0": "Document 120625",                                 // 巴罗的期冀
    "barrows_expectations-1": "Document 120633",                                 // 巴罗的期冀
    "autumns_regrets-0": "Document 120626",                                      // 秋的悔意
    "autumns_regrets-1": "Document 120634",                                      // 秋的悔意
    "rouges_writings-0": "Document 120627",                                      // 鲁热的信条
    "rouges_writings-1": "Document 120635",                                      // 鲁热的信条
    "freemans_announcement-0": "Document 120628",                                // 弗里曼的宣言
    "freemans_announcement-1": "Document 120636",                                // 弗里曼的宣言
    "rainbow_roses_ideals": "Document 120637",                                   // 虹彩蔷薇的理想

    "diary_of_a_valiant_struggle_i": "Document 120652",                          // 勇猛奋斗日记（一）
    "diary_of_a_valiant_struggle_ii": "Document 120653",                         // 勇猛奋斗日记（二）
    "diary_of_a_valiant_struggle_iii": "Document 120654",                        // 勇猛奋斗日记（三）
    "diary_of_a_valiant_struggle_iv": "Document 120655",                         // 勇猛奋斗日记（四）
    "diary_of_a_valiant_struggle": "Document 120656",                            // 勇猛奋斗日记

    "dodocos_bombtastic_adventure-0": "Document 120658",                         // 嘟嘟可轰轰奇遇记
    "dodocos_bombtastic_adventure-1": "Document 120659",                         // 嘟嘟可轰轰奇遇记

    "fontaine_research_institute_of_kinetic_energy_engineering_certificate-0": "Document 120669", // 枫丹动能工程科学研究院奖励状
    "fontaine_research_institute_of_kinetic_energy_engineering_certificate-1": "Document 120670", // 枫丹动能工程科学研究院奖励状

    "new_tide_anthology_part_i": "Document 120674",                              // 新浪潮文汇·上册
    "new_tide_anthology_part_ii": "Document 120675",                             // 新浪潮文汇·中册
    "new_tide_anthology_part_iii": "Document 120676",                            // 新浪潮文汇·下册

    "initial_skill_sample_no_2_development_plan-0": "Document 120692",           // 「二号初始能力样机」研发计划
    "initial_skill_sample_no_2_development_plan-1": "Document 120693",           // 「二号初始能力样机」研发计划
    "initial_skill_sample_no_2_development_plan-2": "Document 120694",           // 「二号初始能力样机」研发计划

    "bossuet_research_institute_project_result_summary_i": "Document 120695",    // 博絮埃研究所项目成果总结报告·上
    "bossuet_research_institute_project_result_summary_ii": "Document 120696",   // 博絮埃研究所项目成果总结报告·下

    "book_donation_statistics-0": "Document 120697",                             // 藏书捐赠统计表
    "book_donation_statistics-1": "Document 120698",                             // 藏书捐赠统计表

    "aurelies_notes-0": "Document 120713",                                       // 奥蕾丽的笔记
    "aurelies_notes-1": "Document 120725",                                       // 奥蕾丽的笔记

    "notes-0": "Document 120765",                                                // 笔记
    "notes-2": "Document 120778",                                                // 笔记

    "excerpt-1": "Document 120780",                                              // 摘录
    "excerpt-0": "Document 120779",                                              // 摘录

    // 其他阅读物
    "the_art_of_negotiation": "Document 120401",                                 // 《交涉的艺术》
    "beautifullywritten_letter": "Document 120438",                              // 「笔迹娟秀的信」
    "yellowed_portrait_of_a_girl": "Document 120543",                            // 泛黄的女孩画像
    "mysterious_threat_letter": "Document 120544",                               // 神秘的威胁信
    "another_mysterious_threat_letter": "Document 120545",                       // 又一封神秘的威胁信
    "messilywritten_letter": "Document 120547",                                  // 字迹歪歪扭扭的信
    "scribbled_orders": "Document 120548",                                       // 字迹潦草的指令
    "old_photo": "Document 120549",                                              // 旧画片
    "letter_to_the_editorinchief_draft": "Document 120550",                      // 致主编的信（草稿）
    "forging_press_device_operation_standards": "Document 120552",               // 锻压装置操作规范
    "emergency_handbook_third_edition": "Document 120553",                       // 《应急处置手册·第三版》
    "disclaimer": "Document 120554",                                             // 声明
    "34th_independent_investigative_squad_deployment_in_mont_esus_eastern_quadrant_deployment_plan": "Document 120601", // 第三十四独立侦察小队驻芒索斯山东麓布设规划
    "skirmishers_notes": "Document 120602",                                      // 先遣队士兵的笔记
    "34th_independent_investigative_squad_deployment_in_mont_esus_eastern_quadrant_disciplinary_procedures": "Document 120603", // 第三十四独立侦察小队驻芒索斯山东麓纪律规定
    "response_poem_on_a_leaf": "Document 120606",                                // 写在叶上的回诗
    "poem_placed_by_unknown_person": "Document 120610",                          // 不知何人放于此处的诗
    "notice-0": "Document 120620",                                               // 告示
    "mutual_aid_network_advertisement": "Document 120640",                       // 互助会宣传册
    "messilywritten_note": "Document 120661",                                    // 字迹凌乱的纸张
    "tattered_dialogue": "Document 120662",                                      // 支离破碎的对话
    "a_letter_left_behind": "Document 120663",                                   // 遗留的信件
    "training_log": "Document 120672",                                           // 训练日志
    "memo": "Document 120673",                                                   // 备忘
    "project_proposal": "Document 120677",                                       // 项目规划书
    "external_reconstruction_support_faq": "Document 120678",                    // 重建计划外部援请人员须知
    "finance_investigation_office_notice": "Document 120679",                    // 财务审查办公室协查通知
    "announcement_concerning_personnel_changes": "Document 120680",              // 有关人事变动的通知
    "fontaine_research_institute_of_kinetic_energy_engineering": "Document 120681", // 枫丹动能工程科学研究院
    "concerning_the_secrets_hidden_within_the_fontaine_research_institute_of_kinetic_energy_engineering": "Document 120682", // 有关枫丹动能工程科学研究院掩藏的真相
    "paper_usage_initiative": "Document 120683",                                 // 关于纸张使用规章之倡议
    "thick_experimental_report": "Document 120684",                              // 厚厚的实验报告
    "researchers_notes-0": "Document 120685",                                    // 研究员的日记
    "messy_experimental_report": "Document 120686",                              // 潦草的实验记录
    "neatlywritten_notes-0": "Document 120687",                                  // 字迹工整的笔记
    "scribbled_notes-1": "Document 120688",                                      // 字迹潦草的笔记
    "the_research_notes_of_master_ruggiero-0": "Document 120689",                // 大师鲁杰罗的研究笔记
    "old_notes-6": "Document 120690",                                            // 陈旧的笔记
    "old_notes-7": "Document 120691",                                            // 陈旧的笔记
    "blanches_letter": "Document 120699",                                        // 布兰奇的信
    "unlocked_treasure": "Document 120722",                                      // 开启的「宝物」
    "strange_message": "Document 120753",                                        // 奇怪的留言
    "map_fragment": "Document 120762",                                           // 地图的残页
    "notice-1": "Document 120764",                                               // 通告
    "description": "Document 120766",                                            // 介绍
    "storybook": "Document 120767",                                              // 故事书
    "notes-1": "Document 120768",                                                // 笔记
    "certificate-0": "Document 120770",                                          // 表彰状
    "certificate-1": "Document 120771",                                          // 表彰状
    "certificate-2": "Document 120772",                                          // 表彰状
    "certificate-3": "Document 120773",                                          // 表彰状
    "certificate-4": "Document 120774",                                          // 表彰状
    "certificate-5": "Document 120775",                                          // 表彰状
    "certificate-6": "Document 120776",                                          // 表彰状
    "investigation_log": "Document 120777",                                      // 考察记录
    "excerpt-2": "Document 120781",                                              // 摘录
    "excerpt-3": "Document 120782",                                              // 摘录
    "someones_diary-1": "Document 120783",                                       // 谁人的日志
    "log": "Document 120784",                                                    // 记录
    "wings_of_transient_dreams": "Document 140013",                              // 梦生须臾之翼
    // #endregion readables:4.2

    // #region readables:4.3 4.3 前后
    "recruitment_notice-0": "Document 120761",                                   // 招工说明
    "recruitment_notice-1": "Document 120803",                                   // 招工说明

    // 其他阅读物
    "help_me_please": "Document 120804",                                         // 救救我！
    "bracaris_general_store_receipt": "Document 120805",                         // 布莱卡利杂货店收据
    // #endregion readables:4.3

    // #region readables:4.4 4.4 前后
    "chenyu_vale_scenery_guide": "Document 120619",                              // 沉玉谷风光指南
    "ancient_stone_tablet": "Document 120806",                                   // 古老的石碑
    "someones_ledger": "Document 120843",                                        // 谁人的账本
    "chizhang_map": "Document 120851",                                           // 赤璋舆图
    "frostflower_dew": "Document 340014",                                        // 冷花幽露
    "twilight_blossom": "Document 340015",                                       // 玄玉瑶芳
    "bamboo_rain": "Document 340016",                                            // 雨化竹身
    // #endregion readables:4.4

    // #region readables:4.5 4.5 前后
    "chioriya_boutique_darkness_disguised_behind_a_facade_of_fashion": "Document 120809", // 「千织屋」——布料下看不见的黑暗
    "lynettes_envelope": "Document 120870",                                      // 琳妮特的信封
    "official_script": "Document 120877",                                        // 正式剧本
    "original_script": "Document 120878",                                        // 「原剧本」
    "manuscript": "Document 120879",                                             // 手稿
    // #endregion readables:4.5

    // #region readables:4.6 4.6 前后
    "restored_score-0": "Document 120872",                                       // 修复完好的曲谱
    "restored_score-1": "Document 120910",                                       // 修复完好的曲谱

    "ruggieros_notes_i": "Document 120941",                                      // 鲁杰罗的笔记·其一
    "ruggieros_notes_ii": "Document 120911",                                     // 鲁杰罗的笔记·其二
    "ruggieros_notes_iii": "Document 120943",                                    // 鲁杰罗的笔记·其三

    "ancient_engravings-0": "Document 120933",                                   // 古老的碑铭
    "ancient_engravings-1": "Document 120934",                                   // 古老的碑铭
    "ancient_engravings-2": "Document 120936",                                   // 古老的碑铭
    "ancient_engravings-3": "Document 120937",                                   // 古老的碑铭
    "ancient_engravings-4": "Document 120938",                                   // 古老的碑铭

    "harmosts_notes_i": "Document 120945",                                       // 调律师的笔记·上
    "harmosts_notes_ii": "Document 120935",                                      // 调律师的笔记·下

    "ancient_piece_of_paper-0": "Document 120947",                               // 古旧的纸条
    "ancient_piece_of_paper-1": "Document 120948",                               // 古旧的纸条
    "ancient_piece_of_paper-2": "Document 120949",                               // 古旧的纸条
    "ancient_piece_of_paper-3": "Document 120950",                               // 古旧的纸条

    // 其他阅读物
    "execution_list": "Document 120860",                                         // 处刑名单
    "shikanoin_heizous_message": "Document 120868",                              // 鹿野院平藏的留言
    "puppy_union_admission_details": "Document 120869",                          // 「小狗商会」的收治明细
    "i_got_reincarnated_as_an_onikabuto_and_flipped_the_world_upside_down": "Document 120880", // 《转生成为鬼兜虫然后撞翻世界》
    "mysterious_letter-13": "Document 120881",                                   // 神秘来信
    "cynos_letter": "Document 120882",                                           // 赛诺的信
    "damaged_score": "Document 120883",                                          // 破损的曲谱
    "tattered_navigation_log": "Document 120940",                                // 残破的航海日志
    "someones_notes-0": "Document 120942",                                       // 谁人的笔记
    "investigation_of_the_northern_barbarians": "Document 120944",               // 关于北境蛮族的考察
    "ancient_inscription": "Document 120946",                                    // 古旧的铭刻
    // #endregion readables:4.6

    // #region readables:4.7 4.7 前后
    "group_photo_from_an_unknown_time-0": "Document 120894",                     // 不知何时留下的合影
    "group_photo_from_an_unknown_time-1": "Document 120928",                     // 不知何时留下的合影

    "marechaussee_hunter_judgment_day_character_album-0": "Document 120932",     // 《逐影猎人：审判之时》角色纪念册
    "marechaussee_hunter_judgment_day_character_album-1": "Document 120971",     // 《逐影猎人：审判之时》角色纪念册
    "marechaussee_hunter_judgment_day_character_album-2": "Document 120972",     // 《逐影猎人：审判之时》角色纪念册
    "marechaussee_hunter_judgment_day_character_album-3": "Document 120973",     // 《逐影猎人：审判之时》角色纪念册
    "marechaussee_hunter_judgment_day_character_album-4": "Document 120974",     // 《逐影猎人：审判之时》角色纪念册
    "marechaussee_hunter_judgment_day_character_album-5": "Document 120975",     // 《逐影猎人：审判之时》角色纪念册
    "marechaussee_hunter_judgment_day_character_album-6": "Document 120976",     // 《逐影猎人：审判之时》角色纪念册
    "marechaussee_hunter_judgment_day_character_album-7": "Document 120977",     // 《逐影猎人：审判之时》角色纪念册

    // 其他阅读物
    "criminals_testimony": "Document 120891",                                    // 犯人的口供
    "rawats_notes": "Document 120892",                                           // 拉瓦特的笔记
    "treasure_map-2": "Document 120931",                                         // 「藏宝图」
    "production_log": "Document 120954",                                         // 生产日志
    "experiment_log": "Document 120955",                                         // 实验日志
    // #endregion readables:4.7

    // #region readables:4.8 4.8 前后
    "goddesss_manuscript_i": "Document 120919",                                  // 女神的手稿·其一
    "goddesss_manuscript_ii": "Document 120920",                                 // 女神的手稿·其二
    "goddesss_manuscript_iii": "Document 120921",                                // 女神的手稿·其三

    // 其他阅读物
    "witness_pact": "Document 120862",                                           // 见证人盟约
    "shape_of_valor": "Document 120922",                                         // 勇敢之形
    "shape_of_wisdom": "Document 120923",                                        // 智慧之形
    "shape_of_empathy": "Document 120924",                                       // 同理心之形
    "fell_dragons_picturebook": "Document 121016",                               // 「邪龙」绘卷
    "dreams_of_the_ancient_capital": "Document 121017",                          // 《旧都梦夜奇谭》
    "an_incomplete_manuscript": "Document 121018",                               // 「一篇未完成的手稿」
    "wings_of_delicacies": "Document 140014",                                    // 肴馔之翼
    "breeze_of_sabaa": "Document 340017",                                        // 莎邦之息
    "phantom_in_boots": "Document 340018",                                       // 倩影游侠
    // #endregion readables:4.8

    // #region readables:5.0 5.0 前后
    "boundary_marker_inscription-0": "Document 120962",                          // 界碑上的刻文
    "boundary_marker_inscription-1": "Document 120963",                          // 界碑上的刻文
    "boundary_marker_inscription-2": "Document 120964",                          // 界碑上的刻文

    "ancient_chronicle_of_the_dreamseeker_priest_i": "Document 121038",          // 古寻梦祭司的记录·其之一
    "ancient_chronicle_of_the_dreamseeker_priest_ii": "Document 121039",         // 古寻梦祭司的记录·其之二
    "ancient_chronicle_of_the_dreamseeker_priest_iii": "Document 121040",        // 古寻梦祭司的记录·其之三
    "ancient_chronicle_of_the_dreamseeker_priest_iv": "Document 121041",         // 古寻梦祭司的记录·其之四

    "commemorative_photo_of_you_and_mualani-0": "Document 121048",               // 你与玛拉妮的纪念合照
    "commemorative_photo_of_you_and_mualani-1": "Document 121049",               // 你与玛拉妮的纪念合照

    // 其他阅读物
    "flamegranate_tree_roots_pass": "Document 120939",                           // 火榴树根系处通行证
    "map_left_behind_by_the_first_chief": "Document 121028",                     // 初代首领留下的地图
    "path_of_turnfire": "Document 121035",                                       // 回火之路
    "dopey_dazzlers_handbook": "Document 121037",                                // 炫彩呆子的手记
    "note_in_a_drift_bottle": "Document 121054",                                 // 漂流瓶内的纸条
    "note_left_inside_a_treasure_chest": "Document 121055",                      // 留在宝箱内的纸条
    "research_center_emergency_machine_operation_handbook": "Document 121056",   // 研究中心紧急机械操作手册
    "golden_entreaty": "Document 121057",                                        // 通牒金盘
    "picturesque_records": "Document 121074",                                    // 笔触如画的记录
    "inspection_and_maintenance_records": "Document 121075",                     // 验收与维修记录
    "diary_of_a_soldier_abroad": "Document 121076",                              // 驻扎日记
    "unfinished_musical_score-0": "Document 121077",                             // 未完成的乐稿
    "note_left_at_the_camp": "Document 121078",                                  // 营地遗留的笔记
    "wings_of_soaring_flame": "Document 140015",                                 // 烈火腾燎之翼
    // #endregion readables:5.0

    // #region readables:5.1 5.1 前后
    "somewhat_aged_copy_of_tequil_the_brave": "Document 121070",                 // 略显陈旧的《勇敢的特奎》
    "spanking_new_copy_of_tequil_the_brave": "Document 121071",                  // 整洁崭新的《勇敢的特奎》

    // 其他阅读物
    "captured_photos": "Document 121119",                                        // 缴获的留影
    // #endregion readables:5.1

    // #region readables:5.2 5.2 前后
    "holy_sovereigns_notes_i": "Document 120896",                                // 圣王的手记·其一
    "holy_sovereigns_notes_ii": "Document 120897",                               // 圣王的手记·其二
    "holy_sovereigns_notes_iii": "Document 120898",                              // 圣王的手记·其三
    "holy_sovereigns_notes_v": "Document 120899",                                // 圣王的手记·其五
    "holy_sovereigns_notes_vi": "Document 120900",                               // 圣王的手记·其六
    "holy_sovereigns_notes_vii": "Document 121135",                              // 圣王的手记·其七
    "holy_sovereigns_notes_viii": "Document 121137",                             // 圣王的手记·其八
    "holy_sovereigns_notes_ix": "Document 121138",                               // 圣王的手记·其九

    "a_nameless_adventurers_notes-0": "Document 121079",                         // 无名冒险家的笔记
    "a_nameless_adventurers_notes-1": "Document 121080",                         // 无名冒险家的笔记
    "a_nameless_adventurers_notes-2": "Document 121081",                         // 无名冒险家的笔记
    "a_nameless_adventurers_notes-3": "Document 121122",                         // 无名冒险家的笔记
    "a_nameless_adventurers_notes-4": "Document 121167",                         // 无名冒险家的笔记

    "spiritcallers_notes_i": "Document 121131",                                  // 唤灵师的手记·其一
    "spiritcallers_notes_ii": "Document 121139",                                 // 唤灵师的手记·其二

    "notes_someone_left_behind_i": "Document 121140",                            // 某人留下的铭记·其一
    "notes_someone_left_behind_ii": "Document 121141",                           // 某人留下的铭记·其二
    "notes_someone_left_behind_iii": "Document 121142",                          // 某人留下的铭记·其三
    "notes_someone_left_behind_iv": "Document 121143",                           // 某人留下的铭记·其四
    "notes_someone_left_behind_v": "Document 121144",                            // 某人留下的铭记·其五

    "nameless_travelers_notes_i": "Document 121154",                             // 无名旅人的笔记·其一
    "nameless_travelers_notes_ii": "Document 121155",                            // 无名旅人的笔记·其二
    "nameless_travelers_notes_iii": "Document 121156",                           // 无名旅人的笔记·其三
    "nameless_travelers_notes_iv": "Document 121157",                            // 无名旅人的笔记·其四
    "nameless_travelers_notes_v": "Document 121158",                             // 无名旅人的笔记·其五

    // 其他阅读物
    "artisans_memo_ii": "Document 120895",                                       // 工匠的笔记·其二
    "nameless_artisans_memo": "Document 120901",                                 // 无名工匠的笔记
    "ancient_diary": "Document 121086",                                          // 古老的日记
    "tepals_tattered_notes": "Document 121099",                                  // 特帕尔的残缺手记
    "notice-2": "Document 121115",                                               // 告示
    "pakpaka_flying_school_flying_tournament_invitation_letter": "Document 121116", // 帕帕卡飞行学校飞行竞赛邀请函
    "mountain_rangers_notes": "Document 121132",                                 // 巡山客的手记
    "nameless_priests_notes": "Document 121133",                                 // 无名祭司的笔记
    "traveling_scholars_notes": "Document 121134",                               // 游学者的笔记
    "someones_notes-1": "Document 121136",                                       // 谁人的手记
    "unfinished_musical_score-1": "Document 121152",                             // 未完成的乐稿
    "recordkeeping_secret_source_sentinel": "Document 121153",                   // 记录用秘源哨机
    "place_of_the_trial_of_disembodiment_message": "Document 121162",            // 出魂试炼之所的留言
    "wings_of_fates_course_intertwined": "Document 140016",                      // 命轨爻错之翼
    // #endregion readables:5.2

    // #region readables:5.3 5.3 前后
    "helkas_notes": "Document 121146",                                           // 赫卡的笔记
    "cherries_snowladen": "Document 340019",                                     // 宿雪桃红
    "new_years_cheer": "Document 340020",                                        // 岁夜欢哗
    // #endregion readables:5.3

    // #region readables:5.4 5.4 前后

    "fischl_dictionary_die_neuauflage_der_prinzessin": "Document 100247",        // 菲谢尔辞典·皇女新编版
    "aisa_bathhouse_vip_pass": "Document 121176",                                // 秋沙钱汤贵宾邀请函
    // #endregion readables:5.4

    // #region readables:5.5 5.5 前后

    "photo_with_travel_companions-0": "Document 121209",                         // 与旅行伙伴的合影
    "photo_with_travel_companions-1": "Document 121210",                         // 与旅行伙伴的合影

    "iridescent_legacy_part_i": "Document 121216",                               // 镌光的遗记·其一
    "iridescent_legacy_part_ii": "Document 121217",                              // 镌光的遗记·其二
    "iridescent_legacy_part_iii": "Document 121218",                             // 镌光的遗记·其三
    "iridescent_legacy_part_iv": "Document 121219",                              // 镌光的遗记·其四

    "chamber_of_deliberation_sovereign_rulers_council_records-0": "Document 121220", // 审议之庭-至高领主共识评议会记录
    "chamber_of_deliberation_sovereign_rulers_council_records-1": "Document 121221", // 审议之庭-至高领主共识评议会记录
    "chamber_of_deliberation_sovereign_rulers_council_records-2": "Document 121222", // 审议之庭-至高领主共识评议会记录

    // 其他阅读物
    "leaderboard-0": "Document 121186",                                          // 排行榜
    "leaderboard-1": "Document 121187",                                          // 排行榜
    "a_commemorative_photo-0": "Document 121188",                                // 纪念合影
    "a_commemorative_photo-1": "Document 121189",                                // 纪念合影
    "a_commemorative_photo-2": "Document 121190",                                // 纪念合影
    "a_commemorative_photo-3": "Document 121191",                                // 纪念合影
    "phlogiston_converter_experimental_report": "Document 121192",               // 关于「燃素状态转换器」的实验报告
    "researchers_notes-1": "Document 121193",                                    // 研究者的手记
    "unsigned_letter": "Document 121194",                                        // 没有署名的信
    "letter_for_anna": "Document 121195",                                        // 给安娜姐姐的信
    "xilonens_note": "Document 121196",                                          // 希诺宁的留言
    "photography_records": "Document 121197",                                    // 留影记录
    "the_book_of_five_springs": "Document 121208",                               // 《烈泉道》
    "hazard_warning": "Document 121211",                                         // 危险警告
    "records_regarding_creating_the_secret_source_servants": "Document 121212",  // 关于「制作龙仆…」的记录
    "records_regarding_humans_and_exceptional_individuals_thereof": "Document 121213", // 关于「人类…和其杰出者」的记录
    "records_regarding_corrosion_and_physical_conditions": "Document 121214",    // 关于「侵蚀及身体状况」的记录
    "records_regarding_items_that_should_perhaps_be_deleted": "Document 121215", // 关于「或许应该删除…」的记录
    "secret_source_dragon_idol_workshop_engraving": "Document 121223",           // 秘源龙像工坊铭刻
    "nest_experiment_log": "Document 121224",                                    // 养育巢实验日志
    "record_left_by_the_flamestealer": "Document 121225",                        // 「盗火者」留下的记录
    "damaged_letter": "Document 121226",                                         // 污损的来信
    "damaged_bounty": "Document 121227",                                         // 污损的讨伐悬赏
    // #endregion readables:5.5

    // #region readables:5.6 5.6 前后
    "handdrawn_map": "Document 121232",                                          // 手稿中的地图
    "mysterious_map": "Document 121233",                                         // 神秘的地图
    "letter_of_unknown_origin": "Document 121235",                               // 来源不明的信件
    // #endregion readables:5.6

    // #region readables:5.8 5.8 前后
    "investigative_report_bakunawa": "Document 121280",                          // 调查报告——巴窟纳瓦
    "investigative_report_mare_jivari": "Document 121281",                       // 调查报告——烬寂海
    "investigative_report_secret_cave": "Document 121282",                       // 调查报告——秘密洞穴

    "someones_tattered_notes_i": "Document 121295",                              // 谁人的残破笔记（一）
    "someones_tattered_notes_ii": "Document 121296",                             // 谁人的残破笔记（二）
    "corroded_tattered_notes_iii": "Document 121297",                            // 被腐蚀的残破笔记（三）

    "priestesss_records_i": "Document 121305",                                   // 司巫的记录·其一
    "priestesss_records_ii": "Document 121306",                                  // 司巫的记录·其二
    "priestesss_records_iii": "Document 121307",                                 // 司巫的记录·其三

    // 其他阅读物
    "someones_orders": "Document 121247",                                        // 谁人的指令
    "rekiss_orders": "Document 121248",                                          // 雷克斯的指令
    "deciphered_message": "Document 121276",                                     // 破解后的讯息
    "cryptex_letter": "Document 121286",                                         // 密码筒内的信件
    "pipilpan_idol_competition_brochure": "Document 121287",                     // 《皮皮潘偶像大赛宣传册》
    "easybreeze_holiday_resort_map": "Document 121290",                          // 悠悠度假村地图
    "scribbled_notes-2": "Document 121291",                                      // 潦草的笔记
    "beautifullywritten_notes": "Document 121292",                               // 字迹娟秀的笔记
    "picture_gifted_by_capybara_king": "Document 121293",                        // 豚兽大王赠与的画片
    "picture_gifted_by_cacasha": "Document 121294",                              // 「咔阿夏」赠与的画片
    "yellowed_records": "Document 121299",                                       // 发黄的杂记
    "sundjattas_phlogiston_forge_notes": "Document 121304",                      // 松伽塔的燃素锻造记事
    "letter_addressed_to_the_captain": "Document 121313",                        // 致船长的信
    "tecuhtlis_letter": "Document 121314",                                       // 泰克胡的信
    "someones_lost_password": "Document 121315",                                 // 谁人遗失的口令
    "tranquil_banquet": "Document 340021",                                       // 静暇雅宴
    "adventures_in_blazing_hue": "Document 340022",                              // 炽绘奇旅
    // #endregion readables:5.8

    // #region readables:6.0 6.0 前后
    "inscriptacognoscentis_feather": "Document 121317",                          // 镌识者的鸦翎
    "weavenexacognoscentis_intoxication": "Document 121319",                     // 织识者的倾醉
    "stratagemacognoscentis_mask": "Document 121320",                            // 谋识者的面影

    "messilyscribbled_notes_i": "Document 121331",                               // 字迹潦草的手记·其一
    "messilyscribbled_notes_ii": "Document 121332",                              // 字迹潦草的手记·其二
    "messilyscribbled_notes_iii": "Document 121333",                             // 字迹潦草的手记·其三
    "messilyscribbled_notes_iv": "Document 121334",                              // 字迹潦草的手记·其四

    "privates_notes_i": "Document 121351",                                       // 列兵的手记·其一
    "privates_notes_ii": "Document 121352",                                      // 列兵的手记·其二
    "privates_notes_iii": "Document 121350",                                     // 列兵的手记·其三

    "conch_notebook-0": "Document 121383",                                       // 海螺笔记本
    "conch_notebook-1": "Document 121384",                                       // 海螺笔记本

    // 其他阅读物
    "welcome_to_nasha_town": "Document 121242",                                  // 欢迎来到那夏镇
    "wild_hunt_phenomena_location_map": "Document 121312",                       // 「狂猎」现象定位图
    "someones_request_for_help": "Document 121325",                              // 某人的求助信
    "neatlywritten_note-1": "Document 121337",                                   // 字迹工整的便条
    "patrol_records": "Document 121338",                                         // 巡逻记录
    "dimas_reflection": "Document 121339",                                       // 迪玛的检讨书
    "a_merchants_letter": "Document 121340",                                     // 某位商人的来信
    "semyons_notes": "Document 121345",                                          // 谢苗的笔记
    "lamp_signal_handbook": "Document 121348",                                   // 塔灯信号操作手册
    "message": "Document 121349",                                                // 留言
    "someones_research_notes": "Document 121353",                                // 谁人的研究手记
    "waterstained_logs": "Document 121354",                                      // 浸水的日志
    "waterstained_nautical_records": "Document 121355",                          // 浸水的航海记录
    "waterstained_investigation_notes": "Document 121356",                       // 浸水的调查笔记
    "photo_with_colonel_iron_whale": "Document 121361",                          // 与「铁鲸上校」合影的画片
    "aunis_notes": "Document 121366",                                            // 奥妮的笔记
    "notice-3": "Document 121385",                                               // 通告
    "research_log": "Document 121386",                                           // 研究日志
    "research_records": "Document 121387",                                       // 研究记录
    "maites_notes": "Document 121396",                                           // 梅蒂的笔记
    "ancient_volume-1": "Document 121397",                                       // 古老的书册
    "letter_for_lovia": "Document 121398",                                       // 给娄维娅的信
    "letter_for_aila": "Document 121399",                                        // 给爱依菈的信
    "ailas_notes": "Document 121400",                                            // 爱依菈的笔记
    "wings_of_the_silent_moon": "Document 140017",                               // 夜驻月停之翼
    "wings_of_leisurely_moments": "Document 140018",                             // 暇生一聚之翼
    // #endregion readables:6.0

    // #region readables:6.1 6.1 前后
    "ordered_notes": "Document 121377",                                          // 整理后的笔记
    "the_man_who_became_a_mule": "Document 121401",                              // 变成骡子的人
    "halfburned_page": "Document 121402",                                        // 半烧毁的纸页
    // #endregion readables:6.1

    // #region readables:6.2 6.2 前后
    "rhinedottirs_gift": "Document 121414",                                      // 莱茵多特的「礼物」
    "moonprayer_candy_from_columbina": "Document 121424",                        // 哥伦比娅准备的祈月糖
    "toward_the_distant_horizon": "Document 340025",                             // 故事的远方
    // #endregion readables:6.2

    // #region readables:6.3 6.3 前后
    "marionettes_notebook": "Document 121456",                                   // 「木偶」的笔记本
    "memoratacognoscentis_jest": "Document 121316",                              // 忆识者的戏言
    "devocinacognoscentis_sorrow": "Document 121318",                            // 眷识者的哀慕

    "ancient_incantations-0": "Document 121435",                                 // 古老的咒文
    "ancient_incantations-1": "Document 121436",                                 // 古老的咒文
    "ancient_incantations-2": "Document 121437",                                 // 古老的咒文

    "lost_notes_i": "Document 121449",                                           // 遗落的笔记·其一
    "lost_notes_ii": "Document 121448",                                          // 遗落的笔记·其二
    "lost_notes_iii": "Document 121460",                                         // 遗落的笔记·其三
    "lost_notes_iv": "Document 121447",                                          // 遗落的笔记·其四

    "the_white_horse_adeptus_meets_the_white_horse_adeptus_in_liyue_harbor-0": "Document 121454", // 「白马仙人在璃月港参观白马仙人」
    "the_white_horse_adeptus_meets_the_white_horse_adeptus_in_liyue_harbor-1": "Document 121466", // 「白马仙人在璃月港参观白马仙人」

    "neatlywritten_diary_i": "Document 121472",                                  // 字迹工整的日记·其一
    "neatlywritten_diary_ii": "Document 121473",                                 // 字迹工整的日记·其二
    "neatlywritten_diary_iii": "Document 121474",                                // 字迹工整的日记·其三

    "ancient_log_alain_guillotin": "Document 121480",                            // 古老的日志（阿兰·吉约丹）
    "ancient_log_carter_scherbius": "Document 121479",                           // 古老的日志（卡特·谢尔比乌斯）
    "ancient_log-5": "Document 121481",                                          // 古老的日志
    "ancient_log-6": "Document 121483",                                          // 古老的日志
    "ancient_log_jakob_ingold": "Document 121482",                               // 古老的日志（雅各布·英戈德）

    "automnequi_sermon_dictation_concerning_the_apocalypse": "Document 121489",  // 秋分布道听记·关于末日
    "automnequi_sermon_dictation_explications_on_the_chymical_marriage": "Document 121490", // 秋分布道听记·密合的解释

    "communications_log-0": "Document 121499",                                   // 通讯记录
    "communications_log-1": "Document 121500",                                   // 通讯记录
    "communications_log-2": "Document 121501",                                   // 通讯记录
    "communications_log-3": "Document 121502",                                   // 通讯记录

    "brahes_notes_i": "Document 121507",                                         // 布莱赫的笔记·其一
    "brahes_notes_ii": "Document 121508",                                        // 布莱赫的笔记·其二
    "brahes_notes_iii": "Document 121509",                                       // 布莱赫的笔记·其三
    "brahes_notes_iv": "Document 121510",                                        // 布莱赫的笔记·其四

    "ancient_handwriting-0": "Document 121515",                                  // 古老的字迹
    "ancient_handwriting-1": "Document 121516",                                  // 古老的字迹
    "ancient_handwriting-2": "Document 121517",                                  // 古老的字迹

    "as_heaven_and_earth_are_made_anew-0": "Document 340023",                    // 复地重天
    "as_heaven_and_earth_are_made_anew-1": "Document 340024",                    // 复地重天

    // 其他阅读物
    "an_ancient_poem": "Document 121455",                                        // 古诗一首
    "prospectors_command": "Document 121461",                                    // 勘探指令
    "unknown_persons_abandoned_diary": "Document 121471",                        // 不知谁人留下的日志
    "ancient_notes-1": "Document 121484",                                        // 古老的记事
    "the_research_notes_of_master_ruggiero-1": "Document 121485",                // 大师鲁杰罗的研究笔记
    "the_biography_of_guillotin_deluxe_edition": "Document 121486",              // 吉约丹传（精装修订版）
    "great_detective_hurlock_the_alchemist_and_the_clockwork_saint": "Document 121491", // 大侦探赫尔洛克·炼金士与发条圣人
    "damaged_logs": "Document 121496",                                           // 破损的日志
    "bloodstained_logs": "Document 121497",                                      // 染血的日志
    "messilywritten_notes": "Document 121498",                                   // 歪歪扭扭的笔迹
    "terminal_log": "Document 121503",                                           // 终端日志
    "note_clipped_in_a_book": "Document 121504",                                 // 夹在书中的便条
    "a_message_from_the_legendary_thief_reed_miller": "Document 121506",         // 大盗雷德·米勒的留言
    "letter_buried_in_the_time_capsule": "Document 121511",                      // 埋放在时间囊中的信笺
    "melusent_gift": "Document 340026",                                          // 莘露的赠礼
    "rainlit_bamboo_reverie": "Document 340027",                                 // 聆雨听竹
    // #endregion readables:6.3

    // #region readables:6.4 6.4 前后
    "scribbled_letter": "Document 121418",                                       // 笔迹潦草的信件
    "a_letter_carried_by_the_wind": "Document 121519",                           // 由风捎来的信
    "on_fungi_communities_draft_manuscript": "Document 121525",                  // 《蕈兽族群综论》暂定稿
    "letter_from_yae_publishing_house": "Document 121526",                       // 八重堂的来信
    "letter_from_the_akademiya": "Document 121527",                              // 教令院的来信
    // #endregion readables:6.4

    // #region readables:6.5 6.5 前后
    "reassembled_note": "Document 121537",                                       // 拼凑出的字条
    "a_stack_of_paper": "Document 121540",                                       // 一叠纸
    "arcadia_the_entombed_capital": "Document 121557",                           // 「棺中的废都·阿卡狄亚」
    "a_corner_of_valivija": "Document 121558",                                   // 「瓦利·韦杰的一隅」
    "note": "Document 121564",                                                   // 便签
    // #endregion readables:6.5

    // #region readables:6.6 6.6 前后
    "photo_with_the_little_witches_and_their_imaginary_friends-0": "Document 121565", // 与小魔女和幻想朋友们的合影
    "photo_with_the_little_witches_and_their_imaginary_friends-1": "Document 121566", // 与小魔女和幻想朋友们的合影

    "anomalous_tree_marrow_i": "Document 121574",                                // 异质的树髓·一
    "anomalous_tree_marrow_ii": "Document 121575",                               // 异质的树髓·二
    "anomalous_tree_marrow_iii": "Document 121576",                              // 异质的树髓·三
    "anomalous_tree_marrow": "Document 121580",                                  // 异质的树髓

    // 其他阅读物
    "the_origins_of_the_experiment": "Document 100248",                          // 关于实验的源起
    "notes_on_the_experimental_subjects": "Document 100249",                     // 关于实验体的笔记
    "scribbled_notes-0": "Document 100250",                                      // 潦草的笔记
    // #endregion readables:6.6

    // #region readables:6.7 6.7 前后
    "records_left_in_the_terminal-0": "Document 313000",                         // 残留在终端的记录
    "records_left_in_the_terminal-1": "Document 313001",                         // 残留在终端的记录
    "records_left_in_the_terminal-2": "Document 313009",                         // 残留在终端的记录
    "records_left_in_the_terminal-3": "Document 313012",                         // 残留在终端的记录
    "records_left_in_the_terminal-4": "Document 313013",                         // 残留在终端的记录
    "records_left_in_the_terminal-5": "Document 313014",                         // 残留在终端的记录
    "records_left_in_the_terminal-6": "Document 313015",                         // 残留在终端的记录
    "records_left_in_the_terminal-7": "Document 313019",                         // 残留在终端的记录
    "records_left_in_the_terminal-8": "Document 313020",                         // 残留在终端的记录

    "iailimmu_storage_array_index_i": "Document 313005",                         // 亚-伊里穆存储阵列索引表·其一
    "iailimmu_storage_array_index_ii": "Document 313006",                        // 亚-伊里穆存储阵列索引表·其二
    "iailimmu_storage_array_index_iii": "Document 313007",                       // 亚-伊里穆存储阵列索引表·其三

    "greenhouse_research_log_i": "Document 313016",                              // 温室研究日志·其一
    "greenhouse_research_log_ii": "Document 313017",                             // 温室研究日志·其二
    "greenhouse_research_log_iii": "Document 313018",                            // 温室研究日志·其三

    // 其他阅读物
    "family_portrait_by_mamere": "Document 121606",                              // 玛梅赫画的「全家福」
    "alain_guillotins_epitaph": "Document 121609",                               // 阿兰·吉约丹的墓志铭
    "chanson_of_the_boatman": "Document 313002",                                 // 船工的颂诗
    "whispers_of_stars_and_smoke": "Document 340028",                            // 星与烟帷的夜语
    "hurlock_variations": "Document 340029",                                     // 赫尔洛克变奏曲
    // #endregion readables:6.7

    // #region readables:7.0 7.0 前后
    // "odettes_performance_photo": "Document 121654",                          // 奥黛塔的演出照；无独立正文，由任务道具目录收录
    "notes_by_a_certain_noble_individual_i": "Document 121568",                  // 某位高贵之人的笔记·其一
    "notes_by_a_certain_noble_individual_ii": "Document 121569",                 // 某位高贵之人的笔记·其二
    "notes_by_a_certain_noble_individual_iii": "Document 121570",                // 某位高贵之人的笔记·其三
    "notes_by_a_certain_noble_individual_iv": "Document 121571",                 // 某位高贵之人的笔记·其四
    "notes_by_a_certain_noble_individual_v": "Document 121572",                  // 某位高贵之人的笔记·其五
    "notes_by_a_certain_noble_individual_vi": "Document 121573",                 // 某位高贵之人的笔记·其六

    "snezhnaya_vestnik-0": "Document 121628",                                    // 至冬先驱报
    "snezhnaya_vestnik-1": "Document 121691",                                    // 至冬先驱报
    "snezhnaya_vestnik-2": "Document 121692",                                    // 至冬先驱报
    "snezhnaya_vestnik-3": "Document 121693",                                    // 至冬先驱报
    "snezhnaya_vestnik-4": "Document 121694",                                    // 至冬先驱报
    "snezhnaya_vestnik-5": "Document 121695",                                    // 至冬先驱报
    "snezhnaya_vestnik-6": "Document 121696",                                    // 至冬先驱报
    "snezhnaya_vestnik-7": "Document 121697",                                    // 至冬先驱报
    "snezhnaya_vestnik-8": "Document 121698",                                    // 至冬先驱报
    "snezhnaya_vestnik-9": "Document 121699",                                    // 至冬先驱报
    "snezhnaya_vestnik-10": "Document 121700",                                   // 至冬先驱报
    "snezhnaya_vestnik-11": "Document 121769",                                  // 至冬先驱报 7.2

    "order_illustration-0": "Document 121650",                                   // 订单示意图
    "order_illustration-1": "Document 121651",                                   // 订单示意图

    "the_alchemists_notes_i": "Document 121688",                                 // 炼金术士的手记·其一
    "the_alchemists_notes_ii": "Document 121689",                                // 炼金术士的手记·其二

    // 其他阅读物
    "legendary_thiefs_treasure_location": "Document 121551",                     // 「大盗宝藏」所在处
    "unnamed_potion_formula": "Document 121567",                                 // 无名药剂配方
    "scribbled_notes-3": "Document 121590",                                      // 笔迹潦草的手记
    "neatlywritten_notes-1": "Document 121591",                                  // 笔迹工整的手记
    "notes_left_by_unknown_person": "Document 121592",                           // 不知谁人留下的笔记
    "izmaylov_guards_journal": "Document 121593",                                // 「伊兹梅洛」守卫的日志
    "yettobecompleted_new_high_table_rules": "Document 121594",                  // 未完成的「高桌新律」
    "a_letter_in_a_diary": "Document 121607",                                    // 某人写在日记本中的「信件」
    "investigation_report_into_supernatural_sightings_at_the_opera_house": "Document 121608", // 关于剧院内灵异现象的调查报告
    "okurov_town_sewer_system_design_plan-0": "Document 121730",                 // 《奥古洛夫镇下水道设计方案》
    "sewer_entranceexit_guide": "Document 121614",                               // 《下水道出入指南》
    "nastyas_handdrawn_diagram": "Document 121665",                              // 娜斯佳手绘的示意图
    "young_kids_drawings": "Document 121667",                                    // 幼童们的涂鸦
    "picture_of_nastya_with_her_mom": "Document 121685",                         // 娜斯佳与妈妈的合照
    "records_of_the_orderbearer": "Document 121686",                             // 执行命令者的记录
    "investigation_notes": "Document 121687",                                    // 调查手记
    "grand_duke_alviss_notes": "Document 121690",                                // 矮灵王公的手记
    "the_ashen_travelers_notes": "Document 121701",                              // 蒙灰旅人的记录
    "document_with_yellowed_pages": "Document 121702",                           // 纸页泛黄的文件
    "in_search_of_inspiration": "Document 313021",                               // 画作参考的构想
    // #endregion readables:7.0

    // #region readables:7.1 7.1 前后

    // 其他阅读物
    "request_to_expand_vip_room": "Document 121707",                             // 扩建贵宾室申请书
    "wings_of_starry_winterfrost": "Document 140019",                            // 星苍冬凌之翼
    // #endregion readables:7.1

    // #region readables:7.2 7.2 前后
    // 晶石城一带的现场阅读物
    "investigators_note_i": "Document 313026",                                  // 调查者的手札·其一
    "investigators_note_ii": "Document 313023",                                 // 调查者的手札·其二
    "messy_note": "Document 313024",                                            // 凌乱的笔记
    "an_ancient_survivors_journal": "Document 313025",                          // 古老遗民的手记

    "among_the_winged_peaks": "Document 313027",                                // 《在如翼的山峰之中》
    "days_of_research_at_the_hvergelmir": "Document 313028",                    // 《在「谧源所」进行研究的时日》

    "longforgotten_letter_i": "Document 313029",                                // 尘封已久的信件·其一
    "longforgotten_letter_ii": "Document 313030",                               // 尘封已久的信件·其二
    "scattered_edicts": "Document 313031",                                      // 散落的敕书
    "scattered_letters": "Document 313032",                                     // 散落的信件
    "bloodstained_letter": "Document 313033",                                   // 染血的信件

    "case_record_i": "Document 313034",                                         // 案件档案·其一
    "case_record_ii": "Document 313035",                                        // 案件档案·其二
    "case_record_iii": "Document 313036",                                       // 案件档案·其三
    "case_record_iv": "Document 313037",                                        // 案件档案·其四
    // 以下是任务道具关联的副本；两种语言正文逐页相同，不重复生成阅读物页面。
    // "case_record_i-item": "Document 121770",
    // "case_record_ii-item": "Document 121771",
    // "case_record_iii-item": "Document 121772",
    // "case_record_iv-item": "Document 121773",

    "letter_copy": "Document 121755",                                           // 信件副本
    "suspicious_advertisement": "Document 121756",                              // 可疑的广告
    "between_the_newspaper_pages": "Document 121757",                           // 报纸夹缝

    // #endregion readables:7.2
};

export default data;
