/** @type {import('./data').TaskDirectory} */
// 目录按系列起始时期归档；导出列表按时期倒序，同期沿用此处顺序。
// 章节内以原有编排为主，已确认的前置顺序优先。
// 时期是导航用的粗分，不用于推定单个任务的首次上线版本。
const data = {
    "archon_quests": {
        // #region archon_quests:1.x 1.x 时期
        "wanderers_trail": "Quest 351",                                                    // 流浪者的足迹
        "birds_eye_view": "Quest 352",                                                     // 鸟瞰风物 | 捕风的异乡人
        "unexpected_power": "Quest 353",                                                   // 异常的权柄 | 捕风的异乡人
        "forest_rendezvous": "Quest 355",                                                  // 林间相会 | 捕风的异乡人
        "windriding_knight": "Quest 354",                                                  // 随风而来的骑士 | 捕风的异乡人
        "going_upon_the_breeze": "Quest 360",                                              // 与轻风同行 | 捕风的异乡人
        "city_of_freedom": "Quest 356",                                                    // 自由之都 | 捕风的异乡人
        "dragon_storm": "Quest 357",                                                       // 龙灾 | 捕风的异乡人
        "knights_of_favonius": "Quest 358",                                                // 西风骑士团 | 捕风的异乡人
        "winds_of_the_past": "Quest 306",                                                  // 昔日的风 | 捕风的异乡人
        "crash_course": "Quest 307",                                                       // 骑士的现场教习 | 捕风的异乡人
        "sparks_amongst_the_pages": "Quest 308",                                           // 书页里的电火花 | 捕风的异乡人

        "shadow_over_mondstadt": "Quest 370",                                              // 阴影下的蒙德 | 为了没有眼泪的明天
        "unexpected_encounter": "Quest 371",                                               // 不期而遇 | 为了没有眼泪的明天
        "that_green_fellow": "Quest 372",                                                  // 那个绿色的家伙 | 为了没有眼泪的明天
        "let_the_wind_lead": "Quest 373",                                                  // 听凭风引 | 为了没有眼泪的明天
        "ventis_plan": "Quest 374",                                                        // 温迪的计划 | 为了没有眼泪的明天
        "ventis_new_plan": "Quest 375",                                                    // 温迪的新计划 | 为了没有眼泪的明天
        "wild_escape": "Quest 376",                                                        // 逃亡 | 为了没有眼泪的明天
        "behind_the_scenes-v1.x": "Quest 377",                                             // 幕后谈话 | 为了没有眼泪的明天
        "chasing_shadows": "Quest 20101",                                                  // 追逐暗影 | 为了没有眼泪的明天
        "state_of_the_holy_lyre_der_himmel": "Quest 379",                                  // 至宝的现状 | 为了没有眼泪的明天
        "fallen_tears": "Quest 380",                                                       // 遗落之泪 | 为了没有眼泪的明天
        "hidden_tears": "Quest 381",                                                       // 藏匿之泪 | 为了没有眼泪的明天
        "stolen_tears": "Quest 382",                                                       // 被夺之泪 | 为了没有眼泪的明天
        "crystal_tears": "Quest 383",                                                      // 澄净之泪 | 为了没有眼泪的明天
        "reunion_with_the_dragon": "Quest 384",                                            // 与巨龙重逢 | 为了没有眼泪的明天

        "abyss_mage": "Quest 397",                                                         // 深渊法师 | 巨龙与自由之歌
        "hurdle": "Quest 388",                                                             // 障壁 | 巨龙与自由之歌
        "empty_abode": "Quest 389",                                                        // 无人之家 | 巨龙与自由之歌
        "light_guiding_ceremony": "Quest 390",                                             // 导光仪式 | 巨龙与自由之歌
        "calm_before_the_storm-v1.x-0": "Quest 393",                                       // 在终曲之前 | 巨龙与自由之歌
        "a_long_shot": "Quest 394",                                                        // 为了青色的身影 | 巨龙与自由之歌
        "when_the_wind_dies_down": "Quest 398",                                            // 尾声，风停之后 | 巨龙与自由之歌
        "ending_note": "Quest 396",                                                        // 尾声的尾声 | 巨龙与自由之歌

        "rite_of_descension": "Quest 1000",                                                // 请仙 | 浮世浮生千岩间
        "an_impromptu_change_of_plan": "Quest 1002",                                       // 惊变 | 浮世浮生千岩间
        "wangshu": "Quest 1003",                                                           // 望舒 | 浮世浮生千岩间
        "moulder_of_mountains": "Quest 1008",                                              // 叠山 | 浮世浮生千岩间
        "custodian_of_clouds": "Quest 1009",                                               // 留云 | 浮世浮生千岩间
        "dust_to_dust": "Quest 1018",                                                      // 返尘 | 浮世浮生千岩间

        "an_organization_known_as_wangsheng": "Quest 1010",                                // 往生 | 辞行久远之躯
        "moonfinger": "Quest 1011",                                                        // 指月 | 辞行久远之躯
        "three_poignant_perfumes": "Quest 1012",                                           // 传香 | 辞行久远之躯
        "the_realm_within": "Quest 1014",                                                  // 壶天 | 辞行久远之躯
        "downtown": "Quest 1013",                                                          // 市井 | 辞行久远之躯
        "guizhong": "Quest 1015",                                                          // 归终 | 辞行久远之躯
        "zhonglis_treat": "Quest 1016",                                                    // 邀约 | 辞行久远之躯

        "the_floating_palace": "Quest 1020",                                               // 浮城 | 迫近的客星
        "equilibrium": "Quest 1021",                                                       // 玑衡 | 迫近的客星
        "solitary_fragrance": "Quest 1022",                                                // 孤芳 | 迫近的客星
        "heart_of_glaze": "Quest 1023",                                                    // 离心 | 迫近的客星
        "turning_point": "Quest 1024",                                                     // 回天 | 迫近的客星
        "the_fond_farewell": "Quest 1025",                                                 // 送仙 | 迫近的客星

        "involuntary_sacrifice": "Quest 8000",                                             // 非自愿的祭献 | 我们终将重逢
        "a_herald_without_adherents": "Quest 8001",                                        // 无信者的使徒 | 我们终将重逢
        "dishonorable_trial": "Quest 8002",                                                // 不荣誉的试炼 | 我们终将重逢
        "a_soul_set_apart": "Quest 8003",                                                  // 有隔阂的魂灵 | 我们终将重逢

        "a_path_through_the_storm": "Quest 2000",                                          // 冲破雷暴之法 | 振袖秋风问红叶
        "the_crux_clash": "Quest 2001",                                                    // 南十字武斗会 | 振袖秋风问红叶
        "follow_the_wind": "Quest 2002",                                                   // 一路随风 | 振袖秋风问红叶
        // #endregion archon_quests:1.x

        // #region archon_quests:2.0 2.0 时期
        "three_wishes": "Quest 2003",                                                      // 三个心愿 | 不动鸣神，恒常乐土
        "the_meaning_of_meaningless_waiting": "Quest 2004",                                // 无意义的等待的意义 | 不动鸣神，恒常乐土
        "to_treat_the_wellmeaning_well": "Quest 2005",                                     // 愿仁义之人被仁义以待 | 不动鸣神，恒常乐土
        "a_swordmasters_path_is_paved_with_broken_blades": "Quest 2006",                   // 剑道家的道路铺满剑道梦的碎片 | 不动鸣神，恒常乐土
        "a_flower_blooms_in_a_prison": "Quest 2007",                                       // 于狱中绽放之花 | 不动鸣神，恒常乐土
        "setting_sail": "Quest 2011",                                                      // 起航之日 | 不动鸣神，恒常乐土
        "confessions_of_an_outlander": "Quest 2012",                                       // 异乡人的忏悔录 | 不动鸣神，恒常乐土
        "ritou_escape_plan": "Quest 2013",                                                 // 离岛逃离计划 | 不动鸣神，恒常乐土

        "amidst_stormy_judgment": "Quest 2008",                                            // 在审判的雷鸣声中 | 无念无想，泡影断灭
        "in_the_name_of_the_resistance": "Quest 2009",                                     // 以反抗之人的名义 | 无念无想，泡影断灭
        // #endregion archon_quests:2.0

        // #region archon_quests:2.1 2.1 时期
        "sword_fish_resistance": "Quest 2010",                                             // 剑与鱼与反抗者 | 千手百眼，天下人间
        "those_who_yearn_for_the_gods_gaze": "Quest 2014",                                 // 渴求神明注视之人 | 千手百眼，天下人间
        "delusion": "Quest 2015",                                                          // 邪眼 | 千手百眼，天下人间
        "the_servants_path": "Quest 2016",                                                 // 眷属的践行 | 千手百眼，天下人间
        "proof_of_guilt": "Quest 2017",                                                    // 定罪公文 | 千手百眼，天下人间
        "blind_loyalty_reckless_courage": "Quest 2018",                                    // 愚忠与愚勇 | 千手百眼，天下人间
        "duel_before_the_throne": "Quest 2019",                                            // 御前决斗 | 千手百眼，天下人间
        "the_omnipresent_god": "Quest 2020",                                               // 千手百眼 | 千手百眼，天下人间
        "wishes": "Quest 2021",                                                            // 愿望 | 千手百眼，天下人间
        // #endregion archon_quests:2.1

        // #region archon_quests:2.4 2.4 时期
        "jade_chamber_rising": "Quest 11009",                                              // 琼台玉阁 | 风起鹤归
        "seagaze_sunset": "Quest 11013",                                                   // 鸣海栖霞 | 风起鹤归
        "bygones_times_like_dust_passing": "Quest 11014",                                  // 往事如尘 | 风起鹤归
        "where_the_heart_finds_rest": "Quest 11015",                                       // 此心安处 | 风起鹤归
        // #endregion archon_quests:2.4

        // #region archon_quests:2.6 2.6 时期
        "in_the_depths_an_unexpected_reunion": "Quest 8004",                               // 渊底不期的再会 | 回响渊底的安魂曲
        "the_grave_of_the_guarded": "Quest 8005",                                          // 被守护者的灵柩 | 回响渊底的安魂曲
        "memories_of_inteyvat": "Quest 8006",                                              // 因提瓦特的记忆 | 回响渊底的安魂曲
        "the_black_serpent_knights_glory": "Quest 8007",                                   // 黑蛇骑士的荣光 | 回响渊底的安魂曲
        // #endregion archon_quests:2.6

        // #region archon_quests:2.7 2.7 时期
        "the_unexpected_guest": "Quest 1019",                                              // 意外之客 | 危途疑踪
        "chasmic_maze": "Quest 1028",                                                      // 岩下迷境 | 危途疑踪
        "danger_all_around": "Quest 1029",                                                 // 危机四伏 | 危途疑踪
        "end_of_the_line": "Quest 1030",                                                   // 穷途末路 | 危途疑踪
        "at_tunnels_end_light": "Quest 1031",                                              // 绝处逢生 | 危途疑踪
        // #endregion archon_quests:2.7

        // #region archon_quests:3.x 3.x 时期
        "a_forest_of_change": "Quest 3000",                                                // 林中遇变 | 穿越烟帷与暗林
        "further_observation": "Quest 3001",                                               // 疗养观察 | 穿越烟帷与暗林
        "chronic_illness": "Quest 3002",                                                   // 痼疾 | 穿越烟帷与暗林
        "silent_seeker_of_knowledge": "Quest 3003",                                        // 缄默的求知者 | 穿越烟帷与暗林
        "the_trail_of_the_god_of_wisdom": "Quest 3004",                                    // 智慧之神的踪影 | 穿越烟帷与暗林
        "lost_in_prosperity": "Quest 3005",                                                // 失物匿于繁华 | 穿越烟帷与暗林
        "ever_so_close": "Quest 3006",                                                     // 近在咫尺的目标 | 穿越烟帷与暗林

        "the_coming_of_the_sabzeruz_festival": "Quest 3007",                               // 终将到来的花神诞祭 | 千朵玫瑰带来的黎明
        "the_arrival_of_the_sabzeruz_festival": "Quest 3008",                              // 已然来临的花神诞祭 | 千朵玫瑰带来的黎明
        "the_continuation_of_the_sabzeruz_festival": "Quest 3009",                         // 流转存续的花神诞祭 | 千朵玫瑰带来的黎明
        "the_samsara_of_the_sabzeruz_festival": "Quest 3010",                              // 轮回意志的花神诞祭 | 千朵玫瑰带来的黎明
        "the_causality_of_the_sabzeruz_festival": "Quest 3011",                            // 因果命运的花神诞祭 | 千朵玫瑰带来的黎明
        "the_end_of_the_sabzeruz_festival": "Quest 3012",                                  // 终将结束的花神诞祭 | 千朵玫瑰带来的黎明
        "the_empty_illusions_of_the_sabzeruz_festival": "Quest 3014",                      // 空幻回响的花神诞祭 | 千朵玫瑰带来的黎明
        "dawn": "Quest 3013",                                                              // 黎明 | 千朵玫瑰带来的黎明·尾声

        "like_a_triumphant_hero": "Quest 3016",                                            // 如凯旋的英雄一般 | 迷梦与空幻与欺骗
        "the_gaze_from_a_certain_god": "Quest 3017",                                       // 来自某位「神明」的凝视 | 迷梦与空幻与欺骗
        "the_four_at_loggerheads": "Quest 3018",                                           // 剑拔弩张四人众 | 迷梦与空幻与欺骗

        "the_missing_village_keepers": "Quest 3019",                                       // 失踪的守村人 | 赤土之王与三朝圣者
        "cry_from_the_eleazar_hospital": "Quest 3020",                                     // 魔鳞病医院的哭声 | 赤土之王与三朝圣者
        "secret_of_the_scorching_desert": "Quest 3021",                                    // 热沙中的秘密 | 赤土之王与三朝圣者

        "jnagarbha_day": "Quest 3022",                                                     // 识藏日 | 虚空鼓动，劫火高扬
        "through_the_predawn_night": "Quest 3024",                                         // 行于黎明前夜幕里 | 虚空鼓动，劫火高扬
        "as_by_a_gods_side": "Quest 3025",                                                 // 如临神之畔 | 虚空鼓动，劫火高扬
        "a_toast_to_victory": "Quest 3026",                                                // 请饮下祝胜之酒 | 虚空鼓动，劫火高扬
        "where_the_boat_of_consciousness_lies": "Quest 3028",                              // 意识之舟所至之处 | 虚空鼓动，劫火高扬

        "the_nightbird_falls_at_the_curtains_call": "Quest 3029",                          // 夜中飞鸟坠于三段 | 倾落伽蓝
        "a_dance_of_destruction": "Quest 3030",                                            // 乱世轮舞 | 倾落伽蓝
        "the_kabukimonos_finale": "Quest 3031",                                            // 幕切——倾奇之末 | 倾落伽蓝
        "as_though_morning_dew": "Quest 3032",                                             // 如朝露一般 | 倾落伽蓝

        "destined_encounter": "Quest 8009",                                                // 如命运般的相逢 | 卡利贝尔
        "fortunemocking_pedigree": "Quest 8010",                                           // 嘲弄命运的资格 | 卡利贝尔
        "a_lamenter_at_fates_end": "Quest 8011",                                           // 命运尽头的垂泪者 | 卡利贝尔
        "portended_fate": "Quest 8012",                                                    // 既已写下的命运 | 卡利贝尔
        // #endregion archon_quests:3.x

        // #region archon_quests:4.x 4.x 时期
        "soloists_prologue": "Quest 4004",                                                 // 独舞者的序幕 | 白露与黑潮的序诗
        "the_city_of_rains_and_remembrance": "Quest 4005",                                 // 细雨眷恋之城 | 白露与黑潮的序诗
        "lies_cast_shadows_under_gathered_lights": "Quest 4006",                           // 聚光灯下谎言成影 | 白露与黑潮的序诗

        "like_the_faint_moonlight_of_yesteryear": "Quest 4000",                            // 如同昔日的微茫月明 | 仿若无因飘落的轻雨
        "the_truth_lost_with_the_rain": "Quest 4001",                                      // 真相流逝于雨后 | 仿若无因飘落的轻雨
        "when_all_return_to_the_waters": "Quest 4002",                                     // 当一切回归于水 | 仿若无因飘落的轻雨

        "a_tea_party_most_thorny": "Quest 4011",                                           // 锋芒难掩的茶会 | 向深水中的晨星
        "fortress_of_meropide": "Quest 4012",                                              // 梅洛彼得堡 | 向深水中的晨星
        "the_proscribed_hidden_in_plain_sight": "Quest 4015",                              // 匿于日常之禁忌 | 向深水中的晨星
        "lost_in_deep_seas": "Quest 4018",                                                 // 深海的迷路者 | 向深水中的晨星

        "into_the_deepwater_murk": "Quest 4007",                                           // 探入水底迷雾 | 谕示胎动的终焉之刻
        "the_truth_shrouded_in_shadow": "Quest 4008",                                      // 真相隐于影中 | 谕示胎动的终焉之刻
        "secret_keepers_and_forbidden_zones": "Quest 4009",                                // 守秘者与禁区 | 谕示胎动的终焉之刻
        "calamitous_tread": "Quest 4010",                                                  // 灾厄的脚步 | 谕示胎动的终焉之刻
        "a_moments_respite": "Quest 4019",                                                 // 片刻安宁 | 谕示胎动的终焉之刻

        "meeting_is_also_parting": "Quest 4020",                                           // 相见亦是离别 | 罪人舞步旋
        "hunters_prophets": "Quest 4021",                                                  // 狩猎者，预见者 | 罪人舞步旋
        "apocalypse": "Quest 4022",                                                        // 审判日 | 罪人舞步旋
        "deluge_of_wrathful_waters": "Quest 4023",                                         // 怒涛之灾 | 罪人舞步旋
        "the_opera_of_noirceur_and_blancheur": "Quest 4024",                               // 黑潮与白露的歌剧 | 罪人舞步旋
        "finale": "Quest 4025",                                                            // 终幕礼 | 罪人舞步旋

        "cold_case_commission": "Quest 8019",                                              // 积存已久的委托 | 睡前故事
        "memories_that_should_not_exist": "Quest 8020",                                    // 不应存在的记忆 | 睡前故事
        "worldorder_narration": "Quest 8021",                                              // 以世界之格的诉说 | 睡前故事
        // #endregion archon_quests:4.x

        // #region archon_quests:5.x 5.x 时期
        "natlan_a_new_adventure": "Quest 5000",                                            // 纳塔！新的旅程 | 荣花与炎日之途
        "pilgrimage_of_the_return_of_the_sacred_flame": "Quest 5001",                      // 归火圣夜巡礼 | 荣花与炎日之途
        "home_of_the_hot_springs": "Quest 5002",                                           // 温泉之乡 | 荣花与炎日之途

        "a_decision-v5.0": "Quest 5003",                                                   // 抉择 | 黑石湮落白石下
        "to_reclaim_an_ancient_name": "Quest 5004",                                        // 古名寻回之旅 | 黑石湮落白石下
        "echoes_of_life": "Quest 5005",                                                    // 生命的回响 | 黑石湮落白石下
        "into_eternal_night": "Quest 5006",                                                // 坠入永夜 | 黑石湮落白石下
        "past_and_future": "Quest 5007",                                                   // 过去与未来 | 黑石湮落白石下

        "all_names_are_noble": "Quest 5015",                                               // 皆为崇高之名 | 镜与谜烟的彼方
        "to_whence_the_smoke_drifts": "Quest 5016",                                        // 向着迷烟飘往之处 | 镜与谜烟的彼方
        "the_flickering_light_splits_in_twain": "Quest 5017",                              // 摇曳灯火一分为二 | 镜与谜烟的彼方

        "beneath_the_secret_source": "Quest 5009",                                         // 秘源之下 | 命定将焚的虹光
        "as_one_we_watch_the_setting_sun": "Quest 5010",                                   // 共睹那日之将落 | 命定将焚的虹光
        "the_surging_darkness": "Quest 5011",                                              // 席卷而来的暗潮 | 命定将焚的虹光
        "despair_engulfs_the_heavens": "Quest 5012",                                       // 绝望高悬天之上 | 命定将焚的虹光
        "no_one_fights_alone": "Quest 5013",                                               // 我们不会孤军奋战 | 命定将焚的虹光
        "a_fuel_named_fate": "Quest 5014",                                                 // 名为「命运」的燃料 | 命定将焚的虹光

        "for_the_same_land": "Quest 5026",                                                 // 为同一片土地 | 万火归一

        "subterranean_ruins": "Quest 5022",                                                // 地中残景 | 炽烈的还魂诗
        "as_the_sun_rises_and_sets": "Quest 5023",                                         // 正如日出日落 | 炽烈的还魂诗
        "journey_of_stars_and_flames": "Quest 5024",                                       // 星与火的征途 | 炽烈的还魂诗
        "where_all_hopes_lie": "Quest 5028",                                               // 众望所归 | 炽烈的还魂诗
        "when_all_becomes_a_monument": "Quest 5029",                                       // 当一切镌刻成碑 | 炽烈的还魂诗

        "crimes_one_and_two": "Quest 600",                                                 // 第一及第二罪行 | 悖理
        "the_hunger_of_many": "Quest 601",                                                 // 众生的渴求 | 悖理
        "the_gardener": "Quest 602",                                                       // 园丁 | 悖理

        "the_key_that_unlocks_fate": "Quest 8016",                                         // 命运始动的钥匙 | 你存在的时空
        "savior": "Quest 8017",                                                            // 「救世主」 | 你存在的时空
        "a_space_and_time_without_you": "Quest 8018",                                      // 你所不在的时空 | 你存在的时空

        "flamelets": "Quest 6004",                                                         // 墟火 | 归途
        "smoldering": "Quest 6005",                                                        // 阴燃 | 归途
        "searing": "Quest 6006",                                                           // 逆焰 | 归途
        // #endregion archon_quests:5.x

        // #region archon_quests:6.x 6.x 时期
        "where_the_moon_rises": "Quest 6000",                                              // 月亮升起的地方 | 雪浪与苍林之舞
        "reunion_beneath_the_moonlight": "Quest 6001",                                     // 于月光下重逢 | 雪浪与苍林之舞
        "in_the_shadows_of_night": "Quest 6002",                                           // 在夜的阴影中 | 雪浪与苍林之舞

        "fulminations_and_undercurrents": "Quest 6007",                                    // 轰鸣与暗涌 | 尘与灯的挽歌
        "the_dark_side_of_memory": "Quest 6008",                                           // 窥见记忆的暗面 | 尘与灯的挽歌
        "one_there_was_who_hunted_the_moon": "Quest 6009",                                 // 曾有人追猎月亮 | 尘与灯的挽歌
        "the_ashenwhite_order_burns": "Quest 6010",                                        // 灰白的秩序熊熊燃烧 | 尘与灯的挽歌
        "rest_beyond_reach": "Quest 6011",                                                 // 遥不可及的安息 | 尘与灯的挽歌

        "hidden_in_the_shadows": "Quest 6012",                                             // 匿于阴影 | 不存在的国土
        "special_operation": "Quest 6013",                                                 // 特别行动 | 不存在的国土
        "everlasting_as_the_moon-v6.1": "Quest 6014",                                      // 如月长存 | 不存在的国土

        "all_is_foretold": "Quest 6018",                                                   // 皆为预言 | 回望湮灭的月光
        "dance_of_death_serpent_and_scorpion": "Quest 6019",                               // 蛇与蝎的亡命舞 | 回望湮灭的月光
        "echoes_of_fate": "Quest 6020",                                                    // 命运的回声 | 回望湮灭的月光

        "in_the_shifting_light_of_the_moon": "Quest 6025",                                 // 月影轮番登台 | 终北的夜行诗
        "ripples_that_will_never_reach": "Quest 6026",                                     // 无法传达的涟漪 | 终北的夜行诗

        "where_does_her_name_rest": "Quest 6024",                                          // 名于何处？ | 散于晨雾的月芒
        "the_night_the_moon_returns_home": "Quest 6027",                                   // 月亮回家的夜晚 | 散于晨雾的月芒
        "return_to_the_moon": "Quest 6028",                                                // 回到月亮上去 | 散于晨雾的月芒

        "moonless_night": "Quest 6003",                                                    // 无月之夜 | 如果在冬夜，一个旅人
        "where_our_space_and_time_intersect": "Quest 6022",                                // 你我交错的时空 | 如果在冬夜，一个旅人
        "tracing_the_footsteps_of_the_past": "Quest 6023",                                 // 循着过往的足迹 | 如果在冬夜，一个旅人

        "the_first_sliver_of_moonlight": "Quest 6015",                                     // 最初的那抹月光 | 真实之月
        "descending_moon": "Quest 6016",                                                   // 月之将坠 | 真实之月
        "welkin_moons_homecoming": "Quest 6017",                                           // 空月归乡 | 真实之月

        "where_flowers_awaken": "Quest 3034",                                              // 花于何处醒来 | 身土坏空，五蕴识转
        "a_divergence_leading_to_oneself": "Quest 3035",                                   // 通向自我的歧途 | 身土坏空，五蕴识转
        "ancient_shadows_reemerge": "Quest 3036",                                          // 旧影重现 | 身土坏空，五蕴识转

        "darkness_looming": "Quest 6034",                                                  // 幽暗时分 | 道成千壑，因果异灭
        "a_tower_unto_wisdom_and_folly": "Quest 6035",                                     // 妄念与真知的通天塔 | 道成千壑，因果异灭
        "truth_amongst_the_pages_of_purana": "Quest 6036",                                 // 虚空劫灰往世书 | 道成千壑，因果异灭
        "your_past_is_like_a_garden": "Quest 6038",                                        // 你的往事如一座花园 | 道成千壑，因果异灭
        // #endregion archon_quests:6.x

        // #region archon_quests:7.0 7.0 时期
        "into_the_wind_into_the_frigid_north": "Quest 7011",                              // 逆风向苦寒之北 | 无神怜爱的雪国
        "gunfire_in_the_silent_lands": "Quest 7012",                                      // 沉寂之地的枪声 | 无神怜爱的雪国
        "great_deeds_on_the_tundra": "Quest 7013",                                        // 冰原上的伟业 | 无神怜爱的雪国
        "silence_alone_is_disfavored": "Quest 7014",                                      // 唯沉默不受眷顾 | 无神怜爱的雪国

        "the_white_curtain_falls": "Quest 7005",                                          // 白幕降下 | 死魂灵的夜曲
        "leleks_confession": "Quest 7006",                                                // 莱莱可的自白 | 死魂灵的夜曲
        "winters_mysterious_silence": "Quest 7007",                                       // 冬日静默如谜 | 死魂灵的夜曲
        "wraiths_nocturne": "Quest 7008",                                                 // 死魂灵的夜曲
        "mistilteinn": "Quest 7009",                                                      // 槲寄生 | 死魂灵的夜曲

        // 7.0 · 魔神任务相关的隐藏流程
        "quest_7004": "Quest 7004, File 7004",                                           // 隐藏；魔神任务前置
        "quest_7000": "Quest 7000, File 7000",                                           // 隐藏；沉寂之地的枪声后
        "quest_7001": "Quest 7001, File 7001",                                           // 隐藏；冰原上的伟业后
        "quest_7032": "Quest 7032, File 7032",                                           // 隐藏；冰原上的伟业、槲寄生关联
        "quest_7010": "Quest 7010, File 7010",                                           // 隐藏；莱莱可的自白、死魂灵的夜曲关联
        // "quest_7002": "Quest 7002, File 7002",                                        // 源步骤标注废弃
        // "quest_7003": "Quest 7003, File 7003",                                        // 源任务标注废弃、未发布
        // #endregion archon_quests:7.0

        // #region archon_quests:7.1 7.1 时期
        "light_and_shadow_intertwined": "Quest 7015",                                     // 溯见光影交织 | 白夜似梦初醒
        "sparks_converging_upon_the_tundra": "Quest 7016",                                // 星火交汇于冻原 | 白夜似梦初醒
        "one_move_left_to_make": "Quest 7017",                                            // 仅此一着 | 白夜似梦初醒

        "delusion-v7.1": "Quest 7018",                                                    // 邪眼 | 往冥府的安魂歌
        "etched_in_time": "Quest 7019",                                                   // 被镌刻的时光 | 往冥府的安魂歌
        "black_feathers_scattered_at_parting": "Quest 7020",                              // 于饯别之时散落的黑羽 | 往冥府的安魂歌
        // #endregion archon_quests:7.1

        // #region archon_quests:7.2 7.2 时期
        "like_melting_snow": "Quest 7030, File 3450324022827115066",                      // 如同消融的积雪 | 坏灭肇始之时
        "a_step_toward_the_future": "Quest 7031, File 16072349837766113727",              // 迈向未来的一步 | 坏灭肇始之时

        "trial_of_the_usurper": "Quest 7023, File 12438726260417931493",                  // 僭越者的试炼 | 寄自彼岸的昨日
        "wind_and_freedom": "Quest 7029, File 1174891564428695060",                       // 风和自由 | 寄自彼岸的昨日
        "thunder_and_eternity": "Quest 7025, File 16555640600696790328",                  // 雷和永恒 | 寄自彼岸的昨日
        "nature_and_wisdom": "Quest 7026, File 7606547837708939806",                      // 草和智慧 | 寄自彼岸的昨日
        "fire_and_war": "Quest 7027, File 17502591683140777959",                          // 火和战争 | 寄自彼岸的昨日
        "knocking_at_the_door_to_the_final_act": "Quest 7028, File 3534966531536129561",  // 叩响终幕之门 | 寄自彼岸的昨日
        "quest_7038": "Quest 7038, File 13862417868510565580",                            // (隐藏任务，有实际对话)

        // 魔神任务的隐藏前置与流程控制；依据实际前置关系归入 7.2。
        "quest_7022": "Quest 7022, File 16475856077945900244",                            // 隐藏流程；无正式标题
        "quest_7039": "Quest 7039, File 8416263974986488139",                             // 隐藏流程；无正式标题
        "quest_7040": "Quest 7040, File 8747105927402459818",                             // 隐藏流程；无正式标题
        "quest_7043": "Quest 7043, File 7380404241042837457",                             // 隐藏流程；无正式标题
        // #endregion archon_quests:7.2
    },
    "story_quests": {
        // #region story_quests:1.x 1.x 时期
        "glide_with_the_wind": "Quest 481",                                                // 风之翼随风而起 | 风、勇气和翅膀
        "license_to_glide": "Quest 480",                                                   // 飞行的许可 | 风、勇气和翅膀
        "mondstadt_glider": "Quest 427",                                                   // 蒙德城的飞行者 | 风、勇气和翅膀
        "they_call_him_raptor": "Quest 484",                                               // 那家伙叫「怪鸟」 | 风、勇气和翅膀
        "outrider_style": "Quest 485",                                                     // 侦察骑士的作风 | 风、勇气和翅膀

        "kaeyas_troubles": "Quest 461",                                                    // 凯亚的难题 | 海盗秘宝
        "mystery_of_the_arcadian_ruins": "Quest 462",                                      // 阿卡狄亚遗迹之谜 | 海盗秘宝
        "kaeyas_gain": "Quest 463",                                                        // 凯亚的收获 | 海盗秘宝

        "troublesome_work": "Quest 10100",                                                 // 麻烦的工作 | 麻烦的工作
        "lost_book": "Quest 10101",                                                        // 遗失之书 | 麻烦的工作

        "wolves_territory": "Quest 451",                                                   // 奔狼的领土 | 卢皮卡的意义
        "another_day_as_an_outrider": "Quest 452",                                         // 侦察骑士，又一天！ | 卢皮卡的意义
        "ravaged_by_wolves": "Quest 453",                                                  // 所谓狼藉 | 卢皮卡的意义
        "fates_chosen_lupical": "Quest 454",                                               // 卢皮卡，即是命运的选择 | 卢皮卡的意义

        "legend_of_the_darknight_hero": "Quest 464",                                       // 暗夜英雄的传说 | 暗夜英雄的不在场证明
        "darknight_heros_crisis": "Quest 465",                                             // 暗夜英雄的危机 | 暗夜英雄的不在场证明
        "darknight_heros_alibi": "Quest 466",                                              // 暗夜英雄的不在场证明 | 暗夜英雄的不在场证明

        "who_is_mondstadts_strongest_fighter": "Quest 10200",                              // 「蒙德最强战力」之争 | 真正的宝物
        "the_mystery_of_the_girl_in_reds_treasure": "Quest 10201",                         // 「红衣女孩宝物」之谜 | 真正的宝物
        "a_very_volatile_treasure": "Quest 10202",                                         // 「骑士团的宝物」其人 | 真正的宝物

        "when_the_west_wind_arises": "Quest 486",                                          // 西风吹拂的日常 | 骑士团长的一日假期
        "margarets_longing": "Quest 487",                                                  // 委托人玛格丽特的思念 | 骑士团长的一日假期
        "charles_troubles": "Quest 488",                                                   // 委托人查尔斯的烦恼 | 骑士团长的一日假期
        "saras_worries": "Quest 489",                                                      // 委托人莎拉的忧愁 | 骑士团长的一日假期
        "masters_day_off": "Quest 490",                                                    // 骑士团长的一日假期 | 骑士团长的一日假期

        "a_childs_secret": "Quest 10110",                                                  // 童心的隐秘 | 若你困于无风之地
        "the_south_wind_brings_adventure": "Quest 10111",                                  // 南风与冒险 | 若你困于无风之地
        "lionfangs_legacy": "Quest 10112",                                                 // 狮牙之牙 | 若你困于无风之地
        "should_you_be_trapped_in_a_windless_land": "Quest 10113",                         // 若你困于无风之地 | 若你困于无风之地

        "astrology_and_the_50year_pact": "Quest 10500",                                    // 占星术与五十年之约 | 在此世的星空之外
        "to_mondstadt": "Quest 10501",                                                     // 向蒙德进发 | 在此世的星空之外
        "a_bewildering_fate": "Quest 10502",                                               // 扑朔迷离的命运 | 在此世的星空之外

        "the_rumored_alchemist": "Quest 11040",                                            // 传闻中的炼金术士 | 旅行者观察报告
        "the_genius_researcher_and_the_seed_of_another_world": "Quest 11041",              // 天才学者与异世之种 | 旅行者观察报告
        "the_first_experiment_elements": "Quest 11042",                                    // 实验之一，元素 | 旅行者观察报告
        "the_third_experiment_life": "Quest 11043",                                        // 实验之三，生命 | 旅行者观察报告
        "the_second_experiment_the_world": "Quest 11044",                                  // 实验之二，世界 | 旅行者观察报告
        "the_final_experiment_withering_glory": "Quest 11045",                             // 实验之末，枯荣 | 旅行者观察报告

        "little_chef_on_a_hunt": "Quest 11000",                                            // 狩猎中的小厨师 | 蒙德食遇之旅
        "cooking_appointment": "Quest 11001",                                              // 料理之约 | 蒙德食遇之旅
        "secret_ingredient": "Quest 11002",                                                // 一锤定音的食材 | 蒙德食遇之旅
        "lucky_find": "Quest 11003",                                                       // 意外的收获 | 蒙德食遇之旅
        "present_from_the_past": "Quest 11004",                                            // 远古的馈赠 | 蒙德食遇之旅
        "cooking_showdown": "Quest 11005",                                                 // 料理对决 | 蒙德食遇之旅

        "justice_for_books_sake": "Quest 12000",                                           // 寻书巧遇江湖事 | 江湖不问出处
        "know_thyself_know_thy_enemy": "Quest 12001",                                      // 知己知彼定良策 | 江湖不问出处
        "calm_before_the_storm-v1.x-1": "Quest 12002",                                     // 山雨欲来风满楼 | 江湖不问出处
        "justice_is_its_own_reward": "Quest 12003",                                        // 淡泊名利侠客行 | 江湖不问出处

        "across_the_sea": "Quest 11010",                                                   // 远渡重洋的邂逅 | 独眼小宝总动员
        "teucers_terrific_tour": "Quest 11011",                                            // 托克的璃月见闻录 | 独眼小宝总动员
        "defender_of_childhood_dreams": "Quest 11012",                                     // 童话里的守梦人 | 独眼小宝总动员

        "shadow_of_yore": "Quest 11020",                                                   // 旧日之影 | 盐花
        "vortexs_wake": "Quest 11021",                                                     // 漩涡之遗 | 盐花
        "a_ruin_under_lock_and_key": "Quest 11022",                                        // 深锁之迹 | 盐花
        "farewell_sweet_salt": "Quest 11023",                                              // 慈盐之末 | 盐花
        "a_record_of_all_things": "Quest 11024",                                           // 万象之录 | 盐花
        "strange_sights_stolen_souls": "Quest 11120",                                      // 世多古怪，横生盗匪 | 匪石
        "truth_in_the_stones": "Quest 11121",                                              // 事出有因，矿山奇石 | 匪石
        "shifting_earth_and_lost_threads_come_to_light": "Quest 11122",                    // 易地则明，失线则弗 | 匪石
        "amidst_chaos_the_rock_is_unmoved": "Quest 11123",                                 // 变乱似流，磐石不转 | 匪石

        "the_illuminated_beast_of_the_sea_of_clouds": "Quest 11030",                       // 云之海的仙兽 | 云之海，人之海
        "a_secretary_in_a_sea_of_humanity": "Quest 11031",                                 // 人之海的秘书 | 云之海，人之海
        "a_pact_that_crosses_time": "Quest 11032",                                         // 跨越时间的托付 | 云之海，人之海

        "the_master_of_stars_deception": "Quest 11100",                                    // 掇星攫辰惑众心 | 槐柯胡蝶，傩佑之梦
        "glimmers_of_the_vigilant_yaksha": "Quest 11101",                                  // 护法夜叉前踪疑 | 槐柯胡蝶，傩佑之梦
        "the_purging_of_evil": "Quest 11102",                                              // 靖妖祓恶起傩舞 | 槐柯胡蝶，傩佑之梦
        "insights_of_drifting_dreams": "Quest 11103",                                      // 诸境神游忽觉迷 | 槐柯胡蝶，傩佑之梦

        "the_mysterious_wangsheng_parlor": "Quest 11110",                                  // 神秘的「往生堂」 | 奈何蝶飞去
        "in_pursuit_of_a_phantom": "Quest 11111",                                          // 寻找不存在之人 | 奈何蝶飞去
        "friendships_wishes_and_regrets": "Quest 11112",                                   // 友情，愿望与遗憾 | 奈何蝶飞去
        "perfect_sendoff": "Quest 11113",                                                  // 为了圆满的送别 | 奈何蝶飞去

        "shadow_of_the_past": "Quest 10120",                                               // 旧日的阴云 | 浪花不再归海
        "speech_and_etiquette": "Quest 10121",                                             // 谈吐与仪态 | 浪花不再归海
        "through_the_motions_to_the_heart": "Quest 10122",                                 // 循礼知心 | 浪花不再归海
        // #endregion story_quests:1.x

        // #region story_quests:2.x 2.x 时期
        "a_private_commission": "Quest 12004",                                             // 私人委托 | 鹤与白兔的诉说
        "woven_wishes": "Quest 12005",                                                     // 丝织之愿 | 鹤与白兔的诉说
        "food_from_afar": "Quest 12006",                                                   // 他乡之食 | 鹤与白兔的诉说
        "lasting_promise": "Quest 12007",                                                  // 恒久之约 | 鹤与白兔的诉说
        "with_you": "Quest 12008",                                                         // 愿与君同 | 鹤与白兔的诉说

        "the_firework_girls_strange_stories": "Quest 12010",                               // 烟花少女与奇妙童话 | 如梦如电的隽永
        "expectations_not_to_be_betrayed": "Quest 12011",                                  // 不可辜负的期待 | 如梦如电的隽永
        "a_sliver_of_hope": "Quest 12012",                                                 // 一线希望 | 如梦如电的隽永
        "together_under_the_fireworks": "Quest 12013",                                     // 同在烟花之下 | 如梦如电的隽永

        "the_lonesome_euthymia": "Quest 12015",                                            // 将军孤居净土 | 影照浮世风流
        "to_traverse_the_mortal_plane": "Quest 12016",                                     // 浮世遍历风流 | 影照浮世风流
        "the_fabric_of_constancy": "Quest 12017",                                          // 质料恒常无易 | 影照浮世风流
        "to_hear_mortal_hearts": "Quest 12018",                                            // 且闻天下人心 | 影照浮世风流
        "cleansing_light": "Quest 12040",                                                  // 涤荡秽浊之光 | 须臾百梦
        "farewell_to_the_past": "Quest 12041",                                             // 断绝旧日之途 | 须臾百梦
        "radiant_sakura": "Quest 12042",                                                   // 熠熠生辉之樱 | 须臾百梦

        "watatsumi_sightseeing": "Quest 12020",                                            // 海祇见闻 | 兵戈梦去，春草如茵
        "rumors_abound": "Quest 12021",                                                    // 流言疑云 | 兵戈梦去，春草如茵
        "her_secret": "Quest 12022",                                                       // 她的秘密 | 兵戈梦去，春草如茵
        "victory_banquet": "Quest 12023",                                                  // 庆功晚宴 | 兵戈梦去，春草如茵
        "new_beginning": "Quest 12024",                                                    // 新的开始 | 兵戈梦去，春草如茵

        "the_onis_evil": "Quest 12009",                                                    // 鬼之恶 | 赤金魂
        "the_onis_justice": "Quest 12025",                                                 // 鬼之义 | 赤金魂
        "the_onis_pride": "Quest 12026",                                                   // 鬼之傲 | 赤金魂

        "mysterious_urban_legend": "Quest 12028",                                          // 神秘怪谈 | 鸣神御祓祈愿祭
        "friendship_in_writing": "Quest 12029",                                            // 以文会友 | 鸣神御祓祈愿祭
        "a_centurieslong_dream": "Quest 12030",                                            // 百年一梦 | 鸣神御祓祈愿祭
        "banquet_of_parting": "Quest 12031",                                               // 筵席终散 | 鸣神御祓祈愿祭

        "new_shoots_from_old_branches": "Quest 12033",                                     // 旧枝新芽 | 梧桐一叶落
        "the_truth_is_also_a_lie": "Quest 12034",                                          // 真实亦是谎言 | 梧桐一叶落
        "the_wind_settles": "Quest 12035",                                                 // 棋定风寂 | 梧桐一叶落

        "sevenstar_selection": "Quest 11018",                                              // 七星选拔 | 棋生断处
        "candidature_analysis": "Quest 11019",                                             // 知人知面 | 棋生断处
        "foregone_conclusion": "Quest 11026",                                              // 落子定局 | 棋生断处

        "upon_the_plain_a_purple_shadow": "Quest 12037",                                   // 平野现紫影 | 陌野不识故人
        "through_the_mist_a_name_unveiled": "Quest 12038",                                 // 乱象识真面 | 陌野不识故人
        "ere_the_end_a_glance_back": "Quest 12039",                                        // 穷途望归路 | 陌野不识故人
        // #endregion story_quests:2.x

        // #region story_quests:3.x 3.x 时期
        "the_start_of_contamination": "Quest 13000",                                       // 污染之始 | 没有答案的课题
        "into_the_hinterland": "Quest 13001",                                              // 深入腹地 | 没有答案的课题
        "heart_of_the_machine": "Quest 13002",                                             // 机械之心 | 没有答案的课题
        "garden_memories": "Quest 13003",                                                  // 花园回忆 | 没有答案的课题

        "the_warm_rhythm_of_the_streets": "Quest 13006",                                   // 街头巷尾的温暖韵律 | 致智慧者
        "show_canceled": "Quest 13007",                                                    // 当剧目不再上演 | 致智慧者
        "the_reason_we_are_gathered_here": "Quest 13008",                                  // 团聚于此的意义 | 致智慧者

        "suspicious_smuggling_case": "Quest 13009",                                        // 走私疑案 | 沉沙归寂
        "chain_of_interests": "Quest 13010",                                               // 利益链条 | 沉沙归寂
        "all_returns_to_silence": "Quest 13011",                                           // 终归沉寂 | 沉沙归寂

        "dream_of_awakening": "Quest 13013",                                               // 复苏之梦 | 余温
        "dream_of_falling": "Quest 13014",                                                 // 坠落之梦 | 余温
        "dream_of_farewell": "Quest 13015",                                                // 告别之梦 | 余温
        "where_lies_the_path_home": "Quest 13019",                                         // 若忘记家在何处 | 归乡
        "what_shape_does_the_self_hold": "Quest 13027",                                    // 若忘记我为何物 | 归乡

        "fragmented_testimony": "Quest 13020",                                             // 破碎证言 | 乌合的虚像
        "a_thorough_investigation": "Quest 13021",                                         // 明察暗访 | 乌合的虚像
        "pride_and_prejudice": "Quest 13022",                                              // 傲慢偏见 | 乌合的虚像

        "shade_upon_red_silk": "Quest 13024",                                              // 黑染红绸 | 「狮之血」
        "annals_of_the_scarlet_sands": "Quest 13025",                                      // 赤沙旧事 | 「狮之血」
        "sinceritys_facade": "Quest 13026",                                                // 伪貌真心 | 「狮之血」

        "the_search_for_a_physician": "Quest 11027",                                       // 寻医 | 「医心」
        "the_quest_for_a_cure": "Quest 11028",                                             // 问药 | 「医心」
        "the_formula_for_a_miracle": "Quest 11029",                                        // 求方 | 「医心」

        "the_seeker_of_a_meteor_shower": "Quest 13030",                                    // 呼唤流星之人 | 拾星之旅
        "all_things_flawless_and_pure": "Quest 13031",                                     // 纯净无瑕之物 | 拾星之旅
        "a_flower_that_blooms_across_the_sky": "Quest 13032",                              // 横贯天际之花 | 拾星之旅
        // #endregion story_quests:3.x

        // #region story_quests:4.x 4.x 时期
        "the_phantom_thiefs_reappearance": "Quest 14000",                                  // 怪盗重现人间 | 被遗忘的怪盗
        "the_magicians_secret": "Quest 14001",                                             // 魔术师的秘密 | 被遗忘的怪盗
        "the_truest_thing": "Quest 14002",                                                 // 真实之物 | 被遗忘的怪盗
        "the_interview": "Quest 14003",                                                    // 采访 | 被遗忘的怪盗

        "a_familiar_threat": "Quest 14007",                                                // 似曾相识的威胁 | 往日留痕
        "eversurging_memories": "Quest 14008",                                             // 翻涌不歇的回忆 | 往日留痕
        "in_a_new_light": "Quest 14009",                                                   // 旧事新解 | 往日留痕

        "an_opportunity_for_rebirth": "Quest 14004",                                       // 重生的契机 | 于怨嗟之地重生
        "the_proud_beret_society": "Quest 14005",                                          // 以「檐帽会」为傲 | 于怨嗟之地重生
        "its_what_he_deserves": "Quest 14006",                                             // 罪有应得 | 于怨嗟之地重生

        "to_yesterday": "Quest 14010",                                                     // 敬昨日 | 「水的女儿」
        "whither_should_the_water_flow": "Quest 14011",                                    // 水应流向何方 | 「水的女儿」
        "this_life_just_like_a_light_trickle_of_song": "Quest 14012",                      // 轻歌涓浅，恰如此生 | 「水的女儿」

        "shimmering_memories": "Quest 14015",                                              // 波光粼粼的回忆 | 共渡潮落
        "lost_and_inherited": "Quest 14016",                                               // 遗落与传承 | 共渡潮落
        "yesterdays_tears_tomorrows_light": "Quest 14017",                                 // 昔日之泪，明日之灯 | 共渡潮落

        "leisurely_chatter": "Quest 11033",                                                // 闲话家常 | 千里月明
        "a_search_for_secrets": "Quest 11034",                                             // 寻秘四方 | 千里月明
        "lovely_dreams": "Quest 11035",                                                    // 酣然一梦 | 千里月明

        "where_honed_blades_clash": "Quest 14020",                                         // 铓锋交错之间 | 当他们谈起今夜
        "stained_spots": "Quest 14021",                                                    // 衣上的污点 | 当他们谈起今夜
        "the_woven_and_the_cut": "Quest 14022",                                            // 所织与所斩 | 当他们谈起今夜

        "the_child_who_doesnt_exist": "Quest 14023",                                       // 不存在的小孩 | 炉火熄灭之际
        "sea_breeze_rendezvous": "Quest 14024",                                            // 海风中的相会 | 炉火熄灭之际
        "birds_in_a_cage": "Quest 14025",                                                  // 困于笼中之鸟 | 炉火熄灭之际
        "into_the_sunlight": "Quest 14026",                                                // 步入阳光之下 | 炉火熄灭之际

        "judgment_day": "Quest 14031",                                                     // 「审判之时」 | 夜色无声
        "hunters_gathering": "Quest 14032",                                                // 猎人们的相聚 | 夜色无声
        "buried_honor": "Quest 14033",                                                     // 被埋藏的荣耀 | 夜色无声
        "vanquishing_phantoms": "Quest 14034",                                             // 逐猎魔影 | 夜色无声

        "the_mysterious_letter": "Quest 13035",                                            // 神秘的信件 | 守诺者
        "after_repose": "Quest 13036",                                                     // 休憩之余 | 守诺者
        "footprints_sunken_beneath_the_sands": "Quest 13037",                              // 沉沙下的足迹 | 守诺者
        "sage_of_sages": "Quest 13038",                                                    // 众贤之贤 | 守诺者
        "the_dead_past_is_the_living_present": "Quest 13039",                              // 往事亦新事 | 守诺者

        "beauty_expert": "Quest 14027",                                                    // 美容专家 | 谎言的温度
        "switcheroo": "Quest 14028",                                                       // 偷梁换柱 | 谎言的温度
        "underground_crime": "Quest 14029",                                                // 地下的罪行 | 谎言的温度
        "the_truth_of_what_was": "Quest 14030",                                            // 曾经的真相 | 谎言的温度

        "top_note_floral_debt": "Quest 14037",                                             // 前调·花债 | 花债血偿
        "middle_note_blood_due": "Quest 14038",                                            // 中调·血偿 | 花债血偿
        "base_note_auguste": "Quest 14039",                                                // 后调·奥古斯都 | 花债血偿
        // #endregion story_quests:4.x

        // #region story_quests:5.x 5.x 时期
        "those_searching_for_the_mysterious_island": "Quest 15005",                        // 寻找神秘岛的人 | 寻找神秘岛的人
        "the_legend_of_the_mysterious_island": "Quest 15006",                              // 神秘岛的传说 | 神秘岛的传说
        "someone_trustworthy": "Quest 15007",                                              // 值得托付之人 | 神秘岛之旅
        "where_the_koholasaurs_gather": "Quest 15008",                                     // 鳍游龙的聚会 | 神秘岛之旅
        "the_riddle_of_sea_and_sky": "Quest 15009",                                        // 天空与海的谜题 | 神秘岛之旅
        "the_mysterious_islands_truth": "Quest 15010",                                     // 神秘岛的真相 | 神秘岛之旅

        "a_mysterious_visitor_from_huitztlan": "Quest 15000",                              // 维茨特兰的神秘访客 | 维茨特兰的神秘访客
        "a_heros_rite": "Quest 15001",                                                     // 英雄的仪式 | 英雄的仪式
        "kinichs_deal": "Quest 15002",                                                     // 基尼奇的交易 | 基尼奇的交易
        "i_flame_bearer": "Quest 15003",                                                   // 我，游火人 | 基尼奇的交易
        "the_last_turnfire_night": "Quest 15004",                                          // 最后的回火夜 | 基尼奇的交易

        "tepetli_dissonance": "Quest 15012",                                               // 嵴锋的异响 | 嵴锋的异响
        "hoarse_echoes": "Quest 15017",                                                    // 喑哑的回声 | 喑哑的回声
        "threadlike_whispers": "Quest 15013",                                              // 如缕的低诉 | 抑扬的吟咏
        "a_faint_signal_lingers": "Quest 15014",                                           // 萦转的微讯 | 抑扬的吟咏
        "wailing_cacophony": "Quest 15015",                                                // 裂鸣的悲音 | 抑扬的吟咏
        "serenitys_reprise": "Quest 15016",                                                // 宁和的归韵 | 抑扬的吟咏

        "the_wingless_one_of_tlalocan": "Quest 15019",                                     // 特拉洛坎的失翼者 | 特拉洛坎的失翼者
        "the_night_before_the_trial": "Quest 15020",                                       // 试炼前夜 | 试炼前夜
        "tracks_through_the_wilderness": "Quest 15021",                                    // 荒野寻迹 | 枪与翼
        "mortal_pursuit": "Quest 15022",                                                   // 亡命追缉 | 枪与翼
        "time_for_the_showdown": "Quest 15023",                                            // 对决之刻 | 枪与翼

        "calling_from_the_masters_of_the_nightwind": "Quest 15024",                        // 来自烟谜主的使命 | 来自烟谜主的使命
        "legendary_color": "Quest 15025",                                                  // 传说中的「色彩」 | 传说中的「色彩」
        "a_commission_catches_you_in_natlan": "Quest 15026",                               // 追到纳塔的委托 | 七彩之战的真相
        "please_great_shaman": "Quest 15027",                                              // 拜托了，大萨满女士 | 七彩之战的真相
        "sevenhued_ruins": "Quest 15028",                                                  // 七彩之遗 | 七彩之战的真相
        "the_color_of_memory": "Quest 15029",                                              // 记忆的颜色 | 七彩之战的真相

        "after_the_peace": "Quest 5032",                                                   // 和平之后 | 正如那烈日
        "a_new_pilgrimage": "Quest 5033",                                                  // 全新的巡礼 | 正如那烈日
        "hearken_ye_who_have_returned": "Quest 5034",                                      // 聆听，归来者 | 正如那烈日

        "encounter_in_the_realm_of_dreams": "Quest 12044",                                 // 梦中的邂逅 | 食梦者的忧郁
        "crisis_at_the_aisa_bathhouse": "Quest 12045",                                     // 秋沙钱汤的经营危机 | 食梦者的忧郁
        "a_deceit_called_happiness": "Quest 12046",                                        // 名为快乐的谎言 | 食梦者的忧郁
        "descendant_of_nightmares": "Quest 12047",                                         // 梦魇的孑遗 | 食梦者的忧郁
        "afterword-v5.4": "Quest 12048",                                                   // 后日谈 | 食梦者的忧郁

        "ardent_land_of_plenty": "Quest 15018",                                            // 炽热的沃陆 | 炽热的沃陆
        "orchard_repose": "Quest 15033",                                                   // 果园小憩 | 果园小憩
        "sage_supreme": "Quest 15030",                                                     // 至贤者 | 田地里的蕈息
        "the_meaning_of_courage": "Quest 15031",                                           // 何谓勇气 | 田地里的蕈息
        "smokeless_war": "Quest 15032",                                                    // 没有硝烟的战争 | 田地里的蕈息

        "shaped_by_fame": "Quest 14044",                                                   // 以声名塑形 | 珍上至珍
        "roasted_by_flames": "Quest 14045",                                                // 以炽焰炙烤 | 珍上至珍
        "icefrosted_endgame": "Quest 14046",                                               // 以冰霜粉饰 | 珍上至珍

        "sinister_undercurrent": "Quest 15034",                                            // 暗涌 | 星与夜的低语
        "special_training-v5.7": "Quest 15035",                                            // 特训 | 星与夜的低语
        "all_devouring": "Quest 15036",                                                    // 吞星 | 星与夜的低语
        "heart_and_mind": "Quest 15037",                                                   // 心相 | 星与夜的低语
        "unbounded": "Quest 15038",                                                        // 无垠 | 星与夜的低语
        // #endregion story_quests:5.x

        // #region story_quests:6.x 6.x 时期
        "a_mothers_last_wish": "Quest 16000",                                              // 一位母亲的遗愿 | 名为故事的魔法
        "a_prophecy_from_the_past": "Quest 16001",                                         // 来自过去的预言 | 名为故事的魔法
        "fates_accursed_wiles": "Quest 16002",                                             // 命运的诡计 | 名为故事的魔法
        "revelation_beneath_the_stars": "Quest 16003",                                     // 星空降下的启示 | 名为故事的魔法
        "the_solution_of_fate": "Quest 16004",                                             // 命运的题解 | 名为故事的魔法
        "interlude_a_moments_rest-v6.2-0": "Quest 16005",                                  // 幕间小憩 | 名为故事的魔法
        "interlude_a_moments_rest-v6.2-1": "Quest 16006",                                  // 幕间小憩 | 名为故事的魔法
        "interlude_a_moments_rest-v6.2-2": "Quest 16007",                                  // 幕间小憩 | 名为故事的魔法
        "interlude_a_moments_rest-v6.2-3": "Quest 16008",                                  // 幕间小憩 | 名为故事的魔法

        "triumphant_warrior": "Quest 16009",                                               // 凯旋的远征者 | 致予远征之人
        "fated_warrior": "Quest 16010",                                                    // 命运的远征者 | 致予远征之人
        "lonely_warrior": "Quest 16011",                                                   // 孤独的远征者 | 致予远征之人

        "the_championship_begins": "Quest 16018, File 16018",                              // 祭礼开幕 | 飞向归羽声
        "twice_upon_a_gaze": "Quest 16019, File 16019",                                    // 两次视线的交汇 | 飞向归羽声
        "tread_the_right_path": "Quest 16020, File 16020",                                 // 行于正确之路 | 飞向归羽声

        "a_knights_merit": "Quest 10011",                                                  // 骑士之勋绩 | 骑士之铭
        "a_knights_pursuit": "Quest 10012",                                                // 骑士之追缉 | 骑士之铭
        "a_knights_resolve": "Quest 10013",                                                // 骑士之决意 | 骑士之铭
        // #endregion story_quests:6.x
    },
    "hangout_quests": {
        // #region hangout_quests:1.x 1.x 时期
        "adventurous_acquaintance": "Quest 19041",                                         // 属于冒险家的邂逅 | 美妙旅程
        "something_other_than_adventure": "Quest 19042",                                   // 冒险…以外的事？ | 美妙旅程
        "what_is_this_a_day_trip": "Quest 19043",                                          // 是郊游…还是冒险？ | 美妙旅程
        "treacherous_thermadon": "Quest 19044",                                            // 忒耳摩冬遗迹冒险 | 美妙旅程
        "expansive_eya": "Quest 19045",                                                    // 埃伊亚遗迹冒险 | 美妙旅程

        "hard_to_track": "Quest 19021",                                                    // 行踪难觅 | 寻妖觅邪记
        "distant_gaze": "Quest 19022",                                                     // 远处的视线 | 寻妖觅邪记
        "the_exorcists_path": "Quest 19023",                                               // 驱邪之行 | 寻妖觅邪记
        "popsicles_and_their_curious_uses": "Quest 19024",                                 // 冰棍的妙用 | 寻妖觅邪记
        "for_a_childs_smile": "Quest 19025",                                               // 为了小孩子的笑容 | 寻妖觅邪记
        "test_of_courage-v1.x": "Quest 19030",                                             // 试胆大会 | 寻妖觅邪记
        "sudden_discomfort": "Quest 19031",                                                // 突如其来的不适 | 寻妖觅邪记
        "independent_actions": "Quest 19032",                                              // 分头行动 | 寻妖觅邪记
        "ever_deeper": "Quest 19033",                                                      // 前往更深处 | 寻妖觅邪记
        "the_bottom_of_things": "Quest 19034",                                             // 刨根问底 | 寻妖觅邪记
        "killjoy": "Quest 19035",                                                          // 扫兴而归 | 寻妖觅邪记

        "sister_victorias_vexation": "Quest 19001",                                        // 维多利亚修女的担忧 | 治愈的清泉
        "sudden_shouting": "Quest 19002",                                                  // 突如其来的呼喊 | 治愈的清泉
        "the_churchs_affairs": "Quest 19003",                                              // 教堂的诸多事宜 | 治愈的清泉
        "the_first_chilibrew_ingredient": "Quest 19004",                                   // 辣味饮料的原料之一 | 治愈的清泉
        "knight_and_deaconess_ready_for_battle": "Quest 19005",                            // 骑士与牧师，战斗表示！ | 治愈的清泉
        "the_second_chilibrew_ingredient": "Quest 19006",                                  // 辣味饮料的原料之二 | 治愈的清泉
        "ulterior_motive": "Quest 19007",                                                  // 心怀叵测之人…？ | 治愈的清泉
        "healing_is_my_job": "Quest 19008",                                                // 治愈的本职 | 治愈的清泉
        "a_very_special_beverage": "Quest 19009",                                          // 与众不同的饮品 | 治愈的清泉

        "maidintraining": "Quest 19061",                                                   // 女仆与修行 | 骑士修行之道
        "the_art_of_hospitality": "Quest 19062",                                           // 待客之道 | 骑士修行之道
        "noelles_strength": "Quest 19064",                                                 // 诺艾尔的力量 | 骑士修行之道
        "live_practice": "Quest 19065",                                                    // 实战练习 | 骑士修行之道
        "strength_training": "Quest 19066",                                                // 力量特训 | 骑士修行之道
        "fleeting_leisure": "Quest 19067",                                                 // 片刻闲暇 | 骑士修行之道
        "gift_and_intent-v1.x-0": "Quest 19068",                                           // 礼物与心意 | 骑士修行之道
        "gift_and_intent-v1.x-1": "Quest 19069",                                           // 礼物与心意 | 骑士修行之道
        "studious_maid": "Quest 19081",                                                    // 女仆与复习 | 骑士备考之道
        "journey_to_liyue": "Quest 19082",                                                 // 璃月之行 | 骑士备考之道
        "while_the_millelith_stands_guard": "Quest 19083",                                 // 千岩牢固 | 骑士备考之道
        "a_knights_journey_through_liyue": "Quest 19084",                                  // 异国骑士璃月行记 | 骑士备考之道
        "adventurers_entrance_exam-v1.5-0": "Quest 19085",                                 // 冒险家的入门考试 | 骑士备考之道
        "adventurers_entrance_exam-v1.5-1": "Quest 19086",                                 // 冒险家的入门考试 | 骑士备考之道
        "adventurers_entrance_exam-v1.5-2": "Quest 19087",                                 // 冒险家的入门考试 | 骑士备考之道
        "noelle_rides_out": "Quest 19090",                                                 // 诺艾尔的侦察行动 | 骑士备考之道
        "substitute_acting_grand_master_noelle": "Quest 19091",                            // 诺艾尔的代理工作 | 骑士备考之道
        "noelle_the_intelligence_operative": "Quest 19092",                                // 诺艾尔的情报工作 | 骑士备考之道

        "the_cats_tails_bartender": "Quest 19101",                                         // 「猫尾酒馆」的调酒师 | 猫与特调酒
        "to_catch_a_kitten": "Quest 19102",                                                // 寻猫要诀 | 猫与特调酒
        "a_special_base_drink": "Quest 19103",                                             // 特殊的基底饮品 | 猫与特调酒
        "the_shadow_over_dadaupa": "Quest 19104",                                          // 达达乌帕谷之影 | 猫与特调酒
        "samachurl_herbal_soup": "Quest 19105",                                            // 丘丘人萨满的草药汤 | 猫与特调酒
        "special_cocktailing_condiments": "Quest 19106",                                   // 特殊的调酒辅料 | 猫与特调酒
        "exchanging_pointers": "Quest 19107",                                              // 调酒师之间的切磋 | 猫与特调酒
        // #endregion hangout_quests:1.x

        // #region hangout_quests:2.x 2.x 时期
        "behind_his_back": "Quest 19111",                                                  // 背后的非议 | 家政官的日常工作
        "hosts_invitation": "Quest 19112",                                                 // 东道主的邀请 | 家政官的日常工作
        "thanks_for_your_hospitality": "Quest 19113",                                      // 多谢款待！ | 家政官的日常工作
        "start_spreadin_the_news": "Quest 19114",                                          // 大张旗鼓的宣传 | 家政官的日常工作
        "smallscale_changes": "Quest 19115",                                               // 小范围的改变 | 家政官的日常工作
        "under_the_same_shade": "Quest 19116",                                             // 在同一片树荫下 | 家政官的日常工作
        "ninken_by_the_shore": "Quest 19117",                                              // 岸边的忍犬 | 家政官的日常工作
        "bits_and_bobs_for_cats_and_dogs": "Quest 19118",                                  // 给猫猫狗狗的礼物 | 家政官的日常工作
        "a_trip_for_two_in_ritou": "Quest 19119",                                          // 离岛双人游 | 家政官的日常工作
        "unforeseen_circumstances": "Quest 19121",                                         // 天有不测风云 | 家政官的日常工作

        "give_it_up": "Quest 19010",                                                       // 束手就擒 | 呜呼流·生长之术
        "a_mysterious_order": "Quest 19012",                                               // 一项神秘的命令 | 呜呼流·生长之术
        "bottleneck_breaking": "Quest 19013",                                              // 突破瓶颈 | 呜呼流·生长之术
        "sleep_alone_cant_wait": "Quest 19014",                                            // 唯有睡觉不可耽误 | 呜呼流·生长之术
        "operation_substitution": "Quest 19015",                                           // 替身计划 | 呜呼流·生长之术
        "shuumatsuban_suspicions": "Quest 19016",                                          // 「终末番」疑云 | 呜呼流·生长之术

        "a_special_guest": "Quest 19050",                                                  // 特别来客 | 南十字闪耀时
        "life_on_the_high_seas": "Quest 19051",                                            // 海上生活 | 南十字闪耀时
        "beneath_the_surface": "Quest 19052",                                              // 海面之下 | 南十字闪耀时
        "guili_plains_treasure_hunt": "Quest 19053",                                       // 归离原寻宝纪事 | 南十字闪耀时
        "qingce_village_treasure_hunt": "Quest 19054",                                     // 轻策庄寻宝纪事 | 南十字闪耀时

        "accidental_encounter": "Quest 19018",                                             // 意外相遇 | 犬大将的特别行动
        "what_shall_we_do": "Quest 19019",                                                 // 如何对敌？ | 犬大将的特别行动
        "special_training-v2.3": "Quest 19020",                                            // 特别训练 | 犬大将的特别行动
        "secret_identity": "Quest 19026",                                                  // 秘密身份 | 犬大将的特别行动
        "a_friends_path": "Quest 19027",                                                   // 朋友之道 | 犬大将的特别行动
        "ordinary_memorial": "Quest 19028",                                                // 平凡的纪念 | 犬大将的特别行动

        "countryside_wandering": "Quest 19017",                                            // 郊野觅芳踪 | 弦歌知雅意
        "after_the_curtain_falls": "Quest 19037",                                          // 人约曲终后 | 弦歌知雅意
        "backstage_suspicions": "Quest 19038",                                             // 幕后疑云深 | 弦歌知雅意
        "half_a_days_leisure": "Quest 19040",                                              // 台下半日闲 | 弦歌知雅意
        "first_glimpse_of_meaning": "Quest 19047",                                         // 初窥戏中意 | 弦歌知雅意

        "the_jade_chamber_once_more": "Quest 19131",                                       // 再访群玉阁 | 玉阁归客至
        "business_as_usual": "Quest 19132",                                                // 按部就班 | 玉阁归客至
        "exchanging_intelligence": "Quest 19133",                                          // 情报交换 | 玉阁归客至
        "auction_games": "Quest 19134",                                                    // 拍卖博弈 | 玉阁归客至
        "liyue_millennial": "Quest 19135",                                                 // 「璃月千年」 | 玉阁归客至
        "starting_from_zero": "Quest 19136",                                               // 从零开始 | 玉阁归客至
        "endless_smoke": "Quest 19137",                                                    // 未尽的硝烟 | 玉阁归客至
        "time_off": "Quest 19138",                                                         // 放假时间！ | 玉阁归客至

        "ways_and_means": "Quest 19141",                                                   // 处置之方 | 帮派的日常事务
        "to_the_shrine": "Quest 19142",                                                    // 神社之行 | 帮派的日常事务
        "gang_bylaws": "Quest 19143",                                                      // 派中法度 | 帮派的日常事务
        "key_decision": "Quest 19144",                                                     // 重大决定 | 帮派的日常事务
        "shrine_maiden_for_a_day": "Quest 19145",                                          // 一日巫女 | 帮派的日常事务
        "in_the_aftermath-v2.7": "Quest 19146",                                            // 善后工作 | 帮派的日常事务
        "thatll_learn_them": "Quest 19147",                                                // 好好学习 | 帮派的日常事务
        "temporary_escape": "Quest 19148",                                                 // 暂避一时 | 帮派的日常事务

        "the_missing_person": "Quest 19036",                                               // 失落之人 | 风暴捕物帐
        "the_missing_thing-v2.8-0": "Quest 19039",                                         // 失落之物 | 风暴捕物帐
        "the_missing_thing-v2.8-1": "Quest 19055",                                         // 失落之物 | 风暴捕物帐
        "report_back": "Quest 19056",                                                      // 复命 | 风暴捕物帐
        "heizou_talks_fraud": "Quest 19057",                                               // 「鹿说诈骗」 | 风暴捕物帐
        "longsealed_mystery": "Quest 19060",                                               // 尘封的疑云 | 风暴捕物帐
        // #endregion hangout_quests:2.x

        // #region hangout_quests:3.x 3.x 时期
        "a_mysterious_senior": "Quest 19170",                                              // 神秘前辈…？ | 难解之结
        "essential_classic": "Quest 19171",                                                // 必读经典 | 难解之结
        "early_learning_mechanism": "Quest 19172",                                         // 早教机关 | 难解之结
        "wanderings_of_a_lonesome_shadow": "Quest 19173",                                  // 孤影徘徊 | 难解之结

        "drowsy_evening_star": "Quest 19150",                                              // 昏昏沉沉的星星 | 星本无言
        "the_wisdom_seelie": "Quest 19151",                                                // 「知慧仙灵」 | 星本无言
        "taking_the_opposite_route": "Quest 19152",                                        // 反其道而行 | 星本无言
        "compiling_the_clues": "Quest 19153",                                              // 整理线索 | 星本无言
        "further_investigation": "Quest 19154",                                            // 寻迹向前 | 星本无言
        "one_final_step": "Quest 19155",                                                   // 最后一站 | 星本无言
        "an_exasperating_prank": "Quest 19156",                                            // 令人无奈的恶作剧 | 星本无言
        "a_change_of_pace": "Quest 19157",                                                 // 状态调整 | 星本无言
        "the_helper": "Quest 19158",                                                       // 帮手 | 星本无言
        "thesis_defense_practice": "Quest 19159",                                          // 答辩训练 | 星本无言
        "the_remaining_problem": "Quest 19160",                                            // 剩下的问题 | 星本无言
        "fresh_air": "Quest 19161",                                                        // 新鲜空气 | 星本无言
        "one_hearty_meal_later": "Quest 19162",                                            // 饱餐之后 | 星本无言

        "the_sixth_proposal": "Quest 19058",                                               // 第六版方案 | 苦与幸的钟摆
        "a_refuge_in_the_sands": "Quest 19059",                                            // 黄沙中的避风港 | 苦与幸的钟摆
        "a_whole_new_style": "Quest 19071",                                                // 全新风格 | 苦与幸的钟摆
        "wealthy_merchant": "Quest 19072",                                                 // 富商 | 苦与幸的钟摆
        "the_price_of_a_wish": "Quest 19074",                                              // 愿望的代价 | 苦与幸的钟摆
        "past_mementos": "Quest 19075",                                                    // 旧物 | 苦与幸的钟摆
        "the_first_ideal": "Quest 19076",                                                  // 最初的理想 | 苦与幸的钟摆
        "wondrous_times": "Quest 19077",                                                   // 美好时光 | 苦与幸的钟摆
        "treasure_and_true_interest": "Quest 19078",                                       // 财宝与本心 | 苦与幸的钟摆

        "the_birdwatcher": "Quest 19073",                                                  // 观鸟客 | 鬼话与甜酒
        "a_familiar_face_in_a_faraway_place": "Quest 19079",                               // 他乡友 | 鬼话与甜酒
        "feathers_adrift_in_a_spring_breeze": "Quest 19080",                               // 行处春风飞鸟羽 | 鬼话与甜酒
        "reunion": "Quest 19093",                                                          // 久别重逢 | 鬼话与甜酒
        "poems_dedicated_to_the_wind": "Quest 19094",                                      // 献诗予风 | 鬼话与甜酒
        "an_ordinary_day_for_the_knights_of_favonius": "Quest 19095",                      // 骑士团的普通一天 | 鬼话与甜酒
        "fragrance_of_wine": "Quest 19096",                                                // 酒之香 | 鬼话与甜酒
        "taste_of_home": "Quest 19097",                                                    // 家之味 | 鬼话与甜酒
        "all_the_worlds_a_stage": "Quest 19098",                                           // 剧中剧 | 鬼话与甜酒
        // #endregion hangout_quests:3.x

        // #region hangout_quests:4.x 4.x 时期
        "a_decision-v4.5": "Quest 19180",                                                  // 抉择 | 猫与随机数
        "mask": "Quest 19182",                                                             // 假面 | 猫与随机数
        "break": "Quest 19184",                                                            // 小憩 | 猫与随机数
        "detectives": "Quest 19185",                                                       // 真探 | 猫与随机数
        "closure": "Quest 19187",                                                          // 落定 | 猫与随机数
        // #endregion hangout_quests:4.x
    },
    "event_quests": {
        // #region event_quests:1.x 1.x 时期
        "one_giant_step_for_alchemy": "Quest 40911",                                       // 炼金术，大突破？

        "unknown_star": "Quest 41111",                                                     // 未知之星 | 未知之星
        "the_crisis_deepens": "Quest 41112",                                               // 蔓延的危机 | 蔓延的危机
        "what_the_skies_conceal_the_water_reveals": "Quest 41113",                         // 天之谜，水之解 | 天之谜，水之解
        "where_ancient_stars_align": "Quest 41114",                                        // 古星命定之地 | 古星命定之地

        "festering_desire": "Quest 41210",                                                 // 腐殖之剑 | 腐殖之剑
        "archons_rival": "Quest 41211",                                                    // 敌神者 | 敌神者
        "raiders_amidst_snow_mist": "Quest 41212",                                         // 雪山上的贼影 | 雪山上的贼影
        "uninvited_guests-v1.x": "Quest 41213",                                            // 不速之客 | 不速之客
        "afterword-v1.x": "Quest 41214",                                                   // 后日谈 | 后日谈

        "good_hunter_express-v1.x-0": "Quest 41121",                                       // 猎鹿急送
        "good_hunter_express-v1.x-1": "Quest 41143",                                       // 猎鹿急送
        "good_hunter_express-v1.x-2": "Quest 41146",                                       // 猎鹿急送
        "good_hunter_express-v1.x-3": "Quest 41149",                                       // 猎鹿急送
        "good_hunter_express-v1.x-4": "Quest 41152",                                       // 猎鹿急送
        "good_hunter_express-v1.x-5": "Quest 41155",                                       // 猎鹿急送
        "good_hunter_express-v1.x-6": "Quest 41158",                                       // 猎鹿急送

        "wangshu_takeaway-v1.x-0": "Quest 41141",                                          // 望舒外送
        "wangshu_takeaway-v1.x-1": "Quest 41144",                                          // 望舒外送
        "wangshu_takeaway-v1.x-2": "Quest 41147",                                          // 望舒外送
        "wangshu_takeaway-v1.x-3": "Quest 41150",                                          // 望舒外送
        "wangshu_takeaway-v1.x-4": "Quest 41153",                                          // 望舒外送
        "wangshu_takeaway-v1.x-5": "Quest 41156",                                          // 望舒外送
        "wangshu_takeaway-v1.x-6": "Quest 41159",                                          // 望舒外送

        "wanmin_fresh-v1.x-0": "Quest 41142",                                              // 万民鲜食
        "wanmin_fresh-v1.x-1": "Quest 41145",                                              // 万民鲜食
        "wanmin_fresh-v1.x-2": "Quest 41148",                                              // 万民鲜食
        "wanmin_fresh-v1.x-3": "Quest 41151",                                              // 万民鲜食
        "wanmin_fresh-v1.x-4": "Quest 41154",                                              // 万民鲜食
        "wanmin_fresh-v1.x-5": "Quest 41157",                                              // 万民鲜食
        "wanmin_fresh-v1.x-6": "Quest 41160",                                              // 万民鲜食

        "the_origin_of_the_lanterns": "Quest 41311",                                       // 灯自何处来 | 灯自何处来
        "currents_deep_beneath_the_lanterns": "Quest 41312",                               // 灯下暗流深 | 灯下暗流深
        "light_upon_the_sea": "Quest 41313",                                               // 海内有明霄 | 海内有明霄

        "ode_to_flower_and_cloud": "Quest 41410",                                          // 花与云之诗 | 花与云之诗
        "missive_of_cloud_and_fog": "Quest 41411",                                         // 云与雾之信 | 云与雾之信
        "realm_of_fog_and_wind": "Quest 41412",                                            // 雾与风之境 | 雾与风之境
        "dream_of_wind_and_flowers": "Quest 41413",                                        // 风与花之梦 | 风与花之梦

        "mysterious_islands_journey_to_the_unknown": "Quest 40010",                        // 迷境之岛！无法预测的旅行 | 迷境之岛！无法预测的旅行
        "summer_vacation_proceed_with_caution": "Quest 40011",                             // 夏日征程！千万要注意安全 | 夏日征程！千万要注意安全
        "dodoking_of_the_sea_lying_in_wait": "Quest 40012",                                // 海中魔王！静候已久之人 | 海中魔王！静候已久之人
        "the_final_riddle_a_secret_uncovered": "Quest 40013",                              // 最终谜题！秘藏至今的答案 | 最终谜题！秘藏至今的答案
        // #endregion event_quests:1.x

        // #region event_quests:2.x 2.x 时期
        "one_for_the_foodies_two_for_the_show": "Quest 40014",                             // 一筷食二轮烹三餐尽欢四海扬名五味俱全 | 一筷食二轮烹三餐尽欢四海扬名五味俱全
        "three_to_get_ready_and_here_we_go": "Quest 40015",                                // 六情通七仙贺八方飘香九霄得闻十分完满 | 六情通七仙贺八方飘香九霄得闻十分完满

        "a_tricky_situation": "Quest 40020",                                               // 艰厄得解谜境中 | 艰厄得解谜境中
        "pushing_on": "Quest 40021",                                                       // 决意自分野 | 决意自分野
        "away_with_obsessions_and_falsehood": "Quest 40022",                               // 痴念虚错拂袖去 | 痴念虚错拂袖去
        "path_of_the_taishou": "Quest 40023",                                              // 大将恒遵道 | 大将恒遵道

        "the_snowy_past-v2.3-0": "Quest 40025",                                            // 冰雪往事 | 冰雪往事
        "the_snowy_past-v2.3-1": "Quest 40026",                                            // 冰雪往事 | 冰雪往事
        "the_shadows_deepen-v2.3-0": "Quest 40027",                                        // 暗影重重 | 暗影重重
        "the_shadows_deepen-v2.3-1": "Quest 40028",                                        // 暗影重重 | 暗影重重
        "a_secret_born_from_ashes": "Quest 40029",                                         // 灰中之秘 | 灰中之秘

        "the_blazing_stars_ring_in_fortune": "Quest 40035",                                // 吉星似火，福禄成喜 | 吉星似火，福禄成喜
        "skygazers_landwalkers": "Quest 40036",                                            // 品星观月，遍踏山河 | 品星观月，遍踏山河
        "the_stars_inscribe_the_years_wishes": "Quest 40037",                              // 飞星聚彩，愿刻华年 | 飞星聚彩，愿刻华年
        "petallit_ships_fish_for_the_moon": "Quest 40039",                                 // 飞花照船，海上捞月 | 飞花照船，海上捞月
        "the_brightwindowed_lanterns_hide_their_shadows": "Quest 40040",                   // 今夜窗明，花灯藏影 | 今夜窗明，花灯藏影

        "three_realms_gateway_offering_the_eve": "Quest 40047",                            // 三界路飨祭·前夜 | 海洲逐雾
        "three_realms_gateway_offering_part_i": "Quest 40048",                             // 三界路飨祭·其一 | 海洲逐雾
        "three_realms_gateway_offering_part_ii": "Quest 40049",                            // 三界路飨祭·其二 | 海洲逐雾
        "three_realms_gateway_offering_part_iii": "Quest 40050",                           // 三界路飨祭·其三 | 海洲逐雾
        "three_realms_gateway_offering_aftermath": "Quest 40051",                          // 三界路飨祭·后日谭 | 海洲逐雾

        "festive_elegance": "Quest 40054",                                                 // 堇庭风雅盛会 | 翠庵酩酊疑闻
        "the_strange_tale_of_suikous_tipsy_tincture": "Quest 40055",                       // 翠庵酩酊疑闻 | 翠庵酩酊疑闻
        "what_the_blue_flowers_left_behind": "Quest 40056",                                // 青花卷底残章 | 青花卷底残章
        "a_new_painting_in_pale_scarlet": "Quest 40057",                                   // 薄墨淡朱新绘 | 薄墨淡朱新绘
        "the_palace_dyed_in_black": "Quest 40058",                                         // 宵暗御所黑染 | 宵暗御所黑染
        "the_five_colors_true_form": "Quest 40059",                                        // 五彩光华本相 | 宵暗御所黑染

        "the_golden_apple_vacation_returns": "Quest 40064",                                // 再临！金苹果假日 | 再临！金苹果假日
        "as_the_courtyard_in_spring_once_appeared-v2.8-0": "Quest 40065",                  // 春庭景如旧 | 春庭景如旧
        "as_the_courtyard_in_spring_once_appeared-v2.8-1": "Quest 40066",                  // 春庭景如旧 | 春庭景如旧
        "as_the_courtyard_in_spring_once_appeared-v2.8-2": "Quest 40067",                  // 春庭景如旧 | 春庭景如旧
        "blazin_trails-v2.8-0": "Quest 40068",                                             // 烈火踏歌行 | 烈火踏歌行
        "blazin_trails-v2.8-1": "Quest 40069",                                             // 烈火踏歌行 | 烈火踏歌行
        "blazin_trails-v2.8-2": "Quest 40070",                                             // 烈火踏歌行 | 烈火踏歌行
        "immernachtreich_apokalypse-v2.8-0": "Quest 40071",                                // 幽夜默示录 | 幽夜默示录
        "immernachtreich_apokalypse-v2.8-1": "Quest 40072",                                // 幽夜默示录 | 幽夜默示录
        "immernachtreich_apokalypse-v2.8-2": "Quest 40073",                                // 幽夜默示录 | 幽夜默示录
        "the_ancient_azure_stars-v2.8-0": "Quest 40074",                                   // 亘古的苍星 | 亘古的苍星
        "the_ancient_azure_stars-v2.8-1": "Quest 40075",                                   // 亘古的苍星 | 亘古的苍星
        "the_ancient_azure_stars-v2.8-2": "Quest 40076",                                   // 亘古的苍星 | 亘古的苍星
        "like_rhyme_and_song_the_summer_reverie": "Quest 40077",                           // 如诗如歌，夏之梦 | 如诗如歌，夏之梦
        // #endregion event_quests:2.x

        // #region event_quests:3.x 3.x 时期
        "sounds_from_afar": "Quest 40078",                                                 // 自远方吹来的音讯 | 自远方吹来的音讯
        "bonds_of_melody": "Quest 40079",                                                  // 自歌谣汇聚的牵绊 | 自歌谣汇聚的牵绊
        "aroma_of_the_past": "Quest 40080",                                                // 自往昔飘起的酒香 | 自往昔飘起的酒香

        "the_most_fantastic_tournament_youve_never_heard_of": "Quest 40081",               // 前所未闻的奇妙比赛？ | 前所未闻的奇妙比赛？
        "nilotpala_cup_debut_match": "Quest 40082",                                        // 「月莲杯」的初战 | 「月莲杯」的初战
        "dual_missions_progress_and_probe": "Quest 40083",                                 // 双重任务，晋级与调查！ | 双重任务，晋级与调查！
        "unfathomable_defenses": "Quest 40084",                                            // 难以揣测的心理防线 | 难以揣测的心理防线
        "the_strongest_opponent_the_biggest_crisis": "Quest 40085",                        // 最强的对手！至大的危机！ | 最强的对手！至大的危机！
        "farewell_my_shroom_buddies": "Quest 40086",                                       // 再见，蕈兽伙伴！ | 再见，蕈兽伙伴！

        "nilotpala_cup_beast_tamers_tournament": "Quest 40095",                            // 「月莲杯驯兽师大赛」

        "test_of_courage-v3.3": "Quest 40089",                                             // 试胆大会 | 试胆大会
        "haunted_tales": "Quest 40090",                                                    // 妖雾重重 | 妖雾重重
        "the_currents_of_life": "Quest 40091",                                             // 世事流水 | 世事流水

        "a_thousand_miles_for_an_enigmatic_tune": "Quest 40092",                           // 千里寻音迹难觅 | 千里寻音迹难觅
        "a_single_harmony_for_an_irreplaceable_soul": "Quest 40093",                       // 一曲瑶琴与谁听 | 一曲瑶琴与谁听

        "a_gathering_of_outlanders": "Quest 40097",                                        // 聚于湖畔的外乡之客 | 聚于湖畔的外乡之客
        "a_riddle_amidst_the_crowds": "Quest 40098",                                       // 匿于人海的预言之谜 | 匿于人海的预言之谜
        "joy_above_the_clouds": "Quest 40099",                                             // 存于云天的至福之解 | 存于云天的至福之解

        "opening_festivities": "Quest 40100",                                              // 庆典开幕 | 蝶去蝶来
        "competition_on_the_sands": "Quest 40101",                                         // 沙漠竞逐 | 沙起沙落
        "suspicions_aroused": "Quest 40102",                                               // 疑案浮现 | 沙起沙落
        "to_claim_the_crown": "Quest 40103",                                               // 冠冕之争 | 人聚人散
        "the_arc_of_intellect": "Quest 40104",                                             // 慧业始终 | 人聚人散

        "commence_a_suspect_genesis": "Quest 40107",                                       // 局开！疑云陡生 | 局开！疑云陡生
        "roll_a_sea_of_new_acquaintances": "Quest 40108",                                  // 骰落！新朋满座 | 骰落！新朋满座
        "cards_out_grievances_begone": "Quest 40109",                                      // 牌出！旧怨弭散 | 牌出！旧怨弭散
        "culminate_chatter_of_joyous_dreams": "Quest 40110",                               // 幕收！欢谈如梦 | 幕收！欢谈如梦

        "a_mysterious_missive_on_paper_wings": "Quest 40112",                              // 神秘信函，从天而降 | 远方传来邀请函！
        "glaze_domain_multum_in_parvo": "Quest 40113",                                     // 琉璃秘境，小中见大 | 远方传来邀请函！
        "zip_along_according_to_safe_cart_operating_procedures": "Quest 40114",            // 疾速观览，切记行车规范 | 远方传来邀请函！
        "fairground_gathering_summer_lights_illuminated": "Quest 40115",                   // 聚众游园，点亮夏日灯火 | 蜃境乐园大危机！
        "treehouse_theater_candlelit_shadows_dancing": "Quest 40116",                      // 树屋剧场，烛影摇晃舞台 | 梦与最初的故事！
        "back_to_normal_the_story_hidden_in_the_bottle": "Quest 40119",                    // 恢复如初，银瓶裹藏的故事 | 梦与最初的故事！
        // #endregion event_quests:3.x

        // #region event_quests:4.x 4.x 时期
        "congenial_gathering": "Quest 40123",                                              // 言欢聚 | 言欢聚
        "tears_among_the_leaves": "Quest 40124",                                           // 叶间泪 | 叶间泪
        "heart_of_the_deep": "Quest 40126",                                                // 幽潭心 | 幽潭心

        "water_imps_conjecture": "Quest 40128",                                            // 水妖的猜想 | 水妖的猜想
        "princes_country": "Quest 40129",                                                  // 王子的国度 | 王子的国度
        "miraculous_crown": "Quest 40130",                                                 // 奇迹的冠冕 | 奇迹的冠冕

        "the_crack_of_muskets_breaking_the_silence": "Quest 40132",                        // 划破宁静的枪响 | 划破宁静的枪响
        "fiction_and_reality_inside_and_outside_the_frame": "Quest 40133",                 // 景框内外的虚实 | 景框内外的虚实
        "the_lone_isle_glimpsed_through_fog": "Quest 40134",                               // 雾中隐现的孤岛 | 雾中隐现的孤岛
        "where_the_roses_bloom": "Quest 40135",                                            // 何处盛放的蔷薇 | 何处盛放的蔷薇
        "the_two_musketeers_triumph": "Quest 40136",                                       // 两个铳枪手的凯旋 | 两个铳枪手的凯旋

        "the_orioles_bask_in_spring_the_heavens_present_auspices": "Quest 40139",          // 风莺梳春，开天呈祥 | 风莺梳春，开天呈祥
        "a_cloudsea_appeal_a_brilliance_revealed": "Quest 40140",                          // 描露摹晖，诉愿云海 | 描露摹晖，诉愿云海
        "the_glede_returns_to_the_pavilion": "Quest 40141",                                // 故鸢吹归，再宿堂楼 | 故鸢吹归，再宿堂楼

        "potions_most_potent-v4.5-0": "Quest 40144",                                       // 神奇药剂 | 神奇药剂
        "potions_most_potent-v4.5-1": "Quest 40160",                                       // 神奇药剂 | 神奇药剂
        "a_breakthrough_in_craft-v4.5-0": "Quest 40161",                                   // 工艺突破 | 神奇药剂
        "a_breakthrough_in_craft-v4.5-1": "Quest 40145",                                   // 工艺突破 | 工艺突破
        "international_markets": "Quest 40146",                                            // 远销各国 | 远销各国
        "a_job_well_done": "Quest 40154",                                                  // 完满收工 | 完满收工

        "this_aint_your_daddys_iridescence_tour": "Quest 40157",                           // 不是普通的虹色巡回 | 不是普通的虹色巡回
        "its_the_iridescent_arataki_rockin_for_life_tour_de_force_of_awesomeness": "Quest 40158", // 是荒泷生命摇滚虹色大巡回 | 是荒泷生命摇滚虹色大巡回

        "the_story_begins_in_a_forest_without_rain": "Quest 40162",                        // 故事始于无雨的森林 | 故事始于无雨的森林
        "they_once_walked_the_starry_sky": "Quest 40163",                                  // 他们行过星空 | 他们行过星空
        "until_the_end_of_the_world": "Quest 40164",                                       // 直至世界尽头 | 直至世界尽头
        "afterword-v4.8": "Quest 40165",                                                   // 后日谈 | 后日谈
        // #endregion event_quests:4.x

        // #region event_quests:5.x 5.x 时期
        "give_her_surprises": "Quest 40166",                                               // 赠予她惊喜 | 赠予她惊喜
        "give_her_sweetness": "Quest 40167",                                               // 赠予她甜蜜 | 赠予她甜蜜
        "give_her_memories": "Quest 40168",                                                // 赠予她回忆 | 赠予她回忆

        "nightwind_letter": "Quest 40171",                                                 // 谜烟之信 | 谜烟之信
        "vision_of_ashen_desolation": "Quest 40172",                                       // 烬寂之视 | 烬寂之视
        "the_spirit_of_ah_kulbatil": "Quest 40173",                                        // 阿库乌波蒂尔之灵 | 阿库乌波蒂尔之灵

        "liyue_celebrates_and_eight_adepts_face_a_hidden_calamity": "Quest 40184",         // 璃月港佳节兴，八奇现瘴疠隐 | 璃月港佳节兴，八奇现瘴疠隐
        "the_funeral_parlor_has_no_master_yujing_terrace_calls_the_troops": "Quest 40185", // 往生堂三日无主，玉京台遣将调兵 | 往生堂三日无主，玉京台遣将调兵
        "qimen_arts_and_the_rite_of_homa_the_spirits_are_calmed_and_life_restored": "Quest 40186", // 奇门术息灾平昏寿，护摩法净世定幽冥 | 奇门术息灾平昏寿，护摩法净世定幽冥

        "as_though_caught_in_a_dream": "Quest 40190",                                      // 如入幻梦 | 如入幻梦
        "as_though_beholding_illusions": "Quest 40191",                                    // 如见泡影 | 如见泡影
        "as_though_kissed_by_dew": "Quest 40193",                                          // 如逢露水 | 如逢露水
        "as_though_surrounded_by_thunder": "Quest 40192",                                  // 如伴雷电 | 如伴雷电

        "for_our_saurian_companion": "Quest 40177",                                        // 为了龙伙伴 | 为了龙伙伴
        "medicine_born_of_guilt": "Quest 40178",                                           // 因愧疚而生的医术 | 因愧疚而生的医术
        "spell_of_unity": "Quest 40179",                                                   // 团结的魔法 | 团结的魔法

        "an_overnight_fantasyland": "Quest 40194",                                         // 一夜建成的乐园 | 一夜建成的乐园
        "business_acumen_from_the_spina": "Quest 40189",                                   // 来自刺玫会的经营学问 | 一夜建成的乐园
        "a_series_of_twists_and_turns": "Quest 40195",                                     // 一波三折的辗转 | 一波三折的辗转
        "the_price_of_every_price": "Quest 40196",                                         // 一切代价的回旋 | 一切代价的回旋
        "a_wish_for_smooth_sailing": "Quest 40197",                                        // 一帆风顺的美愿 | 一帆风顺的美愿

        "to_a_carefree_vacation": "Quest 15039",                                           // 出发！无忧无虑的度假之旅？ | 出发！无忧无虑的度假之旅？
        "the_world_is_your_canvas": "Quest 15043",                                         // 畅玩！举目之处皆为画布！ | 畅玩！举目之处皆为画布！
        "to_colorfall_cliffs": "Quest 15040",                                              // 目标！彩彩崖！ | 畅玩！举目之处皆为画布！
        "to_guiztli_ridge": "Quest 15041",                                                 // 目标！刺梨岩！ | 畅玩！举目之处皆为画布！
        "to_wavey_bay": "Quest 15042",                                                     // 目标！浪浪湾！ | 畅玩！举目之处皆为画布！
        "time_to_test_the_twilight_cruise": "Quest 15047",                                 // 测试！「暝导游船」！ | 畅玩！举目之处皆为画布！
        "time_to_test_the_asha_speedrun": "Quest 15048",                                   // 测试！「阿夏快跑」！ | 畅玩！举目之处皆为画布！
        "the_surprise_that_awaits_us_all": "Quest 15044",                                  // 惊遇！等待众人的将是…？ | 惊遇！等待众人的将是…？
        "a_curtain_call_for_a_colorful_summer_night": "Quest 15045",                       // 收幕！将夏夜染作缤纷！ | 收幕！将夏夜染作缤纷！
        // #endregion event_quests:5.x

        // #region event_quests:6.x 6.x 时期
        "boong_boong_bwoooom_a_grand_plot": "Quest 40205",                                 // 咚咚咚，大阴谋！ | 咚咚咚，大阴谋！
        "dun_dun_dunnn_a_major_crisis": "Quest 40203",                                     // 铛铛铛，大危机！ | 铛铛铛，大危机！
        "boom_boom_boooom_a_grand_battle": "Quest 40206",                                  // 轰轰轰，大作战！ | 轰轰轰，大作战！

        "return_from_the_mysterious_realm": "Quest 40210",                                 // 自谜域归 | 自谜域归
        "headlong_into_the_sands": "Quest 40211",                                          // 向沙中去 | 向沙中去

        "the_shining_warriors_take_the_stage": "Quest 40217",                              // 闪亮的斗士们登场 | 闪亮的斗士们登场
        "promise_you_wont_waste_your_youth": "Quest 40218",                                // 宣誓你不会浪费青春 | 现在不是撒娇哭泣的时候
        "nows_no_time_for_tears": "Quest 40219",                                           // 现在不是撒娇哭泣的时候 | 现在不是撒娇哭泣的时候
        "go_fietena_go": "Quest 40220",                                                    // 冲！冲！菲耶蒂娜！ | 冲！冲！菲耶蒂娜！

        "the_realm_of_clouds": "Quest 40222",                                              // 在云间 | 在云间
        "the_realm_of_rocks": "Quest 40223",                                               // 在岩间 | 在岩间
        "the_realm_of_people": "Quest 40224",                                              // 在人间 | 在人间
        "white_horses_leisurely_journey": "Quest 71162",                                   // 白马闲游记 | 白马闲游记

        "homeward_he_who_caught_the_wind": "Quest 40229",                                  // 捕风的归客 | 捕风的异乡人
        "for_a_reunion_without_tears": "Quest 40230",                                      // 为了没有眼泪的重逢 | 为了没有眼泪的重逢
        "variations_on_the_song_of_the_dragon_and_freedom": "Quest 40231",                 // 巨龙与自由的变奏 | 巨龙与自由的变奏

        "a_commission_from_the_curatorium_of_secrets": "Quest 40236, File 40236",          // 来自秘闻馆的委托 | 来自秘闻馆的委托
        "the_infamous_merc_captain": "Quest 40225, File 40225",                            // 纵横远海的佣兵巨头 | 来自秘闻馆的委托
        "the_top_dog_of_the_criminal_underworld": "Quest 40226, File 40226",               // 主宰地下世界的黑道大佬 | 来自秘闻馆的委托
        "the_workshop_owner_with_a_sweet_tooth": "Quest 40227, File 40227",                // 爱吃甜食的工坊主人 | 来自秘闻馆的委托
        "encirclement_of_bullets_and_silk": "Quest 40237, File 40237",                     // 枪弹与丝线的合围 | 枪弹与丝线的合围
        "toys_for_the_children": "Quest 40238, File 40238",                                // 留给孩子们的「玩具」 | 留给孩子们的「玩具」

        "the_forest_boar_and_the_little_witch": "Quest 40228",                             // 野林猪与小魔女 | 野林猪与小魔女
        "dodocos_bombrally_ruckus": "Quest 40212",                                         // 嘟嘟可满垒大传球 | 野林猪与小魔女
        "a_little_walk_home": "Quest 40221",                                               // 团团月桂手牵手 | 野林猪与小魔女
        "hunting_training": "Quest 40232",                                                 // 猎魔演练 | 野林猪与小魔女
        "genas_great_escape": "Quest 40243",                                               // 礼貉出逃记 | 野林猪与小魔女
        "if_you_should_forget_the_entrance_to_dreams": "Quest 40240",                      // 若你遗忘梦的入口 | 若你遗忘梦的入口
        "the_magic_that_never_fails": "Quest 40241",                                       // 永不失效的魔法 | 永不失效的魔法

        "should_we_meet_again": "Quest 40244",                                             // 若我们再次相见 | 若我们再次相见
        "those_we_have_lost": "Quest 40245",                                               // 那些我们所失去的 | 那些我们所失去的
        "those_we_have_kept-v6.7-0": "Quest 40246",                                        // 那些我们所留驻的 | 那些我们所留驻的
        "those_we_have_kept-v6.7-1": "Quest 40247",                                        // 那些我们所留驻的 | 那些我们所留驻的
        // #endregion event_quests:6.x

        // #region event_quests:7.1 7.1 时期
        "another_auspicious_moonlit_night_rolls_around": "Quest 40248",                   // 又是一年明月夜
        "as_one_might_stride_betwixt_the_clouds": "Quest 40249",                          // 若有人兮云之际，舞袂翩兮扬玉霓
        "on_white_wings_pierce_through_cloud_and_fog": "Quest 40250",                     // 乘白凤兮翦雾縠，揽龙鹰兮结血珠
        "having_met_you_my_heart_is_gladdened": "Quest 40251",                            // 既见君兮予所欢，愿随风兮鸣银鸾
        "next_years_moon_just_as_bright": "Quest 40252",                                  // 来年今日月亦明
        // #endregion event_quests:7.1
    },
    "world_quests": {
        // #region world_quests:1.x 1.x 早期
        // 系列世界任务
        "break_the_sword_cemetery_seal": "Quest 418",                                      // 探索剑冢封印
        "break_the_eclipse_tribes_seal": "Quest 419",                                      // 解除黑日族封印
        "break_the_sleeper_seal": "Quest 420",                                             // 解除好睡族封印
        "break_the_meaty_seal": "Quest 422",                                               // 解除好肉族封印

        "question_and_answer-v1.x-0": "Quest 20702",                                       // 骑士团手册问答
        "question_and_answer-v1.x-1": "Quest 70801",                                       // 骑士团手册问答

        "treasure_lost_treasure_found-v1.x-1": "Quest 21022",                              // 宝藏归离
        "treasure_lost_treasure_found-v1.x-0": "Quest 21004",                              // 宝藏归离

        "adventure_rank_ascension_1": "Quest 25001",                                       // 冒险等阶突破·一
        "adventure_rank_ascension_2-v1.x-0": "Quest 25003",                                // 冒险等阶突破·二
        "adventure_rank_ascension_2-v1.x-1": "Quest 25005",                                // 冒险等阶突破·二
        "adventure_rank_ascension_2-v1.x-2": "Quest 25007",                                // 冒险等阶突破·二
        "adventure_rank_ascension_3": "Quest 25009",                                       // 冒险等阶突破·三
        "adventure_rank_ascension_4": "Quest 25011",                                       // 冒险等阶突破·四
        "adventure_rank_ascension_7": "Quest 25013",                                       // 冒险等阶突破·七

        "life_flows_on_i": "Quest 41421",                                                  // 潺潺向前·其一
        "life_flows_on_ii": "Quest 41422",                                                 // 潺潺向前·其二

        "the_great_mountain_survey": "Quest 70104",                                        // 雪山大勘测
        "the_great_mountain_survey_ii": "Quest 70108",                                     // 雪山再勘测

        "connors_brew-v1.x-0": "Quest 70702",                                              // 康纳的酿酒材料需求
        "connors_brew-v1.x-1": "Quest 70703",                                              // 康纳的酿酒材料需求
        "connors_brew-v1.x-2": "Quest 70704",                                              // 康纳的酿酒材料需求
        "connors_brew-v1.x-3": "Quest 70705",                                              // 康纳的酿酒材料需求

        "alfreds_bouquet-v1.x-0": "Quest 70707",                                           // 阿尔弗雷德的花束
        "alfreds_bouquet-v1.x-1": "Quest 70708",                                           // 阿尔弗雷德的花束

        "manly_jacks_manly_journey_of_manliness-v1.x-0": "Quest 70709",                    // 男子汉杰克的男子汉之路
        "manly_jacks_manly_journey_of_manliness-v1.x-1": "Quest 70710",                    // 男子汉杰克的男子汉之路
        "manly_jacks_manly_journey_of_manliness-v1.x-2": "Quest 70711",                    // 男子汉杰克的男子汉之路

        "brook_the_carnivore-v1.x-0": "Quest 70713",                                       // 肉食者，布洛克
        "brook_the_carnivore-v1.x-1": "Quest 70714",                                       // 肉食者，布洛克

        "herbalists_forage-v1.x-0": "Quest 71701",                                         // 阿桂的药材需求
        "herbalists_forage-v1.x-1": "Quest 71702",                                         // 阿桂的药材需求
        "herbalists_forage-v1.x-2": "Quest 71703",                                         // 阿桂的药材需求
        "herbalists_forage-v1.x-3": "Quest 71704",                                         // 阿桂的药材需求

        "smileys_selections-v1.x-0": "Quest 71705",                                        // 言笑的食材需求
        "smileys_selections-v1.x-1": "Quest 71706",                                        // 言笑的食材需求
        "smileys_selections-v1.x-2": "Quest 71707",                                        // 言笑的食材需求

        "geris_gastronostalgia-v1.x-0": "Quest 71709",                                     // 杰里的蒙德城美食回忆
        "geris_gastronostalgia-v1.x-1": "Quest 71710",                                     // 杰里的蒙德城美食回忆
        "geris_gastronostalgia-v1.x-2": "Quest 71711",                                     // 杰里的蒙德城美食回忆
        "geris_gastronostalgia-v1.x-3": "Quest 71712",                                     // 杰里的蒙德城美食回忆

        "fishing_for_jade": "Quest 71814",                                                 // 海上拾玉
        "return_of_the_jade_chamber": "Quest 71813",                                       // 群玉阁…再现？

        // 单独世界任务
        "recruiting_new_partners": "Quest 310",                                            // 招募新伙伴
        "find_the_missing_fairy": "Quest 423",                                             // 寻找失踪的精灵
        "the_art_of_cooking": "Quest 467",                                                 // 烹饪的诀窍
        "the_blessings_of_the_seven": "Quest 469",                                         // 七神的赐福
        "scent_on_the_wind": "Quest 470",                                                  // 随风而来的好味道
        "bough_keeper_dainsleif": "Quest 18000",                                           // 拾枝者·戴因斯雷布 | 戴因斯雷布
        "welcome_to_the_adventurers_guild": "Quest 20030",                                 // 欢迎来到冒险家协会
        "every_day_a_new_adventure": "Quest 20031",                                        // 每天都是新的冒险
        "domain_of_ancient_trees": "Quest 20501",                                          // 秘境中的古树
        "forsaken_rift": "Quest 20502",                                                    // 忘却之峡
        "sharpening_the_axe_wont_hinder_the_work": "Quest 20503",                          // 磨刀不误砍柴工
        "collector_of_anemo_sigils": "Quest 20504",                                        // 收集风之印的少女
        "busy_adventurers_guild": "Quest 20505",                                           // 繁忙的冒险家协会
        "wisdom_of_ancient_civilizations": "Quest 20506",                                  // 古代文明的智慧
        "a_fine_opportunity": "Quest 20601",                                               // 天赐良机？
        "not_to_be_missed": "Quest 20602",                                                 // 机不可失
        "time_waits_for_no_man": "Quest 20603",                                            // 时不再来
        "flighty_flora_and_flora": "Quest 20740",                                          // 轻飘飘的花与芙萝拉
        "mondstadt_and_its_archon": "Quest 20741",                                         // 风神与蒙德
        "windrise_windfall": "Quest 20743",                                                // 风起风息
        "overstretched": "Quest 21003",                                                    // 独木难支
        "the_tree_who_stands_alone": "Quest 21007",                                        // 孤木孑立，无林可依
        "old_tastes_die_hard": "Quest 21009",                                              // 旧味难寻
        "book_in_the_woods": "Quest 21015",                                                // 林中小书
        "share_not_your_treasures": "Quest 21020",                                         // 怀宝应自珍
        "the_chi_of_yore": "Quest 21021",                                                  // 古云有「螭」
        "a_provisional_arrangement": "Quest 21023",                                        // 暂行之策
        "big_business": "Quest 21024",                                                     // 大生意
        "the_yakshas_wish": "Quest 21025",                                                 // 夜叉之愿
        "new_horizons_of_adventure": "Quest 22111",                                        // 冒险要朝着远方
        "liyue_theater_mechanicus": "Quest 40000",                                         // 璃月·机关棋谭
        "that_which_fell_from_the_sky": "Quest 41120",                                     // 天降的某物
        "to_each_their_duty": "Quest 41122",                                               // 各有职责
        "contingencies": "Quest 41123",                                                    // 紧急措施
        "that_guys_scheme": "Quest 41124",                                                 // 「那位先生」的计划
        "trouble_with_letters": "Quest 41126",                                             // 家书难递
        "a_mysterious_loss": "Quest 41127",                                                // 秘密失物
        "the_siege_of_qingce": "Quest 41130",                                              // 轻策之围
        "unlimited_opportunity": "Quest 41131",                                            // 商机无限
        "thoughts_carried_on_the_wind": "Quest 41135",                                     // 风带来的思念
        "fly_high": "Quest 41170",                                                         // 展翼高飞
        "qingces_lanterns": "Quest 41331",                                                 // 轻策庄的霄灯
        "keeping_wanmins_patrons_fed": "Quest 41332",                                      // 勺起万民足
        "iron_ingot_meets_ziwei": "Quest 41333",                                           // 铁块紫微一相逢…
        "lantern_rite_big_business": "Quest 41334",                                        // 海灯节，大生意？
        "verses_and_vistas_of_lantern_rite_part_i": "Quest 41335",                         // 海灯节的诗与画之一
        "outspoken_linling": "Quest 41336",                                                // 霖铃的「绝对」
        "yesteryears_lanterns_and_the_guhua_of_today": "Quest 41337",                      // 去年霄灯，今日古华
        "a_festive_first_adventure": "Quest 41338",                                        // 轻松的冒险初体验
        "a_very_festive_problem": "Quest 41340",                                           // 佳节里的小问题
        "little_lantern_little_wish": "Quest 41341",                                       // 小霄灯与小愿望
        "hammer_and_wrench": "Quest 41342",                                                // 扳手与锤子
        "mondstadters_in_liyue": "Quest 41343",                                            // 蒙德人，在璃月
        "the_illumiscreen_i": "Quest 41357",                                               // 玲珑霄灯图之一 | 霄灯玲珑照此地
        "the_illumiscreen_ii": "Quest 41358",                                              // 玲珑霄灯图之二 | 霄灯玲珑照此地
        "the_illumiscreen_iii": "Quest 41359",                                             // 玲珑霄灯图之三 | 霄灯玲珑照此地
        "kurious_kamera": "Quest 41401",                                                   // 特别留影
        "perfect_shot": "Quest 41402",                                                     // 完美留影
        "windblume_research_report": "Quest 70000",                                        // 风花节研究报告
        "the_sound_of_discord": "Quest 70001",                                             // 节日里的不谐音
        "those_hardtoreach_places": "Quest 70003",                                         // 高处清理
        "quiet_please_this_is_a_library": "Quest 70007",                                   // 图书馆请安静！
        "windbrew": "Quest 70008",                                                         // 「风」味饮料
        "windblumes_and_snowflakes": "Quest 70009",                                        // 风花与雪花
        "adventurers_in_windblume": "Quest 70010",                                         // 风花节与冒险家
        "the_festering_fang-v1.x": "Quest 70102",                                          // 腐殖之牙
        "ah_fresh_meat": "Quest 70106",                                                    // 啊，新鲜的肉！
        "lowtemperature_warning": "Quest 70107",                                           // 低温预警
        "a_land_entombed": "Quest 70121",                                                  // 覆雪之国
        "lost_in_the_snow": "Quest 70123",                                                 // 雪山迷踪
        "in_the_mountains": "Quest 70141",                                                 // 山中之物
        "knight_of_the_realm": "Quest 70650",                                              // 蒙德城的骑士
        "mine_craft": "Quest 70651",                                                       // 采矿之道
        "the_path_of_the_treasureseeker_part_i": "Quest 70652",                            // 寻宝的方法之一
        "vishaps_and_where_to_find_them": "Quest 70653",                                   // 龙蜥寻踪
        "floral_freefall": "Quest 70654",                                                  // 风中万花
        "mountainous_summons": "Quest 70655",                                              // 山之召唤
        "peculiar_wonderland": "Quest 70656",                                              // 奇趣秘园
        "bullseye_balloons": "Quest 70657",                                                // 百发百中
        "ballads_of_breeze-v1.x-1": "Quest 70658",                                         // 风物之歌
        "helens_special_blend": "Quest 70700",                                             // 海伦的特效润喉茶
        "glorys_wish": "Quest 70701",                                                      // 葛罗丽的心愿
        "timmies_wish": "Quest 70706",                                                     // 提米的心愿
        "chloriss_flora_studies": "Quest 70712",                                           // 克罗丽丝的植物研究
        "flavor_of_the_month": "Quest 70800",                                              // 「风」味美食
        "equivalent_exchange": "Quest 70810",                                              // 等量交换
        "lingering_malady": "Quest 70812",                                                 // 风暴后遗症
        "thiefcatcher": "Quest 70813",                                                     // 捕盗
        "what_do_adventurers_do_again": "Quest 70814",                                     // 冒险家…该干嘛？
        "will_of_stone": "Quest 70815",                                                    // 重岩之意
        "solo_venture": "Quest 70816",                                                     // 孤身犯险
        "after_the_storm": "Quest 70821",                                                  // 风后宝矿
        "a_quiet_day_in_liyue_harbor": "Quest 70822",                                      // 璃月港平静的一天
        "blackcliff_woes": "Quest 70823",                                                  // 黑岩之困
        "cleanup_at_dawn": "Quest 70824",                                                  // 酒庄大扫除
        "in_the_aftermath-v1.x": "Quest 70825",                                            // 善后工作
        "nine_pillars_of_peace": "Quest 71005",                                            // 靖世九柱
        "luhua_landscape": "Quest 71006",                                                  // 渌华景画
        "a_little_game": "Quest 71008",                                                    // 游戏一场
        "trails_in_tianqiu": "Quest 71011",                                                // 循仙踪兮天遒
        "time_and_wind": "Quest 71012",                                                    // 时与风
        "the_ocean_pearl": "Quest 71014",                                                  // 海上盛珠钿
        "a_lone_ship_in_guyun": "Quest 71018",                                             // 孤舰履孤云
        "pressing_deadlines": "Quest 71020",                                               // 工作迫近
        "no_restoring_this_past_land_of_beauty": "Quest 71022",                            // 恨繁囿兮作土
        "verses_and_vistas_of_lantern_rite_part_ii": "Quest 71033",                        // 海灯节的诗与画之二
        "quest_71034": "Quest 71034",                                                      // (test)海灯节的诗与画之二结束隐藏逻辑$HIDDEN
        "and_this_treasure_goes_to": "Quest 71555",                                        // 灵矩有宝予何人
        "ministry_missions": "Quest 71650",                                                // 「总务司」的事务
        "the_vishaps_lie_dormant_but_the_enigma_lingers_still": "Quest 71651",             // 龙蜥蛰伏，谜题尚存
        "lets_make_a_flower_garland": "Quest 71700",                                       // 畅畅想要编花环！
        "hanfengs_ironmongering": "Quest 71708",                                           // 寒锋的铁块需求
        "master_zhangs_metal_commission": "Quest 71713",                                   // 老章的铁块需求
        "yi_zhus_snack": "Quest 71714",                                                    // 一柱的甜食需求
        "an_adeptal_summons": "Quest 71802",                                               // 承仙所托
        "the_adventurers_guilds_affairs": "Quest 71803",                                   // 冒险家协会的诸多事宜
        "necessary_procedures": "Quest 71804",                                             // 必要手续
        "words_worth_their_weight_in_mora": "Quest 71805",                                 // 书抵万金
        "changchangs_little_friend": "Quest 71807",                                        // 畅畅和她的小伙伴
        "the_secret_of_nantianmen": "Quest 71808",                                         // 南天门之谜
        "an_ode_to_yonder_city": "Quest 71809",                                            // 此诗送此城
        "endless_research": "Quest 71810",                                                 // 永无止境的研究
        "snapshots-v1.x": "Quest 71811",                                                   // 暂留此影
        "tianqiu_treasure_trail": "Quest 71812",                                           // 天遒宝迹
        "guests_in_qingce": "Quest 71815",                                                 // 轻策来客
        "lantern_of_the_wayfarer": "Quest 71816",                                          // 灯下未归人
        "yanxiaos_crazy_kitchen": "Quest 71817",                                           // 言笑的喧闹厨房
        "the_gift_of_a_lantern": "Quest 71818",                                            // 此灯寄何人
        "city_of_chores": "Quest 71819",                                                   // 城中诸事
        "wangshu_once_again": "Quest 71820",                                               // 再访望舒
        "where_the_light_wanes": "Quest 71821",                                            // 灯火阑珊处
        "when_scholar_and_legends_meet": "Quest 71822",                                    // 学者与传说
        "guardians_of_the_countryside": "Quest 71823",                                     // 守乡人
        "promises_remembered_as_lanterns_rise": "Quest 71824",                             // 佳节赴旧约…？
        "element_of_different_nature": "Quest 318",                                        // 岩神像切换能力教学$HIDDEN
        "weather_change_at_yaoguang_shoal": "Quest 21010",                                 // 瑶光滩天气改变$HIDDEN
        "quest_70124": "Quest 70124",                                                      // (test)(隐藏)古代正文阅读物配置$HIDDEN
        "quest_70125": "Quest 70125",                                                      // (test)(隐藏)古代正文任务召唤派蒙引导用$HIDDEN
        "quest_70127": "Quest 70127",                                                      // (test)(隐藏)漂流瓶任务用$HIDDEN
        "quest_70128": "Quest 70128",                                                      // (test)(隐藏)漂流瓶任务用，发奖励$HIDDEN
        "quest_70142": "Quest 70142",                                                      // 玩家爬上天空岛大柱子顶端彩蛋任务$HIDDEN
        "quest_71007": "Quest 71007",                                                      // 钙化池主题玩法彩蛋任务$HIDDEN
        "quest_71010": "Quest 71010",                                                      // 修炼之路$HIDDEN
        "quest_71013": "Quest 71013",                                                      // 师兄的考验$HIDDEN
        "quest_71016": "Quest 71016",                                                      // 璃沙郊宝藏$HIDDEN
        "quest_71019": "Quest 71019",                                                      // 望舒客栈主题玩法$HIDDEN
        // #endregion world_quests:1.x

        // #region world_quests:1.5 1.5 前后
        // 系列世界任务
        "a_teapot_to_call_home_part_i": "Quest 11008",                                     // 翠石砌玉壶·其一
        "a_teapot_to_call_home_part_ii": "Quest 71654",                                    // 翠石砌玉壶·其二

        "mutual_exchange-v1.x-0": "Quest 70006",                                           // 互通有无？
        "mutual_exchange-v1.x-1": "Quest 70012",                                           // 互通有无？
        "mutual_exchange-v1.x-2": "Quest 70015",                                           // 互通有无？
        "mutual_exchange-v1.x-3": "Quest 70018",                                           // 互通有无？
        "mutual_exchange-v1.x-4": "Quest 70019",                                           // 互通有无？
        "mutual_exchange-v1.x-5": "Quest 70021",                                           // 互通有无？
        "mutual_exchange-v1.x-6": "Quest 70023",                                           // 互通有无？

        "hilichurl_justice-v1.x-0": "Quest 70011",                                         // 替丘丘行道！
        "hilichurl_justice-v1.x-1": "Quest 70013",                                         // 替丘丘行道！
        "hilichurl_justice-v1.x-2": "Quest 70014",                                         // 替丘丘行道！
        "hilichurl_justice-v1.x-3": "Quest 70016",                                         // 替丘丘行道！
        "hilichurl_justice-v1.x-4": "Quest 70017",                                         // 替丘丘行道！
        "hilichurl_justice-v1.x-5": "Quest 70020",                                         // 替丘丘行道！
        "hilichurl_justice-v1.x-6": "Quest 70022",                                         // 替丘丘行道！

        // 单独世界任务
        "mimi_tomo": "Quest 70024",                                                        // 折箭觅踪
        "the_lost_hilichurl": "Quest 70025",                                               // 迷失的丘丘
        "when_the_trail_goes_cold": "Quest 70143",                                         // 低温调查
        "a_timeless_classic": "Quest 70659",                                               // 经典游戏
        "mr_melancholy": "Quest 71652",                                                    // 忧郁先生
        "we_meet_again_mr_melancholy": "Quest 71653",                                      // 与忧郁先生的再会
        "chilled_to_the_bone": "Quest 70144",                                              // (test)刺骨幽寒$HIDDEN
        // #endregion world_quests:1.5

        // #region world_quests:1.6 1.6 前后
        // 单独世界任务
        "a_dish_beyond_mortal_ken": "Quest 71829",                                         // 此菜不应人间有
        "the_other_side_of_isle_and_sea": "Quest 79004",                                   // 岛与海的彼端
        "idle_teapot_talk": "Quest 71655",                                                 // 壶中闲事
        "they_who_hear_the_sea": "Quest 79000",                                            // 听海人
        "the_winding_homeward_way": "Quest 79001",                                         // 归乡漫漫路
        "who_wields_the_wild_wind": "Quest 79002",                                         // 狂风，听谁号令
        "from_outer_lands": "Quest 79003",                                                 // 自外而来
        "a_trip_through_fog_and_wind": "Quest 79005",                                      // 雾与风的旅行
        "big_badaboom_battle": "Quest 79007",                                              // 砰砰大作战
        "summer_gift": "Quest 79008",                                                      // 夏日赠礼
        // #endregion world_quests:1.6

        // #region world_quests:2.0 2.0 前后
        // 系列世界任务
        "gourmet_supremos_assemble": "Quest 72168",                                        // 全能美食队！
        "the_gourmet_supremos_the_seashore_strider": "Quest 72169",                        // 全能美食队·海滩的横行者
        "the_gourmet_supremos_of_shrines_and_sakura": "Quest 72171",                       // 全能美食队·神社的树
        "the_gourmet_supremos_the_deep_divers": "Quest 72170",                             // 全能美食队·深潜者
        "the_gourmet_supremos_on_the_road": "Quest 72800",                                 // 全能美食队·寻食之旅
        "the_gourmet_supremos_the_importance_of_eating_well": "Quest 22016",               // 全能美食队·吃饱的重要性

        "a_strange_story_in_konda": "Quest 72106",                                         // 绀田事话 | 神樱大祓
        "cleansing_defilement": "Quest 72100",                                             // 祓行 | 神樱大祓
        "sacrificial_offering": "Quest 72107",                                             // 祭神奏上 | 神樱大祓
        "tanukibayashi_in_the_forest": "Quest 72108",                                      // 深林狸囃子 | 神樱大祓
        "yougou_cleansing": "Quest 72105",                                                 // 影向祓行 | 神樱大祓
        "quest_72111": "Quest 72111",                                                      // 绀田传助交付（test）$HIDDEN
        "quest_72135": "Quest 72135",                                                      // 幽灵控制荒神社1（test）$HIDDEN
        "quest_72136": "Quest 72136",                                                      // 幽灵控制荒神社2（test）$HIDDEN
        "quest_72137": "Quest 72137",                                                      // 幽灵控制荒神社3（test）$HIDDEN
        "quest_72142": "Quest 72142",                                                      // 荒神社言灵玩法（test）$HIDDEN

        "tatara_tales": "Quest 72114",                                                     // 踏鞴物语 | 踏鞴物语
        "tatara_tales_priority_investigation": "Quest 72115",                              // 踏鞴物语·侦察是第一要务 | 踏鞴物语
        "tatara_tales_purification_device": "Quest 72116",                                 // 踏鞴物语·净化装置 | 踏鞴物语
        "tatara_tales_data_collection": "Quest 72117",                                     // 踏鞴物语·数据大收集 | 踏鞴物语
        "tatara_tales_process_is_everything": "Quest 72118",                               // 踏鞴物语·流程为上 | 踏鞴物语
        "tatara_tales_functional_test": "Quest 72119",                                     // 踏鞴物语·功能性测试 | 踏鞴物语
        "tatara_tales_final_preparations": "Quest 72120",                                  // 踏鞴物语·最后的准备 | 踏鞴物语
        "tatara_tales_the_last_act": "Quest 72122",                                        // 踏鞴物语·终幕 | 踏鞴物语

        "orobashis_legacy_part_i": "Quest 72129",                                          // 远吕羽氏遗事·其一 | 远吕羽氏遗事
        "orobashis_legacy_part_ii": "Quest 72130",                                         // 远吕羽氏遗事·其二 | 远吕羽氏遗事
        "orobashis_legacy_part_iii": "Quest 72131",                                        // 远吕羽氏遗事·其三 | 远吕羽氏遗事
        "orobashis_legacy_prologue": "Quest 72133",                                        // 远吕羽氏遗事·序 | 远吕羽氏遗事
        "orobashis_legacy_part_iv": "Quest 72134",                                         // 远吕羽氏遗事·其四 | 远吕羽氏遗事
        "orobashis_legacy_part_v": "Quest 72132",                                          // 远吕羽氏遗事·其五 | 远吕羽氏遗事

        "gazing_three_thousand_miles_away-v2.0-0": "Quest 72140",                          // 执望三千里
        "gazing_three_thousand_miles_away-v2.0-1": "Quest 72197",                          // 执望三千里

        "fate_of_a_fighter-v2.0-0": "Quest 72161",                                         // 武者的宿命
        "fate_of_a_fighter-v2.0-1": "Quest 72196",                                         // 武者的宿命

        "pizza_from_another_land-v2.0-0": "Quest 72184",                                   // 异国的披萨
        "pizza_from_another_land-v2.0-1": "Quest 72185",                                   // 异国的披萨

        "voyage_prep": "Quest 72652",                                                      // 远航的准备
        "tracking_the_thunder": "Quest 72653",                                             // 追随鸣雷的踪迹
        "crossing_unknown_storm_clouds": "Quest 72654",                                    // 涉过未知的雷云
        "facing_distant_echoes": "Quest 72655",                                            // 直面悠远的回响

        "hilichurl_hullaballoo-v2.0-0": "Quest 72701",                                     // 丘丘人引起的混乱
        "hilichurl_hullaballoo-v2.0-1": "Quest 72706",                                     // 丘丘人引起的混乱

        "treatment_on_the_island": "Quest 72138",                                          // 孤岛诊疗谭
        "quest_72139": "Quest 72139",                                                      // 孤岛诊疗谭$HIDDEN

        "temaria_game": "Quest 72176",                                                     // 「手鞠游戏」
        "quest_72181": "Quest 72181",                                                      // （test）奥博伦玩法白盒任务$HIDDEN
        "quest_72186": "Quest 72186",                                                      // （test）奥博伦玩法白盒任务$HIDDEN
        "quest_72187": "Quest 72187",                                                      // （test）奥博伦玩法白盒任务$HIDDEN
        "quest_72188": "Quest 72188",                                                      // （test）奥博伦玩法白盒任务$HIDDEN
        "quest_72189": "Quest 72189",                                                      // （test）奥博伦玩法白盒任务$HIDDEN
        "quest_72193": "Quest 72193",                                                      // （test）奥博伦玩法白盒任务$HIDDEN

        "quest_72112": "Quest 72112",                                                      // 神社占卜一阶段（test）$HIDDEN
        "quest_72113": "Quest 72113",                                                      // 神社占卜引导对话（test）$HIDDEN

        // 单独世界任务
        "chisatos_letter": "Quest 72807",                                                  // 千里之信 | 离岛通行凭证
        "hiromis_watch": "Quest 72144",                                                    // 广海的守望
        "sakura_arborism": "Quest 72123",                                                  // 医樱
        "dreams_of_sword_art": "Quest 72124",                                              // 刀剑成梦
        "sinister_instruction": "Quest 72141",                                             // 险恶的教喻
        "in_another_land": "Quest 72153",                                                  // 在他乡
        "the_seventh_samurai": "Quest 72154",                                              // 《第七个武士》
        "the_art_of_horticulture": "Quest 72183",                                          // 栽种之法
        "the_farmers_treasure": "Quest 72199",                                             // 农民的宝藏
        "phantom_flow_phantasmal_blade": "Quest 72650",                                    // 幻影心流幻想剑
        "the_path_of_the_treasureseeker_part_ii": "Quest 72651",                           // 寻宝的方法…之二？
        "theater_mechanicus": "Quest 72656",                                               // 机关棋谭
        "the_commissions_commission": "Quest 72657",                                       // 社奉行的委任
        "kairagi_chaos": "Quest 72702",                                                    // 海乱鬼引起的混乱
        "vagrant_havoc": "Quest 72705",                                                    // 浮浪人引起的混乱
        "monster_mayhem": "Quest 72707",                                                   // 魔物引起的混乱
        "fatuous_farce-v2.0": "Quest 72708",                                               // 愚人众引起的混乱
        "automaton_attack": "Quest 72709",                                                 // 自律机关引起的混乱
        "kairagivagrant_pandemonium": "Quest 72710",                                       // 海乱鬼与浮浪人引起的混乱
        "sandens_resource_request": "Quest 72712",                                         // 三田的面具绘材需求
        "murakamis_mealmaking": "Quest 72713",                                             // 村上的食材需求
        "rikus_eggy_endeavor": "Quest 72714",                                              // 陆的鸟蛋需求
        "kanras_thoughts": "Quest 72715",                                                  // 甘乐的相思之意
        "kano_nanas_healthy_diet": "Quest 72716",                                          // 鹿野奈奈的健康饮食计划
        "kozues_ironwork": "Quest 72717",                                                  // 梢的铁块需求
        "matsumotos_fried_egg_fracas": "Quest 72718",                                      // 松本的煎蛋需求
        "yata_koukis_order_of_ore": "Quest 72719",                                         // 矢田幸喜的白铁块需求
        "international_travel_log": "Quest 72801",                                         // 诸国游记
        "home_lies_over_the_ocean": "Quest 72802",                                         // 海的那头是故乡
        "o_archon_have_i_done_right": "Quest 72803",                                       // 神明啊，我做得对吗？
        "battle_of_revenge": "Quest 72804",                                                // 洗刷耻辱的一战
        "yae_publishing_houses_invitation": "Quest 72806",                                 // 「八重堂」的邀约
        "katheryne_in_inazuma": "Quest 72808",                                             // 凯瑟琳，在稻妻
        "the_ritou_road": "Quest 72809",                                                   // 离岛之路
        "quest_72103": "Quest 72103",                                                      // 神社占卜假扮巫女常驻（test）$HIDDEN
        "quest_72104": "Quest 72104",                                                      // 神社占卜二阶段（test）$HIDDEN
        "quest_72110": "Quest 72110",                                                      // 稻妻七本刀（test）$HIDDEN
        "quest_72125": "Quest 72125",                                                      // （test）（隐藏）花儿为谁开其一$HIDDEN
        "quest_72126": "Quest 72126",                                                      // （test）（隐藏）花儿为谁开其二$HIDDEN
        "quest_72127": "Quest 72127",                                                      // （test）（隐藏）花儿为谁开其三$HIDDEN
        "quest_72128": "Quest 72128",                                                      // （test）（隐藏）海螺抽奖屋$HIDDEN
        "quest_72159": "Quest 72159",                                                      // （test）（隐藏）反复挑战的决斗者$HIDDEN
        "quest_72178": "Quest 72178",                                                      // （test）隐藏神龛$HIDDEN
        "quest_72179": "Quest 72179",                                                      // （test）隐藏墓碑$HIDDEN
        // #endregion world_quests:2.0

        // #region world_quests:2.1 2.1 前后
        // 系列世界任务
        // 2.0「奥博伦」测试组的后续条目。
        "quest_72219": "Quest 72219",                                                      // （test）奥博伦玩法白盒任务$HIDDEN
        "quest_72220": "Quest 72220",                                                      // （test）奥博伦玩法白盒任务$HIDDEN

        "floating_spirits_the_investigation_begins": "Quest 71656",                        // 飘浮之灵，调查启动
        "floating_spirits_the_investigation_ends": "Quest 71657",                          // 飘浮之灵，调查完毕

        "eye_of_watatsumi": "Quest 72145",                                                 // 「海祇之眼」 | 月浴之渊
        "fang_of_watatsumi": "Quest 72146",                                                // 「海祇之牙」 | 月浴之渊
        "fin_of_watatsumi": "Quest 72147",                                                 // 「海祇之鳍」 | 月浴之渊
        "tail_of_watatsumi": "Quest 72148",                                                // 「海祇之尾」 | 月浴之渊
        "heart_of_watatsumi": "Quest 72149",                                               // 「海祇之心」 | 月浴之渊

        "seirai_stormchasers_part_i": "Quest 72155",                                       // 清籁逐雷记·其一 | 清籁逐雷记
        "seirai_stormchasers_part_ii": "Quest 72156",                                      // 清籁逐雷记·其二 | 清籁逐雷记
        "seirai_stormchasers_part_iii": "Quest 72157",                                     // 清籁逐雷记·其三 | 清籁逐雷记
        "seirai_stormchasers_part_iv": "Quest 72158",                                      // 清籁逐雷记·其四 | 清籁逐雷记

        "the_moon_has_risen": "Quest 72659",                                               // 月升之时
        "to_thee_my_tender_grief_confide": "Quest 72661",                                  // 我本将心
        "by_thy_pale_beams_i_solitary_rove": "Quest 72662",                                // 奈何明月
        "over_the_moon": "Quest 72663",                                                    // 月盈之刻
        "bait_resupply_plan-v2.1-0": "Quest 72667",                                        // 鱼饵补充计划

        "neko_is_a_cat_shrine_cleanup": "Quest 72164",                                     // 寝子是只猫·神社大扫除
        "neko_is_a_cat_wooden_shelf": "Quest 72209",                                       // 寝子是只猫·木头架
        "neko_is_a_cat_the_children": "Quest 72210",                                       // 寝子是只猫·孩子们
        "neko_is_a_cat_shrine_recipe": "Quest 72211",                                      // 寝子是只猫·神社食谱
        "neko_is_a_cat_cat_and_stone": "Quest 72212",                                      // 寝子是只猫·石头和猫
        "neko_is_a_cat_stone_humans_troubles": "Quest 72213",                              // 寝子是只猫·石头人类的麻烦
        "neko_is_a_cat_shrine_canteen": "Quest 72214",                                     // 寝子是只猫·神社食堂
        "neko_is_a_cat_dingaling_metal_ball": "Quest 72215",                               // 寝子是只猫·叮当的铁球
        "neko_is_a_cat_a_good_turn_comes_late": "Quest 72216",                             // 寝子是只猫·迟来的「好事」
        "quest_72231": "Quest 72231",                                                      // test 寝子是只猫最后 后续$HIDDEN

        "divine_plant_of_the_depths": "Quest 72150",                                       // 海渊仙草灵验记
        "quest_72165": "Quest 72165",                                                      // 海渊仙草灵验记$HIDDEN

        // 单独世界任务
        "relics_of_seirai": "Quest 72162",                                                 // 清籁旧宝
        "reminiscence_of_seirai": "Quest 72163",                                           // 清籁旧忆
        "the_narukami_trail": "Quest 22050",                                               // 鸣神寻踪
        "contraptioncontrived_cooking_course_part_iii": "Quest 70500",                     // 机关烹饪之法·之三
        "contraptioncontrived_cooking_course_part_ii": "Quest 70501",                      // 机关烹饪之法·之二
        "exploding_population": "Quest 70661",                                             // 鱼群大爆发
        "contraptioncontrived_cooking_course_part_i": "Quest 71500",                       // 机关烹饪之法·之一
        "solitary_seabeast": "Quest 72151",                                                // 孤独的海兽
        "hyakunin_ikki_the_greatest_battle": "Quest 72660",                                // 「百人一揆·最强武斗大会」
        "the_many_matters_of_the_moonchase_festival": "Quest 72664",                       // 逐月节的诸多事宜
        "storytelling_method": "Quest 72812",                                              // 故事构思法
        "fertilizer_salesperson": "Quest 72813",                                           // 肥料…推销员？
        "quest_72143": "Quest 72143",                                                      // 月浴之渊$HIDDEN
        "quest_72152": "Quest 72152",                                                      // 浮浪双梦记$HIDDEN
        "quest_72668": "Quest 72668",                                                      // 和派蒙隐藏对话$HIDDEN
        "bait_resupply_plan-v2.1-1": "Quest 72669",                                        // 隐藏发鱼饵$HIDDEN
        // #endregion world_quests:2.1

        // #region world_quests:2.2 2.2 前后
        // 系列世界任务
        "a_particularly_particular_author": "Quest 72167",                                 // 要求特别多的作家 | 雾海纪行
        "octave_of_the_maushiro": "Quest 72166",                                           // 倾听木簧笛的八音曲 | 雾海纪行
        "the_sea_of_fog_and_the_rite_of_the_trees": "Quest 72172",                         // 雾海与树之祭 | 雾海纪行
        "the_sunwheel_and_mt_kanna": "Quest 72173",                                        // 日轮与菅名山 | 雾海纪行

        "quest_72174": "Quest 72174",                                                      // 渡魂人(test)$HIDDEN
        "quest_72201": "Quest 72201",                                                      // 渡-顽皮小子（test）$HIDDEN
        "quest_72202": "Quest 72202",                                                      // 渡-看守人（test）$HIDDEN
        "quest_72203": "Quest 72203",                                                      // 渡-捉迷小鬼（test）$HIDDEN
        "quest_72204": "Quest 72204",                                                      // 渡-卖花奶奶（test）$HIDDEN
        "quest_72205": "Quest 72205",                                                      // 渡-失忆重孙（test）$HIDDEN
        "quest_72206": "Quest 72206",                                                      // 渡-蘑菇园丁（test）$HIDDEN
        "quest_72207": "Quest 72207",                                                      // 渡-海螺宝藏（test）$HIDDEN
        "quest_72208": "Quest 72208",                                                      // 渡-钓鱼小子（test）$HIDDEN

        // 单独世界任务
        "tuned_to_the_worlds_sounds": "Quest 70030",                                       // 镜花听世
        "journey_to_tsurumi": "Quest 70026",                                               // 鹤观之行
        "autonomous_mechanical_energy_source_preface": "Quest 70027",                      // 自律机关能源研究·绪论
        "autonomous_mechanical_energy_source_live_sample": "Quest 70028",                  // 自律机关能源研究·实践样例
        "autonomous_mechanical_energy_source_conclusion": "Quest 70029",                   // 自律机关能源研究·结论
        "the_saga_of_mr_forgetful": "Quest 72175",                                         // 健忘大王历险记
        "clean_house": "Quest 72232",                                                      // 门户清理
        "dreams_of_bloom": "Quest 72658",                                                  // 梦里生花
        "quest_70032": "Quest 70032",                                                      // (test)音游活动一阶段$HIDDEN
        "quest_70033": "Quest 70033",                                                      // (test)音游活动二阶段$HIDDEN
        "quest_70034": "Quest 70034",                                                      // (test)音游活动三阶段$HIDDEN
        "quest_70035": "Quest 70035",                                                      // (test)音游活动四阶段$HIDDEN
        "quest_70036": "Quest 70036",                                                      // (test)音游活动五阶段$HIDDEN
        "quest_70037": "Quest 70037",                                                      // (test)音游活动六阶段$HIDDEN
        "quest_70038": "Quest 70038",                                                      // (test)音游活动七阶段$HIDDEN
        "quest_72225": "Quest 72225",                                                      // (test)神殿栖木$HIDDEN
        "quest_72226": "Quest 72226",                                                      // (test)山洞栖木$HIDDEN
        "quest_72227": "Quest 72227",                                                      // (test)后山栖木$HIDDEN
        "quest_72246": "Quest 72246",                                                      // （test）鹤観彩蛋任务$HIDDEN
        "quest_72251": "Quest 72251",                                                      // （test）鹤观壁画对话$HIDDEN
        "quest_72252": "Quest 72252",                                                      // （test）迷雾灯指引$HIDDEN
        // #endregion world_quests:2.2

        // #region world_quests:2.3 2.3 前后
        // 系列世界任务
        "bantan_sango_case_file_mystery_of_the_black_shadow": "Quest 40031",               // 万端珊瑚事件簿·黑影之谜
        "bantan_sango_case_file_stealthy_trail": "Quest 40032",                            // 万端珊瑚事件簿·隐秘踪迹
        "bantan_sango_case_file_the_truth_just_about_comes_to_light": "Quest 40033",       // 万端珊瑚事件簿·稍欠灵光
        "bantan_sango_case_file_recognition": "Quest 40034",                               // 万端珊瑚事件簿·它的认可

        // 单独世界任务
        "snowy_silhouette_hope": "Quest 70802",                                            // 白皑谜影·希望
        "snowy_silhouette_reunion": "Quest 70803",                                         // 白皑谜影·重逢
        "omniubiquity_net": "Quest 72672",                                                 // 四方八方之网
        "i_researcher": "Quest 72670",                                                     // 我，游学者
        // #endregion world_quests:2.3

        // #region world_quests:2.4 2.4 前后
        // 系列世界任务
        "eight_locales_over_mountains_and_seas": "Quest 72674",                            // 山海八所巡礼
        "eight_locales_over_mountains_and_seas_the_wonders_of_adeptal_amber": "Quest 72261", // 山海八所巡礼·琥珀仙岳绮语
        "eight_locales_over_mountains_and_seas_one_hundred_sights_of_dihua": "Quest 72262", // 山海八所巡礼·荻原川狩百景
        "eight_locales_over_mountains_and_seas_snowswept_fairytale": "Quest 72264",        // 山海八所巡礼·大雪隐御伽话
        "eight_locales_over_mountains_and_seas_soliloquy_of_distant_island_peaks": "Quest 72675", // 山海八所巡礼·远岛孤山独语
        "eight_locales_over_mountains_and_seas_two_cities_recommendations": "Quest 72676", // 山海八所巡礼·双城风土名迹
        "eight_locales_over_mountains_and_seas_blazing_poetry": "Quest 72677",             // 山海八所巡礼·炎炎连歌百韵
        "eight_locales_over_mountains_and_seas_wanderers_appraisal": "Quest 72678",        // 山海八所巡礼·风来坊内鉴录

        "shuumatsuban_operations": "Quest 72263",                                          // 终末番的任务 | 特别的御神签
        "the_replacements_secret": "Quest 72265",                                          // 顶替者的秘密 | 特别的御神签
        "where_the_dandelions_find_rest": "Quest 72266",                                   // 蒲公英的归宿 | 特别的御神签

        "the_entrance_to_tokoyo": "Quest 72242",                                           // 常世入口 | 白夜国晨昏记
        "the_subterranean_trials_of_drake_and_serpent": "Quest 72177",                     // 龙蛇洞宫试炼记 | 白夜国晨昏记
        "the_trail_of_drake_and_serpent": "Quest 72190",                                   // 寻得龙蛇踪 | 白夜国晨昏记
        "the_heart_of_ouroboros": "Quest 72191",                                           // 奥罗巴洛斯之心 | 白夜国晨昏记
        "dreams_in_the_gaps": "Quest 72192",                                               // 缝隙间的梦 | 白夜国晨昏记

        "hereafter_the_trail_of_pervases": "Quest 71035",                                  // 身后事·铜雀之迹
        "hereafter_all_is_well": "Quest 71830",                                            // 身后事·诸事平安
        "hereafter_return_to_the_mountains": "Quest 71831",                                // 身后事·归于山中

        "narrow_inquiry": "Quest 72247",                                                   // 狭间的叩问 | 许伯利翁哀歌
        "temple_inquiry": "Quest 72248",                                                   // 庙前的叩问 | 许伯利翁哀歌
        "serpents_heart_inquiry": "Quest 72249",                                           // 蛇心的叩问 | 许伯利翁哀歌
        "hyperions_dirge": "Quest 72241",                                                  // 许伯利翁哀歌 | 许伯利翁哀歌

        "the_three_great_martial_trials": "Quest 72275",                                   // 三隅道大演武 | 厄瑞玻斯的秘密
        "yachimatahikos_trial": "Quest 72268",                                             // 八衢彦之试炼 | 厄瑞玻斯的秘密
        "yachimatahimes_trial": "Quest 72269",                                             // 八衢姬之试炼 | 厄瑞玻斯的秘密
        "kunados_trial": "Quest 72270",                                                    // 歧之试炼 | 厄瑞玻斯的秘密

        "lotus_eater": "Quest 72239",                                                      // 食莲者
        "lotus_eater_epilogue_marjorie": "Quest 72243",                                    // 食莲者后续玛乔丽$HIDDEN
        "quest_72271": "Quest 72271",                                                      // 食莲者后续琳琅$HIDDEN
        "quest_72272": "Quest 72272",                                                      // 食莲者后续源一郎$HIDDEN

        "the_phaethons_syrtos": "Quest 72244",                                             // 法厄同们全跳舞
        "the_phaetons_syrtos_epilogue": "Quest 72245",                                     // 法厄同们全跳舞后续$HIDDEN
        "quest_72253": "Quest 72253",                                                      // A$HIDDEN
        "quest_72254": "Quest 72254",                                                      // B$HIDDEN
        "quest_72255": "Quest 72255",                                                      // C$HIDDEN
        "quest_72256": "Quest 72256",                                                      // D$HIDDEN
        "quest_72257": "Quest 72257",                                                      // E$HIDDEN
        "quest_72258": "Quest 72258",                                                      // F$HIDDEN
        "quest_72259": "Quest 72259",                                                      // G$HIDDEN

        "collection_of_dragons_and_snakes": "Quest 72235",                                 // 龙蛇藏归辑录
        "tricolor_file": "Quest 72236",                                                    // 三色档案
        "antigonus": "Quest 72237",                                                        // 安提戈努斯
        "dates_challenge": "Quest 72240",                                                  // 伊达的挑战状

        // 单独世界任务
        "elixirs_and_potions": "Quest 71659",                                              // 丹剂与魔药
        "academic_exchange": "Quest 71660",                                                // 学术的往来
        "windtrace-v2.4-0": "Quest 70660",                                                 // 风行迷踪
        "the_still_waters_flow": "Quest 72233",                                            // 止水之潘
        "a_glimpse_into_the_pale_night": "Quest 72238",                                    // 窥见白夜
        "quest_72274": "Quest 72274",                                                      // 神社地城对话$HIDDEN
        "quest_72234": "Quest 72234",                                                      // 寻找坐点玩法$HIDDEN
        "quest_72250": "Quest 72250",                                                      // 许伯利翁哀歌常驻NPC提示$HIDDEN
        "quest_72283": "Quest 72283",                                                      //
        "quest_72679": "Quest 72679",                                                      //
        // #endregion world_quests:2.4

        // #region world_quests:2.5 2.5 前后
        // 单独世界任务
        "that_which_our_ancestors_entrusted": "Quest 40061",                               // 御先祖大人的委托
        "the_moonbathed_deep": "Quest 40060",                                              // 月浴之渊
        "of_drink_adreaming": "Quest 70502",                                               // 曲生酌微梦
        "solid_ice_soluble_in_wine": "Quest 70503",                                        // 坚冰，易溶于酒
        "when_they_take_off_their_armor": "Quest 70504",                                   // 卸去铠甲之时
        "fine_wine_from_yesterday": "Quest 70505",                                         // 昨日佳酿
        "dandelion_rose_and_windwheel_aster": "Quest 70506",                               // 蒲公英、蔷薇、风车菊
        "surrounded_by_the_aroma_of_tea": "Quest 70507",                                   // 茶香氤氲间
        "docked_on_a_moonlit_night": "Quest 70508",                                        // 月夜，泊船码头
        "untainted_autumn_frost": "Quest 70509",                                           // 未染尘埃的秋霜
        "of_drink_adreaming_afterword": "Quest 70510",                                     // 曲生酌微梦·后记
        "divine_ingenuity": "Quest 71662",                                                 // 神工天巧
        "the_bunkoku_enigma": "Quest 72276",                                               // 文谷疑云
        "hyakunin_ikki_golden_whirlwind": "Quest 72682",                                   // 「百人一揆·黄金旋风」
        // #endregion world_quests:2.5

        // #region world_quests:2.6 2.6 前后
        // 系列世界任务
        "the_chasm_charters-v2.6-1": "Quest 71049",                                        // 层岩巨渊寻访记 | 层岩巨渊深游记
        "surreptitious_sevenstar_seal_sundering": "Quest 71044",                           // 巧瞒七星解磐键 | 层岩巨渊深游记
        "chasm_spelunkers": "Quest 71037",                                                 // 方入巨渊初探勘 | 层岩巨渊深游记
        "first_miasmic_contact": "Quest 71040",                                            // 初识暗渊毒瘴现 | 层岩巨渊深游记
        "meeting_new_people_and_foiling_some_bandits": "Quest 71041",                      // 踏破矿贼结新缘 | 层岩巨渊深游记
        "the_heavenly_stones_debris": "Quest 71042",                                       // 九霄之石悬残片 | 层岩巨渊深游记
        "perils_in_the_dark": "Quest 71043",                                               // 黑翳渐浓隐凶险 | 层岩巨渊深游记
        "wherefore_did_the_spiritstone_descend": "Quest 71045",                            // 灵石何故堕此间 | 层岩巨渊深游记
        "the_chasm_charters-v2.6-0": "Quest 71048",                                        // 层岩巨渊寻访记 | 层岩巨渊深游记

        "valors_afterglow": "Quest 71036",                                                 // 勇气的余晖
        "valors_afterglow_return_by_sundown": "Quest 71038",                               // 勇气的余晖·日落当归
        "valors_afterglow_the_faint_light_remembered": "Quest 71039",                      // 勇气的余晖·谨记微芒
        "quest_71089": "Quest 71089",                                                      // 隐藏志琼的信$HIDDEN

        "the_floral_courtyard_part_i": "Quest 72687",                                      // 花影瑶庭·其一
        "the_floral_courtyard_part_ii": "Quest 72688",                                     // 花影瑶庭·其二
        "the_floral_courtyard_part_iii": "Quest 72689",                                    // 花影瑶庭·其三
        "the_floral_courtyard_part_iv": "Quest 72690",                                     // 花影瑶庭·其四

        "irodori_poetry_part_i": "Quest 72691",                                            // 容彩诗镜·其一
        "irodori_poetry_part_ii": "Quest 72692",                                           // 容彩诗镜·其二
        "irodori_poetry_part_iii": "Quest 72693",                                          // 容彩诗镜·其三

        "lost_in_a_foreign_land": "Quest 71058",                                           // 他乡迷失客
        "lost_in_a_foreign_land_seeking": "Quest 71059",                                   // 他乡迷失客·觅迹
        "quest_71060": "Quest 71060",                                                      // 隐藏卡了琳娜失踪$HIDDEN

        "a_cliffside_heros_past": "Quest 71063",                                           // 岩巅大侠往事
        "quest_71082": "Quest 71082",                                                      // test隐藏-唐无仇任务后续闲置对话和彩蛋控制$HIDDEN

        "says_he_who_seeks_stone": "Quest 71074",                                          // 藏石者言
        "quest_71096": "Quest 71096",                                                      // test隐藏-藏石者言后续1$HIDDEN

        // 单独世界任务
        "theater_mechanicus_stage_of_brilliance": "Quest 72685",                           // 机关棋谭·巧策之局
        "mycological_investigation_in_the_chasm": "Quest 71050",                           // 层岩菌类调查
        "hydrological_investigation_in_the_chasm": "Quest 71051",                          // 水生环境调查
        "paleontological_investigation_in_the_chasm": "Quest 71052",                       // 古代生物调查
        "undetected_infiltration": "Quest 71054",                                          // 潜身敌营无人知
        "the_chasms_bounty": "Quest 71055",                                                // 巨渊的馈赠
        "the_missing_miner": "Quest 71057",                                                // 失踪的矿工
        "dimming_mushrooms_call_for_help": "Quest 71061",                                  // 黯淡蘑菇的求救
        "a_company_vanishing_into_the_deep": "Quest 71062",                                // 连队消失在深岩
        "the_millennial_mountains": "Quest 71064",                                         // 千年千岩
        "stolen_by_the_rightful_owner": "Quest 71066",                                     // 物归原主又归原主
        "prospecting_thieves_continued": "Quest 71077",                                    // 隐藏盗矿者续
        "a_visitor_from_westward_realms": "Quest 71663",                                   // 西域来客
        "vibrocrystal_projections": "Quest 71664",                                         // 振晶射影
        "a_story_for_you": "Quest 72278",                                                  // 「送给你的故事」
        "about_that_time_we_saved_the_tanuki_photo_board": "Quest 72279",                  // 关于拯救狸猫合影板这件事
        "buyers_guide_to_the_statue_of_her_excellency_the_almighty_narukami_ogosho_god_of_thunder": "Quest 72280", // 「御建鸣神主尊大御所大人像」购入须知
        "pen_pals_book_reviews_and_the_super_lucky_general": "Quest 72281",                // 笔友、小说鉴赏会与超幸运的大将
        "outside_the_canvas_inside_the_lens": "Quest 72683",                               // 画外旅照
        "go_forth_golden_whirlwind": "Quest 72686",                                        // 去吧！黄金旋风！
        "versus_ookubo_sanzaemon": "Quest 72698",                                          // 与大久保三左卫门之战
        "versus_yasuhiko_tarou": "Quest 72699",                                            // 与安彦太郎之战
        "versus_mishima_michitoshi": "Quest 72720",                                        // 与三岛道世之战
        "versus_taroumaru": "Quest 72721",                                                 // 与太郎丸之战
        "snapshots-v2.6": "Quest 72724",                                                   // 暂留此影
        "quest_71046": "Quest 71046",                                                      // (test)(隐藏)层岩巨渊驻军控制任务$HIDDEN
        "quest_71053": "Quest 71053",                                                      // 隐藏任务对话海迪夫$HIDDEN
        "quest_71070": "Quest 71070",                                                      // test下层对话控制器$HIDDEN
        "quest_71075": "Quest 71075",                                                      // test隐藏-小轻策创建任务$HIDDEN
        "quest_71076": "Quest 71076",                                                      // test隐藏计时补给站$HIDDEN
        "quest_71078": "Quest 71078",                                                      // test隐藏-老臭挖掘minigame$HIDDEN
        "quest_71080": "Quest 71080",                                                      // 隐藏说书人$HIDDEN
        "quest_71083": "Quest 71083",                                                      // test隐藏-层岩巨渊WQ主线第四章之前，控制沐宁的闲置对话$HIDDEN
        "quest_71088": "Quest 71088",                                                      // test隐藏-控制塔列辛、海迪夫和瑾武在上层的闲置对话$HIDDEN
        "quest_71097": "Quest 71097",                                                      // test隐藏-藏石者言后续2$HIDDEN
        // #endregion world_quests:2.6

        // #region world_quests:2.7 2.7 前后
        // 系列世界任务
        "a_muddy_bizarre_adventure-v2.7-0": "Quest 71501",                                 // 深泥奇谭
        "a_muddy_bizarre_adventure-v2.7-1": "Quest 71506",                                 // 深泥奇谭
        "spike_selfcirculation_report_abstract-v2.7-0": "Quest 71502",                     // 光钉自循环运作报告·摘要
        "spike_selfcirculation_report_abstract-v2.7-1": "Quest 71507",                     // 光钉自循环运作报告·摘要
        "spike_selfcirculation_report_environs_log-v2.7-0": "Quest 71503",                 // 光钉自循环运作报告·环境记录
        "spike_selfcirculation_report_environs_log-v2.7-1": "Quest 71508",                 // 光钉自循环运作报告·环境记录
        "spike_selfcirculation_report_experimental_procedure-v2.7-0": "Quest 71504",       // 光钉自循环运作报告·实验步骤
        "spike_selfcirculation_report_experimental_procedure-v2.7-1": "Quest 71509",       // 光钉自循环运作报告·实验步骤
        "spike_selfcirculation_report_conclusion-v2.7-0": "Quest 71505",                   // 光钉自循环运作报告·结论
        "spike_selfcirculation_report_conclusion-v2.7-1": "Quest 71510",                   // 光钉自循环运作报告·结论

        // 单独世界任务
        "on_the_stage_behind_the_stage": "Quest 71099",                                    // 台上台下
        "the_almighty_arataki_great_and_glorious_drumalong_festival": "Quest 72684",       // 荒泷极上盛世豪鼓大祭典
        "garcias_paean": "Quest 71098",                                                    // 加尔恰的赞歌
        "the_tales_behind_the_fan": "Quest 71101",                                         // 扇底春秋
        "festival_afterword": "Quest 72500",                                               // 祭典后话
        "atoymaking_we_shall_go": "Quest 72694",                                           // 进军玩具市场
        "atoymaking_we_shall_go_energy_storage": "Quest 72695",                            // 进军玩具市场·能源储备
        "atoymaking_we_shall_go_core_propulsion": "Quest 72696",                           // 进军玩具市场·核心动力
        "atoymaking_we_shall_go_mass_production": "Quest 72697",                           // 进军玩具市场·大量生产
        // #endregion world_quests:2.7

        // #region world_quests:2.8 2.8 前后
        // 系列世界任务
        "outlander_brigade": "Quest 72286",                                                // 《异邦人喧哗旅！！》 | 映影书写札记
        "mushounin": "Quest 72287",                                                        // 《无生忍》 | 映影书写札记

        "where_the_treasure_dwells": "Quest 79020",                                        // 秘宝所藏 | 四礁觅宝记
        "treasure_clue_broken_isle": "Quest 79028",                                        // 宝藏线索·破破岛 | 四礁觅宝记
        "treasure_clue_twinning_isle": "Quest 79029",                                      // 宝藏线索·双双岛 | 四礁觅宝记
        "treasure_clue_minacious_isle": "Quest 79030",                                     // 宝藏线索·危危岛 | 四礁觅宝记
        "treasure_clue_pudding_isle": "Quest 79031",                                       // 宝藏线索·布丁岛 | 四礁觅宝记

        "the_misplaced_photo": "Quest 79022",                                              // 被丢失的合照 | 溯及以往
        "the_discarded_insignia": "Quest 79023",                                           // 被抛出的徽记 | 溯及以往
        "a_misplaced_conch": "Quest 79024",                                                // 被错置的海螺 | 溯及以往

        // 单独世界任务
        "phantom_of_the_past": "Quest 70512",                                              // 往日的谜影
        "alls_well_that_ends_well": "Quest 70513",                                         // 恰如其分的收场
        "evermotion_mechanical_painting": "Quest 70514",                                   // 恒动械画
        "evermotion_mechanical_painting_finale": "Quest 70515",                            // 恒动械画·终
        "any_unsolved_mysteries": "Quest 70517",                                           // 残留的谜团？
        "thus_was_the_work_done_in_vain": "Quest 79013",                                   // 正因其徒劳
        "treasure_voyage": "Quest 79021",                                                  // 寻物航行
        "bakedanuki_wanderlust": "Quest 79025",                                            // 渴望旅行的妖狸
        "drama_phantasmagoria_tale_of_the_swordwielding_princess": "Quest 79026",          // 极夜幻想剧·王女执剑记！
        "the_final_treasure": "Quest 79027",                                               // 最后的宝藏
        "the_bakedanukis_gift": "Quest 79035",                                             // 妖狸的赠礼
        "quest_70516": "Quest 70516",                                                      // (test)幻影心流活动任务_控制闲置对话$HIDDEN
        "quest_79033": "Quest 79033",                                                      // 监听3个海螺是否被拾取$HIDDEN
        "quest_79034": "Quest 79034",                                                      // (test)狸猫WQ隐藏$HIDDEN
        // #endregion world_quests:2.8

        // #region world_quests:3.0 3.0 前后
        // 系列世界任务
        // 全能美食队：稻妻篇之后的须弥后续（3.0–3.2），仍相邻维护。
        "gourmet_supremos_within_our_duties": "Quest 73800",                               // 全能美食队·职责之内
        "the_gourmet_supremos_cleanup": "Quest 73805",                                     // 全能美食队·收束

        "woodland_encounter": "Quest 73024",                                               // 林中奇遇
        "the_children_of_vimara_village": "Quest 73001",                                   // 维摩庄的孩子 | 林中奇遇
        "into_the_woods": "Quest 73002",                                                   // 远足 | 林中奇遇
        "the_lost_child": "Quest 73003",                                                   // 迷失的孩子 | 林中奇遇
        "quest_73009": "Quest 73009",                                                      // (test)森林书长期闲置对话管理$HIDDEN
        "the_world_of_aranara": "Quest 73025",                                             // 「兰那罗的世界」 | 梦中的苗圃
        "for_a_better_reunion": "Quest 73031",                                             // 为了更好的再会 | 梦中的苗圃
        "festival_utsava": "Quest 73032",                                                  // 无忧节 | 梦中的苗圃
        "children_of_the_forest": "Quest 73033",                                           // 森林的孩子们 | 梦中的苗圃
        "taste_of_happiness": "Quest 73039",                                               // 快乐的味道 | 梦中的苗圃
        "delicious_riddle": "Quest 73040",                                                 // 好吃的谜语 | 梦中的苗圃
        "garden_fairies": "Quest 73041",                                                   // 花园的精灵 | 梦中的苗圃
        "rishboland_tiger_roaaar": "Quest 73042",                                          // 长鬓虎，嗷呜嗷呜 | 梦中的苗圃
        "quest_73047": "Quest 73047",                                                      // (test)无忧节兰拉迦对话$HIDDEN
        "quest_73048": "Quest 73048",                                                      // (test)无忧节兰穆护昆达对话$HIDDEN
        "quest_73050": "Quest 73050",                                                      // (test)无忧节其它一级WQ对话$HIDDEN
        "the_rhythm_that_leads_to_the_gloomy_path": "Quest 73069",                         // 通往黯道的曲调 | 梦中的苗圃
        "the_rhythm_that_nurtures_the_sprout": "Quest 73070",                              // 新芽迸发的曲调 | 梦中的苗圃
        "the_rhythm_that_reveals_the_beastly_trail": "Quest 73074",                        // 揭示兽径的曲调 | 梦中的苗圃
        "encounter_in_the_woods-v3.0-0": "Quest 73081",                                    // 林中小曲 | 梦中的苗圃
        "sprouting_seedlings": "Quest 73239",                                              // 新蓓萌生 | 梦中的苗圃
        "quest_73263": "Quest 73263",                                                      // 林中小曲隐藏监听$HIDDEN
        "a_delicacy_for_nara": "Quest 73013",                                              // 为那菈献上珍馐 | 愿为一炊之梦
        "cooking_the_flavor_of_nature": "Quest 73020",                                     // 料理是自然的风味 | 愿为一炊之梦
        "cooking_a_pleasant_memory": "Quest 73019",                                        // 料理是快乐的回忆 | 愿为一炊之梦
        "cooking_the_aroma_of_homecoming": "Quest 73021",                                  // 料理是思归的香气 | 愿为一炊之梦
        "cooking_the_beauty_of_sharing": "Quest 73022",                                    // 料理是分享的美好 | 愿为一炊之梦
        "starry_night_chapter": "Quest 73061",                                             // 星夜之章 | 正法炬书
        "risen_moon_chapter": "Quest 73063",                                               // 月升之章 | 正法炬书
        "the_final_chapter": "Quest 73066",                                                // 终章 | 正法炬书
        "aranagas_memory": "Quest 73056",                                                  // 兰纳迦的回忆
        "aranakins_old_friend": "Quest 73057",                                             // 兰纳真的老友
        "aragarus_drawing": "Quest 73058",                                                 // 兰迦鲁的涂鸦
        "memorys_final_chapter": "Quest 73059",                                            // 回忆终章
        "varuna_gatha": "Quest 73014",                                                     // 水天供书 | 水天供书
        "memory_of_stone": "Quest 73015",                                                  // 石头的记忆 | 水天供书
        "irate_iron_chunk": "Quest 73016",                                                 // 忿怒的铁块 | 水天供书
        "slumbering_roots": "Quest 73017",                                                 // 沉睡的根系 | 水天供书
        "a_prayer_for_rain_on_the_fecund_land": "Quest 73018",                             // 膏腴土地下的唤雨之曲 | 水天供书
        "quest_73060": "Quest 73060",                                                      //
        "vimana_agama_first_chapter": "Quest 73000",                                       // 吉祥具书·初篇 | 吉祥具书
        "vimana_agama_royinjans_chapter": "Quest 73073",                                   // 吉祥具书·罗因贾篇 | 吉祥具书
        "vimana_agama_jazaris_chapter": "Quest 73026",                                     // 吉祥具书·加扎里篇 | 吉祥具书
        "vimana_agama_dev_delver_chapter": "Quest 73027",                                  // 吉祥具书·降迪弗篇 | 吉祥具书
        "royinjans_chapter_linga": "Quest 73028",                                          // 罗因贾篇·阳卷 | 吉祥具书
        "royinjans_chapter_yoni": "Quest 73029",                                           // 罗因贾篇·阴卷 | 吉祥具书
        "for_fruits_seeds_and_trees": "Quest 73035",                                       // 为了「果实」、「种子」，还有「树」 | 失梦的苗圃
        "for_the_children_of_the_past": "Quest 73036",                                     // 为了过去的孩子们 | 失梦的苗圃
        "for_all_children_who_long_for_life": "Quest 73037",                               // 为了一切向往生命的孩子们 | 失梦的苗圃
        "hello_thank_you_and_the_final_goodbye": "Quest 73038",                            // 「你好」、「谢谢」；最后是「再见」 | 最终，森林会记住一切
        "quest_73065": "Quest 73065",                                                      // (test)(隐藏)兰纳罗小游戏$HIDDEN
        "quest_73085": "Quest 73085",                                                      // (test)(隐藏)兰纳罗小游戏2$HIDDEN
        "quest_73086": "Quest 73086",                                                      // test隐藏-兰那罗小游戏-木箱下的东西1$HIDDEN
        "quest_73087": "Quest 73087",                                                      // test隐藏-兰那罗小游戏-顺序击破1$HIDDEN
        "quest_73245": "Quest 73245",                                                      // (test)(隐藏)兰纳罗小游戏$HIDDEN
        "quest_73247": "Quest 73247",                                                      // (test)(隐藏)兰纳罗小游戏$HIDDEN
        "quest_73249": "Quest 73249",                                                      // (test)(隐藏)兰纳罗小游戏2$HIDDEN
        "quest_73250": "Quest 73250",                                                      // (test)(隐藏)兰纳罗小游戏2$HIDDEN
        "quest_73259": "Quest 73259",                                                      // test隐藏-兰那罗小游戏-木箱下的东西2$HIDDEN
        "quest_73260": "Quest 73260",                                                      // test隐藏-兰那罗小游戏-木箱下的东西3$HIDDEN
        "quest_73261": "Quest 73261",                                                      // test隐藏-兰那罗小游戏-顺序击破2$HIDDEN
        "quest_73262": "Quest 73262",                                                      // test隐藏-兰那罗小游戏-顺序击破3$HIDDEN
        "quest_73215": "Quest 73215",                                                      // 正法炬书彩蛋$HIDDEN

        "the_unappreciated_carving": "Quest 73500",                                        // 被嫌弃的木刻
        "selling_like_hot_carvings": "Quest 73501",                                        // 热销的木刻

        "the_cliffside_weirdo_and_a_risky_study": "Quest 73651",                           // 崖边怪人与危险的研究？
        "controllable_explosion": "Quest 73652",                                           // 可控性爆炸

        "eremite_mayhem-v3.0-0": "Quest 73663",                                            // 镀金旅团引起的混乱
        "eremite_mayhem-v3.0-1": "Quest 73665",                                            // 镀金旅团引起的混乱
        "eremite_mayhem-v3.0-2": "Quest 73670",                                            // 镀金旅团引起的混乱

        "fungal_fracas-v3.0-0": "Quest 73666",                                             // 蕈兽引起的混乱
        "fungal_fracas-v3.0-1": "Quest 73667",                                             // 蕈兽引起的混乱
        "fungal_fracas-v3.0-2": "Quest 73672",                                             // 蕈兽引起的混乱

        "ruin_drake_maelstrom-v3.0-1": "Quest 73671",                                      // 遗迹龙兽引起的混乱
        "ruin_drake_maelstrom-v3.0-0": "Quest 73669",                                      // 遗迹龙兽引起的混乱

        // 单独世界任务
        "a_short_encounter_with_a_rare_bird": "Quest 73023",                               // 与珍稀之鸟的短暂邂逅
        "rescue_the_aranara": "Quest 73044",                                               // 解救兰那罗
        "look_for_and_rescue_the_aranara": "Quest 73046",                                  // 寻找并解救兰那罗
        "the_foolish_fatuus": "Quest 73049",                                               // 愚人者人愚之
        "until_vana_is_healed": "Quest 73062",                                             // 直到「桓那」痊愈
        "courage_is_in_the_heart": "Quest 73067",                                          // 勇气戴于心上
        "giving_flowers": "Quest 73071",                                                   // 予人以花
        "legends_of_the_stone_lock": "Quest 73077",                                        // 石锁机关秘话
        "static_views": "Quest 73098",                                                     // 静态风景
        "static_views_part_2": "Quest 73099",                                              // 静态风景·后篇
        "quest_73100": "Quest 73100",                                                      // (test)检测兰那罗回家数量开宝箱$HIDDEN
        "costeffective_hook": "Quest 73104",                                               // 鱼钩的物尽其用
        "the_path_of_papers": "Quest 73105",                                               // 求学漫漫路
        "for_a_dream_i_tarry": "Quest 73109",                                              // 趁梦想气息逗留
        "even_beasts_stumble": "Quest 73185",                                              // 兽有失蹄
        "trees_and_dreams": "Quest 73229",                                                 // 梦境与树
        "an_unwavering_culinary_dream": "Quest 73246",                                     // 愿为一炊之梦
        "encounter_in_the_woods-v3.0-1": "Quest 73248",                                    // 林中小曲
        "treasure_of_wisdom_a_new_plan": "Quest 73503",                                    // 智中之宝·新计划
        "thesis_proposal_he_shall_not_pass": "Quest 73650",                                // 无止境的开题报告
        "amirs_raw_meat_commission": "Quest 73653",                                        // 阿米尔的兽肉需求
        "pesengs_zaytun_peaches": "Quest 73654",                                           // 帕森的墩墩桃需求
        "kamlas_berries": "Quest 73655",                                                   // 卡姆拉的树莓需求
        "houseins_harra_fruits": "Quest 73656",                                            // 侯赛因的香辛果需求
        "dwarkanaths_white_iron_chunks": "Quest 73657",                                    // 妲卡玛忒的白铁块需求
        "kouroshs_sumeru_roses": "Quest 73658",                                            // 库洛什的鲜花需求
        "yavananis_apples": "Quest 73659",                                                 // 雅瓦娜尼的苹果需求
        "arinas_nilotpala_lotuses": "Quest 73660",                                         // 阿里娜的月莲需求
        "jahans_sugar": "Quest 73661",                                                     // 贾汉的调味料需求
        "arayeshs_jam": "Quest 73662",                                                     // 阿拉耶什的果酱需求
        "fatuous_farce-v3.0": "Quest 73664",                                               // 愚人众引起的混乱
        "hilichurl_hullaballoo-v3.0": "Quest 73668",                                       // 丘丘人引起的混乱
        "corps_of_thirty_recruitment": "Quest 73673",                                      // 「三十人团」的招募
        "treasures_beneath_the_vines": "Quest 73674",                                      // 蔓下秘宝
        "the_price": "Quest 73801",                                                        // 代价
        "adventure_takes_courage-v3.0": "Quest 73802",                                     // 冒险就要大步向前
        "garcias_paean_a_gift_of_compatibility": "Quest 73803",                            // 加尔恰的赞歌·适配性赠礼
        "quest_73004": "Quest 73004",                                                      // (test)七天神像演出-化成郭$HIDDEN
        "quest_73010": "Quest 73010",                                                      // (test)七天神像演出-巨人之杯$HIDDEN
        "quest_73011": "Quest 73011",                                                      // (test)七天神像演出-失落之森$HIDDEN
        "quest_73012": "Quest 73012",                                                      // (test)七天神像演出-唤雨之森$HIDDEN
        "quest_73034": "Quest 73034",                                                      // 及时浇灌$HIDDEN
        "quest_73043": "Quest 73043",                                                      // (test)正法炬书后续二级wq后日谈$HIDDEN
        "quest_73051": "Quest 73051",                                                      // (test)死域观测站失落1（隐藏任务）$HIDDEN
        "quest_73068": "Quest 73068",                                                      // (隐藏)新蓓萌生$HIDDEN
        "quest_73072": "Quest 73072",                                                      // (test)兰那罗唤醒01$HIDDEN
        "quest_73075": "Quest 73075",                                                      // (test)苗圃玩法成就计数$HIDDEN
        "quest_73076": "Quest 73076",                                                      // 凶猛动物在哪里$HIDDEN
        "quest_73078": "Quest 73078",                                                      // (test)兰那罗交付01$HIDDEN
        "quest_73079": "Quest 73079",                                                      // (test)兰那罗打怪01$HIDDEN
        "a_child_from_beyond_the_forest": "Quest 73080",                                   // 不属于森林的孩子$HIDDEN
        "quest_73082": "Quest 73082",                                                      // (test)兰那罗音乐01$HIDDEN
        "quest_73089": "Quest 73089",                                                      // (test)死域观测站失落2（隐藏任务）$HIDDEN
        "quest_73101": "Quest 73101",                                                      // （test）十三机兵隐藏挑战4个boss$HIDDEN
        "quest_73111": "Quest 73111",                                                      // (test)死域观测站唤雨1（隐藏任务）$HIDDEN
        "quest_73112": "Quest 73112",                                                      // (test)死域观测站唤雨2（隐藏任务）$HIDDEN
        "quest_73113": "Quest 73113",                                                      // (test)死域观测站凋零1（隐藏任务）$HIDDEN
        "quest_73114": "Quest 73114",                                                      // (test)死域观测站凋零2（隐藏任务）$HIDDEN
        "quest_73115": "Quest 73115",                                                      // (test)死域观测站织梦1（隐藏任务）$HIDDEN
        "quest_73116": "Quest 73116",                                                      // (test)死域观测站织梦2（隐藏任务）$HIDDEN
        "quest_73118": "Quest 73118",                                                      // (test)兰纳罗交付02$HIDDEN
        "quest_73119": "Quest 73119",                                                      // (test)兰那罗交付03$HIDDEN
        "quest_73120": "Quest 73120",                                                      // （test）正法炬书壁画管理$HIDDEN
        "quest_73121": "Quest 73121",                                                      // (test)兰那罗交付04$HIDDEN
        "quest_73122": "Quest 73122",                                                      // (test)兰那罗交付05$HIDDEN
        "quest_73123": "Quest 73123",                                                      // (test)兰那罗交付06$HIDDEN
        "quest_73124": "Quest 73124",                                                      // (test)兰那罗交付07$HIDDEN
        "quest_73125": "Quest 73125",                                                      // (test)兰那罗交付08$HIDDEN
        "quest_73126": "Quest 73126",                                                      // (test)兰那罗交付09$HIDDEN
        "quest_73127": "Quest 73127",                                                      // (test)兰那罗交付10$HIDDEN
        "quest_73128": "Quest 73128",                                                      // (test)兰那罗交付11$HIDDEN
        "quest_73129": "Quest 73129",                                                      // (test)兰那罗交付12$HIDDEN
        "quest_73130": "Quest 73130",                                                      // (test)兰那罗交付13$HIDDEN
        "quest_73131": "Quest 73131",                                                      // (test)兰那罗交付14$HIDDEN
        "quest_73132": "Quest 73132",                                                      // (test)兰那罗唤醒02$HIDDEN
        "quest_73133": "Quest 73133",                                                      // (test)兰那罗唤醒03$HIDDEN
        "quest_73134": "Quest 73134",                                                      // (test)兰那罗唤醒04$HIDDEN
        "quest_73135": "Quest 73135",                                                      // (test)兰那罗唤醒05$HIDDEN
        "quest_73136": "Quest 73136",                                                      // (test)兰那罗唤醒06$HIDDEN
        "quest_73137": "Quest 73137",                                                      // (test)兰那罗唤醒07$HIDDEN
        "quest_73138": "Quest 73138",                                                      // (test)兰那罗唤醒08$HIDDEN
        "quest_73139": "Quest 73139",                                                      // (test)兰那罗唤醒09$HIDDEN
        "quest_73140": "Quest 73140",                                                      // (test)兰那罗唤醒10$HIDDEN
        "quest_73141": "Quest 73141",                                                      // (test)兰那罗唤醒11$HIDDEN
        "quest_73142": "Quest 73142",                                                      // (test)兰那罗唤醒12$HIDDEN
        "quest_73143": "Quest 73143",                                                      // (test)兰那罗唤醒13$HIDDEN
        "quest_73144": "Quest 73144",                                                      // (test)兰那罗唤醒14$HIDDEN
        "quest_73158": "Quest 73158",                                                      // （test）病例隐藏对话$HIDDEN
        "quest_73159": "Quest 73159",                                                      // (test)兰那罗音乐02$HIDDEN
        "quest_73160": "Quest 73160",                                                      // (test)兰那罗音乐03$HIDDEN
        "quest_73161": "Quest 73161",                                                      // (test)兰那罗音乐04$HIDDEN
        "quest_73162": "Quest 73162",                                                      // (test)兰那罗音乐05$HIDDEN
        "quest_73163": "Quest 73163",                                                      // (test)兰那罗音乐06$HIDDEN
        "quest_73164": "Quest 73164",                                                      // (test)兰那罗音乐07$HIDDEN
        "quest_73165": "Quest 73165",                                                      // (test)兰那罗音乐08$HIDDEN
        "quest_73166": "Quest 73166",                                                      // (test)兰那罗音乐09$HIDDEN
        "quest_73167": "Quest 73167",                                                      // (test)兰那罗音乐10$HIDDEN
        "quest_73168": "Quest 73168",                                                      // (test)兰那罗音乐11$HIDDEN
        "quest_73169": "Quest 73169",                                                      // (test)兰那罗音乐12$HIDDEN
        "quest_73170": "Quest 73170",                                                      // (test)兰那罗音乐13$HIDDEN
        "quest_73171": "Quest 73171",                                                      // (test)兰那罗音乐14$HIDDEN
        "quest_73172": "Quest 73172",                                                      // (test)兰那罗打怪02$HIDDEN
        "quest_73173": "Quest 73173",                                                      // (test)兰那罗打怪03$HIDDEN
        "quest_73174": "Quest 73174",                                                      // (test)兰那罗打怪04$HIDDEN
        "quest_73175": "Quest 73175",                                                      // (test)兰那罗打怪05$HIDDEN
        "quest_73176": "Quest 73176",                                                      // (test)兰那罗打怪06$HIDDEN
        "quest_73177": "Quest 73177",                                                      // (test)兰那罗打怪07$HIDDEN
        "quest_73178": "Quest 73178",                                                      // (test)兰那罗打怪08$HIDDEN
        "quest_73179": "Quest 73179",                                                      // (test)兰那罗打怪09$HIDDEN
        "quest_73180": "Quest 73180",                                                      // (test)兰那罗打怪10$HIDDEN
        "quest_73181": "Quest 73181",                                                      // (test)兰那罗打怪11$HIDDEN
        "quest_73182": "Quest 73182",                                                      // (test)兰那罗打怪12$HIDDEN
        "quest_73183": "Quest 73183",                                                      // (test)兰那罗打怪13$HIDDEN
        "quest_73184": "Quest 73184",                                                      // (test)兰那罗打怪14$HIDDEN
        "quest_73188": "Quest 73188",                                                      // （test）学院越野彩蛋控制任务$HIDDEN
        "quest_73194": "Quest 73194",                                                      // （test）须弥告示牌港口$HIDDEN
        "quest_73195": "Quest 73195",                                                      // （test）须弥告示牌宝商街$HIDDEN
        "quest_73196": "Quest 73196",                                                      // （test）须弥告示牌交易所$HIDDEN
        "quest_73197": "Quest 73197",                                                      // （test）须弥告示牌医院$HIDDEN
        "quest_73198": "Quest 73198",                                                      // （test）须弥告示牌大巴扎$HIDDEN
        "quest_73199": "Quest 73199",                                                      // （test）须弥告示牌酒吧$HIDDEN
        "quest_73200": "Quest 73200",                                                      // （test）须弥告示牌珠宝店$HIDDEN
        "quest_73201": "Quest 73201",                                                      // （test）须弥告示牌咖啡厅$HIDDEN
        "quest_73202": "Quest 73202",                                                      // （test）须弥告示牌铁匠$HIDDEN
        "quest_73217": "Quest 73217",                                                      // （test）须弥告示牌奥莫斯杠$HIDDEN
        "quest_73218": "Quest 73218",                                                      // （test）须弥告示牌驿站$HIDDEN
        "quest_73226": "Quest 73226",                                                      // (test)移动水母（隐藏任务）$HIDDEN
        "quest_73242": "Quest 73242",                                                      // (test)七天神像演出-二净甸$HIDDEN
        "quest_73243": "Quest 73243",                                                      // （test）须弥告示牌教令院$HIDDEN
        "quest_73258": "Quest 73258",                                                      // (test)兰罗摩日记$HIDDEN
        "quest_73268": "Quest 73268",                                                      // (test)无忧节后部分常驻组对话任务实现$HIDDEN
        "quest_73277": "Quest 73277",                                                      // (test)战胜无留陀后常驻$HIDDEN
        "quest_73502": "Quest 73502",                                                      // （test）学院越野一阶段隐藏环$HIDDEN
        // #endregion world_quests:3.0

        // #region world_quests:3.1 3.1 前后
        // 系列世界任务
        "lost_in_the_sands": "Quest 73052",                                                // 沙海迷踪 | 黄金梦乡
        "an_introduction_to_indoor_archaeology": "Quest 73053",                            // 室内派考古入门 | 黄金梦乡
        "the_secret_of_alahmar": "Quest 73054",                                            // 阿赫玛尔的秘密 | 黄金梦乡
        "dreams_beneath_the_searing_sand": "Quest 73055",                                  // 热砂之梦 | 黄金梦乡

        "dual_evidence": "Quest 73083",                                                    // 二重证据 | 旧语新知
        "soheils_wish": "Quest 73110",                                                     // 索赫尔的心愿 | 旧语新知
        "invisible_barrier": "Quest 73189",                                                // 无形壁障 | 旧语新知
        "hidden_mercenaries": "Quest 73190",                                               // 隐匿的佣兵 | 旧语新知
        "deserts_remembrance": "Quest 73191",                                              // 记忆中的沙丘 | 旧语新知

        "the_exile_sprouting": "Quest 73193",                                              // 流放者·萌芽
        "the_exile_blooming": "Quest 73203",                                               // 流放者·花期
        "a_gifted_rose_prickly_as_thorns": "Quest 73204",                                  // 献给某人的蔷薇·如荆棘一般多刺
        "a_gifted_rose_long_day_ahead": "Quest 73205",                                     // 献给某人的蔷薇·度过长日的方式
        "a_gifted_rose_can_stones_bloom": "Quest 73206",                                   // 献给某人的蔷薇·石头能不能开花
        "a_gifted_rose_ballad_of_days_gone_by": "Quest 73207",                             // 献给某人的蔷薇·来自往日的歌谣
        "a_gifted_rose_some_people_never_fade_away": "Quest 73209",                        // 献给某人的蔷薇·曾有人战胜消逝
        "quest_73223": "Quest 73223",                                                      // (test)沙漠苗圃后续玩法1第1天$HIDDEN
        "quest_73275": "Quest 73275",                                                      // (test)沙漠苗圃后续总和$HIDDEN

        // 单独世界任务
        "windswept_domain": "Quest 70664",                                                 // 秘境来风
        "charity_event_securing_funds": "Quest 70518",                                     // 义卖活动？资金筹备？
        "favonian_goodies": "Quest 70519",                                                 // 西风呼呼义卖铺！
        "favonian_goodies_and_buddies": "Quest 70520",                                     // 西风哗哗义卖联盟！
        "charity_event_a_great_success": "Quest 70521",                                    // 义卖活动！完满收场！
        "beverage_shop_on_the_pier": "Quest 70522",                                        // 码头的饮品小店
        "mountain_mixologist": "Quest 70523",                                              // 山间的饮品调配师
        "hyakunin_ikki_narukami_arena": "Quest 72727",                                     // 「百人一揆·鸣神擂台」
        "afratus_dilemma": "Quest 73084",                                                  // 阿弗拉图之惑
        "blooming_sands": "Quest 73233",                                                   // 沙上花
        "join_the_eremites_and_embrace_a_wonderful_new_life": "Quest 73267",               // 加入镀金旅团，拥抱美好生活！
        "where_the_future_stars_fall": "Quest 73675",                                      // 未来星坠落的地方
        "great_future_star": "Quest 73676",                                                // 大未来星
        "secret_forest_shadow": "Quest 73677",                                             // 林中秘影
        "farmland_fugitives": "Quest 73678",                                               // 农园逸犯
        "target_master_of_the_snowy_peaks": "Quest 73679",                                 // 目标，雪山之主！
        "fecund_hamper": "Quest 73680",                                                    // 丰饶之箱
        "good_as_new": "Quest 73681",                                                      // 装点一新
        "exemplary_adventurer": "Quest 73682",                                             // 榜样冒险家！
        "quest_73210": "Quest 73210",                                                      // (test)*隐藏*探索魔鳞医院$HIDDEN
        "quest_73306": "Quest 73306",                                                      // (test)圣显厅后控制NPC$HIDDEN
        // "quest_73236": "Quest 73236, File 73236",                                         // 仅简中测试占位，无步骤或对白；短别名会误匹配 73263
        // #endregion world_quests:3.1

        // #region world_quests:3.2 3.2 前后
        // 单独世界任务
        "next_time_on_king_of_invokations": "Quest 23035",                                 // 《召唤王·下集！是…》
        "outside_the_canvas_inside_the_lens_greenery_chapter": "Quest 72501",              // 画外旅照·青植之篇
        // #endregion world_quests:3.2

        // #region world_quests:3.3 3.3 前后
        // 系列世界任务
        "ascension_challenge_i": "Quest 70666",                                            // 牌手等级突破·一
        "ascension_challenge_ii": "Quest 70667",                                           // 牌手等级突破·二
        "ascension_challenge_iii": "Quest 70668",                                          // 牌手等级突破·三
        "ascension_challenge_iv": "Quest 70669",                                           // 牌手等级突破·四

        // 单独世界任务
        "come_try_genius_invokation_tcg-v3.3-1": "Quest 70665",                            // 来试试「七圣召唤」吧！ | 骰子、猫与卡牌的战场
        "windtrace-v3.3-1": "Quest 70670",                                                 // 风行迷踪
        "come_try_genius_invokation_tcg-v3.3-0": "Quest 70526",                            // 来试试「七圣召唤」吧！
        "akitsu_yuugei": "Quest 72728",                                                    // 秋津游艺
        "dreamlike": "Quest 72729",                                                        // 如梦似幻
        "across_the_wilderness": "Quest 73684",                                            // 跨野寻踪
        "quest_70524": "Quest 70524",                                                      //
        "quest_70525": "Quest 70525",                                                      //
        // #endregion world_quests:3.3

        // #region world_quests:3.4 3.4 前后
        // 系列世界任务
        "almighty_arataki_extraordinary_and_exhilarating_extreme_beetle_brawl": "Quest 72730", // 荒泷极意堂堂斗虫大试合！
        "the_beetle_battles_will_never_end": "Quest 72731",                                // 永无止境的斗虫较量！
        "quest_72732": "Quest 72732",                                                      // (test)第一天的怪力三十三对话$HIDDEN
        "quest_72733": "Quest 72733",                                                      // (test)第三天的造笼师对话$HIDDEN
        "quest_72734": "Quest 72734",                                                      // (test)第二天的金龟对话$HIDDEN
        "quest_72735": "Quest 72735",                                                      // (test)第四天的大飞车对话$HIDDEN
        "quest_72736": "Quest 72736",                                                      // (test)花椒鱼对话$HIDDEN

        "wisdom_has_built_her_house_she_has_hewn_out_her_seven_pillars": "Quest 73287",    // 智慧筑屋，凿成七柱 | 比勒琪丝的哀歌
        "the_temple_where_sand_flows_like_tears": "Quest 73219",                           // 流沙如泪的神殿 | 比勒琪丝的哀歌
        "duneentombed_fecundity_part_i": "Quest 73186",                                    // 埋葬丰饶的沙丘·上 | 比勒琪丝的哀歌
        "duneentombed_fecundity_part_ii": "Quest 73187",                                   // 埋葬丰饶的沙丘·中 | 比勒琪丝的哀歌
        "duneentombed_fecundity_part_iii": "Quest 73103",                                  // 埋葬丰饶的沙丘·下 | 比勒琪丝的哀歌
        "the_eternal_dream_ever_lush": "Quest 73220",                                      // 永恒的葱茏之梦 | 比勒琪丝的哀歌

        "behold_the_sign_comes_like_a_thief": "Quest 73212",                               // 预兆如窃贼到来… | 仇敌仿佛众水翻腾…
        "make_bright_the_arrows_gather_the_shields": "Quest 73264",                        // 磨尖箭头，抓住盾牌… | 仇敌仿佛众水翻腾…
        "for_her_judgment_reaches_to_the_skies": "Quest 73225",                            // 因为她的罪恶滔天… | 仇敌仿佛众水翻腾…

        "tadhla_the_falcon": "Quest 73279",                                                // 「猎鹰」塔德菈
        "the_falcons_hunt": "Quest 73281",                                                 // 「鹰猎」
        "the_fallen_falcon": "Quest 73282",                                                // 折翼的猎鹰

        // 单独世界任务
        "vigilance_at_sea": "Quest 71513",                                                 // 烟海梭巡
        "radiant_sparks": "Quest 71514",                                                   // 光焰蹈跃
        "unexpected_battle": "Quest 73686",                                                // 意外争斗
        "warriors_spirit": "Quest 73688",                                                  // 演武传心
        "the_sight_of_the_divine_emissary": "Quest 73687",                                 // 御神使的风姿
        "a_librarians_long_and_carefree_vacation": "Quest 73506",                          // 图书管理员的悠长假期
        "between_facades_and_familiar_faces": "Quest 40096",                               // 人前人后
        "behind_the_scenes-v3.4": "Quest 71512",                                           // 灯后勤绩
        "a_few_words_in_the_foreground": "Quest 71515",                                    // 幕前二三言
        "backstage_helpers": "Quest 71516",                                                // 幕后人
        "rejoice_with_me_for_what_was_lost_is_now_found": "Quest 73244",                   // 失而复得者一同欢喜
        "memories_of_gurabad": "Quest 73305",                                              // 居尔城的记忆 | 已逝去的末日
        "quest_73298": "Quest 73298",                                                      // (test)镀金旅团的覆灭$HIDDEN
        "quest_73327": "Quest 73327",                                                      // (test)永恒绿洲后续璃月篇$HIDDEN
        "quest_73328": "Quest 73328",                                                      // (test)永恒绿洲后续稻妻篇$HIDDEN
        "quest_73338": "Quest 73338",                                                      // (test)隐藏任务打牌学者$HIDDEN
        // #endregion world_quests:3.4

        // #region world_quests:3.5 3.5 前后
        // 单独世界任务
        "floral_pursuit": "Quest 70528",                                                   // 万风逐花
        "ballads_of_breeze-v3.5-0": "Quest 70529",                                         // 风物之歌
        "a_visitor_from_westward_realms_the_flavor_of_freedom": "Quest 70527",             // 西域来客・自由之味
        "breezy_snapshots": "Quest 70530",                                                 // 风物留影
        "old_friends_new_game": "Quest 73507",                                             // 老朋友和新游戏
        "parting_arrangement": "Quest 73508",                                              // 暂别时的约定
        "vibrocrystal_reharmonization": "Quest 73689",                                     // 振晶，映射二度
        // #endregion world_quests:3.5

        // #region world_quests:3.6 3.6 前后
        // 系列世界任务
        "the_splendorous_sky_that_day": "Quest 73238",                                     // 彼时漫天异彩 | 善恶的赫瓦雷纳
        "asipattravana_itihasa": "Quest 73231",                                            // 锋刃林游增记 | 善恶的赫瓦雷纳
        "awakenings_real_sound": "Quest 73235",                                            // 觉醒的正声 | 善恶的赫瓦雷纳
        "as_the_khvarenas_light_shows": "Quest 73251",                                     // 如是灵光悉示现 | 善恶的赫瓦雷纳
        "as_the_khvarenas_light_shows_samudaya": "Quest 73253",                            // 如是灵光悉示现·集 | 善恶的赫瓦雷纳
        "as_the_khvarenas_light_shows_dukkha": "Quest 73254",                              // 如是灵光悉示现·苦 | 善恶的赫瓦雷纳
        "as_the_khvarenas_light_shows_nirodha": "Quest 73256",                             // 如是灵光悉示现·灭 | 善恶的赫瓦雷纳
        "the_hymn_of_tir_yazad-v3.6-1": "Quest 73257",                                     // 蒂尔·亚什特的赞歌 | 善恶的赫瓦雷纳
        "the_hymn_of_tir_yazad-v3.6-0": "Quest 73232",                                     // 蒂尔·亚什特的赞歌 | 善恶的赫瓦雷纳

        "monumental_study": "Quest 73285",                                                 // 碑铭的研究 | 碑铭的研究
        "search_for_the_lost_monument_fragments": "Quest 73329",                           // 搜寻散失的碑文残片 | 碑铭的研究
        "investigate_the_fatui_camps_marked_by_sosi": "Quest 73330",                       // 调查索希标记的愚人众营地 | 碑铭的研究

        "an_artist_adrift-v3.6-0": "Quest 73294",                                          // 画家漂流记
        "an_artist_adrift-v3.6-1": "Quest 73295",                                          // 画家漂流记
        "an_artist_adrift-v3.6-2": "Quest 73296",                                          // 画家漂流记

        "pale_fire": "Quest 73307",                                                        // 微暗之火 | 微暗之火
        "awaken_the_residual_pari_in_the_fravashi_trees-v3.6-0": "Quest 73309",            // 唤醒「灵谷木」中的残灵 | 微暗之火
        "awaken_the_residual_pari_in_the_fravashi_trees-v3.6-1": "Quest 73310",            // 唤醒「灵谷木」中的残灵 | 微暗之火
        "awaken_the_residual_pari_in_the_fravashi_trees-v3.6-2": "Quest 73312",            // 唤醒「灵谷木」中的残灵 | 微暗之火
        "awaken_the_residual_pari_in_the_fravashi_trees-v3.6-3": "Quest 73314",            // 唤醒「灵谷木」中的残灵 | 微暗之火
        "awaken_the_residual_pari_in_the_fravashi_trees-v3.6-4": "Quest 73315",            // 唤醒「灵谷木」中的残灵 | 微暗之火
        "awaken_the_residual_pari_in_the_fravashi_trees-v3.6-5": "Quest 73316",            // 唤醒「灵谷木」中的残灵 | 微暗之火
        "awaken_the_residual_pari_in_the_fravashi_trees-v3.6-6": "Quest 73317",            // 唤醒「灵谷木」中的残灵 | 微暗之火
        "awaken_the_residual_pari_in_the_fravashi_trees-v3.6-7": "Quest 73318",            // 唤醒「灵谷木」中的残灵 | 微暗之火
        "awaken_the_residual_pari_in_the_fravashi_trees-v3.6-8": "Quest 73332",            // 唤醒「灵谷木」中的残灵 | 微暗之火
        "awaken_the_residual_pari_in_the_fravashi_trees-v3.6-9": "Quest 73334",            // 唤醒「灵谷木」中的残灵 | 微暗之火

        "boiling_over": "Quest 73509",                                                     // 爆震沸腾！
        "an_abundant_estimation": "Quest 73510",                                           // 「丰厚」的预算

        "that_incident_from_twenty_years_ago": "Quest 73520",                              // 「二十年前的事」
        "sachins_article": "Quest 73521",                                                  // 「萨齐因留下的文字」
        "the_contestant": "Quest 73522",                                                   // 「当初那位参赛者」
        "quest_73523": "Quest 73523",                                                      //

        "the_recollectors_path-v3.6-0": "Quest 73697",                                     // 忆昔诸途巡历
        "the_recollectors_path-v3.6-1": "Quest 73698",                                     // 忆昔诸途巡历
        "the_recollectors_path-v3.6-2": "Quest 73699",                                     // 忆昔诸途巡历
        "the_recollectors_path-v3.6-3": "Quest 73700",                                     // 忆昔诸途巡历
        "the_recollectors_path-v3.6-4": "Quest 73701",                                     // 忆昔诸途巡历
        "the_recollectors_path-v3.6-5": "Quest 73702",                                     // 忆昔诸途巡历

        // 单独世界任务
        "another_home_there_may_yet_be": "Quest 13028",                                    // 若还有另一个家
        "lightcall_resonance": "Quest 73319",                                              // 浮光鸣召
        "heart_of_amrita": "Quest 73341",                                                  // 甘露之心
        "the_culling_of_the_worms_proposal": "Quest 73511",                                // 沙漠虫害·开题
        "the_culling_of_the_worms_gathering": "Quest 73512",                               // 沙漠虫害·筹措
        "the_culling_of_the_worms_introduction": "Quest 73513",                            // 沙漠虫害·引论
        "the_culling_of_the_worms_testing": "Quest 73514",                                 // 沙漠虫害·试验
        "the_culling_of_the_worms_body": "Quest 73515",                                    // 沙漠虫害·本论
        "the_culling_of_the_worms_demonstration": "Quest 73516",                           // 沙漠虫害·实证
        "the_culling_of_the_worms_conclusion": "Quest 73517",                              // 沙漠虫害·结论
        "the_culling_of_the_worms_presentation": "Quest 73518",                            // 沙漠虫害·致辞
        "the_culling_of_the_worms_ending": "Quest 73519",                                  // 沙漠虫害·尾声
        "when_the_curtains_close": "Quest 73524",                                          // 落幕时分
        "project_connectivity": "Quest 73690",                                             // 通路计划
        "gathering_of_stars": "Quest 73691",                                               // 明星聚画
        "mimetic_replication": "Quest 73692",                                              // 仿生摹行
        "concocted_reaction": "Quest 73693",                                               // 药剂应对法
        "antiquity_hunt": "Quest 73694",                                                   // 究古考察
        "antiquity_hunt_conclusion": "Quest 73695",                                        // 究古考察·收尾
        "in_truths_steps": "Quest 73696",                                                  // 追溯求真
        "quest_73297": "Quest 73297",                                                      // (test)枫丹画家第四天$HIDDEN
        "quest_73322": "Quest 73322",                                                      // (test)净觉花$HIDDEN
        "quest_73335": "Quest 73335",                                                      // (test)净觉花-花田1$HIDDEN
        "quest_73342": "Quest 73342",                                                      // (test)净觉花-花田2$HIDDEN
        "quest_73343": "Quest 73343",                                                      // (test)净觉花-花田3$HIDDEN
        "quest_73345": "Quest 73345",                                                      // (test)(隐藏)完成灵光绝唱后找毕洛对话$HIDDEN
        // #endregion world_quests:3.6

        // #region world_quests:3.7 3.7 前后
        // 单独世界任务
        "divine_ingenuity_collectors_chapter": "Quest 70674",                              // 神工天巧·宝录之章
        "evermotion_mechanical_painting_invoker": "Quest 70533",                           // 恒动械画·七圣之篇
        "experiment_phase_uncontrolled_parameters": "Quest 71520",                         // 不受控的实验规模
        "brandnew_invitation_board": "Quest 70675",                                        // 新鲜邀请板
        "a_tour_of_wonders": "Quest 70531",                                                // 诸景巡礼
        "zero_hour_invokation": "Quest 70532",                                             // 零时召唤
        "heart_of_the_dice": "Quest 70534",                                                // 妙骰战法
        "a_guest_from_liyue": "Quest 70672",                                               // 璃月来客
        // #endregion world_quests:3.7

        // #region world_quests:3.8 3.8 前后
        // 系列世界任务
        "daiyas_threeday_reverie": "Quest 79044",                                          // 黛依阿的三日遐想 | 黛依阿的三日遐想
        "the_black_nacre_and_the_alldevouring_kraken": "Quest 79045",                      // 黑水晶号与吞金海怪 | 黛依阿的三日遐想
        "petrifying_gaze": "Quest 79046",                                                  // 瞳孔里的固形魔咒 | 黛依阿的三日遐想
        "skycastle_saviors": "Quest 79047",                                                // 天空高城救守记 | 黛依阿的三日遐想

        "capturing_light_and_shadow": "Quest 79050",                                       // 捕获我的光影与线条
        "quest_79043": "Quest 79043",                                                      // 壁画区阅读物2$HIDDEN
        "quest_79048": "Quest 79048",                                                      // 壁画区阅读物1$HIDDEN
        "quest_79049": "Quest 79049",                                                      // 壁画区阅读物3$HIDDEN
        "quest_79051": "Quest 79051",                                                      // 壁画区阅读物4$HIDDEN

        // 单独世界任务
        "purbirunis_commandment": "Quest 73348",                                           // 普尔比鲁尼之诫
        "recollections_of_a_fontainian": "Quest 73350",                                    // 一个枫丹人的回忆
        "complex_cartography": "Quest 73525",                                              // 复杂地图测绘法
        "the_phantom_toy_master_and_the_barking_fox": "Quest 73526",                       // 「幻之玩具王」和「吼吼小狐」
        "crocs_water_cannons_its_war": "Quest 73527",                                      // 鳄鱼？水炮？大作战！
        "arent_finches_the_cutest": "Quest 73528",                                         // 团雀是否最可爱！
        "determined_and_elegant_battle_dance": "Quest 73529",                              // 锐意与优雅的战舞？
        "tell_me_mirror_mirror": "Quest 73703",                                            // 镜子镜子告诉我
        "returning_curios": "Quest 79041",                                                 // 千奇澴回
        "a_starry_night_as_remembered": "Quest 79054",                                     // 如留旧时的星影
        "domain_adventures": "Quest 79056",                                                // 秘境冒险的征途
        "quest_79052": "Quest 79052",                                                      // 哈多后续对话$HIDDEN
        "quest_79053": "Quest 79053",                                                      // （test)之后的隐藏任务$HIDDEN
        "quest_79055": "Quest 79055",                                                      // (test)纯水片场1$HIDDEN
        "quest_79057": "Quest 79057",                                                      // (test)隐藏父任务，创建奇影闲置NPC$HIDDEN
        "quest_79058": "Quest 79058",                                                      // (test)纯水片场2$HIDDEN
        "quest_79059": "Quest 79059",                                                      // (test)纯水片场3$HIDDEN
        // #endregion world_quests:3.8

        // #region world_quests:4.0 4.0 前后
        // 系列世界任务
        "the_narzissenkreuz_adventure": "Quest 74001",                                     // 「水仙十字大冒险」 | 「水仙十字大冒险」
        "the_story_of_the_princess_and_the_adventure_team": "Quest 74002",                 // 「公主」与「冒险团」的故事 | 「水仙十字大冒险」
        "anns_story": "Quest 74003",                                                       // 安的故事 | 「镜中的王国」
        "maryanns_story": "Quest 74004",                                                   // 玛丽安的故事 | 「假如她不再梦到你…」
        "unfinished_story": "Quest 74056",                                                 // 尚未结束的故事
        "quest_74100": "Quest 74100",                                                      // (test)隐藏-泪水线小助手$HIDDEN

        "the_illusions_finishings": "Quest 74005",                                         // 幻景的涂饰 | 海沫与流红的绘染
        "there_will_come_soft_rains": "Quest 74006",                                       // 细雨将至 | 梦与赭黄色的渐变
        "limner_dreamer_and_robotic_dog": "Quest 74007",                                   // 画、梦境和机器狗 | 心与月蓝色的思念
        "the_final_question": "Quest 74120",                                               // 最后的问题

        "book_of_esoteric_revelations": "Quest 74011",                                     // 秘诲揭示之书

        "good_stuff_but_terrible_taste-v4.0-0": "Quest 74015",                             // 好东西，坏品味
        "good_stuff_but_terrible_taste-v4.0-1": "Quest 74019",                             // 好东西，坏品味
        "good_stuff_but_terrible_taste-v4.0-2": "Quest 74020",                             // 好东西，坏品味
        "good_stuff_but_terrible_taste-v4.0-3": "Quest 74021",                             // 好东西，坏品味
        "good_stuff_but_terrible_taste-v4.0-4": "Quest 74022",                             // 好东西，坏品味

        "a_certain_notice": "Quest 74034",                                                 // 一份通知
        "a_certain_trifle": "Quest 74035",                                                 // 一件小事
        "a_certain_stamp": "Quest 74036",                                                  // 一枚印章

        "strange_stone_chronicle-v4.0-0": "Quest 74045",                                   // 奇石历险记
        "strange_stone_chronicle-v4.0-1": "Quest 74058",                                   // 奇石历险记
        "strange_stone_chronicle-v4.0-2": "Quest 74059",                                   // 奇石历险记

        "meka_mess-v4.0-0": "Quest 74659",                                                 // 发条机关引起的混乱
        "meka_mess-v4.0-1": "Quest 74662",                                                 // 发条机关引起的混乱
        "meka_mess-v4.0-2": "Quest 74663",                                                 // 发条机关引起的混乱
        "meka_mess-v4.0-3": "Quest 74665",                                                 // 发条机关引起的混乱

        "crabby_chaos-v4.0-0": "Quest 74661",                                              // 重甲蟹引起的混乱
        "crabby_chaos-v4.0-1": "Quest 74664",                                              // 重甲蟹引起的混乱

        "another_horizon_of_adventure-v4.0-0": "Quest 74667",                              // 冒险就要朝着远方

        "truly_mouthwatering": "Quest 74121",                                              // 真是让人垂涎欲滴！
        "still_mouthwatering": "Quest 74043",                                              // 依旧让人垂涎欲滴！

        "quest_74010": "Quest 74010",                                                      // 芬芳的憧憬$HIDDEN
        "were_it_so_easy": "Quest 74049",                                                  // 好事多磨

        "in_expert_company_i": "Quest 74051",                                              // 三人行…先寻明师·之一
        "in_expert_company_ii": "Quest 74114",                                             // 三人行…先寻明师·之二

        // 单独世界任务
        "upon_a_flowery_field_of_grass": "Quest 74000",                                    // 在开满鲜花的草地上
        "aqueous_tidemarks": "Quest 74008",                                                // 水色潮痕
        "a_fontainian_message": "Quest 74009",                                             // 一条枫丹信息
        "good_stuff_but_terrible_taste_continued": "Quest 74023",                          // 好东西，坏品味·续
        "the_fountain_flows_again": "Quest 74037",                                         // 泉有重喷日
        "echoes_of_the_ancient_world": "Quest 74038",                                      // 旧世遗音
        "hey_this_isnt_pumpkin_soup": "Quest 74039",                                       // 「这可不是南瓜汤…」
        "the_lone_phantom_sail": "Quest 74040",                                            // 孤帆幽影
        "the_toy_war_shots_fired": "Quest 74500",                                          // 开火！玩具战争
        "the_toy_war_heating_up": "Quest 74501",                                           // 白热化！玩具战争
        "the_toy_war_an_armistice": "Quest 74502",                                         // 停战协议！玩具战争
        "simulation_azure_dash": "Quest 74503",                                            // 模拟！蔚蓝冲锋
        "simulation_sweeping_the_wilds": "Quest 74504",                                    // 模拟！荒野扫荡
        "tabletop_adventurer": "Quest 74505",                                              // 桌上冒险家
        "steambird_interview": "Quest 74650",                                              // 「蒸汽鸟报」的面试
        "bruneaus_flower_request": "Quest 74651",                                          // 布吕诺的鲜花需求
        "muirnes_better_butter": "Quest 74652",                                            // 缪妮的黄油需求
        "sylvies_beryl_conch_commission": "Quest 74653",                                   // 希尔维娅的苍晶螺需求
        "prunieres_white_iron_impetration": "Quest 74654",                                 // 普吕尼埃的白铁块需求
        "pabans_milk_run": "Quest 74655",                                                  // 帕班的牛奶需求
        "ismenors_bulle_fruit_bulletin": "Quest 74656",                                    // 伊斯梅诺的泡泡桔需求
        "galathees_salt_solicitation": "Quest 74657",                                      // 伽拉蒂雅的盐需求
        "etiennes_raw_meat_request": "Quest 74658",                                        // 安托万的兽肉需求
        "ruin_drake_maelstrom-v4.0-1": "Quest 74660",                                      // 遗迹龙兽引起的混乱
        "hydro_phantasm_havoc": "Quest 74666",                                             // 浊水幻灵引起的混乱
        "studies_in_light_and_shadow_a_fontaine_of_enchantment": "Quest 74669",            // 光影研学·旖旎水界
        "semiautomatic_forging": "Quest 74670",                                            // 半自动锤锻
        "danger_lurks_everywhere_in_fontaine": "Quest 74800",                              // 危机四伏的枫丹廷
        "quest_74024": "Quest 74024",                                                      // 日冕的三原色$HIDDEN
        "quest_74029": "Quest 74029",                                                      // 钓鱼游戏$HIDDEN
        "quest_74042": "Quest 74042",                                                      // （test）空军钓鱼佬$HIDDEN
        "quest_74044": "Quest 74044",                                                      // （test）瑟琳对话控制$HIDDEN
        "quest_74050": "Quest 74050",                                                      // （test）水族馆$HIDDEN
        "quest_74099": "Quest 74099",                                                      // （test）钓鱼佬后续1天$HIDDEN
        "quest_74107": "Quest 74107",                                                      // （test）渔夫和白手套$HIDDEN
        "quest_74109": "Quest 74109",                                                      // （test）水族馆后续$HIDDEN
        "quest_74139": "Quest 74139",                                                      //
        "quest_74668": "Quest 74668",                                                      // (test)获得水下能力隐藏任务$HIDDEN
        // #endregion world_quests:4.0

        // #region world_quests:4.1 4.1 前后
        // 系列世界任务
        "in_search_of_lost_time_west": "Quest 74012",                                      // 往事追迹·西
        "in_search_of_lost_time_south": "Quest 74014",                                     // 往事追迹·南
        "in_search_of_lost_time_north": "Quest 74054",                                     // 往事追迹·北
        "in_search_of_lost_time": "Quest 74041",                                           // 往事追迹

        "game_of_the_rich": "Quest 74025",                                                 // 富豪游戏 | 未完成的喜剧
        "an_eye_for_an_eye": "Quest 74026",                                                // 一报还一报 | 未完成的喜剧
        "hereafter": "Quest 74028",                                                        // 从此以后… | 未完成的喜剧

        "scenes_from_life_in_meropide_dead_end": "Quest 74030",                            // 梅洛彼得生活场景·此路不通 | 梅洛彼得生活场景
        "scenes_from_life_in_meropide_fists_of_fury": "Quest 74031",                       // 梅洛彼得生活场景·有拳有勇 | 梅洛彼得生活场景
        "scenes_from_life_in_meropide_treat_the_symptoms": "Quest 74032",                  // 梅洛彼得生活场景·头痛医头 | 梅洛彼得生活场景
        "scenes_from_life_in_meropide_safe_operation": "Quest 74033",                      // 梅洛彼得生活场景·安全操作 | 梅洛彼得生活场景
        "scenes_from_life_in_meropide_a_raw_deal": "Quest 74061",                          // 梅洛彼得生活场景·坏买卖 | 梅洛彼得生活场景
        "scenes_from_life_in_meropide_chitchat": "Quest 74062",                            // 梅洛彼得生活场景·与某人的交谈 | 梅洛彼得生活场景
        "scenes_from_life_in_meropide_unfinished_task": "Quest 74063",                     // 梅洛彼得生活场景·课题未完成 | 梅洛彼得生活场景
        "scenes_from_life_in_meropide_every_debt_has_a_creditor": "Quest 74064",           // 梅洛彼得生活场景·债各有主 | 梅洛彼得生活场景
        "scenes_from_life_in_meropide_visible_hands": "Quest 74065",                       // 梅洛彼得生活场景·看得见的手 | 梅洛彼得生活场景
        "scenes_from_life_in_meropide_the_art_of_negotiation": "Quest 74066",              // 梅洛彼得生活场景·交涉的艺术 | 梅洛彼得生活场景
        "scenes_from_life_in_meropide_memories": "Quest 74067",                            // 梅洛彼得生活场景·一段回忆 | 梅洛彼得生活场景
        "scenes_from_life_in_meropide_an_actors_training": "Quest 74068",                  // 梅洛彼得生活场景·演员的修养 | 梅洛彼得生活场景

        "fontaine_research_institute_stagnating_in_the_rubble": "Quest 74053",             // 枫丹科学院，停滞于一片废墟上 | 枫丹科学院纪事
        "go_to_the_institute_dormitories_and_retrieve_the_anchor": "Quest 74087",          // 前往「科学院宿舍」取回桩锚 | 枫丹科学院纪事
        "go_to_the_institute_of_clockwork_applications_and_retrieve_the_anchor": "Quest 74088", // 前往「发条应用研究院」取回桩锚 | 枫丹科学院纪事

        // 单独世界任务
        "villains": "Quest 74018",                                                         // 坏蛋们
        "a_letter": "Quest 74127",                                                         // 一份信函
        "both_brains_and_brawn": "Quest 74060",                                            // 智勇双拳
        "treacherous_light_of_the_depths": "Quest 74081",                                  // 海渊封缠的乖离光
        "our_purpose_is_in_another_canal": "Quest 74091",                                  // 我们的目标在另一条管道
        "road_to_the_singularity": "Quest 74104",                                          // 通往奇点之路
        "a_free_lunch": "Quest 74166",                                                     // 免费的午餐 | 免费的午餐
        // #endregion world_quests:4.1

        // #region world_quests:4.2 4.2 前后
        // 系列世界任务
        "search_in_the_algae_sea": "Quest 74072",                                          // 藻海的寻踪 | 藻海的寻踪
        "muses_mother": "Quest 74073",                                                     // 缪斯的母亲 | 藻海的寻踪
        "meteoric_lance": "Quest 74074",                                                   // 流星的投矛 | 藻海的寻踪
        "cupids_lover": "Quest 74075",                                                     // 丘比特的爱人 | 藻海的寻踪
        "thalia_and_melpomene": "Quest 74076",                                             // 悲喜的面具 | 藻海的寻踪
        "saviors_wake": "Quest 74077",                                                     // 救世者的守灵 | 救世者的守灵
        "waking_from_the_great_dream": "Quest 74165",                                      // 大梦的醒转 | 大梦的醒转
        "rowboats_wake": "Quest 74078",                                                    // 溪舟的尾波 | 溪舟的尾波

        // 4.0「秘诲揭示之书」与本期「溪舟的尾波」均为「穿过谜镜」的前置。
        "through_the_looking_glass": "Quest 74140",                                        // 穿过谜镜
        "pursuit-v4.2-0": "Quest 74141",                                                   // 追寻
        "pursuit-v4.2-1": "Quest 74142",                                                   // 追寻

        "foggy_forest_path": "Quest 74082",                                                // 幽林雾道 | 伊黎耶的野精灵
        "wilting_weeping_willow": "Quest 74083",                                           // 枯萎垂柳 | 伊黎耶的野精灵
        "furious_mouth_of_the_spring": "Quest 74084",                                      // 愤怒泉眼 | 伊黎耶的野精灵
        "within_the_depths_of_erinnyes": "Quest 74085",                                    // 在伊黎耶深处 | 伊黎耶的野精灵

        "vagrants_and_scamps": "Quest 74113",                                              // 流浪汉与小屁孩 | 问题美露莘与答案机器人 第一幕
        "the_red_and_the_black": "Quest 74115",                                            // 红与黑 | 问题美露莘与答案机器人 第二幕
        "questions_and_answers": "Quest 74116",                                            // 问题与答案 | 问题美露莘与答案机器人 第三幕

        "radiant_harvest_cause_and_effect": "Quest 74137",                                 // 集光撷彩·因果
        "radiant_harvest_compensation": "Quest 74138",                                     // 集光撷彩·报偿

        "an_expected_plan": "Quest 74131",                                                 // 一份预期内的计划
        "an_expected_lie": "Quest 74136",                                                  // 一场预期内的谎言

        // 单独世界任务
        "happy_birthday": "Quest 74143",                                                   // 生日快乐
        "mysterious_fish_a_booming_adventure": "Quest 70535",                              // 神秘鱼鱼？轰轰奇遇！
        "crisis_relieved_a_happy_memento": "Quest 70536",                                  // 危机解除！开心留念！
        "mending_painting_prospects": "Quest 71521",                                       // 寻景觅画
        "inspiration_eruption": "Quest 71522",                                             // 灵感喷激
        "hundredpace_hurling_rites": "Quest 71523",                                        // 百步礼掷
        "riddles_awaiting_answers": "Quest 74134",                                         // 待揭晓的谜底
        "initial_facts": "Quest 74135",                                                    // 最初的事实
        "free_verse": "Quest 74144",                                                       // 无格律自由诗
        "wishfulfilling_treasure_hunt": "Quest 74164",                                     // 得偿所愿的寻宝之旅
        "quest_74173": "Quest 74173",                                                      //
        "impromptu_poem_of_the_crimson_dawn": "Quest 74178",                               // 曙红即兴诗
        "goal_counter_the_phantom_blubberbeast": "Quest 74506",                            // 目标，反制「膨膨兽怪盗」！
        "lil_fungis_funtastic_fiesta": "Quest 74507",                                      // 小小灵蕈大幻戏！
        "fungi_are_not_tidalga": "Quest 74508",                                            // 蕈兽可不是汐藻！
        "a_clash_between_the_first_and_the_latest": "Quest 74509",                         // 最初与最新的对决！
        "a_notsodistant_farewell": "Quest 74510",                                          // 不遥远的分别
        "the_peaks_and_troughs_of_life": "Quest 74671",                                    // 人生的波峰与波谷
        "the_longfailed_graph_adversarial_technology": "Quest 74672",                      // 早早失败的「图形对抗学」…
        "quest_74092": "Quest 74092",                                                      // (test)枫科院一级后续$HIDDEN
        "quest_70537": "Quest 70537",                                                      // (test)炸弹活动隐藏彩蛋——丢箱子$HIDDEN
        "quest_70538": "Quest 70538",                                                      // (test)炸弹活动隐藏彩蛋——抓商人$HIDDEN
        "quest_74017": "Quest 74017",                                                      // (test)悠饭每日发放$HIDDEN
        "quest_74046": "Quest 74046",                                                      // (test)入狱后探照灯传送$HIDDEN
        "quest_74047": "Quest 74047",                                                      // (test)入狱后堵门前守卫劝退$HIDDEN
        "quest_74094": "Quest 74094",                                                      // (test)隐藏填充情景任务-清理垃圾$HIDDEN
        "quest_74097": "Quest 74097",                                                      // (test)隐藏填充情景任务-清理传单$HIDDEN
        "quest_74098": "Quest 74098",                                                      // (test)隐藏填充情景任务-拳击切磋$HIDDEN
        "quest_74146": "Quest 74146",                                                      // (test)水仙十字结社闲置控制任务$HIDDEN
        "quest_74148": "Quest 74148",                                                      // (test)4.2藏宝图任务$HIDDEN
        "quest_74170": "Quest 74170",                                                      // (test)发条研WQ后续$HIDDEN
        "quest_74171": "Quest 74171",                                                      // (test)4.1黑拳公告板后日谈$HIDDEN
        "quest_74172": "Quest 74172",                                                      // （test）枫科院后控制NPC$HIDDEN
        "quest_74177": "Quest 74177",                                                      // (test)控制74064后NPC留场$HIDDEN
        "quest_74179": "Quest 74179",                                                      // (test)水池对话切荒光+换精炼材料$HIDDEN
        "quest_74180": "Quest 74180",                                                      // (test)异种章鱼掉落买卖$HIDDEN
        "quest_74181": "Quest 74181",                                                      // (test)蒸汽鸟后日谈$HIDDEN
        "quest_74189": "Quest 74189",                                                      // (test)涌泉窟大炮开门$HIDDEN
        "quest_74192": "Quest 74192",                                                      // (test)用来控制隐形npc$HIDDEN
        "quest_74193": "Quest 74193",                                                      // （test）大喷泉树后日谈$HIDDEN
        "quest_74207": "Quest 74207",                                                      // (test)异种章鱼掉落$HIDDEN
        "quest_74208": "Quest 74208",                                                      // (test)异种章鱼掉落$HIDDEN
        "quest_74210": "Quest 74210",                                                      //
        // #endregion world_quests:4.2

        // #region world_quests:4.3 4.3 前后
        // 系列世界任务
        "leroy_dying_flash": "Quest 74149",                                                // 勒鲁瓦·回光返照
        "leroy_firing_squad": "Quest 74150",                                               // 勒鲁瓦·行刑队
        "leroy_under_guard": "Quest 74151",                                                // 勒鲁瓦·押解
        "leroy_high_noon": "Quest 74153",                                                  // 勒鲁瓦·午时已至
        "leroy_hangmans_noose": "Quest 74154",                                             // 勒鲁瓦·绞索
        "leroy_queen_of_the_nights_aria": "Quest 74156",                                   // 勒鲁瓦·夜后咏叹调
        "leroy_beautiful_friends": "Quest 74157",                                          // 勒鲁瓦·漂亮朋友

        // 单独世界任务
        "arataki_blazing_armor_beetle_battle_boot_camp": "Quest 71666",                    // 荒泷甲光烈烈斗虫大修行！
        "provisionally_perpetual_beetle_battle": "Quest 71528",                            // 暂无止境的斗虫之路！
        "treasures_under_the_sea": "Quest 74673",                                          // 水中秘宝
        "treasures_under_the_sea_epilogue": "Quest 74674",                                 // 水中秘宝·尾声
        "the_arrival_of_a": "Quest 74675",                                                 // 进站！
        "the_art_of_the_elegant_blade_dance": "Quest 74677",                               // 优雅剑舞的艺术？
        "blade_dances_unexpected_end": "Quest 74678",                                      // 剑舞的意外谢幕！
        "spread_out_less_than_an_arcminute": "Quest 74679",                                // 散布小于一角分！
        "rescue_the_poor_contract_employee": "Quest 74680",                                // 救救可怜的乙方员工！
        "special_lighting_and_the_stars_of_tomorrow": "Quest 74681",                       // 特技光效与明日之星！
        "quest_71525": "Quest 71525",                                                      // (test)斗虫二期-田铁嘴关卡$HIDDEN
        "quest_71526": "Quest 71526",                                                      // (test)斗虫二期-畅畅关卡$HIDDEN
        "quest_71527": "Quest 71527",                                                      // (test)斗虫二期-烟绯关卡$HIDDEN
        "quest_71529": "Quest 71529",                                                      // (test)斗虫二期-岚姐关卡$HIDDEN
        // #endregion world_quests:4.3

        // #region world_quests:4.4 4.4 前后
        // 系列世界任务
        "receiver_of_friends_from_afar_part_i": "Quest 40143",                             // 有朋自远方来·其一
        "receiver_of_friends_from_afar_part_ii": "Quest 40147",                            // 有朋自远方来·其二
        "receiver_of_friends_from_afar_part_iii": "Quest 40148",                           // 有朋自远方来·其三
        "receiver_of_friends_from_afar_part_iv": "Quest 40149",                            // 有朋自远方来·其四

        "qiaoying_of_the_sacred_mountain": "Quest 71102",                                  // 仙山有茗，名以翘英 | 沉玉祝珑
        "floating_jade_treasure_of_chenyu": "Quest 71103",                                 // 采撷掇拾，沉玉浮琼 | 沉玉祝珑
        "an_ancient_sacrifice_of_sacred_brocade": "Quest 71100",                           // 祀珑在昔，灵锦歆诚 | 沉玉祝珑
        "the_cloudpadded_path_to_the_chiwang_repose": "Quest 71127",                       // 赤望所居，锦落云程

        "a_wangshan_walk_to_remember": "Quest 71107",                                      // 哐哐锵锵王山行
        "scrolls_and_sword_manuals_of_guhua": "Quest 71108",                               // 古华书剑谱
        "shrouded_vale_hidden_hero": "Quest 71109",                                        // 秘谷侠隐

        // 单独世界任务
        "qiaoying_the_village_of_many_tales": "Quest 70050",                               // 故事繁多的翘英庄
        "temporary_acclimatization": "Quest 71114",                                        // 水土暂服
        "hustle_and_bustle": "Quest 40142",                                                // 人来人往
        "the_roaming_abode": "Quest 71105",                                                // 仙人游庄
        "threefold_expectations": "Quest 71106",                                           // 攸望三叠
        "our_chenyu_vale_trek": "Quest 71110",                                             // 沉玉之旅
        "chili_con_cloudy": "Quest 71111",                                                 // 云云椒椒
        "silently_the_butterfly_crosses_the_valley": "Quest 71115",                        // 彩蝶翩然过谷中
        "the_dealing_sands": "Quest 71116",                                                // 契约之砂
        "just_wushou_dance": "Quest 71530",                                                // 碰碰舞兽戏！
        "paper_shadow_ruminations": "Quest 71531",                                         // 寻味纸影间
        "iridescent_cloudstriding": "Quest 71532",                                         // 熠光云行
        "quest_71118": "Quest 71118",                                                      // (test)（test）71114隐藏任务$HIDDEN
        "quest_71117": "Quest 71117",                                                      // (test)巨龟出现$HIDDEN
        "quest_71119": "Quest 71119",                                                      // (test)(隐藏)先民遗迹POI流程$HIDDEN
        "quest_71120": "Quest 71120",                                                      // (test)(隐藏)偷袭盗宝洞$HIDDEN
        "quest_71121": "Quest 71121",                                                      // (test)西山一窟鬼$HIDDEN
        "quest_71126": "Quest 71126",                                                      // (test)猫狗鸬$HIDDEN
        "quest_71128": "Quest 71128",                                                      // （test）未尽的茶局$HIDDEN
        "quest_71129": "Quest 71129",                                                      // (test)王山厅重复挑战$HIDDEN
        "quest_71130": "Quest 71130",                                                      // (test)王山厅-试炼机关右$HIDDEN
        "quest_71131": "Quest 71131",                                                      // (test)王山厅-试炼机关左$HIDDEN
        "quest_71132": "Quest 71132",                                                      // (test)茶工坊进圈训话$HIDDEN
        "quest_71134": "Quest 71134",                                                      // (test)警察故事$HIDDEN
        "quest_71135": "Quest 71135",                                                      // （test）供奉满级监听$HIDDEN
        "quest_71139": "Quest 71139",                                                      // (test)供奉开启后闲置$HIDDEN
        // #endregion world_quests:4.4

        // #region world_quests:4.5 4.5 前后
        // 单独世界任务
        "furball_fortresss_frightful_fix": "Quest 70539",                                  // 「猫茸茸城堡」的大大危机！
        "fight_for_academic_reputation": "Quest 73530",                                    // 为学术声誉而战
        "report_the_experimental_data": "Quest 73531",                                     // 汇报实验数据
        "bulle_fruithued_interloper": "Quest 70540",                                       // 泡泡桔色的不速之客！
        "sir_pouncelot_joins_the_lot": "Quest 70541",                                      // 「大桔骑士」入列！
        "the_gardes_inventor": "Quest 74511",                                              // 警备队的发明家
        "for_the_futures_sake_experiment": "Quest 74512",                                  // 奔赴未来的实验
        "quest_70542": "Quest 70542",                                                      // (test)彩蛋对话1$HIDDEN
        "quest_70543": "Quest 70543",                                                      // (test)彩蛋对话3$HIDDEN
        "quest_70544": "Quest 70544",                                                      // (test)彩蛋对话4$HIDDEN
        "quest_70545": "Quest 70545",                                                      // (test)彩蛋对话2$HIDDEN
        // #endregion world_quests:4.5

        // #region world_quests:4.6 4.6 前后
        // 系列世界任务
        "the_shadow_over_petrichor": "Quest 74184",                                        // 佩特莉可的阴霾 | 诡镇之梦
        "underwater_nocturne": "Quest 74195",                                              // 水下夜想曲 | 海魔王的宫殿
        "the_last_day_of_remuria": "Quest 74183",                                          // 雷穆利亚的最后一日 | 被缚的囚徒
        "gradus_ad_capitolium": "Quest 74194",                                             // 通往卡皮托林的阶梯 | 法沙利亚狂想曲
        "golden_aqueduct_reconstruction_part_i": "Quest 74202",                            // 重建金色水道·其之一 | 法沙利亚狂想曲
        "golden_aqueduct_reconstruction_part_ii": "Quest 74206",                           // 重建金色水道·其之二 | 法沙利亚狂想曲
        "fortune_plango_vulnera": "Quest 74196",                                           // 哀悼命运之疮 | 安魂曲
        "for_yesterday_and_tomorrow": "Quest 74185",                                       // 为了旧日与明天

        "where_his_life_lies": "Quest 74118",                                              // 他的生命在那边
        "daydreams_beyond_space_and_time": "Quest 74217",                                  // 超越时空之空想

        // 单独世界任务
        "vibrocrystals_its_always_vibrocrystals": "Quest 71125",                           // 振晶，归来仍是振晶
        "search_chronicle_burning_up": "Quest 71665",                                      // 参寻战记·燃起来了！
        "search_chronicle_cold_round_belly": "Quest 71667",                                // 参寻战记·冷酷圆肚皮！
        "search_chronicle_for_childhood_dreams": "Quest 73704",                            // 参寻战记·为了儿时梦想！
        "latecoming_homecoming": "Quest 74216",                                            // 迟来的归乡
        "search_chronicle_audience_with_the_solitary_king": "Quest 74682",                 // 参寻战记·觐见孤王！
        "search_chronicle_afterword": "Quest 74684",                                       // 参寻战记·后日谈
        "quest_70679": "Quest 70679",                                                      // (test)4.6躲猫猫隐藏任务$HIDDEN
        "quest_74224": "Quest 74224",                                                      // (test)雷穆斯乐谱$HIDDEN
        "quest_74186": "Quest 74186",                                                      // (test)4.6WQ-马其莫斯-解锁竞技场外围锁链$HIDDEN
        "quest_74187": "Quest 74187",                                                      // (test)4.6WQ-马其莫斯-解锁大钟区域锁链$HIDDEN
        "quest_74190": "Quest 74190",                                                      // (test）八音盒隐藏任务$HIDDEN
        "quest_74191": "Quest 74191",                                                      // (test)破碎海域闪回$HIDDEN
        "quest_74222": "Quest 74222",                                                      // (test)父亲孩子捡树枝$HIDDEN
        "quest_74223": "Quest 74223",                                                      // (test)成为肌肉男$HIDDEN
        "quest_74225": "Quest 74225",                                                      // (test)运输物资$HIDDEN
        "quest_74226": "Quest 74226",                                                      // (test)4.6WQ-石像埃斯特剧情后闲置$HIDDEN
        "quest_74245": "Quest 74245",                                                      // (test)4.6三级骨笛闲置对话$HIDDEN
        // #endregion world_quests:4.6

        // #region world_quests:4.7 4.7 前后
        // 单独世界任务
        "unbegun_unending_story": "Quest 70676",                                           // 无始无终的故事
        "quest_70677": "Quest 70677",                                                      // (test)隐藏任务：4.7多角色挑战引导任务02$HIDDEN
        "quest_70678": "Quest 70678",                                                      // (test)隐藏任务：4.7多角色挑战引导任务03$HIDDEN
        "commanders_and_wargames": "Quest 71144",                                          // 将才与推演
        "scenarios_for_study": "Quest 71145",                                              // 解析与想定
        "imaginary_maze_of_true_heroes": "Quest 74676",                                    // 拟想！强者与迷宫！
        "we_meet_again_cannon": "Quest 74685",                                             // 炮炮，又见炮炮。
        "quest_74227": "Quest 74227",                                                      // (test)克洛琳德线完成后彩蛋交互$HIDDEN
        // #endregion world_quests:4.7

        // #region world_quests:4.8 4.8 前后
        // 单独世界任务
        "an_odd_textual_mystery": "Quest 73532",                                           // 奇书疑云
        "finches_are_still_the_cutest-v4.8": "Quest 74513",                                // 团雀依然最可爱
        "outside_the_canvas_inside_the_lens_dewkissed_chapter": "Quest 74514",             // 画外旅照·浮露之章
        "towards_the_lighthouse_or_far_away": "Quest 79060",                               // 向着灯塔，或是远方
        "quest_79061": "Quest 79061",                                                      // (test)灯塔后日谈$HIDDEN
        "quest_79075": "Quest 79075",                                                      // (test)小花隐藏任务$HIDDEN
        "narration_footnotes": "Quest 79062",                                              // 旁白的注脚
        "the_lotus_leaf_and_the_champion": "Quest 79065",                                  // 荷叶与冠军
        "the_forest_and_the_princess": "Quest 79066",                                      // 森林与公主
        "the_answer_of_the_lotus_leaves_and_forest": "Quest 79067",                        // 荷叶与森林的答案
        "owl_musician": "Quest 79071",                                                     // 《猫头鹰乐师》
        "flying_hatter": "Quest 79072",                                                    // 《飞帽匠》
        "good_shelf": "Quest 79073",                                                       // 《好架子》
        "brave_northerly_wind": "Quest 79074",                                             // 《勇敢的北风》
        "texts_coda": "Quest 79079",                                                       // 正文的尾声
        "explore_this_world": "Quest 79081",                                               // 探索这个世界
        "quest_70680": "Quest 70680",                                                      // (test)隐藏任务：4.8角色专精挑战引导任务$HIDDEN
        "quest_74515": "Quest 74515",                                                      // （test）4.7导能圆盘隐藏任务$HIDDEN
        "quest_79063": "Quest 79063",                                                      // （test）圆桌会议阅读物$HIDDEN
        "quest_79064": "Quest 79064",                                                      // （test）被巨人赶出去的任务$HIDDEN
        "quest_79068": "Quest 79068",                                                      // （test）123木头人关卡1$HIDDEN
        "quest_79069": "Quest 79069",                                                      // （test）123木头人关卡2$HIDDEN
        "quest_79070": "Quest 79070",                                                      // (test)折纸系列WQ完成后的闲置对话$HIDDEN
        "quest_79080": "Quest 79080",                                                      // (test)摄影呀哈哈$HIDDEN
        "quest_79082": "Quest 79082",                                                      // (test)拯救矿工$HIDDEN
        // #endregion world_quests:4.8

        // #region world_quests:5.0 5.0 前后
        // 系列世界任务
        "lost_in_the_woods": "Quest 75000",                                                // 迷林之子 | 在应许与遗忘之间
        "rite_of_the_bold": "Quest 75019",                                                 // 勇敢者的仪式 | 在应许与遗忘之间
        "revelations_from_the_past": "Quest 75002",                                        // 自过往的启示 | 在应许与遗忘之间

        "beneath_the_crystal_rock": "Quest 75001",                                         // 在晶岩下 | 群山的影子
        "peace_to_the_slumbering": "Quest 75004",                                          // 令眠者得安宁 | 群山的影子

        "tracer_no_tracing": "Quest 75006",                                                // 溯往者不可追 | 火中取梦的故事
        "seeker_no_finding": "Quest 75011",                                                // 溯寻者不可得 | 火中取梦的故事

        "treasures_and_collectors": "Quest 75009",                                         // 宝物和收藏家 | 龙选者的旅迹
        "special_friends": "Quest 75010",                                                  // 特别的朋友 | 龙选者的旅迹
        "feeling_like_fish_today": "Quest 75015",                                          // 今天是吃鱼的心情！ | 龙选者的旅迹
        "saurovets_dilemma": "Quest 75018",                                                // 龙医生的困境 | 龙选者的旅迹
        "lies_and_promises": "Quest 75022",                                                // 谎言与约定 | 龙选者的旅迹
        "lights_kamera_action": "Quest 75023",                                             // 来拍映影吧！ | 龙选者的旅迹
        "a_saurian_lovers_ordinary_days": "Quest 75024",                                   // 爱龙人的平凡生活 | 龙选者的旅迹
        "tepetlisaurus_hideandseek": "Quest 75025",                                        // 嵴锋龙躲猫猫 | 龙选者的旅迹
        "weighty_wings": "Quest 75028",                                                    // 沉重的翅膀 | 龙选者的旅迹
        "gifts_and_gifts_in_return": "Quest 75035",                                        // 赠礼与回礼 | 龙选者的旅迹
        "waiting_for_seeds_to_sprout": "Quest 75036",                                      // 待种子萌出新芽 | 龙选者的旅迹
        "the_lone_isle_named_night": "Quest 75094",                                        // 名为夜的孤岛 | 龙选者的旅迹
        "stones_coconuts_and_saurian_traffickers": "Quest 75107",                          // 石子、椰子、龙贩子 | 龙选者的旅迹
        "friends_of_fire_and_water": "Quest 75108",                                        // 火与水的好友 | 龙选者的旅迹
        "someday_we_all_must_walk_alone": "Quest 75177",                                   // 终有独行之日 | 龙选者的旅迹
        "is_intensity_really_the_key": "Quest 75178",                                      // 「烈度」，有用吗 | 龙选者的旅迹

        // 单独世界任务
        "an_honest_promotion": "Quest 75651",                                              // 善良促销
        "world_level_ascension": "Quest 25015",                                            // 世界等级突破
        "dodocos_boombastic_escapades": "Quest 70546",                                     // 嘟嘟可砰砰历险记！
        "the_call_of_mystical_martial_arts": "Quest 70681",                                // 神秘武学的召唤
        "to_the_night_what_is_the_nights": "Quest 75005",                                  // 将夜晚放还于夜晚
        "the_road_ahead": "Quest 75008",                                                   // 将行之路
        "ripe_for_trouble": "Quest 75020",                                                 // 熟是生非
        "to_wish_upon_a_star": "Quest 75021",                                              // 向星星许愿
        "the_case_of_the_crafting_bench": "Quest 75034",                                   // 合成台疑案
        "stride_on_rainbows_split_the_waves": "Quest 75104",                               // 踏虹破浪！
        "avantgarde_graffiti_visionary": "Quest 75500",                                    // 前卫理念与涂鸦先锋！
        "on_the_graffiti_road": "Quest 75504",                                             // 涂鸦之路的方向标
        "toward_redhot_adventure": "Quest 75650",                                          // 朝着炽热的冒险！
        "quest_75013": "Quest 75013",                                                      // （test）燃素开采中心NPC用任务$HIDDEN
        "quest_75016": "Quest 75016",                                                      // (test)初见大木$HIDDEN
        "quest_75040": "Quest 75040",                                                      // test飞鼠喂食$HIDDEN
        "quest_75042": "Quest 75042",                                                      // (test)大木在前哨站闲置$HIDDEN
        "quest_75047": "Quest 75047",                                                      // (test)隐藏-小恐龙营地内对话$HIDDEN
        "quest_75049": "Quest 75049",                                                      // (test)夜之竞技场隐藏$HIDDEN
        "quest_75057": "Quest 75057",                                                      // (test)挂前哨站常驻对话talk$HIDDEN
        "quest_75080": "Quest 75080",                                                      // (test)小恐龙花田后续$HIDDEN
        "quest_75088": "Quest 75088",                                                      // (test)龙铭刻碎片$HIDDEN
        "quest_75091": "Quest 75091",                                                      // (test)养石$HIDDEN
        "quest_75096": "Quest 75096",                                                      // (test)火棉后续任务$HIDDEN
        "quest_75097": "Quest 75097",                                                      // (test)第一次与火神像交互任务$HIDDEN
        "quest_75103": "Quest 75103",                                                      // (test)企鹅岛$HIDDEN
        "quest_75111": "Quest 75111",                                                      //
        "quest_75112": "Quest 75112",                                                      // test龙挑战NPC合集$HIDDEN
        "quest_75657": "Quest 75657",                                                      //
        // #endregion world_quests:5.0

        // #region world_quests:5.1 5.1 前后
        // 系列世界任务
        "aphid_treasure": "Quest 75505",                                                   // 蜜虫之宝
        "last_ride_of_the_bugbuster_squad": "Quest 75506",                                 // 捉虫小队最后出击

        // 单独世界任务
        "rocking_carriage": "Quest 73352",                                                 // 花车摇曳
        "mapping_dreams_and_reality": "Quest 73353",                                       // 梦与现实的映射
        "shadow_of_the_knights_blade": "Quest 73354",                                      // 骑士的剑影
        "quest_73534": "Quest 73534",                                                      // (test)5.1梦境玩法3隐藏任务$HIDDEN
        // #endregion world_quests:5.1

        // #region world_quests:5.2 5.2 前后
        // 系列世界任务
        "incidents_are_ever_sudden": "Quest 75079",                                        // 事件总是突如其来 | 从一案到另一案
        "beat_the_clock_24_hours": "Quest 75014",                                          // 时限二十四小时 | 从一案到另一案
        "an_air_race_and_an_alibi": "Quest 75086",                                         // 飞行竞赛与不在场证明 | 从一案到另一案
        "farewell_final_saurus_cracker": "Quest 75087",                                    // 再见了，最后的龙龙饼干 | 从一案到另一案

        "vaulting_the_wall_of_morning_mist": "Quest 75048",                                // 翻越朝霭之墙 | 被灰烬掩埋的城市
        "adventure_in_the_land_of_mists": "Quest 75133",                                   // 雾之国的冒险 | 遥望苍天之梦
        "palace_of_the_vision_serpent": "Quest 75134",                                     // 幻蛇的宫殿 | 遥望苍天之梦
        "to_the_skyroad": "Quest 75135",                                                   // 启程，苍天航路 | 遥望苍天之梦
        "the_other_side_of_the_sky": "Quest 75136",                                        // 天空的另一侧 | 天蛇颤动
        "moment_of_awakening": "Quest 75137",                                              // 梦醒时分 | 天蛇颤动
        "the_flowing_primal_flame-v5.2-0": "Quest 75170",                                  // 流燃的源火 | 天蛇颤动
        "the_flowing_primal_flame-v5.2-1": "Quest 75171",                                  // 流燃的源火 | 天蛇颤动
        "the_flowing_primal_flame-v5.2-2": "Quest 75172",                                  // 流燃的源火 | 天蛇颤动
        "the_chosen_ones_promise": "Quest 75138",                                          // 受选者的诺言 | 受选者的诺言

        "our_animal_friends": "Quest 71668",                                               // 我们的动物朋友
        "our_animal_friends_epilogue": "Quest 71669",                                      // 我们的动物朋友·尾声

        "quest_75039": "Quest 75039",                                                      // (test)小恐龙手办-拯救晕倒侏儒$HIDDEN
        "dancin_in_the_moonlight": "Quest 75064",                                          // 月光中共舞
        "come_fly_with_me": "Quest 75070",                                                 // 与我一同高飞
        "stand_by_me": "Quest 75071",                                                      // 常伴相随

        // 单独世界任务
        "open_your_heart_to_me": "Quest 75017",                                            // 为我敞开心扉
        "charge_forward_go_go_go": "Quest 75029",                                          // 向前冲！冲！冲！
        "molting_season": "Quest 75030",                                                   // 换羽时节
        "a_saurian_returns_to_the_nest": "Quest 75032",                                    // 龙的归巢
        "every_aspect_of_a_warrior": "Quest 75033",                                        // 勇士的每一面
        "twisted_extension": "Quest 75069",                                                // 扭曲的延伸
        "the_mystery_of_tecoloapan_beach": "Quest 75076",                                  // 浮羽之滨的迷局
        "quest_70683": "Quest 70683",                                                      // (test)怪物自走棋小活动引导$HIDDEN
        "quest_74220": "Quest 74220",                                                      // (test)植物园隐藏父任务$HIDDEN
        "quest_75041": "Quest 75041",                                                      // (test)拟态营地一$HIDDEN
        "quest_75044": "Quest 75044",                                                      // (test)5.2阅读物$HIDDEN
        "quest_75053": "Quest 75053",                                                      // (test)大鸟转转转$HIDDEN
        "quest_75062": "Quest 75062",                                                      // (test)拟态营地二$HIDDEN
        "quest_75066": "Quest 75066",                                                      // (test)拟态营地三$HIDDEN
        "quest_75067": "Quest 75067",                                                      // (test)拟态营地四$HIDDEN
        "quest_75068": "Quest 75068",                                                      // (test)拟态营地五$HIDDEN
        "quest_75073": "Quest 75073",                                                      // （test）怎么又是你-龙坏人好$HIDDEN
        "quest_75098": "Quest 75098",                                                      // (test)隐藏：灵视龙教学情景$HIDDEN
        "quest_75119": "Quest 75119",                                                      // (test)龙医生-隐藏第二天$HIDDEN
        "quest_75120": "Quest 75120",                                                      // test5.2灵视龙挑战$HIDDEN
        "quest_75122": "Quest 75122",                                                      // test5.2翼手龙挑战$HIDDEN
        "quest_75124": "Quest 75124",                                                      // (test)（test）拍照企鹅$HIDDEN
        "quest_75127": "Quest 75127",                                                      // (test)父任务 1$HIDDEN
        "quest_75129": "Quest 75129",                                                      // (test)大奖猜猜猜$HIDDEN
        "quest_75130": "Quest 75130",                                                      // (test)救救可怜的小灵视龙$HIDDEN
        "quest_75132": "Quest 75132",                                                      // (test)灵视龙部落大涂鸦$HIDDEN
        "quest_75156": "Quest 75156",                                                      // （test）怎么又是你—羊驼$HIDDEN
        "quest_75157": "Quest 75157",                                                      // （test）怎么又是你-部落冲突$HIDDEN
        "quest_75167": "Quest 75167",                                                      // (test)test我在纳塔很想你$HIDDEN
        "quest_75173": "Quest 75173",                                                      // (test)驾校三个挑战隐藏父任务$HIDDEN
        // #endregion world_quests:5.2

        // #region world_quests:5.3 5.3 前后
        // 单独世界任务
        "to_the_winds_of_freedom": "Quest 70684",                                          // 致自由之风
        "final_stanza_the_sanctification_of_tao_dou": "Quest 40187",                       // 终回：八奇炼桃都
        "custom_gift_envelope_no_1": "Quest 71533",                                        // 如意祝柬·之一
        "custom_gift_envelope_no_2": "Quest 71534",                                        // 如意祝柬·之二
        "custom_gift_envelope_no_3": "Quest 71535",                                        // 如意祝柬·之三
        "custom_gift_envelope_no_4": "Quest 71536",                                        // 如意祝柬·之四
        "custom_gift_envelope_no_5": "Quest 71537",                                        // 如意祝柬·之五
        "custom_gift_envelope_no_6": "Quest 71538",                                        // 如意祝柬·之六
        "custom_gift_envelope_no_7": "Quest 71539",                                        // 如意祝柬·之七
        "drills_by_lamplight": "Quest 71541",                                              // 灯下演武
        "whither_shall_a_member_of_a_secret_organization_go": "Quest 75507",               // 「秘密组织」的成员将要去向何方
        "why_did_a_member_of_a_secret_organization_come_here": "Quest 75658",              // 「秘密组织」的成员为什么来到这里
        "a_heros_approval": "Quest 75659",                                                 // 来自英雄的认证！
        "quest_75660": "Quest 75660",                                                      // (test)希诺宁彩蛋$HIDDEN
        "quest_75661": "Quest 75661",                                                      // (test)恰斯卡彩蛋$HIDDEN
        "quest_75662": "Quest 75662",                                                      // (test)基尼奇彩蛋$HIDDEN
        "quest_75121": "Quest 75121",                                                      // (test)茜特菈莉彩蛋任务$HIDDEN
        "quest_75101": "Quest 75101",                                                      // (test)主线后与神像交互$HIDDEN
        // #endregion world_quests:5.3

        // #region world_quests:5.4 5.4 前后
        // 单独世界任务
        "a_very_fishy_encounter": "Quest 70046",                                           // 再遇异域鱼鱼？
        "an_invasion_on_hold": "Quest 74516",                                              // 暂时止息的生物入侵…
        "filmmaking_notes": "Quest 74683",                                                 // 映影制作札记
        "a_timetested_friendship": "Quest 74686",                                          // 友谊地久天长
        // #endregion world_quests:5.4

        // #region world_quests:5.5 5.5 前后
        // 系列世界任务
        "nahuatzins_leap": "Quest 75148",                                                  // 纳华钦之跃 | 朝向炎崖之路
        "the_frozen_rekindling_land": "Quest 75149",                                       // 冷薪与重燃之地 | 荒落之城的记述人
        "in_search_of_a_hidden_heart": "Quest 75150",                                      // 追寻深藏之心 | 荒落之城的记述人
        "the_forsaken_sea_of_wisdom": "Quest 75175",                                       // 荒弃的智海 | 荒落之城的记述人
        "the_end_of_the_road": "Quest 75176",                                              // 终途的道路 | 荒落之城的记述人
        "as_the_burning_sun_sears_shadows": "Quest 75166",                                 // 如烈日彻照阴霾 | 荒落之城的记述人
        "sealed_site_of_sacrifice": "Quest 75181",                                         // 祭验封绝之所 | 荒落之城的记述人
        "once_the_sacred_seat_of_judgment": "Quest 75189",                                 // 昔时裁决的圣座 | 荒落之城的记述人
        "quest_75199": "Quest 75199",                                                      // (test)审议之庭
        "where_once_there_was_a_calculation_array": "Quest 75200",                         // 昔时演算阵列之处 | 荒落之城的记述人
        "where_once_force_was_reversed": "Quest 75201",                                    // 昔时逆转力向之处 | 荒落之城的记述人
        "where_once_there_were_arms_aplenty": "Quest 75202",                               // 昔时武备充盈之处 | 荒落之城的记述人
        "an_omen_of_annihilation_and_the_final_entreaty": "Quest 75151",                   // 毁灭预兆与最后的通牒 | 溯火而归的终局

        // 单独世界任务
        "a_brief_history_of_rocks": "Quest 75146",                                         // 碎岩及其往事
        "investigator_of_ancient_ruins": "Quest 75147",                                    // 古遗迹的调查者
        "sing_ho_for_the_greatness_of_fat": "Quest 75165",                                 // 哦！伟大的脂肪！
        "the_way_into_the_mountain": "Quest 75169",                                        // 觐山之路
        "the_attack_of_the_purple_tepetlisaurus": "Quest 75179",                           // 紫色嵴锋龙，来袭？
        "rhythm_ball_revolution": "Quest 75508",                                           // 撞球迸碰，摇摆律动！
        "a_stylefusion_symposium": "Quest 75509",                                          // 风格融合的思考
        "let_the_bloomflower_trials_begin": "Quest 75664",                                 // 荣花演武，开幕！
        "go_go_saurian_expedition": "Quest 75665",                                         // 龙龙远征，出发！
        "quest_75046": "Quest 75046",                                                      // (test)牧龙场$HIDDEN
        "quest_75113": "Quest 75113",                                                      // (test)牧龙场赛跑$HIDDEN
        "quest_75131": "Quest 75131",                                                      // (test)火山企鹅雨$HIDDEN
        "quest_75142": "Quest 75142",                                                      // (test)部落引入任务$HIDDEN
        "quest_75145": "Quest 75145",                                                      // (test)5.5幻想1$HIDDEN
        "quest_75180": "Quest 75180",                                                      // (test)果园龙员工$HIDDEN
        "quest_75183": "Quest 75183",                                                      // (test)5.5环火山赛道*2$HIDDEN
        "quest_75185": "Quest 75185",                                                      // (test)火山黑蛋大师$HIDDEN
        "quest_75187": "Quest 75187",                                                      // (test)龙蛋隐藏任务$HIDDEN
        "quest_75188": "Quest 75188",                                                      // (test)农田抓小突角龙$HIDDEN
        "quest_75190": "Quest 75190",                                                      // (test)知识库金盘A$HIDDEN
        "quest_75191": "Quest 75191",                                                      // (test)知识库金盘B$HIDDEN
        "quest_75192": "Quest 75192",                                                      // (test)知识库金盘C$HIDDEN
        "quest_75194": "Quest 75194",                                                      // (test)父任务 1$HIDDEN
        "quest_75195": "Quest 75195",                                                      // (test)需要清理的农田$HIDDEN
        "quest_75204": "Quest 75204",                                                      // (test)穿山隧道隐藏任务$HIDDEN
        "quest_75205": "Quest 75205",                                                      // (test)突教练破案彩蛋$HIDDEN
        "quest_75215": "Quest 75215",                                                      // (test)伊安珊训练营$HIDDEN
        "quest_75216": "Quest 75216",                                                      // (test)相框礼物-男主未做水神线$HIDDEN
        "quest_75217": "Quest 75217",                                                      // (test)相框礼物-女主未做水神线$HIDDEN
        "quest_75218": "Quest 75218",                                                      // (test)相框礼物-男主已做水神线$HIDDEN
        "quest_75219": "Quest 75219",                                                      // (test)相框礼物-女主已做水神线$HIDDEN
        "quest_75225": "Quest 75225",                                                      // (test)父任务 1$HIDDEN
        // #endregion world_quests:5.5

        // #region world_quests:5.6 5.6 前后
        // 单独世界任务
        "the_festering_fang-v5.6": "Quest 75197",                                          // 腐殖之牙
        "operation_downpour_simulation": "Quest 74517",                                    // 雨阵奔流之述演
        "thinking_outside_every_box": "Quest 74518",                                       // 灵活调度的思考…
        "a_scrollbound_skirmish": "Quest 75510",                                           // 织卷上的挑战
        "quest_75196": "Quest 75196",                                                      // (test)隐藏$HIDDEN
        // #endregion world_quests:5.6

        // #region world_quests:5.7 5.7 前后
        // 系列世界任务
        "the_cannon_has_ears": "Quest 74687",                                              // 重炮在聆听
        "prepackaged_solution": "Quest 74688",                                             // 打包解决方案

        // 单独世界任务
        "tumult_subduer": "Quest 71670",                                                   // 肃靖险乱
        "a_defensive_strategy": "Quest 71671",                                             // 据守的规划
        "those_strange_and_intriguing_questions": "Quest 40204",                           // 那些古怪又让人思索的问题
        // #endregion world_quests:5.7

        // #region world_quests:5.8 5.8 前后
        // 系列世界任务
        "adventure_at_wavey_bay": "Quest 75214",                                           // 游玩浪浪湾 | 夏活beta测试任务
        "begin_adventure_zone": "Quest 70054",                                             // 开始冒险区 | 夏活beta测试任务
        "bar_brawl": "Quest 70055",                                                        // 酒吧大战 | 夏活beta测试任务
        "chase_the_masked_performer": "Quest 70056",                                       // 追击皮套人 | 夏活beta测试任务
        "town_celebration": "Quest 70057",                                                 // 小镇庆典 | 夏活beta测试任务
        "foamflower_fields": "Quest 75209",                                                // 「沫彩花海」 | 夏活beta测试任务
        "airborne_asha": "Quest 75210",                                                    // 「飘飘巡风阿夏」 | 夏活beta测试任务
        "entering_the_carnival_zone": "Quest 75211",                                       // 初入狂欢区 | 夏活beta测试任务
        "easybreeze_holiday_resort": "Quest 75242",                                        // 悠悠度假村 | 夏活beta测试任务

        "covert_investigation_dirty_money_misdeeds-v5.8-0": "Quest 40199",                 // 隐行谛勘，秽金之罪
        "covert_investigation_dirty_money_misdeeds-v5.8-1": "Quest 40201",                 // 隐行谛勘，秽金之罪
        "covert_investigation_dirty_money_misdeeds-v5.8-2": "Quest 40202",                 // 隐行谛勘，秽金之罪
        "an_instant_of_intoxication_a_meeting_by_moonlight": "Quest 40200",                // 余醺一瞬，月境之约

        // 单独世界任务
        "traces_of_chroma": "Quest 75212",                                                 // 流彩的踪迹
        "the_last_survivor_of_tenochtzitoc": "Quest 75230",                                // 最后的特诺奇兹托克人
        "dreamy_paititi": "Quest 75232",                                                   // 美梦帕依提提
        "shine_on_pipilpan_idol": "Quest 75233",                                           // 闪耀！皮皮潘偶像大赛！
        "encounters_always_happen_on_a_holiday": "Quest 75246",                            // 邂逅总在悠闲时
        "all_good_reunions_follow_a_search": "Quest 75247",                                // 欢聚总在寻觅后
        "strange_encounter_of_the_tete_isle_kind": "Quest 75252",                          // 提提奇遇
        "strikers_through_the_storm": "Quest 75663",                                       // 急风狙击
        "with_flying_graffiti_colors": "Quest 75666",                                      // 飞漆溅彩
        "travels_are_fuller_with_friends": "Quest 75667",                                  // 遥遥同旅
        "a_feast_for_the_senses": "Quest 75668",                                           // 炫音爆光
        "wayfarers_whispers": "Quest 75669",                                               // 行者絮语
        "quest_75213": "Quest 75213",                                                      // (test)隐藏$HIDDEN
        "quest_75229": "Quest 75229",                                                      // (test)隐藏$HIDDEN
        "quest_75231": "Quest 75231",                                                      // (test)隐藏$HIDDEN
        "quest_75239": "Quest 75239",                                                      // (test)隐藏$HIDDEN
        "quest_75240": "Quest 75240",                                                      // (test)隐藏$HIDDEN
        "quest_75241": "Quest 75241",                                                      // (test)隐藏$HIDDEN
        "quest_75243": "Quest 75243",                                                      // (test)隐藏$HIDDEN
        "quest_75244": "Quest 75244",                                                      // (test)隐藏$HIDDEN
        "quest_75245": "Quest 75245",                                                      // (test)隐藏$HIDDEN
        "quest_75248": "Quest 75248",                                                      // (test)隐藏$HIDDEN
        "quest_75249": "Quest 75249",                                                      // (test)隐藏$HIDDEN
        "quest_75250": "Quest 75250",                                                      // (test)隐藏$HIDDEN
        "quest_75251": "Quest 75251",                                                      // (test)隐藏$HIDDEN
        "quest_75254": "Quest 75254",                                                      // (test)隐藏$HIDDEN
        "quest_75255": "Quest 75255",                                                      // (test)隐藏$HIDDEN
        "quest_75256": "Quest 75256",                                                      // (test)隐藏$HIDDEN
        "quest_75257": "Quest 75257",                                                      // (test)隐藏$HIDDEN
        "quest_75258": "Quest 75258",                                                      // (test)隐藏$HIDDEN
        "quest_75261": "Quest 75261",                                                      // (test)隐藏$HIDDEN
        "quest_75262": "Quest 75262",                                                      // (test)隐藏$HIDDEN
        "quest_75263": "Quest 75263",                                                      // (test)隐藏$HIDDEN
        "quest_75264": "Quest 75264",                                                      // (test)隐藏$HIDDEN
        "quest_75265": "Quest 75265",                                                      // (test)隐藏$HIDDEN
        "quest_75268": "Quest 75268",                                                      // (test)隐藏$HIDDEN
        "quest_75270": "Quest 75270",                                                      // (test)隐藏$HIDDEN
        "quest_75271": "Quest 75271",                                                      // (test)隐藏$HIDDEN
        "quest_75275": "Quest 75275",                                                      // (test)隐藏$HIDDEN
        "quest_75278": "Quest 75278",                                                      // (test)隐藏$HIDDEN
        "quest_75280": "Quest 75280",                                                      // (test)隐藏$HIDDEN
        "quest_75281": "Quest 75281",                                                      // (test)隐藏$HIDDEN
        "quest_75284": "Quest 75284",                                                      // (test)隐藏$HIDDEN
        "quest_75282": "Quest 75282",                                                      // (test)隐藏$HIDDEN
        // #endregion world_quests:5.8

        // #region world_quests:6.0 6.0 前后
        // 系列世界任务
        "the_shoemakers_children_go_barefoot": "Quest 76003",                              // 鞋匠的孩子总是光脚 | 月之东，日之西
        "the_taletelling_heart": "Quest 76016",                                            // 告密的心 | 月之东，日之西
        "whisper_beneath_the_waves": "Quest 76020",                                        // 浪底的低语 | 月之东，日之西
        "quest_76021": "Quest 76021",                                                      // (test)隐藏$HIDDEN
        "return_to_sender": "Quest 76098",                                                 // 物归原主 | 月之东，日之西
        "the_ravens_legacy": "Quest 76110",                                                // 寒鸦的系谱 | 月之东，日之西

        "for_a_green_island": "Quest 76005",                                               // 为一座绿色的岛屿… | 月谕的半步舞
        "the_tale_of_the_gate_stone": "Quest 76009",                                       // 居于门户之石 | 月谕的半步舞
        "gift_of_the_mirage": "Quest 76010",                                               // 蜃楼之获 | 月谕的半步舞
        "the_mirrors_the_maze_and_the_tsar": "Quest 76014",                                // 镜子、迷宫与国王 | 月谕的半步舞
        "echoes_of_an_unfinished_past": "Quest 76011",                                     // 事犹未了 | 月谕的半步舞

        "colors_out_of_space": "Quest 76028",                                              // 空域之外的色彩 | 空寂的色彩
        "blues_of_the_old_world": "Quest 76026",                                           // 旧世界的蓝调 | 空寂的色彩
        "crimson_cleansing": "Quest 76027",                                                // 赤色涤净 | 空寂的色彩

        "blessings_of_the_frost_moon-v6.0-0": "Quest 76650",                               // 霜月的祝祷
        "blessings_of_the_frost_moon-v6.0-1": "Quest 76654",                               // 霜月的祝祷

        "priorities_first": "Quest 76000",                                                 // 要事优先

        // 单独世界任务
        "ding_ding_dinggg_a_great_feast": "Quest 40207",                                   // 叮叮叮，大聚餐！ | 叮叮叮，大聚餐！
        "an_adventurers_woes": "Quest 40214",                                              // 冒险家的烦恼
        "a_mysterious_outsourced_contract": "Quest 40215",                                 // 外包的保密事项
        "backup_plans": "Quest 40216",                                                     // 备用方案
        "the_many_matters_learned_in_ones_travels": "Quest 70689",                         // 游逸诸地，曾听旅闻
        "travelers_tales_destiny_drawn": "Quest 72738",                                    // 游逸旅闻·相缘绘愿
        "the_bell_of_mourning_echoes": "Quest 76001",                                      // 哀铃的余响
        "team_rigor_or_team_intuition": "Quest 76004",                                     // 是严谨派还是悟性派？
        "the_stress_of_changing_careers": "Quest 76007",                                   // 转行总是令人焦虑
        "drifting_toward_a_promised_sky": "Quest 76018",                                   // 飞向天空的约定
        "the_power_of_research": "Quest 76023",                                            // 科研的动力
        "friends_of_moleyvalley": "Quest 76024",                                           // 莫雷谷的伙伴们
        "moonlight_sonata": "Quest 76029",                                                 // 月光奏鸣曲
        "homecomings_faint_glow": "Quest 76030",                                           // 归家的微光
        "may_the_moonlight_connect_us": "Quest 76031",                                     // 月光联系你我
        "the_chefs_tale": "Quest 76033",                                                   // 厨子的诉说
        "her_past": "Quest 76035",                                                         // 她的过去
        "the_artist_by_the_moons_side_i": "Quest 76036",                                   // 伴月的小画家·其一
        "the_special_support_squads_tale": "Quest 76039",                                  // 援助小队的诉说
        "the_spurious_cannot_be_made_genuine": "Quest 76047",                              // 假的真不了
        "lightkeepers_oath": "Quest 76076",                                                // 执灯人誓言
        "the_lost_childs_tale": "Quest 76087",                                             // 迷路孩童的诉说
        "a_gift_of_memories": "Quest 76500",                                               // 定格回忆的赠礼
        "a_warm_promise": "Quest 76507",                                                   // 定格温暖的约定
        "to_the_lighthouse": "Quest 76651",                                                // 到灯塔去
        "problemsorting_robot": "Quest 76652",                                             // 问题分拣机器人
        "misplaced_creativity": "Quest 76653",                                             // 走失的创意
        "the_sun_rises_once_more": "Quest 76655",                                          // 太阳照常升起
        "new_idea": "Quest 76656",                                                         // 新的想法
        "a_whole_new_craftshop": "Quest 76657",                                            // 焕然一新的工坊
        "the_last_step_of_testing": "Quest 76658",                                         // 实验的最后一步
        "unwritten_rules": "Quest 76659",                                                  // 暗处的规则
        "venture_towards_the_moonlight": "Quest 76660",                                    // 朝着月光的冒险
        "food_matters": "Quest 76667",                                                     // 餐食大事
        "testhiddenhidden-v6.0-3": "Quest 70687",                                          // (test)隐藏$HIDDEN
        "quest_70547": "Quest 70547",                                                      // (test)隐藏$HIDDEN
        "quest_76002": "Quest 76002",                                                      // (test)隐藏$HIDDEN
        "quest_76008": "Quest 76008",                                                      // (test)隐藏$HIDDEN
        "quest_76013": "Quest 76013",                                                      // (test)隐藏$HIDDEN
        "quest_76015": "Quest 76015",                                                      // (test)隐藏$HIDDEN
        "quest_76017": "Quest 76017",                                                      // (test)隐藏$HIDDEN
        "quest_76019": "Quest 76019",                                                      // (test)隐藏$HIDDEN
        "quest_76022": "Quest 76022",                                                      // (test)隐藏$HIDDEN
        "quest_76032": "Quest 76032",                                                      // (test)隐藏$HIDDEN
        "quest_76037": "Quest 76037",                                                      // (test)隐藏$HIDDEN
        "quest_76038": "Quest 76038",                                                      // (test)隐藏$HIDDEN
        "quest_76041": "Quest 76041",                                                      // (test)隐藏$HIDDEN
        "quest_76046": "Quest 76046",                                                      // (test)隐藏$HIDDEN
        "testhiddenhidden-v6.0-0": "Quest 76048",                                          // (test)隐藏$HIDDEN
        "quest_76055": "Quest 76055",                                                      // (test)隐藏$HIDDEN
        "testhiddenhidden-v6.0-1": "Quest 76056",                                          // (test)隐藏$HIDDEN
        "quest_76057": "Quest 76057",                                                      // (test)隐藏$HIDDEN
        "quest_76073": "Quest 76073",                                                      // (test)隐藏$HIDDEN
        "quest_76078": "Quest 76078",                                                      // (test)隐藏$HIDDEN
        "quest_76079": "Quest 76079",                                                      // (test)隐藏$HIDDEN
        "quest_76080": "Quest 76080",                                                      // (test)隐藏$HIDDEN
        "quest_76081": "Quest 76081",                                                      // (test)隐藏$HIDDEN
        "quest_76082": "Quest 76082",                                                      // (test)隐藏$HIDDEN
        "quest_76091": "Quest 76091",                                                      // (test)隐藏$HIDDEN
        "quest_76092": "Quest 76092",                                                      // (test)隐藏$HIDDEN
        "quest_76104": "Quest 76104",                                                      // (test)隐藏$HIDDEN
        "testhiddenhidden-v6.0-2": "Quest 76105",                                          // (test)隐藏$HIDDEN
        "quest_76106": "Quest 76106",                                                      // (test)隐藏$HIDDEN
        "quest_76107": "Quest 76107",                                                      // (test)隐藏$HIDDEN
        "quest_76112": "Quest 76112",                                                      // (test)隐藏$HIDDEN
        "quest_76116": "Quest 76116",                                                      // (test)隐藏$HIDDEN
        "quest_76135": "Quest 76135",                                                      // (test)隐藏$HIDDEN
        "quest_76501": "Quest 76501",                                                      // (test)隐藏$HIDDEN
        "quest_76502": "Quest 76502",                                                      // (test)隐藏$HIDDEN
        "quest_76503": "Quest 76503",                                                      // (test)隐藏$HIDDEN
        "quest_76504": "Quest 76504",                                                      // (test)隐藏$HIDDEN
        "quest_76505": "Quest 76505",                                                      // (test)隐藏$HIDDEN
        "quest_76506": "Quest 76506",                                                      // (test)隐藏$HIDDEN
        "quest_76668": "Quest 76668",                                                      //
        "quest_76669": "Quest 76669",                                                      //
        "quest_76670": "Quest 76670",                                                      //
        "quest_76097": "Quest 76097",                                                      // (test)隐藏$HIDDEN
        // #endregion world_quests:6.0

        // #region world_quests:6.1 6.1 前后
        // 系列世界任务
        "the_artist_by_the_moons_side_ii": "Quest 76051",                                  // 伴月的小画家·其二
        "the_artist_by_the_moons_side_iii": "Quest 76060",                                 // 伴月的小画家·其三

        "the_haunted_pirate_shipwreck": "Quest 76042",                                     // 闹鬼的海盗船残骸
        "the_disturbance_caused_by_theft": "Quest 76043",                                  // 货物失窃引发的骚乱
        "the_vanishing_bounty_target": "Quest 76044",                                      // 销声匿迹的悬赏对象
        "the_suspicious_hermit": "Quest 76114",                                            // 形迹反常的隐士
        "the_dust_settles": "Quest 76115",                                                 // 尘埃落定

        // 单独世界任务
        "a_small_venture": "Quest 76139",                                                  // 小生意
        "fieldwise_mastery_unyielding_progress": "Quest 73705",                            // 稳健知行，完备冲刺！
        "crisis_management_unit_fully_operational": "Quest 73706",                         // 抗险机构，全量就绪！
        "saurian_sojourn": "Quest 75670",                                                  // 龙龙同游
        "moonlight_sonata_lingering_resonance-v6.1-0": "Quest 76049",                      // 月光奏鸣曲·遐音
        "shifting_moonlight-v6.1-0": "Quest 76050",                                        // 月色千变
        "a_toast_beneath_the_moon-v6.1-0": "Quest 76052",                                  // 月下小酌
        "the_moon_adorning_the_night-v6.1-0": "Quest 76054",                               // 夜空中的月亮
        "the_man_who_once_lied": "Quest 76077",                                            // 曾许出谎言的人
        "research_spillover": "Quest 76138",                                               // 外溢之研究
        "dance_exchanges_a_beautiful_start": "Quest 76508",                                // 「舞力交流」的开幕
        "well_dance_together_again": "Quest 76676",                                        // 下回再舞！
        "quest_76136": "Quest 76136",                                                      // (test)隐藏$HIDDEN
        // #endregion world_quests:6.1

        // #region world_quests:6.2 6.2 前后
        // 系列世界任务
        "unexpected_commission": "Quest 70690",                                            // 意料之外的委托 | 魔女的课业·题解
        "unexpected_commission_epilogue": "Quest 70070",                                   // 意料之外的委托·尾声
        "tales_of_time_and_wind": "Quest 10007",                                           // 时与风的故事 | 魔女的课业·风起之题
        "the_great_mages_journey_of_trials": "Quest 10010",                                // 大魔法师的试炼之旅 | 魔女的课业·火花叶之题
        "a_dry_well_doth_not_reflect_the_stars": "Quest 10004",                            // 枯井无法映星月 | 魔女的课业·干慧之题
        "old_friends_and_new_knowledge": "Quest 10005",                                    // 旧识与新知 | 魔女的课业·题外之题
        "a_child_wandering_the_world": "Quest 10006",                                      // 行于世间的孩子 | 魔女的课业·此世之题
        "stories_to_sate_the_glass_and_scroll": "Quest 70074",                             // 空杯与空白都要用故事来填满 | 魔女的课业·无题之题
        "witchs_homework_the_role_of_a_guide": "Quest 76159",                              // 魔女的课业·导引之职…？ | 魔女的课业·导引之职…？
        "proof_of_strength": "Quest 70096",                                                // 强大的象征 | 魔女的课业·诸敌之题
        "with_lupical": "Quest 10008",                                                     // 和「卢皮卡」一起 | 魔女的课业·小狼众之题
        "alan_smithee_author_of_fischl": "Quest 10003",                                    // 艾伦·史密西，菲谢尔的作者 | 魔女的课业·意外之题
        "alan_smithee_author_of_fischl_epilogue": "Quest 70066",                           // 艾伦·史密西，菲谢尔的作者·尾声
        "the_law_of_boundaries": "Quest 10009",                                            // 界限的法则 | 魔女的课业·仙境花之题
        "a_proposition_beyond_refutation": "Quest 70092",                                  // 无法反驳的命题 | 魔女的课业·辩驳之题

        // 单独世界任务
        "the_empty_courtyard": "Quest 76125",                                              // 无人的庭园
        "minor_commission": "Quest 76153",                                                 // 小委托
        "shifting_moonlight-v6.2-1": "Quest 76083",                                        // 月色千变
        "moonlight_sonata_lingering_resonance-v6.2-1": "Quest 76084",                      // 月光奏鸣曲·遐音
        "a_toast_beneath_the_moon-v6.2-1": "Quest 76085",                                  // 月下小酌
        "the_moon_adorning_the_night-v6.2-1": "Quest 76086",                               // 夜空中的月亮
        "playing_in_the_snow_counts_as_training_too": "Quest 70691",                       // 雪中游戏，也是修行！
        "lets_go_saurysaury_scout": "Quest 70692",                                         // 前哨龙龙，起航！
        "serendipitous_encounters_and_a_curious_consensus": "Quest 70693",                 // 巧合碰面与奇趣共识
        "strength_courage_and_trials": "Quest 70694",                                      // 体魄胆识与试炼
        "greetings_from_the_knights_of_favonius": "Quest 70695",                           // 来自骑士团的慰问
        "a_gift_from_yae_publishing_house": "Quest 70696",                                 // 来自八重堂的礼物
        "a_surprise_from_a_fellow_comics_fan": "Quest 70697",                              // 来自漫画同好的惊喜
        "an_invitation_from_the_spark_knight": "Quest 70698",                              // 来自火花骑士的邀请
        "a_message_from_the_junior": "Quest 70699",                                        // 来自后辈的分享
        "finches_are_still_the_cutest-v6.2": "Quest 75671",                                // 团雀还会最可爱
        "they_who_abandoned_the_past": "Quest 76117",                                      // 曾抛弃过去的人
        "chance_commission": "Quest 76126",                                                // 偶现之委托
        "collaborative_commission": "Quest 76129",                                         // 协力之委托
        // #endregion world_quests:6.2

        // #region world_quests:6.3 6.3 前后
        // 系列世界任务
        "bright_moon_lantern_glow": "Quest 71149",                                         // 月引明霄
        "light_the_way_of_wishes": "Quest 71168",                                          // 灯逐良愿
        "good_fortune_shared": "Quest 71166",                                              // 吉事共赏
        "wishing_wonderful_wishes": "Quest 71167",                                         // 上许佳愿

        "windstirred_ripples": "Quest 76093",                                              // 风起微澜 | 夜巡的先声
        "tower_of_inversion": "Quest 76099",                                               // 逆位之塔 | 夜巡的先声
        "when_war_songs_rise": "Quest 76100",                                              // 战歌吟唱时 | 多鲁德的长诗
        "focal_point_of_ancient_array_i": "Quest 76160",                                   // 古老的阵眼·其一 | 多鲁德的长诗
        "focal_point_of_ancient_array_ii": "Quest 76161",                                  // 古老的阵眼·其二 | 多鲁德的长诗
        "focal_point_of_ancient_array_iii": "Quest 76162",                                 // 古老的阵眼·其三 | 多鲁德的长诗
        "quest_76166": "Quest 76166",                                                      // (test)隐藏$HIDDEN
        "the_last_night_the_first_light": "Quest 76101",                                   // 终至破晓 | 异时的流星

        "the_moonlit_watcher-v6.3-0": "Quest 76671",                                       // 月下的守望者
        "the_moonlit_watcher-v6.3-1": "Quest 76672",                                       // 月下的守望者

        // 单独世界任务
        "a_gift_from_the_sea_spirits": "Quest 74228",                                      // 海精灵们的礼物
        "the_homebound_moon": "Quest 76118",                                               // 归家的月亮
        "where_does_the_moon_hide": "Quest 76119",                                         // 月亮藏在哪
        "come_play_with_the_moon": "Quest 76122",                                          // 与月嬉戏
        "a_gift_from_her": "Quest 76123",                                                  // 她的礼赠
        "to_turn_each_sin_against_the_sinner": "Quest 76090",                              // 以罪行惩戒罪人
        "the_moon_adorning_the_night_the_three_moons": "Quest 76121",                      // 夜空中的月亮·三月
        "everlasting_as_the_moon-v6.3": "Quest 76678",                                     // 如月之恒
        "adeptuss_gift": "Quest 71163",                                                    // 仙人赠礼
        "the_moonlit_adeptuss_trail": "Quest 71672",                                       // 月映仙踪
        "vigorous_brushstrokes": "Quest 71673",                                            // 笔腾墨跃
        "wishes_contended_fortunes_won": "Quest 71674",                                    // 如意斗彩
        "well_done_whats_the_next_big_plan": "Quest 74531",                                // 圆满收工！下一个大计划？
        "hot_in_a_flash_or_cold_just_as_fast": "Quest 74689",                              // 「瞬影」镜头！瞬间遇冷？
        "echoes_of_a_forsaken_song": "Quest 76074",                                        // 放逐者的荒歌
        "the_artist_by_the_moons_side_iv": "Quest 76120",                                  // 伴月的小画家·其四
        "reverberation_of_heroic_spirits": "Quest 76142",                                  // 英灵的残响
        "moonlit_patrol_exercise": "Quest 76509",                                          // 月引周巡之述演
        "end_of_a_leisurely_holiday": "Quest 76510",                                       // 悠闲假日的尾声
        "witchs_lodge": "Quest 76673",                                                     // 魔女的小屋
        "witchs_chatter": "Quest 76674",                                                   // 魔女的闲谈
        "on_this_intoxicating_night": "Quest 76675",                                       // 在他们都喝醉的夜里
        "like_seeds_on_the_wind": "Quest 76677",                                           // 如风带来的种子
        "quest_74246": "Quest 74246",                                                      // (test)隐藏$HIDDEN
        "quest_74247": "Quest 74247",                                                      // (test)隐藏$HIDDEN
        "quest_74519": "Quest 74519",                                                      // (test)隐藏$HIDDEN
        "quest_74520": "Quest 74520",                                                      // (test)隐藏$HIDDEN
        "quest_74523": "Quest 74523",                                                      // (test)隐藏$HIDDEN
        "quest_74524": "Quest 74524",                                                      // (test)隐藏$HIDDEN
        "quest_74525": "Quest 74525",                                                      // (test)隐藏$HIDDEN
        "quest_74526": "Quest 74526",                                                      // (test)隐藏$HIDDEN
        "quest_74527": "Quest 74527",                                                      // (test)隐藏$HIDDEN
        "quest_74528": "Quest 74528",                                                      // (test)隐藏$HIDDEN
        "quest_74529": "Quest 74529",                                                      // (test)隐藏$HIDDEN
        "quest_74530": "Quest 74530",                                                      // (test)隐藏$HIDDEN
        "quest_76071": "Quest 76071",                                                      // (test)隐藏$HIDDEN
        "quest_76094": "Quest 76094",                                                      // (test)隐藏$HIDDEN
        "quest_76145": "Quest 76145",                                                      // (test)隐藏$HIDDEN
        "quest_76165": "Quest 76165",                                                      // (test)隐藏$HIDDEN
        "quest_76167": "Quest 76167",                                                      // (test)隐藏$HIDDEN
        "quest_76168": "Quest 76168",                                                      // (test)隐藏$HIDDEN
        "quest_76169": "Quest 76169",                                                      // (test)隐藏$HIDDEN
        // #endregion world_quests:6.3

        // #region world_quests:6.4 6.4 前后
        // 系列世界任务
        "reunite_my_shroom_buddies-v6.4-1": "Quest 73708",                                 // 重逢，蕈兽伙伴！
        "reunite_my_shroom_buddies-v6.4-0": "Quest 73355",                                 // 重逢，蕈兽伙伴！
        "behold_the_grandeur_seize_the_splendor": "Quest 73709",                           // 胜地共览，亮点觅捕
        "sightseeing_with_friends_a_trip_to_fontaine": "Quest 73711",                      // 灵蕈旅记：枫丹之行
        "sightseeing_with_friends_underwater_fun": "Quest 73713",                          // 灵蕈旅记：水下趣览
        "sightseeing_with_friends_back_to_sumeru": "Quest 73712",                          // 灵蕈旅记：须弥重游
        "sightseeing_with_friends_scenic_highlights": "Quest 73714",                       // 灵蕈旅记：综景一览
        "a_new_day_at_the_lil_fungi_playground": "Quest 73710",                            // 小小灵蕈乐园，准备开张

        // 单独世界任务
        "honorary_knights_notes_on_mixology": "Quest 70554",                               // 荣誉骑士的调饮心得
        "a_special_blend_a_timeless_masterpiece": "Quest 70555",                           // 特调佳作，列为经典
        "gliding_challenge_new_heights": "Quest 70556",                                    // 飞行挑战·全新演绎
        "nameless_bloodstained_monument": "Quest 76069",                                   // 无铭染血之碑
        "stronghold_guard_hoard_guard_unit": "Quest 76680",                                // 据点守卫·大门军团！
        "quest_70059": "Quest 70059",                                                      // (test)隐藏$HIDDEN
        "quest_70548": "Quest 70548",                                                      // (test)隐藏$HIDDEN
        "quest_70549": "Quest 70549",                                                      // (test)隐藏$HIDDEN
        "quest_70550": "Quest 70550",                                                      // (test)隐藏$HIDDEN
        "quest_70551": "Quest 70551",                                                      // (test)隐藏$HIDDEN
        "quest_70552": "Quest 70552",                                                      // (test)隐藏$HIDDEN
        "quest_70553": "Quest 70553",                                                      // (test)隐藏$HIDDEN
        // #endregion world_quests:6.4

        // #region world_quests:6.5 6.5 前后
        // 系列世界任务
        // 6.0「要事优先」的后日谈；6.0–6.4 同 ID 只有隐藏占位。
        "priorities_first_afterword": "Quest 76058",                                       // 要事优先·后日谈

        "the_wind_has_ceased-v6.5-0": "Quest 70065, File 70065",                           // 风停了 | 魔山
        "the_wind_has_ceased-v6.5-1": "Quest 70099, File 70099",                           // 风停了
        "unofficial_chronicle_of_the_desert_pavilion": "Quest 70067, File 70067",          // 「沙上楼阁」稗记 | 天堂
        "quest_70069": "Quest 70069, File 70069",                                          // (test)寻找幸存者C
        "long_live_life": "Quest 76089, File 76089",                                       // 生命万岁 | 天堂
        "a_day_the_grand_temple_inscribed_with_ages": "Quest 76095, File 76095",           // 圣殿的一日春秋 | 天堂
        "counterfeit_classics": "Quest 76147, File 76147",                                 // 赝作古典 | 天堂
        "lions_celerity-v6.5-1": "Quest 76152, File 76152",                                // 狮子奋迅 | 地狱
        "lions_celerity-v6.5-0": "Quest 76148, File 76148",                                // 狮子奋迅 | 地狱
        "the_final_judgment": "Quest 76096, File 76096",                                   // 最后的审判 | 审判

        "animal_research_chic_badgers": "Quest 76189, File 76189",                         // 动物调查·帔髦獾
        "animal_research_golden_loaches": "Quest 76190, File 76190",                       // 动物调查·金鳅鳅
        "animal_research_capybaras": "Quest 76191, File 76191",                            // 动物调查·豚兽
        "animal_research_frostfin_whales": "Quest 76192, File 76192",                      // 动物调查·霜鳍鲸
        "fauna_investigation_special_lecture": "Quest 76172, File 76172",                  // 动物调查特别授课
        "special_research_melusine": "Quest 76193, File 76193",                            // 特别调查·美露莘？

        "mineral_research_rainbowdrop_crystals": "Quest 76194, File 76194",                // 矿物调查·虹滴晶
        "mineral_research_pine_amber": "Quest 76195, File 76195",                          // 矿物调查·松珀香
        "mineral_research_moonfall_silver": "Quest 76196, File 76196",                     // 矿物调查·月落银
        "mineral_research_icy_pebbles": "Quest 76197, File 76197",                         // 矿物调查·寒涌石
        "mineral_investigation_special_lecture": "Quest 76171, File 76171",                // 矿物调查特别授课

        "plant_research_winter_icelea": "Quest 76198, File 76198",                         // 植物调查·冬凌草
        "plant_research_frostlamp_flowers": "Quest 76199, File 76199",                     // 植物调查·霜盏花
        "plant_research_twinleaf_pitcher_plants": "Quest 76200, File 76200",               // 植物调查·双叶笼草
        "plant_research_nocturnal_blossoms": "Quest 76201, File 76201",                    // 植物调查·宿影花
        "flora_investigation_special_lecture": "Quest 76170, File 76170",                  // 植物调查特别授课

        // 单独世界任务
        "return_home_children_of_the_desert": "Quest 40239, File 40239",                   // 返乡吧，来自沙漠的孩子们
        "forest_boar_pauses_for_the_bloom": "Quest 70061, File 70061",                     // 山有林猪粗嗅花
        "winds_beneath_the_tower_of_silence": "Quest 70078, File 70078",                   // 寂静之塔下的风向
        "a_knights_guide_to_surveying": "Quest 70558, File 70558",                         // 骑士的测绘教学
        "a_battlefield_feast_after_work": "Quest 70559, File 70559",                       // 收工时的「战地」大餐
        "popular_entertainment": "Quest 74532, File 74532",                                // 大众化的结局构想
        "a_robust_theoretical_discussion": "Quest 74690, File 74690",                      // 激烈的开端理论
        "submerged_dragon_soaring_phoenix": "Quest 76210, File 76210",                     // 潜龙飞凤
        "quest_70073": "Quest 70073, File 70073",                                          // (test)隐藏$HIDDEN
        "quest_70076": "Quest 70076, File 70076",                                          // (test)探索区域C
        "quest_70077": "Quest 70077, File 70077",                                          // (test)隐藏$HIDDEN
        "quest_70079": "Quest 70079, File 70079",                                          // (test)隐藏$HIDDEN
        "quest_70080": "Quest 70080, File 70080",                                          // (test)隐藏$HIDDEN
        "quest_70082": "Quest 70082, File 70082",                                          // (test)隐藏$HIDDEN
        "quest_70088": "Quest 70088, File 70088",                                          // (test)隐藏$HIDDEN
        "quest_70089": "Quest 70089, File 70089",                                          // (test)隐藏$HIDDEN
        "quest_70097": "Quest 70097, File 70097",                                          // (test)隐藏$HIDDEN
        "quest_70111": "Quest 70111, File 70111",                                          // (test)隐藏$HIDDEN
        "quest_70112": "Quest 70112, File 70112",                                          // (test)隐藏$HIDDEN
        "quest_70808": "Quest 70808, File 70808",                                          // (test)隐藏$HIDDEN
        "quest_70809": "Quest 70809, File 70809",                                          // (test)隐藏$HIDDEN
        "quest_70817": "Quest 70817, File 70817",                                          // (test)隐藏$HIDDEN
        "quest_70819": "Quest 70819, File 70819",                                          // (test)隐藏$HIDDEN
        "quest_70820": "Quest 70820, File 70820",                                          // (test)隐藏$HIDDEN
        "quest_70826": "Quest 70826, File 70826",                                          // (test)隐藏$HIDDEN
        "quest_70827": "Quest 70827, File 70827",                                          // (test)隐藏$HIDDEN
        "quest_70828": "Quest 70828, File 70828",                                          // (test)隐藏$HIDDEN
        "quest_76124": "Quest 76124, File 76124",                                          // (test)隐藏$HIDDEN
        "quest_76149": "Quest 76149, File 76149",                                          // (test)隐藏$HIDDEN
        "quest_76150": "Quest 76150, File 76150",                                          // (test)隐藏$HIDDEN
        "quest_76206": "Quest 76206, File 76206",                                          // (test)隐藏$HIDDEN
        "quest_76207": "Quest 76207, File 76207",                                          // (test)隐藏$HIDDEN
        "quest_76212": "Quest 76212, File 76212",                                          // (test)隐藏$HIDDEN
        "quest_76213": "Quest 76213, File 76213",                                          // (test)隐藏$HIDDEN
        "quest_76214": "Quest 76214, File 76214",                                          // (test)隐藏$HIDDEN
        // #endregion world_quests:6.5

        // #region world_quests:6.6 6.6 前后
        // 系列世界任务
        "the_joyous_floating_island": "Quest 76202",                                       // 欢腾浮岛 | 胜过白银与精金
        "the_silent_theater": "Quest 76203",                                               // 无声剧场 | 胜过白银与精金
        "the_lost_palace": "Quest 76204",                                                  // 遗失宫殿 | 胜过白银与精金
        "the_forgotten_lighthouse": "Quest 76205",                                         // 忘忧灯塔 | 胜过白银与精金

        // 单独世界任务
        "dont_let_the_colors_escape": "Quest 75672",                                       // 斑斓色彩不许逃！
        "a_splash_of_color_on_the_plate": "Quest 75673",                                   // 斑斓色彩在盘中！
        "a_window_into_the_world": "Quest 76141",                                          // 眺望世界之窗
        "technical_martial_challenge": "Quest 76511",                                      // 「有限制冷静格斗赛」
        "final_match_concludes_champion_decided": "Quest 76512",                           // 赛事终场，冠军落定
        // #endregion world_quests:6.6

        // #region world_quests:6.7 6.7 前后
        // 系列世界任务
        "tea_party_reinvitation_narzissenkreuz_reunion-v6.7-0": "Quest 74259",             // 茶会的再邀·水仙的重聚
        "tea_party_reinvitation_narzissenkreuz_reunion-v6.7-1": "Quest 74260",             // 茶会的再邀·水仙的重聚
        "tea_party_reinvitation_narzissenkreuz_reunion-v6.7-2": "Quest 74261",             // 茶会的再邀·水仙的重聚

        "pioneers-v6.7-1": "Quest 76132",                                                  // 先驱 | 先驱
        "pioneers-v6.7-0": "Quest 76127",                                                  // 先驱 | 天外来客
        "visitors_from_the_stars-v6.7-1": "Quest 76133",                                   // 星空访客 | 天外来客
        "visitors_from_the_stars-v6.7-0": "Quest 76062",                                   // 星空访客 | 天外来客
        "project_moongazer-v6.7-0": "Quest 76131",                                         // 望月者计划 | 望月者计划
        "project_moongazer-v6.7-1": "Quest 76143",                                         // 望月者计划 | 望月者计划

        "revelations_by_chance": "Quest 74691",                                            // 偶发的谕示
        "witchs_revelation_special_blends_instruction": "Quest 74692",                     // 魔女的谕示·特调之谕
        "witchs_revelation_dutys_instruction": "Quest 74693",                              // 魔女的谕示·履职之谕
        "witchs_revelation_voyaging_instruction": "Quest 74694",                           // 魔女的谕示·舶来之谕
        "witchs_revelation_wardens_instruction": "Quest 74695",                            // 魔女的谕示·监守之谕
        "witchs_revelation_instruction_of_curious_form": "Quest 74696",                    // 魔女的谕示·奇躯之谕
        "witchs_revelation_instruction_beyond_dreams": "Quest 74697",                      // 魔女的谕示·梦外之谕
        "witchs_revelation_great_youkais_instruction": "Quest 74698",                      // 魔女的谕示·大妖怪之谕

        // 单独世界任务
        "whispers_by_the_hearth": "Quest 74250",                                           // 壁炉畔的絮语
        "tea_party_reinvitation_house_of_the_hearth": "Quest 74257",                       // 茶会的再邀·壁炉之家
        "somethings_wrong_with_the_water": "Quest 74713",                                  // 水域状况不太妙？
        "underwater_restoration_in_progress": "Quest 74714",                               // 水域修复进行中…
        "the_underwater_salvage_commandments": "Quest 74715",                              // 水域打捞有原则？
        "betterments_in_aquatic_circumstances": "Quest 74716",                             // 水域状况已好转…
        "cat_and_cog": "Quest 76185",                                                      // 猫咪与齿轮
        "tea_party_reinvitation_nefer": "Quest 76222",                                     // 茶会的再邀·奈芙尔
        "tea_party_reinvitation_albedo": "Quest 70090",                                    // 茶会的再邀·阿贝多
        "a_chat_in_the_snowy_mountains": "Quest 70114",                                    // 雪山小叙
        "a_meeting_of_puppets": "Quest 73356",                                             // 「人偶」的相会
        "tea_party_reinvitation_hat_guy": "Quest 73357",                                   // 茶会的再邀·阿帽
        "stories_make_the_best_pastries": "Quest 74248",                                   // 故事乃最好的茶点
        "for_fontaine": "Quest 74249",                                                     // 为了枫丹！
        "stories_of_the_past": "Quest 74251",                                              // 过去的故事
        "ann_maryann_and_marionette": "Quest 74253",                                       // 安与玛丽安与小玛丽安
        "narcissuss_waltz": "Quest 74254",                                                 // 水仙的圆舞曲
        "tea_party_reinvitation_tabletop_troupe": "Quest 74255",                           // 茶会的再邀·桌上剧团
        "tea_party_reinvitation_furina": "Quest 74256",                                    // 茶会的再邀·芙宁娜
        "tea_party_reinvitation_neuvillette": "Quest 74258",                               // 茶会的再邀·那维莱特
        "elegance_safety_first": "Quest 74700",                                            // 优雅？安全第一！
        "danger_keep_away": "Quest 74701",                                                 // 危险？请勿靠近！
        "fisharium_open_for_business": "Quest 74702",                                      // 水族馆？开业！
        "just_a_30_cut": "Quest 74703",                                                    // 营业额？只拿三成！
        "friends_in_the_aquarium": "Quest 74704",                                          // 水族箱里的…朋友？
        "us_in_the_aquarium": "Quest 74705",                                               // 水族箱里的…我们？
        "a_superstar_in_the_aquarium": "Quest 74706",                                      // 水族箱里的…明星？
        "an_actor_in_the_aquarium": "Quest 74707",                                         // 水族箱里的…演员？
        "the_emergence_of_irate_fish": "Quest 74708",                                      // 暴躁鱼儿在出没？
        "the_cantankerous_fish_have_their_circumstances": "Quest 74709",                   // 暴躁鱼儿的隐情？
        "tons_of_tons_of_furious_fish": "Quest 74710",                                     // 暴躁鱼儿还不少…
        "rapid_restitution_to_the_raging_fish": "Quest 74711",                             // 暴躁鱼儿快痊愈…
        "a_warning_from_the_wrathful_fish": "Quest 74712",                                 // 暴躁鱼儿的警告！
        "a_small_token": "Quest 75238",                                                    // 小小的心意
        "tea_party_reinvitation_citlali": "Quest 75266",                                   // 茶会的再邀·茜特菈莉
        "disco_in_motion_holiday_emotion": "Quest 75674",                                  // 跃跃律动，假日再临！
        "a_lighthearted_feast_of_magic": "Quest 75675",                                    // 不留负担的美味魔法！
        "beneath_the_lunar_sea": "Quest 76177",                                            // 月海之下
        "where_the_white_dove_rests": "Quest 76180",                                       // 白鸽的栖处
        "a_garden_gathering": "Quest 76182",                                               // 花园小聚
        "fire_and_ice": "Quest 76183",                                                     // 火与冰
        "just_like_old_times": "Quest 76184",                                              // 一如往日
        "a_small_overture": "Quest 76186",                                                 // 小小的尝试
        "tea_or_bulle_fruit": "Quest 76187",                                               // 茶叶还是泡泡桔？
        "a_ladys_invitation": "Quest 76218",                                               // 淑女之邀
        "tea_party_reinvitation_arlecchino": "Quest 76220",                                // 茶会的再邀·阿蕾奇诺
        "tea_party_reinvitation_tartaglia": "Quest 76221",                                 // 茶会的再邀·达达利亚
        "tea_party_reinvitation_lauma": "Quest 76223",                                     // 茶会的再邀·菈乌玛
        "tea_party_reinvitation_columbina": "Quest 76225",                                 // 茶会的再邀·哥伦比娅
        "origin_of_the_sequence": "Quest 76681",                                           // 序列之始
        "sightlines_and_camera_tricks": "Quest 76683",                                     // 瞄准线与视角魔法
        "flower_feathers_and_bullets": "Quest 76684",                                      // 花羽伴弹头
        "quest_76065": "Quest 76065",                                                      // (test)隐藏$HIDDEN
        "quest_76068": "Quest 76068",                                                      // (test)隐藏$HIDDEN
        "quest_76163": "Quest 76163",                                                      // (test)隐藏$HIDDEN
        "quest_76176": "Quest 76176",                                                      // (test)隐藏$HIDDEN
        "testhiddenhidden-v6.7-0": "Quest 76208",                                          // (test)隐藏$HIDDEN
        "quest_76226": "Quest 76226",                                                      // (test)隐藏$HIDDEN
        "testhiddenhidden-v6.7-1": "Quest 76682",                                          // (test)隐藏$HIDDEN
        // #endregion world_quests:6.7

        // #region world_quests:7.0 7.0 前后
        // 系列世界任务
        "variations_on_belyi_and_chernyi": "Quest 77000",                                  // 白与黑的变奏舞
        "variations_on_belyi_and_chernyi_schedule-v7.0-0": "Quest 77001",                  // 白与黑的变奏舞·日程
        "variations_on_belyi_and_chernyi_schedule-v7.0-1": "Quest 77002",                  // 白与黑的变奏舞·日程
        "variations_on_belyi_and_chernyi_schedule-v7.0-2": "Quest 77003",                  // 白与黑的变奏舞·日程
        "variations_on_belyi_and_chernyi_schedule-v7.0-3": "Quest 77004",                  // 白与黑的变奏舞·日程
        "variations_on_belyi_and_chernyi_schedule-v7.0-4": "Quest 77005",                  // 白与黑的变奏舞·日程
        "variations_on_belyi_and_chernyi_schedule-v7.0-5": "Quest 77006",                  // 白与黑的变奏舞·日程
        "variations_on_belyi_and_chernyi_schedule-v7.0-6": "Quest 77007",                  // 白与黑的变奏舞·日程
        "variations_on_belyi_and_chernyi_schedule-v7.0-7": "Quest 77008",                  // 白与黑的变奏舞·日程
        "variations_on_belyi_and_chernyi_schedule-v7.0-8": "Quest 77009",                  // 白与黑的变奏舞·日程
        "variations_on_belyi_and_chernyi_schedule-v7.0-9": "Quest 77010",                  // 白与黑的变奏舞·日程
        "variations_on_belyi_and_chernyi_schedule-v7.0-10": "Quest 77011",                 // 白与黑的变奏舞·日程
        "variations_on_belyi_and_chernyi_schedule-v7.0-11": "Quest 77012",                 // 白与黑的变奏舞·日程
        "variations_on_belyi_and_chernyi_schedule-v7.0-12": "Quest 77013",                 // 白与黑的变奏舞·日程
        "variations_on_belyi_and_chernyi_schedule-v7.0-13": "Quest 77235",                 // 白与黑的变奏舞·日程
        "variations_on_belyi_and_chernyi_schedule-v7.0-14": "Quest 77236",                 // 白与黑的变奏舞·日程
        "variations_on_belyi_and_chernyi_schedule-v7.0-15": "Quest 77237",                 // 白与黑的变奏舞·日程

        // 她的宫殿正坍塌向风雪：三条「灰眸」碎片支线可并行，最终汇入「曾为灵魂的木舟」。
        // 爱憎的赫斯珀利德斯
        "through_the_gates_of_ivory": "Quest 77104",                                       // 穿过象牙之门
        "procrustes_iron_bed": "Quest 77128",                                              // 普洛克路斯忒斯的寝床
        "the_suns_gilded_apple": "Quest 77105",                                            // 太阳的金苹果
        "house_of_the_soulless": "Quest 77131",                                            // 无魂者之屋
        "bell_ringing_at_dusk": "Quest 77107",                                             // 暮色苍茫，晚钟敲响

        // 在生命的寓所
        "a_sprout_without_a_gardener": "Quest 77115",                                      // 无园丁的幼苗
        "transplanted_from_yesterday_to_tomorrow": "Quest 77116",                          // 自昨天移植至明天
        "down_in_the_dumps": "Quest 77103",                                                // 狭道底处
        "back_on_ones_feet": "Quest 77110",                                                // 园丁伫立
        "forbidding_doors_of_melancholy": "Quest 77102",                                   // 忧伤的门扉不允许
        "to_rest_in_a_forgotten_field": "Quest 77111",                                     // 于遗忘的田野入眠
        "chorus_of_solace": "Quest 77112",                                                 // 安慰者的合唱

        // 一边是宫殿一边是陵阙
        "to_gaze_upon_the_dreaming_pale_crown": "Quest 77100",                             // 望向入梦的白冕
        "the_stone_beasts_like_ghouls_seated": "Quest 77101",                              // 石兽如幽灵般端坐

        "an_ark_that_used_to_be_a_soul": "Quest 77160",                                    // 曾为灵魂的木舟

        "burn_the_storehouses_and_the_stables": "Quest 77142",                             // 烧去仓房与马棚
        "disputes_without_honor_and_humanity": "Quest 77143",                              // 无仁义的争执

        "ever_beneath_the_waves": "Quest 77209",                                           // 时常于水波之下
        "the_sunken_ship_sailed_past_ringing_no_bells": "Quest 77210",                     // 沉船驶过，没有敲钟
        "in_the_tranquility_of_cycles": "Quest 77211",                                     // 在回环的宁静中

        "remnants_of_the_shadow_realm-v7.0-0": "Quest 77653",                              // 影域的遗留
        "remnants_of_the_shadow_realm-v7.0-1": "Quest 77654",                              // 影域的遗留
        "remnants_of_the_shadow_realm-v7.0-2": "Quest 77655",                              // 影域的遗留

        "a_special_selection": "Quest 77657",                                              // 一场特殊的选拔
        "looming_shadows_part_i": "Quest 77658",                                           // 危影重重·其一
        "looming_shadows_part_ii": "Quest 77659",                                          // 危影重重·其二
        "looming_shadows_part_iii": "Quest 77660",                                         // 危影重重·其三
        "looming_shadows_part_iv": "Quest 77661",                                          // 危影重重·其四
        "looming_shadows_part_v": "Quest 77662",                                           // 危影重重·其五
        "looming_shadows_part_vi": "Quest 77663",                                          // 危影重重·其六

        "a_great_heart_fettered_by_slender_chains": "Quest 77129",                         // 伟大的心锁于纤细之链
        "like_a_labyrinth_imprisons_her_servants": "Quest 77130",                          // 如迷宫囚禁她的奴仆
        "the_soft_song_she_sang": "Quest 77132",                                           // 为她所颂轻柔之歌

        "like_a_land_where_the_tides_song_whispers": "Quest 77137",                        // 如汐歌幽诉之地
        "the_tides_echo_themselves": "Quest 77163",                                        // 潮自回声
        "like_a_land_where_the_tides_song_surrounds": "Quest 77187",                       // 如汐歌环萦之地

        "hunter_on_the_snowfields": "Quest 77650",                                         // 雪原上的猎手
        "many_hands_make_light_work": "Quest 77652",                                       // 众人拾柴火焰高

        "a_thread_of_dawnlight": "Quest 77651",                                            // 曙光的一缕
        "awaiting_the_dawn": "Quest 77144",                                                // 待访曙光
        "atop_the_floating_snow": "Quest 77204",                                           // 浮雪之上
        "daybreak_after_the_snow": "Quest 77656",                                          // 雪后曙光
        "newcomers_in_the_snow": "Quest 77670",                                            // 新雪来客

        "one_yet_to_take_a_bow": "Quest 77671",                                            // 未谢幕者
        "the_unbowed_ones_gratitude": "Quest 77672",                                       // 未谢幕者的答谢

        // 单独世界任务
        "small_jack_frost_big_problems": "Quest 77125",                                    // 小小霜精大大烦恼
        "forested_snowfield": "Quest 77148",                                               // 林场雪原
        "just_like_a_snowball": "Quest 77185",                                             // 像一个雪球一样
        "the_shooting_range_and_the_deep_shadow_realm": "Quest 77195",                     // 靶场与深度影域
        "for_an_ice_mirror_fragment": "Quest 77202",                                       // 为寻一块冰镜的碎片
        "simple_chores": "Quest 77233",                                                    // 简单零工
        "childhood_happiness": "Quest 77500",                                              // 儿时的快乐
        "adventurers_of_teyvat_grand_showdown": "Quest 77501",                             // 争锋！全境冒险家的较量！
        "the_way_of_mutual_aid_and_advancement": "Quest 77504",                            // 互助与「强化」的诀窍？
        "a_promise_to_share_our_tips": "Quest 77505",                                      // 共享诀窍的约定…
        "paimons_driyosh_way_of_solving_problems": "Quest 77511",                          // 派蒙的「帝利耶悉」解题法
        "a_grueling_combat_simulation": "Quest 77674",                                     // 严酷的战况模拟
        "another_horizon_of_adventure-v7.0": "Quest 77676",                                // 冒险就要朝着远方
        "quest_70072": "Quest 70072",                                                      // (test)隐藏$HIDDEN
        "quest_70084": "Quest 70084",                                                      // (test)隐藏$HIDDEN
        "quest_70116": "Quest 70116",                                                      // (test)隐藏$HIDDEN
        "quest_70117": "Quest 70117",                                                      // (test)隐藏$HIDDEN
        "quest_70119": "Quest 70119",                                                      // (test)隐藏$HIDDEN
        "quest_70120": "Quest 70120",                                                      // (test)隐藏$HIDDEN
        "quest_70129": "Quest 70129",                                                      // (test)隐藏$HIDDEN
        "quest_70153": "Quest 70153",                                                      // (test)隐藏$HIDDEN
        "quest_77017": "Quest 77017",                                                      //
        "quest_77106": "Quest 77106",                                                      // (test)隐藏$HIDDEN
        "quest_77109": "Quest 77109",                                                      // (test)隐藏$HIDDEN
        "quest_77127": "Quest 77127",                                                      // (test)隐藏$HIDDEN
        "quest_77150": "Quest 77150",                                                      // (test)隐藏$HIDDEN
        "quest_77151": "Quest 77151",                                                      // (test)隐藏$HIDDEN
        "quest_77153": "Quest 77153",                                                      // (test)隐藏$HIDDEN
        "quest_77154": "Quest 77154",                                                      // (test)隐藏$HIDDEN
        "quest_77159": "Quest 77159",                                                      // (test)隐藏$HIDDEN
        "quest_77161": "Quest 77161",                                                      // (test)隐藏$HIDDEN
        "quest_77167": "Quest 77167",                                                      // (test)隐藏$HIDDEN
        "quest_77170": "Quest 77170",                                                      // (test)隐藏$HIDDEN
        "quest_77171": "Quest 77171",                                                      // (test)隐藏$HIDDEN
        "quest_77172": "Quest 77172",                                                      // (test)隐藏$HIDDEN
        "quest_77184": "Quest 77184",                                                      // (test)隐藏$HIDDEN
        "quest_77186": "Quest 77186",                                                      // (test)隐藏$HIDDEN
        "quest_77191": "Quest 77191",                                                      // (test)隐藏$HIDDEN
        "quest_77196": "Quest 77196",                                                      // (test)隐藏$HIDDEN
        "quest_77198": "Quest 77198",                                                      // (test)隐藏$HIDDEN
        "quest_77199": "Quest 77199",                                                      // (test)隐藏$HIDDEN
        "quest_77200": "Quest 77200",                                                      // (test)隐藏$HIDDEN
        "quest_77201": "Quest 77201",                                                      // (test)隐藏$HIDDEN
        "quest_77203": "Quest 77203",                                                      // (test)隐藏$HIDDEN
        "quest_77207": "Quest 77207",                                                      // (test)隐藏$HIDDEN
        "quest_77208": "Quest 77208",                                                      // (test)隐藏$HIDDEN
        "quest_77213": "Quest 77213",                                                      // (test)隐藏$HIDDEN
        "quest_77214": "Quest 77214",                                                      // (test)隐藏$HIDDEN
        "quest_77215": "Quest 77215",                                                      // (test)隐藏$HIDDEN
        "quest_77238": "Quest 77238",                                                      // (test)隐藏$HIDDEN
        "quest_77239": "Quest 77239",                                                      // (test)隐藏$HIDDEN
        "quest_77240": "Quest 77240",                                                      // (test)隐藏$HIDDEN
        "quest_77242": "Quest 77242",                                                      // (test)隐藏$HIDDEN
        "quest_77156": "Quest 77156",                                                      // (test)隐藏$HIDDEN
        "quest_77173": "Quest 77173",                                                      // (test)隐藏$HIDDEN
        "quest_77174": "Quest 77174",                                                      // (test)隐藏$HIDDEN
        "quest_77175": "Quest 77175",                                                      // (test)隐藏$HIDDEN

        // 有实际步骤或触发关系的隐藏任务
        "quest_70130": "Quest 70130, File 70130",                                        // 无标题的隐藏步骤；冰原上的伟业后
        "quest_70150": "Quest 70150, File 70150",                                        // 隐藏；沉寂之地的枪声后
        "quest_77158": "Quest 77158, File 77158",                                        // 隐藏；有对白
        "quest_77016": "Quest 77016, File 77016",                                        // 无标题的隐藏流程；关联「往日留痕」系列
        "quest_77245": "Quest 77245, File 77245",                                        // 隐藏；望向入梦的白冕后
        "quest_77121": "Quest 77121, File 77121",                                        // 隐藏；普洛克路斯忒斯的寝床后，部分步骤废弃
        "quest_77122": "Quest 77122, File 77122",                                        // 隐藏；含前厅门的有效步骤
        "quest_70151": "Quest 70151, File 70151",                                        // 隐藏；曾为灵魂的木舟关联
        "quest_70152": "Quest 70152, File 70152",                                        // 隐藏；曾为灵魂的木舟关联
        "quest_77189": "Quest 77189, File 77189",                                        // 隐藏；曾为灵魂的木舟关联
        "quest_77190": "Quest 77190, File 77190",                                        // 隐藏；曾为灵魂的木舟关联
        "quest_77246": "Quest 77246, File 77246",                                        // 隐藏；曾为灵魂的木舟关联
        "quest_77162": "Quest 77162, File 77162",                                        // 隐藏；关联任务 77137
        "quest_77164": "Quest 77164, File 77164",                                        // 隐藏；槲寄生后，部分步骤废弃
        "quest_77165": "Quest 77165, File 77165",                                        // 隐藏；关联任务 77167
        "quest_77166": "Quest 77166, File 77166",                                        // 隐藏；关联任务 77167
        "quest_77168": "Quest 77168, File 77168",                                        // 隐藏；关联任务 77167
        "quest_77169": "Quest 77169, File 77169",                                        // 隐藏；关联任务 77167
        "quest_77194": "Quest 77194, File 77194",                                        // 隐藏；关联任务 77167
        "quest_77219": "Quest 77219, File 77219",                                        // 隐藏；同一触发链
        "quest_77220": "Quest 77220, File 77220",                                        // 隐藏；同一触发链
        "quest_77221": "Quest 77221, File 77221",                                        // 隐藏；同一触发链
        "quest_77216": "Quest 77216, File 77216",                                        // 隐藏；同一触发链
        "quest_77217": "Quest 77217, File 77217",                                        // 隐藏；同一触发链
        "quest_77218": "Quest 77218, File 77218",                                        // 隐藏；同一触发链
        "quest_77222": "Quest 77222, File 77222",                                        // 隐藏；同一触发链
        "quest_77234": "Quest 77234, File 77234",                                        // 隐藏剧情步骤
        "quest_77512": "Quest 77512, File 77512",                                        // 隐藏；关联任务 77511
        "quest_77675": "Quest 77675, File 77675",                                        // 隐藏；关联任务 77656
        "quest_77695": "Quest 77695, File 77695",                                        // 隐藏；关联任务 77656
        "quest_77679": "Quest 77679, File 77679",                                        // 无标题的隐藏剧情步骤
        "quest_77900": "Quest 77900, File 77900",                                        // 无标题的隐藏任务；由 NPC 对话完成
        "quest_77901": "Quest 77901, File 77901",                                        // 无标题的隐藏任务；由 NPC 对话完成
        "quest_77902": "Quest 77902, File 77902",                                        // 无标题的隐藏任务；由 NPC 对话完成
        "quest_77903": "Quest 77903, File 77903",                                        // 无标题的隐藏任务；由 NPC 对话完成
        "quest_77904": "Quest 77904, File 77904",                                        // 无标题的隐藏任务；由 NPC 对话完成
        "quest_77905": "Quest 77905, File 77905",                                        // 无标题的隐藏任务；由 NPC 对话完成

        // 保留源记录 ID 供复核；仅排除未发布、整体废弃或无有效步骤的条目。
        // "quest_70118": "Quest 70118, File 70118",                                     // 源步骤全部标注废弃
        // "quest_70146": "Quest 70146, File 70146",                                     // 源任务标注未发布
        // "quest_77108": "Quest 77108, File 77108",                                     // 源任务标注未发布
        // "quest_77120": "Quest 77120, File 77120",                                     // 源任务标注未发布
        // "quest_77123": "Quest 77123, File 77123",                                     // 源任务标注未发布
        // "quest_77126": "Quest 77126, File 77126",                                     // 源任务标注未发布
        // "quest_77147": "Quest 77147, File 77147",                                     // 源任务标注未发布
        // "quest_77149": "Quest 77149, File 77149",                                     // 源任务标注未发布
        // "quest_77152": "Quest 77152, File 77152",                                     // 源任务标注未发布
        // "quest_77197": "Quest 77197, File 77197",                                     // 源任务标注未发布
        // "quest_77212": "Quest 77212, File 77212",                                     // 源任务标注未发布
        // "quest_77223": "Quest 77223, File 77223",                                     // 源任务标注未发布
        // "quest_77243": "Quest 77243, File 77243",                                     // 源任务标注未发布
        // "quest_77244": "Quest 77244, File 77244",                                     // 源任务标注未发布
        // "quest_77247": "Quest 77247, File 77247",                                     // 源任务标注未发布
        // "quest_77513": "Quest 77513, File 77513",                                     // 源任务标注未发布
        // "quest_77514": "Quest 77514, File 77514",                                     // 源任务标注未发布
        // "quest_77515": "Quest 77515, File 77515",                                     // 源任务标注未发布
        // "quest_77516": "Quest 77516, File 77516",                                     // 源任务标注未发布
        // "quest_77517": "Quest 77517, File 77517",                                     // 源任务标注未发布
        // "quest_77800": "Quest 77800, File 77800",                                     // 源任务标注未发布
        // "quest_77193": "Quest 77193, File 77193",                                     // 无英文记录且无有效步骤
        // #endregion world_quests:7.0

        // #region world_quests:7.1 7.1 前后
        // 系列世界任务
        // 溯流的变奏曲
        "upstream_variations": "Quest 77014",                                             // 溯流的变奏曲

        // 至冬宫与女皇
        "a_letter_from_zapolyarny_palace": "Quest 77664",                                 // 至冬宫的来信
        "the_tsaritsas_new_portrait": "Quest 77665",                                      // 女皇的新画像
        "just_the_one_court_assembly": "Quest 77666",                                     // 只是一次朝会
        "a_gift_for_the_children": "Quest 77667",                                         // 送给孩子们的礼物
        "a_winters_night_proper_ladies_tea_party": "Quest 77668",                         // 冬夜，淑女，茶会
        "the_tsaritsas_chess_game_i": "Quest 77669",                                      // 女皇的棋局·其一

        // 异象
        "anomaly_snezhnaya": "Quest 77502",                                               // 异象·至冬 | 异象
        "anomaly_mondstadt": "Quest 77506",                                               // 异象·蒙德 | 异象
        "anomaly_liyue": "Quest 77507",                                                   // 异象·璃月 | 异象
        "anomaly_inazuma": "Quest 77508",                                                 // 异象·稻妻 | 异象
        "anomaly_sumeru": "Quest 77509",                                                  // 异象·须弥 | 异象
        "anomaly_natlan": "Quest 77510",                                                  // 异象·纳塔 | 异象

        // 为了拯救美食街！
        "the_chefs_from_a_foreign_land": "Quest 71544",                                   // 外国来的厨师 | 为了拯救美食街！
        "deliciousness_knows_no_borders": "Quest 71545",                                  // 美味无国界 | 为了拯救美食街！
        "a_taste_beyond_time": "Quest 71546",                                             // 超越时空的料理 | 为了拯救美食街！

        // 预测沙盘
        "unpredictable_unrepeatable": "Quest 75304",                                      // 无法预测，无法复现！
        "predict_again_repeat_again": "Quest 75305",                                      // 再次预测，尝试复现！

        // 风仙亦是仙，古剑通幽玄！
        "swords_and_secrets": "Quest 70100",                                              // 风仙亦是仙，古剑通幽玄！

        // 单独世界任务
        "little_figure_exorcism": "Quest 71675",                                          // 小小藤人驱邪术
        "battle_beneath_the_spiritquelling_banner": "Quest 71676",                        // 幡旗除魔战记
        "sigil_barrage_kaleidoscope": "Quest 71677",                                      // 符箓弹幕万花筒
        "carefree_snowball_fight": "Quest 77688",                                         // 无忧无虑大雪仗
        "quest_77906": "Quest 77906",                                                     // (test)隐藏$HIDDEN

        // 7.1 隐藏流程；标为未发布或废弃的记录仅保留源别名。
        "quest_77680": "Quest 77680, File 77680",                                         // 隐藏流程；无正式标题
        // "quest_77801": "Quest 77801, File 77801",                                      // (test)黄牛票彩蛋1刷布告栏$UNRELEASED$HIDDEN；源标为未发布，未找到正式双语文本
        "quest_77802": "Quest 77802, File 77802",                                         // 隐藏流程；无正式标题
        "quest_77803": "Quest 77803, File 77803",                                         // 隐藏流程；无正式标题
        // "quest_77804": "Quest 77804, File 77804",                                      // (test)隐藏$HIDDEN；源标为废弃
        "quest_77805": "Quest 77805, File 77805",                                         // 隐藏流程；无正式标题
        "quest_77806": "Quest 77806, File 77806",                                         // 隐藏流程；无正式标题
        "quest_77907": "Quest 77907, File 77907",                                         // 隐藏流程；无正式标题
        "quest_77908": "Quest 77908, File 77908",                                         // 隐藏流程；无正式标题
        "quest_77909": "Quest 77909, File 77909",                                         // 隐藏流程；无正式标题
        // #endregion world_quests:7.1

        // #region world_quests:7.2 7.2 前后
        // 系列世界任务
        // 长峡深处的晶石城
        "to_the_kristall_city": "Quest 77134, File 2956378615398261569",                  // 向晶矿之城而去 | 长峡深处的晶石城
        "citadel_of_the_ancient_fae": "Quest 77248, File 8307065997758293287",            // 古老妖精之城 | 长峡深处的晶石城
        "awake_and_sing_ye_sleepers_in_the_dust": "Quest 77113, File 3381309911789372403", // 尘中的眠者该醒来歌唱 | 长峡深处的晶石城
        "let_not_all_rivers_run_dry": "Quest 77136, File 7564085623848210759",            // 不可使一切江河干涸 | 长峡深处的晶石城
        "penumbral_escape": "Quest 77155, File 261107638967702019",                       // 自阴影中脱身 | 长峡深处的晶石城
        "restoring_the_severed_lifeline": "Quest 77176, File 16825661853434177505",       // 接续断绝的生路 | 长峡深处的晶石城
        "a_path_beyond_the_fallen_rocks": "Quest 77177, File 692879492306294377",         // 跨越崩岩的通途 | 长峡深处的晶石城
        "premature_burial": "Quest 77178, File 11231974568200822921",                     // 为时尚早的埋葬 | 长峡深处的晶石城
        "let_there_be_light_in_the_depths": "Quest 77179, File 17488973121340439353",     // 洞底亦有亮时 | 长峡深处的晶石城
        "a_precarious_perch": "Quest 77180, File 12990067586338853928",                   // 累卵的高处 | 长峡深处的晶石城
        "quest_77015": "Quest 77015, File 6116443700305552500",                           // (test)隐藏$HIDDEN

        // 先使大地张开裂口
        "the_days_of_old_were_days_of_snow": "Quest 77146, File 9539353894479896492",     // 往日亦是风雪之日 | 先使大地张开裂口
        "through_the_starpiercing_valley": "Quest 77145, File 15832506651008348790",      // 穿越星贯之谷 | 先使大地张开裂口
        "into_the_towers_shadow": "Quest 77192, File 2243289979587798559",                // 沉入塔中的阴影 | 先使大地张开裂口
        "into_the_valleys_shadow": "Quest 77205, File 15548657041188408986",              // 沉入谷底的阴影 | 先使大地张开裂口
        "quest_77331": "Quest 77331, File 11348445860099497500",                          // (test)隐藏$HIDDEN

        // 7.2 隐藏流程与排除项；有任务步骤的隐藏记录保留，未发布及废弃占位不导出。
        "quest_7041": "Quest 7041, File 12685643863789459644",                            // 隐藏流程；无正式标题
        "quest_7042": "Quest 7042, File 11788158323996889942",                            // 隐藏流程；无正式标题
        // "quest_70093": "Quest 70093, File 4703999318635088454",                        // (test)解决裂谷侧的问题$UNRELEASED；源标为未发布，未找到正式双语文本
        // "quest_70094": "Quest 70094, File 4090118294337089375",                        // (test)解决轨道侧的问题$UNRELEASED；源标为未发布，未找到正式双语文本
        "quest_70139": "Quest 70139, File 16354008528944289593",                          // 隐藏流程；无正式标题
        // "quest_75677": "Quest 75677, File 12510468529175546200",                       // (test)挖矿活动尾声$UNRELEASED；源标为未发布，未找到正式双语文本
        // "quest_77117": "Quest 77117, File 7754070980057818031",                        // (test)绿洲私酒案$UNRELEASED；源标为未发布，未找到正式双语文本
        // "quest_77133": "Quest 77133, File 18227041916648355020",                       // (test)南港大劫案$UNRELEASED；源标为未发布，未找到正式双语文本
        // "quest_77138": "Quest 77138, File 1961326519797647853",                        // (test)中央遗迹B$UNRELEASED；源标为未发布，未找到正式双语文本
        // "quest_77139": "Quest 77139, File 1397972355259217849",                        // (test)工坊遗迹A$UNRELEASED$HIDDEN；源标为未发布，未找到正式双语文本
        // "quest_77157": "Quest 77157, File 17766273759618751475",                       // (test)矿区救人$UNRELEASED；源标为未发布，未找到正式双语文本
        "quest_77206": "Quest 77206, File 6267621364337128642",                           // 隐藏流程；无正式标题
        // "quest_77224": "Quest 77224, File 18319619260975406095",                       // (test)隐藏$HIDDEN；源标为废弃
        "quest_77225": "Quest 77225, File 9452118684798420943",                           // 隐藏流程；无正式标题
        "quest_77249": "Quest 77249, File 10379543934276179660",                          // 隐藏流程；无正式标题
        "quest_77252": "Quest 77252, File 1584012333755394147",                           // 隐藏流程；无正式标题
        "quest_77253": "Quest 77253, File 15361449315590900215",                          // 隐藏流程；无正式标题
        // "quest_77254": "Quest 77254, File 14104098843018710428",                       // (test)废弃$UNRELEASED$HIDDEN；源标为废弃
        "quest_77258": "Quest 77258, File 16788031911437576721",                          // 隐藏流程；无正式标题
        "quest_77265": "Quest 77265, File 7833490099079943943",                           // 隐藏流程；无正式标题
        "quest_77280": "Quest 77280, File 2723234028240905582",                           // 隐藏流程；无正式标题
        "quest_77281": "Quest 77281, File 16118387139695549318",                          // 隐藏流程；无正式标题
        "quest_77282": "Quest 77282, File 5888127411241350246",                           // 隐藏流程；无正式标题
        "quest_77283": "Quest 77283, File 7756596742783383389",                           // 隐藏流程；无正式标题
        "quest_77296": "Quest 77296, File 12471066549499473025",                          // 隐藏流程；无正式标题
        "quest_77297": "Quest 77297, File 2493328598979497211",                           // 隐藏流程；无正式标题
        "quest_77298": "Quest 77298, File 17107106234088046402",                          // 隐藏流程；无正式标题
        "quest_77299": "Quest 77299, File 12590242975830613173",                          // 隐藏流程；无正式标题
        // "quest_77303": "Quest 77303, File 7370750293840818319",                        // (test)【隐藏】获得吸盘切割机电池$UNRELEASED；源标为未发布，未找到正式双语文本
        "quest_77323": "Quest 77323, File 1967922017793035606",                           // 隐藏流程；无正式标题
        "quest_77324": "Quest 77324, File 8838012549419326288",                           // 隐藏流程；无正式标题
        // "quest_77325": "Quest 77325, File 16078609960353188652",                       // (test)新基捷城训练霜精$UNRELEASED$HIDDEN；源标为未发布，未找到正式双语文本
        // "quest_77326": "Quest 77326, File 3671210703521453432",                        // (test)锁队管理$UNRELEASED$HIDDEN；源标为未发布，未找到正式双语文本
        // "quest_77329": "Quest 77329, File 18028678721187135184",                       // (test)新基捷城气泡$UNRELEASED$HIDDEN；源标为未发布，未找到正式双语文本
        "quest_77673": "Quest 77673, File 11296948012153804987",                          // 隐藏流程；无正式标题
        "quest_77687": "Quest 77687, File 14918227574356695132",                          // 隐藏流程；无正式标题
        "quest_77696": "Quest 77696, File 16444612841107129796",                          // 隐藏流程；无正式标题
        // "quest_77700": "Quest 77700, File 17093667336956610118",                       // (test)隐藏任务：7.2判断是否完成画像任务刷新室内group$UNRELEASED$HIDDEN；源标为未发布，未找到正式双语文本

        // 遗留悲响的旧街
        "where_scales_and_calamitous_crystals_remain": "Quest 77135, File 13292658582718283433", // 遗鳞与灾厄之晶的空城 | 遗留悲响的旧街
        "walls_that_once_withstood_darkness": "Quest 77140, File 10118862643648809296",   // 曾抵挡黑流的城垣 | 遗留悲响的旧街
        "a_tower_that_once_surveyed_battlefields": "Quest 77141, File 2004552484219910295", // 曾观望疆场的高塔 | 遗留悲响的旧街

        // 映向仇雠的镜影
        // Quest 77114 在 7.0–7.1 是未发布的隐藏前置占位；此处按 7.2 的正式内容归档。
        "hatred_and_the_throne_of_those_who_hate": "Quest 77114",                         // 憎恨与憎恨者的宝座 | 映向仇雠的镜影
        "kristallblight_echoes": "Quest 77250, File 3234842090163925425",                 // 晶灾的余波 | 映向仇雠的镜影
        "quest_77318": "Quest 77318, File 70666845680362270",                             // (test)隐藏$HIDDEN

        // 轨道运输局与矿区案件
        "beneath_dust_and_snow": "Quest 77241, File 14120210311121199849",                // 覆于尘与雪
        "curious_lights": "Quest 77229, File 16962236808577360466",                       // 灯光奇异
        "a_lovely_oasis_holiday": "Quest 77677, File 8195502917493306397",                // 绿洲旁的美丽假日
        "dark_clouds_in_a_wine_bottle": "Quest 77227, File 17526220638035992007",         // 酒瓶里的乌云
        "borrowing_a_gold_coin_from_a_portrait": "Quest 77118, File 709522737418729386",  // 向肖像借一枚金币
        "beasts_in_a_cage": "Quest 77226, File 118741197130396866",                       // 笼兽困斗
        "quest_77232": "Quest 77232, File 12964251396405048094",                          // (test)隐藏$HIDDEN
        "where_dawn_and_light_remain": "Quest 77251, File 2196775509809727271",           // 归于晨与灯
        "the_afterglow_of_a_holiday": "Quest 77678, File 14312887636819229946",           // 假日的余韵

        // 各地应对「圣土化」的见闻
        "banners_of_the_northwind": "Quest 70098, File 6259603484657894031",              // 朔风扬旌
        "quest_70140": "Quest 70140, File 18214526742242019414",                          // (test)隐藏$HIDDEN
        "quest_70149": "Quest 70149, File 10782640325940866816",                          // (test)隐藏$HIDDEN
        "firm_as_the_bedrock": "Quest 70131, File 8915738265828342607",                   // 安如磐石
        "thunder_purges_all_spite": "Quest 70133, File 6275865532739409424",              // 雷祓百怨
        "from_trees_to_a_forest": "Quest 70134, File 17486819306625125998",               // 聚木成林
        "a_wall_of_ships": "Quest 70135, File 10127946751971508451",                      // 百舸为垒
        "quest_77312": "Quest 77312, File 15630457135321022854",                          // (test)隐藏$HIDDEN
        "embers_never_fade": "Quest 70136, File 8943846125670741514",                     // 余烬不熄
        "born_toward_the_flame": "Quest 70137, File 2503070595480068879",                 // 向火而生
        "companions_on_the_frost_road": "Quest 70138, File 10550529982365749196",         // 霜路同行
        "a_toast_to_tomorrow": "Quest 70132, File 8540130915959874252",                   // 敬向明日

        // 拾得的遗失物
        "quest_77273": "Quest 77273, File 15397659983180056441",                          // (test)隐藏$HIDDEN
        "quest_77274": "Quest 77274, File 2328861008803171093",                           // (test)隐藏$HIDDEN
        "quest_77275": "Quest 77275, File 18276884159056267104",                          // (test)隐藏$HIDDEN
        "quest_77276": "Quest 77276, File 1596626506454693268",                           // (test)隐藏$HIDDEN
        "quest_77277": "Quest 77277, File 11268096979348883403",                          // (test)隐藏$HIDDEN

        // 送面包的好心人与珠宝商
        "the_kind_soul_who_brings_bread": "Quest 77321, File 8843647263374385288",        // 送面包的好心人
        "quest_77279": "Quest 77279, File 15336512791138692614",                          // (test)隐藏$HIDDEN
        "quest_77322": "Quest 77322, File 5535203941921079604",                           // (test)隐藏$HIDDEN

        // 映影活动
        "forceful_freeze_frames": "Quest 77699, File 4870276122116418660",                // 「定格」力量
        "to_convey_cinema": "Quest 77188, File 4100073547059815483",                      // 「传递」映影

        // 单独世界任务
        "better_a_finch_in_the_hand": "Quest 77304, File 6155608039160783111",            // 手中雀胜天上鹤
        "quest_77328": "Quest 77328, File 5399403162416682411",                           // (test)隐藏$HIDDEN
        "for_a_sweeter_future": "Quest 77307, File 14954852016080829201",                 // 为了更甜美的未来
        "potatoes_hot_soup_and_snowfields": "Quest 77681, File 14860034704726745859",     // 土豆，热汤，雪原…
        "the_army_that_stares_down_winter": "Quest 77682, File 12048918039871747091",     // 直面凛冬的军阵
        "arms_and_seals": "Quest 77683, File 3195380011138963359",                        // 军械与印章
        "financial_plans": "Quest 77684, File 16940494709859096314",                      // 财务方案
        "life_on_the_platform": "Quest 77685, File 17965650070566197006",                 // 站台上的百态人生
        "the_tsaritsas_chess_game_ii": "Quest 77686, File 9573614804787722612",           // 女皇的棋局·其二
        "a_product_to_remember": "Quest 77697, File 8360683881130159736",                 // 一种能被记住的商品
        "winner_takes_all": "Quest 77278, File 1803987359144229224",                      // 胜者为王
        "stressbgone_gaming": "Quest 75676, File 1213280643335452243",                    // 解压游艺玩耍中
        "quest_77255": "Quest 77255, File 2175508090260459031",                           // (test)隐藏$HIDDEN
        "quest_77256": "Quest 77256, File 12506320394904319035",                          // (test)隐藏$HIDDEN
        "quest_77257": "Quest 77257, File 6808526896953814230",                           // (test)隐藏$HIDDEN
        "quest_77272": "Quest 77272, File 1598419800453280897",                           // (test)隐藏$HIDDEN
        "quest_77306": "Quest 77306, File 14116664670520291445",                          // (test)隐藏$HIDDEN
        "quest_77309": "Quest 77309, File 18402500043377236690",                          // (test)隐藏$HIDDEN
        "quest_77314": "Quest 77314, File 9841453324870105930",                           // (test)隐藏$HIDDEN
        "quest_77316": "Quest 77316, File 8024393289382343919",                           // (test)隐藏$HIDDEN
        "quest_77319": "Quest 77319, File 17780761603662873660",                          // (test)隐藏$HIDDEN
        "quest_77320": "Quest 77320, File 7724388937712557153",                           // (test)隐藏$HIDDEN
        "quest_77330": "Quest 77330, File 12099015108353944926",                          // (test)隐藏$HIDDEN
        // #endregion world_quests:7.2
    },
    "commission_quests": {
        // #region commission_quests:1.x 1.x 时期
        "the_boars_are_attacking": "Quest 468",                                            // 猪突…猛进！
        "blocked-v1.x-0": "Quest 20001",                                                   // 此路不通？
        "blocked-v1.x-1": "Quest 20011",                                                   // 此路不通？
        "blocked-v1.x-2": "Quest 20012",                                                   // 此路不通？
        "blocked-v1.x-3": "Quest 20013",                                                   // 此路不通？
        "lost_key-v1.x-0": "Quest 20005",                                                  // 钥匙是易丢品
        "lost_key-v1.x-1": "Quest 20019",                                                  // 钥匙是易丢品
        "lost_key-v1.x-2": "Quest 20025",                                                  // 钥匙是易丢品
        "lost_key-v1.x-3": "Quest 20035",                                                  // 钥匙是易丢品
        "food_delivery-v1.x-0": "Quest 20006",                                             // 餐品订单
        "food_delivery-v1.x-1": "Quest 20016",                                             // 餐品订单
        "food_delivery-v1.x-2": "Quest 20026",                                             // 餐品订单
        "urgent_repairs-v1.x-0": "Quest 20007",                                            // 紧急修理
        "urgent_repairs-v1.x-1": "Quest 20017",                                            // 紧急修理
        "urgent_repairs-v1.x-2": "Quest 20018",                                            // 紧急修理
        "big_pudgy_problem-v1.x-0": "Quest 20008",                                         // 圆滚滚的大团骚乱！
        "big_pudgy_problem-v1.x-1": "Quest 20027",                                         // 圆滚滚的大团骚乱！
        "big_pudgy_problem-v1.x-2": "Quest 20028",                                         // 圆滚滚的大团骚乱！
        "language_exchange-v1.x-0": "Quest 20009",                                         // 语言交流
        "language_exchange-v1.x-1": "Quest 20010",                                         // 语言交流
        "language_exchange-v1.x-2": "Quest 20015",                                         // 语言交流
        "presumption_of_innocence": "Quest 20023",                                         // 无罪推定
        "whispers_in_the_wind": "Quest 20036",                                             // 愿风带走思念
        "long_distance_love": "Quest 20037",                                               // 触不可及的恋人
        "grateful_to_the_gods": "Quest 20038",                                             // 报答神明的方式
        "timaeus_alchemy_tutorial": "Quest 20039",                                         // 蒂玛乌斯的炼金指导
        "a_new_storm_is_brewing": "Quest 20040",                                           // 新的风暴尚未出现
        "adventure_takes_courage-v1.x": "Quest 20041",                                     // 冒险就要勇于前进！
        "stop_albert_stop": "Quest 20042",                                                 // 艾伯特先生，别再冲了——！
        "michelle_never_stops": "Quest 20043",                                             // 永不停歇的风与米歇尔小姐
        "ellin_the_wannabe_knight-v1.x-0": "Quest 20044",                                  // 艾琳，未来的骑士——
        "ellin_the_wannabe_knight-v1.x-1": "Quest 20050",                                  // 艾琳，未来的骑士——
        "ellin_the_wannabe_knight-v1.x-2": "Quest 20053",                                  // 艾琳，未来的骑士——
        "ellin_the_wannabe_knight-v1.x-3": "Quest 20065",                                  // 艾琳，未来的骑士——
        "ellin_the_wannabe_knight-v1.x-4": "Quest 20066",                                  // 艾琳，未来的骑士——
        "step_by_step": "Quest 20047",                                                     // 冒险就要步步为营
        "pigeon_duck_and_child": "Quest 20048",                                            // 鸽子、鸭子、小孩子
        "a_little_booze_doesnt_hurt": "Quest 20049",                                       // 蒙德酒客
        "guy_in_the_background": "Quest 20054",                                            // 无人注意的盖伊
        "nora_run": "Quest 20058",                                                         // 诺拉快跑！
        "the_more_treasures_the_merrier": "Quest 20059",                                   // 宝物…来者不拒！
        "things_a_father_can_do": "Quest 20060",                                           // 父亲能做的事
        "pigeons_go_awol": "Quest 20061",                                                  // 鸽子习惯一去不回
        "the_limitations_of_an_adventurer": "Quest 20062",                                 // 「冒险家」的能力极限
        "the_best_audience_in_all_of_mondstadt": "Quest 20063",                            // 全蒙德最好的听众
        "sorry_timmie": "Quest 20068",                                                     // 提米，对不起！
        "floral_fresh": "Quest 20069",                                                     // 趁鲜花气息逗留
        "fresh_flora-v1.x-0": "Quest 20070",                                               // 愿鲜花气息逗留
        "fresh_flora-v1.x-1": "Quest 20071",                                               // 愿鲜花气息逗留
        "fresh_flora-v1.x-2": "Quest 20072",                                               // 愿鲜花气息逗留
        "emergency_supplies": "Quest 20073",                                               // 应急补给
        "a_boys_letter": "Quest 20102",                                                    // 一个男孩的去信
        "poetry_exchange": "Quest 20103",                                                  // 诗歌交流
        "cleanup_at_dawn_ii": "Quest 20104",                                               // 酒庄大扫除之二
        "miracle_medicine-v1.x-0": "Quest 20511",                                          // 奇药庐中来
        "miracle_medicine-v1.x-1": "Quest 20512",                                          // 奇药庐中来
        "miracle_medicine-v1.x-2": "Quest 20513",                                          // 奇药庐中来
        "recuperating_from_a_severe_illness-v1.x-0": "Quest 20514",                        // 大病初愈
        "recuperating_from_a_severe_illness-v1.x-1": "Quest 20515",                        // 大病初愈
        "recuperating_from_a_severe_illness-v1.x-2": "Quest 20516",                        // 大病初愈
        "a_surprise_gift": "Quest 20517",                                                  // 惊喜大礼
        "a_commission_from_that_guy-v1.x-0": "Quest 20518",                                // 「那位先生」的委托
        "a_commission_from_that_guy-v1.x-1": "Quest 20519",                                // 「那位先生」的委托
        "only_halffrozen": "Quest 20520",                                                  // 中度冰寒
        "eat_it_while_its_hot": "Quest 20521",                                             // 趁热食用
        "tales_of_winter": "Quest 20600",                                                  // 来自冬天的故事
        "reliable_helper": "Quest 20700",                                                  // 说到做到！
        "a_returning_customer": "Quest 20701",                                             // 回头客
        "leaves_on_the_wind": "Quest 20703",                                               // 落叶归风
        "meteorites_and_adventure": "Quest 41125",                                         // 陨石与冒险
        "pirate_invasion_in_liyue_harbor-v1.x-0": "Quest 22000",                           // 璃月港，有海盗！
        "pirate_invasion_in_liyue_harbor-v1.x-1": "Quest 22001",                           // 璃月港，有海盗！
        "pirate_invasion_in_liyue_harbor-v1.x-2": "Quest 22002",                           // 璃月港，有海盗！
        "yanxiaos_dilemma": "Quest 22003",                                                 // 勿言勿笑
        "fishing_jiangxue": "Quest 22004",                                                 // 独钓江雪
        "the_lost_relic-v1.x-0": "Quest 22005",                                            // 「遗落」的文物
        "the_lost_relic-v1.x-1": "Quest 22006",                                            // 「遗落」的文物
        "the_lost_relic-v1.x-2": "Quest 22007",                                            // 「遗落」的文物
        "good_medicine_tastes_bitter": "Quest 22008",                                      // 良药苦口
        "a_little_raid": "Quest 22009",                                                    // 「夺宝」小行动
        "business_in_a_marsh-v1.x-0": "Quest 22100",                                       // 花洲有客栈
        "business_in_a_marsh-v1.x-1": "Quest 22101",                                       // 花洲有客栈
        "business_in_a_marsh-v1.x-2": "Quest 22102",                                       // 花洲有客栈
        "guest_from_afar-v1.x-0": "Quest 22103",                                           // 客从远方来
        "guest_from_afar-v1.x-1": "Quest 22104",                                           // 客从远方来
        "guest_from_afar-v1.x-2": "Quest 22105",                                           // 客从远方来
        "one_ship_two_ships_three_ships": "Quest 22106",                                   // 港口驶过几艘船，二四六七八
        "good_sign": "Quest 22107",                                                        // 好兆头
        "where_is_the_unseen_razor-v1.x-0": "Quest 22108",                                 // 试问，藏锋何处？
        "where_is_the_unseen_razor-v1.x-1": "Quest 22109",                                 // 试问，藏锋何处？
        "where_is_the_unseen_razor-v1.x-2": "Quest 22110",                                 // 试问，藏锋何处？
        "stairway_to_wangshu-v1.x-0": "Quest 22112",                                       // 望舒须筑阶
        "stairway_to_wangshu-v1.x-1": "Quest 22113",                                       // 望舒须筑阶
        "socalled_work": "Quest 22114",                                                    // 所谓「工作」
        "for_old_times_sake": "Quest 22115",                                               // 久久望故人
        "a_novel_idea": "Quest 22116",                                                     // 这本小说会很厉害！
        "visiting_a_friend_in_jueyun": "Quest 22117",                                      // 绝云访友
        "a_bottomless_appetite": "Quest 22200",                                            // 无底之胃
        "geo_travel_diary": "Quest 22300",                                                 // 岩游记
        "cliffhanger": "Quest 22301",                                                      // 且听下回分解
        "this_novel_is_amazing": "Quest 22302",                                            // 这本小说真厉害
        "wine_with_a_taste_of_freedom": "Quest 22303",                                     // 酒自有滋味
        "sailors_treasure-v1.x-0": "Quest 22304",                                          // 水手的秘宝
        "sailors_treasure-v1.x-1": "Quest 22306",                                          // 水手的秘宝
        "sailors_treasure-v1.x-2": "Quest 22307",                                          // 水手的秘宝
        "diamond_in_the_rough": "Quest 22305",                                             // 点石成…什么
        "growing_pains": "Quest 22500",                                                    // 成长的烦恼
        "the_essence_of_poetry": "Quest 22501",                                            // 诗言志辩
        "the_sparrow_studies_the_blade": "Quest 22701",                                    // 飞雀扰剑意
        // #endregion commission_quests:1.x

        // #region commission_quests:2.x 2.x 时期
        "is_this_novel_amazing": "Quest 22010",                                            // 这本小说…厉害吗？
        "prayer_in_progress": "Quest 22011",                                               // 众人祈祷中…
        "this_novel_seems_problematic": "Quest 22013",                                     // 这本小说…有问题？
        "the_gourmet_supremos_breakthrough_thinking": "Quest 22014",                       // 全能美食队·突破性思维
        "bantan_sango_case_file": "Quest 22015",                                           // 万端珊瑚事件簿
        "this_novel_seems_familiar": "Quest 22017",                                        // 这本小说…好像看过？
        "bantan_sango_case_file_the_right_identity": "Quest 22018",                        // 万端珊瑚事件簿·合适的身份
        "bantan_sango_case_file_caseclosing_time": "Quest 22019",                          // 万端珊瑚事件簿·结案时刻
        "bantan_sango_case_file_cleanup_work": "Quest 22020",                              // 万端珊瑚事件簿·收尾工作
        "the_gourmet_supremos_cookoff": "Quest 22021",                                     // 全能美食队·烹饪对决
        "the_gourmet_supremos_foodie_quiz": "Quest 22022",                                 // 全能美食队·美食小问答
        "the_taste_of_home-v2.0-0": "Quest 22023",                                         // 家乡之味
        "the_taste_of_home-v2.0-1": "Quest 22032",                                         // 家乡之味
        "the_taste_of_home-v2.0-2": "Quest 22033",                                         // 家乡之味
        "absolutely_unique_delicacy": "Quest 22025",                                       // 绝对独特的美食
        "the_gourmet_supremos_whered_the_ingredients_go": "Quest 22026",                   // 全能美食队·食材在哪呀？
        "o_archon_hear_me": "Quest 22027",                                                 // 神明啊，回应我吧！
        "o_shrine_show_your_power_once_again": "Quest 22028",                              // 神龛啊，再次显灵吧！
        "an_art_to_be_honed": "Quest 22029",                                               // 必须精进的武艺
        "the_gourmet_supremos_extreme_cookery": "Quest 22030",                             // 全能美食队·厨道的极意
        "ceaseless_training": "Quest 22031",                                               // 永不停歇的修炼
        "bantan_sango_case_file_the_search": "Quest 22034",                                // 万端珊瑚事件簿·搜索工作
        "bantan_sango_case_file_misdirection": "Quest 22035",                              // 万端珊瑚事件簿·迷惑行动
        "inazuma_sales_specialist": "Quest 22036",                                         // 稻妻销售员
        "postsale_service": "Quest 22037",                                                 // 售后服务
        "crash_course_on_inazuman_fashion-v2.0-0": "Quest 22039",                          // 稻妻时尚入门
        "crash_course_on_inazuman_fashion-v2.0-1": "Quest 22040",                          // 稻妻时尚入门
        "the_cats_trail": "Quest 22041",                                                   // 猫之迹
        "a_fishy_flavor": "Quest 22042",                                                   // 鱼之味
        "to_make_a_cat_carving": "Quest 22043",                                            // 雕猫之法
        "to_make_cat_ornaments": "Quest 22044",                                            // 饰猫之法
        "shadow_of_the_cat": "Quest 22045",                                                // 猫的留影
        "shrine_cleanup-v2.1-0": "Quest 22046",                                            // 神社大扫除
        "shrine_cleanup-v2.1-1": "Quest 22048",                                            // 神社大扫除
        "archery_demonstration": "Quest 22047",                                            // 箭术示范
        "playing_with_fire_works": "Quest 22049",                                          // 烟花试玩计划
        "owe_mora_pay_mora-v2.4-0": "Quest 20003",                                         // 应付尽付
        "owe_mora_pay_mora-v2.4-1": "Quest 20004",                                         // 应付尽付
        "adventurer_exam_battle_tactics": "Quest 20014",                                   // 冒险家测验·作战方式
        "adventurer_exam_the_art_of_adventure": "Quest 20020",                             // 冒险家测验·冒险诀窍
        "adventurer_exam_taking_flight-v2.4-0": "Quest 20021",                             // 冒险家测验·起飞方式
        "adventurer_exam_taking_flight-v2.4-1": "Quest 20067",                             // 冒险家测验·起飞方式
        "return_to_days_of_winter": "Quest 20029",                                         // 向冬日回归
        "anna_the_adventurer-v2.4-0": "Quest 20033",                                       // 冒险家，安娜！
        "anna_the_adventurer-v2.4-1": "Quest 20034",                                       // 冒险家，安娜！
        "anna_the_adventurer-v2.4-2": "Quest 20046",                                       // 冒险家，安娜！
        // "wines_of_mondstadt": "Quest 20051",                                               // 蒙德城的酒
        "anna_the_adventurer-v2.4-3": "Quest 20052",                                       // 冒险家，安娜！
        "ahoy_a_pirates_growth_for_ye": "Quest 21000",                                     // 哎呀！海盗想长大！
        "troubles_traveling_through_tributaries": "Quest 21026",                           // 随水而来的烦恼
        "the_little_pirate_goes_out_to_sea": "Quest 21027",                                // 小海盗，要出海！
        "the_littlest_journey_medicine_onhand": "Quest 21028",                             // 小小的远行·常备药
        "the_littlest_journey_nonemergency_food": "Quest 21029",                           // 小小的远行·非应急食物
        "the_littlest_journey_means_of_selfdefense": "Quest 21030",                        // 小小的远行·防身的方法？
        "uninvited_guests-v2.4": "Quest 21031",                                            // 不速之客
        // #endregion commission_quests:2.x

        // #region commission_quests:3.x 3.x 时期
        "1001_cups_of_coffee": "Quest 23000",                                              // 一千零一杯咖啡
        "gold_devouring_and_mora_gathering-v3.0-0": "Quest 23001",                         // 吞金和蓄财
        "gold_devouring_and_mora_gathering-v3.0-1": "Quest 23003",                         // 吞金和蓄财
        "gold_devouring_and_mora_gathering-v3.0-2": "Quest 23005",                         // 吞金和蓄财
        "attache_in_another_land": "Quest 23002",                                          // 御用在他乡
        "project_baby": "Quest 23004",                                                     // 宝贝计划
        "clean_and_healthy": "Quest 23006",                                                // 洁净与健康
        "concresoil-v3.0-0": "Quest 23007",                                                // 凝成泥土
        "concresoil-v3.0-1": "Quest 23008",                                                // 凝成泥土
        "the_other_applications_of_concresoil": "Quest 23009",                             // 凝成泥土的它用
        "eat_and_learn": "Quest 23010",                                                    // 食与学
        "equivalent_exchange_once_more-v3.0-0": "Quest 23011",                             // 等量再交换!
        "equivalent_exchange_once_more-v3.0-1": "Quest 23032",                             // 等量再交换！
        "meow_meow_meow_meow_meow": "Quest 23012",                                         // 喵…喵喵？喵！喵。
        "garcias_paean_key_items": "Quest 23013",                                          // 加尔恰的赞歌·关键物品
        "garcias_paean_substitutes": "Quest 23014",                                        // 加尔恰的赞歌·替代物
        "garcias_paean_by_bearings": "Quest 23015",                                        // 加尔恰的赞歌·轴承在上
        "garcias_paean_easy_peasy": "Quest 23016",                                         // 加尔恰的赞歌·举手之劳
        "garcias_paean_the_echo_of_someone": "Quest 23017",                                // 加尔恰的赞歌·某人的回响
        "doctors_orders": "Quest 23018",                                                   // 谨遵医嘱
        "problem_conversion": "Quest 23019",                                               // 问题的转化
        "problem_conversion_theory_reliability": "Quest 23020",                            // 问题的转化·理论强度
        "problem_conversion_loading_capacity": "Quest 23021",                              // 问题的转化·负载问题
        "problem_conversion_the_underpinning_factor": "Quest 23022",                       // 问题的转化·关键在何？
        "the_flowers_that_wont_grow": "Quest 23023",                                       // 生不出的花
        "when_flowers_bloom": "Quest 23024",                                               // 花开之时
        "to_measure_the_world": "Quest 23025",                                             // 衡量世界之人！
        "akademiya_qa": "Quest 23026",                                                     // 教令院，小问题
        "the_great_tree": "Quest 23027",                                                   // 大树
        "the_great_tree_rooted_state": "Quest 23028",                                      // 大树·扎根态
        "the_great_tree_state_of_growth": "Quest 23029",                                   // 大树·生长态
        "the_great_tree_statistical_state": "Quest 23030",                                 // 大树·统计态
        "supreme_hookshot": "Quest 23031",                                                 // 鱼钩上的绝景？
        "king_of_invokations": "Quest 23033",                                              // 《召唤王》
        "the_hooks_unexpected_adventure": "Quest 23036",                                   // 鱼钩的奇异时光？
        "good_medicine_is_hard_to_come_by": "Quest 23037",                                 // 良药难求
        "good_medicine_is_difficult_to_make": "Quest 23038",                               // 良药难成
        "run_hilmi_run": "Quest 23039",                                                    // 跑，希尔米，跑
        "warehousing_business": "Quest 23040",                                             // 仓储事务
        "desert_bloom": "Quest 23041",                                                     // 沙中花
        "blooming_sands_lasting_scent": "Quest 23042",                                     // 沙上花·余香
        "price_comparison": "Quest 23043",                                                 // 货比两价
        "where_is_the_unseen_razor-v3.3-0": "Quest 21033",                                 // 试问，藏锋何处？
        "where_is_the_unseen_razor-v3.3-1": "Quest 21034",                                 // 试问，藏锋何处？
        "the_day_the_sword_departs-v3.3-0": "Quest 21035",                                 // 剑去之日
        "the_day_the_sword_departs-v3.3-1": "Quest 21036",                                 // 剑去之日
        "the_day_the_sword_departs-v3.3": "Quest 21037",                                   // 剑去之日
        "the_day_the_sword_departs-v3.3-2": "Quest 21038",                                 // 剑去之日
        // #endregion commission_quests:3.x

        // #region commission_quests:4.x 4.x 时期
        "tales_from_the_court-v4.0-0": "Quest 24000",                                      // 枫丹廷，二三事
        "tales_from_the_court-v4.0-1": "Quest 24001",                                      // 枫丹廷，二三事
        "tales_from_the_court-v4.0-2": "Quest 24002",                                      // 枫丹廷，二三事
        "their_childhood": "Quest 24003",                                                  // 他们的童年
        "their_childhood_time_waits_for_no_one": "Quest 24004",                            // 他们的童年·时光不等人
        "their_childhood_city_caper": "Quest 24005",                                       // 他们的童年·游城记
        "their_childhood_good_times": "Quest 24006",                                       // 他们的童年·好时光
        "their_childhood_a_certain_passage": "Quest 24007",                                // 他们的童年·某一篇章
        "down_time": "Quest 24008",                                                        // 放松时间
        "aesthetic_critique_principles_of_aesthetics": "Quest 24009",                      // 审美力批判·美学原理批判
        "aesthetic_critique_practice_of_aesthetics": "Quest 24010",                        // 审美力批判·实践创作批判
        "what_is_the_meaning_of_work": "Quest 24011",                                      // 工作的意义是…？
        "get_a_drink_at_least": "Quest 24012",                                             // 总得喝一杯
        "alright_iaune_alright": "Quest 24013",                                            // 好吧，艾尤恩
        "at_least_the_fish_know": "Quest 24014",                                           // 至少鱼知道
        "aesthetic_critique_selfcritique": "Quest 24015",                                  // 审美力批判·自我批判
        "days_beneath_the_waves-v4.0-0": "Quest 24017",                                    // 水底的日子
        "days_beneath_the_waves-v4.0-1": "Quest 24020",                                    // 水底的日子
        "other_duties": "Quest 24018",                                                     // 另有他职
        "what_is_the_meaning_of_life": "Quest 24019",                                      // 生活的意义是…？
        "science_of_data_management": "Quest 24016",                                       // 资料整理学
        "traces_of_back_pain": "Quest 24021",                                              // 腰痛的痕迹
        "refreshing_fonta_a_font_of_refreshment": "Quest 24022",                           // 清爽枫达，畅饮世界！
        "time_to_drink": "Quest 24023",                                                    // 饮品时间
        // #endregion commission_quests:4.x

        // #region commission_quests:5.x 5.x 时期
        "an_official_mission": "Quest 25018",                                              // 一场公差
        "daydream_club_thermal_hypnosis": "Quest 25019",                                   // 空想俱乐部·热能催眠
        "tending_to_a_tepetlisaurus": "Quest 25020",                                       // 洗理嵴锋
        "tending_to_a_tepetlisaurus_in_need_of_a_trim": "Quest 25021",                     // 洗理嵴锋·修锋
        "tending_to_a_tepetlisaurus_in_search_of_a_recipe": "Quest 25022",                 // 洗理嵴锋·新奇食物
        "steaming_hot_swim": "Quest 25025",                                                // 热乎乎的鳍游
        "how_to_make_friends": "Quest 25026",                                              // 交友之法
        "prophets_of_pop-v5.0-0": "Quest 25027",                                           // 流行音乐，谁先知？
        "prophets_of_pop-v5.0-1": "Quest 25028",                                           // 流行音乐，谁先知？
        "saurian_versus_mountain-v5.0-0": "Quest 25029",                                   // 龙与山
        "saurian_versus_mountain-v5.0-1": "Quest 25033",                                   // 龙与山
        "saurian_versus_mountain-v5.0-2": "Quest 25034",                                   // 龙与山
        "grow_up_quickly_littlun-v5.0-0": "Quest 25030",                                   // 小小人儿，快长大
        "grow_up_quickly_littlun-v5.0-1": "Quest 25031",                                   // 小小人儿，快长大…？
        "sharpshooter_on_hand": "Quest 25032",                                             // 妙影在手
        "hey_your_letter": "Quest 25035",                                                  // 嘿！你的信！
        "hmm_natlan": "Quest 25036",                                                       // 咦？纳塔？
        // #endregion commission_quests:5.x
    },
};

export default data;
