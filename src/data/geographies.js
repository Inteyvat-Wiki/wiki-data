/** @type {import('./data').GeographyDirectory} */
const data = {
    // 观景点只维护收录名单。目录按源顺序维护，分区注释仅便于查阅；展示顺序在导出时反转。
    "viewpoint": [
        // #region viewpoint:mondstadt
        "the_city_of_wind",                                             // 风之城
        "the_marsh_of_celestial_guardians",                             // 守护神像的湖泽
        "windswept_wilderness",                                         // 风洗的原野
        "land_of_clear_springs",                                        // 清泉静流之地
        "manor_of_daybreak",                                            // 曙光初照的庄园
        "favonius_cathedral",                                           // 西风大教堂
        "knights_of_favonius_library",                                  // 西风骑士团·图书馆
        "ancient_thousand_winds_temple",                                // 悠古的千风神殿
        "forgotten_sword_cemetery",                                     // 未名的剑冢
        "abandoned_capital_of_howling_winds",                           // 风啸的古代废都
        // #endregion viewpoint:mondstadt

        // #region viewpoint:liyue
        "where_merchants_flock_and_all_ships_dock",                     // 千船万商云集之地
        "feiyun_slope",                                                 // 绯云坡
        "chihu_rock",                                                   // 吃虎岩
        "yujing_terrace",                                               // 玉京台
        "vigilant_guardians_vantage_point",                             // 远眺高车之所
        "marsh_of_rustling_reeds",                                      // 水泽荻原
        "ruins_of_guili",                                               // 归离城墟
        "a_home_in_the_hills",                                          // 轻策山间
        "where_mountains_peak_beyond_the_clouds",                       // 千峰绝云之间
        "moonlit_tree",                                                 // 沐浴月光之树
        "mistveiled_stone_forest",                                      // 雾海中的石林
        "weeping_garden",                                               // 盈泪的故园
        "a_drop_in_the_ocean",                                          // 瀚海孤云
        "beyond_the_chasm",                                             // 层岩巨渊外
        "dunyu_ruins",                                                  // 遁玉古陵
        "qingxus_forsaken_tower",                                       // 青墟孤楼
        "nine_pillars_of_peace",                                        // 靖世九柱
        "view_from_the_chasms_surface",                                 // 层岩巨渊地面景观
        "mouth_of_the_great_mine",                                      // 矿坑巨口
        "the_ancient_battlefield_of_fuao_vale",                         // 伏鳌谷古战场
        "the_underground_mines",                                        // 地下矿区
        "the_blocked_path",                                             // 被阻塞的矿道
        "underground_waterway",                                         // 地下水泽
        "crystal_fragment",                                             // 晶石碎片
        "the_inverted_city",                                            // 颠倒古城
        "the_great_mushrooms_place",                                    // 大蘑菇之地
        "the_court_of_pillars",                                         // 巨柱岩宫
        "jade_court_in_chenyu",                                         // 沉珑的瑶庭
        "jade_elegy_of_bishui",                                         // 碧水的玉玦歌
        "the_clouds_cascade_around_the_wharf",                          // 云瀑万寻遗珑埠
        "valley_of_vibrant_butterflies",                                // 彩蝶翩绵之谷
        "adeptuss_realm_of_repose",                                     // 洞天伏仙
        "herbhousing_hall",                                             // 药笼的枢庭
        "clarion_echo",                                                 // 泓浄的余音
        "past_glories_of_wangshan",                                     // 王山遗威
        "guhua_swordwashing_pool",                                      // 古华洗刃池
        "clear_skies_over_xuanlian",                                    // 悬练垂晴
        "desolate_foothill_shrines",                                    // 荒祠枕山麓
        "trails_of_laixin",                                             // 来歆的痕影
        "chiwang_peak",                                                 // 赤望高丘
        "ancient_pact",                                                 // 昔古的宿诺
        "the_blossoming_warmth_of_qiaoying_sunlight",                   // 翘英日暖絮花轻
        "bishuis_twilight_luster",                                      // 碧水沉暮辉
        // #endregion viewpoint:liyue

        // #region viewpoint:inazuma
        "ritou_narukami_island",                                        // 鸣神·离岛
        "tenryou_inazuma_city",                                         // 稻妻城·天领
        "suburbs_inazuma_city",                                         // 稻妻城·城郊
        "the_sacred_forest_in_the_moonlight",                           // 月光下的神林
        "grand_narukami_shrine_mt_yougou",                              // 影向山·鸣神大社
        "tatara_islands_vantage_point",                                 // 远眺踏鞴之岛
        "front_line_kannazuka",                                         // 神无冢·阵前
        "tidal_flat_amidst_the_flames_of_war",                          // 战火中的滩涂
        "rift_valley_yashiori_island",                                  // 八酝岛·裂谷
        "overlooking_serpent_head",                                     // 高眺之蛇首
        "the_silent_fishing_village",                                   // 寂静的渔村
        "the_stranded_flagship",                                        // 搁浅的旗舰
        "where_the_provisional_head_priestess_lives",                   // 代宫司寝子大人的居所
        "where_swirling_storm_clouds_gather",                           // 雷云旋聚之处
        "the_pearlescent_palace",                                       // 珠光弥布的宫阙
        "village_of_the_people_of_the_deep",                            // 海渊民的村落
        "the_moonbathed_deep",                                          // 月浴之渊
        "tsurumi_island",                                               // 鹤观
        // #endregion viewpoint:inazuma

        // #region viewpoint:sumeru
        "the_city_where_all_wisdom_resides",                            // 一切智慧具足之城
        "the_city_above_the_forest",                                    // 林上的化城
        "the_village_by_the_river",                                     // 临河的村庄
        "the_harbor_betwixt_the_two_trees",                             // 双树控扼的港湾
        "memory_of_alcazarzaray",                                       // 卡萨扎莱宫的回忆
        "the_garden_of_deep_thought",                                   // 沉思的花园
        "the_frontier_beneath_the_high_wall",                           // 高墙下的边驿
        "the_colossus_watching_devantaka",                              // 遥望降魔的巨人
        "varunastra",                                                   // 法留纳法宝
        "the_rains_end",                                                // 雨的尽头
        "the_land_of_mawtiyima",                                        // 无郁夷摩之地
        "aranagas_little_garden",                                       // 兰纳迦的小小园圃
        "the_world_of_the_aranara",                                     // 兰那罗的世界
        "nursery_of_lost_dreams",                                       // 失梦的苗圃
        "the_littlest_dream",                                           // 小小的梦
        "the_gardens_new_sprouts",                                      // 苗圃的新芽
        "the_barren_land_where_sand_dances",                            // 飞沙起舞的不毛地
        "towers_of_betrayal",                                           // 「背弃之塔」
        "refugee_shelters",                                             // 遗民聚居之所
        "thamud_oasis",                                                 // 赛莫德绿洲
        "the_mausoleum_of_king_deshret",                                // 赤王陵
        "the_thousands_of_entombed_chambers",                           // 深埋地下的千间宫室
        "khajnisut",                                                    // 圣显厅
        "the_bottomless_hall",                                          // 无底的大厅
        "aarus_shut",                                                   // 阿如的倒影
        "the_giant_of_the_winderoded_valley",                           // 风蚀谷地中的巨人
        "lifeless_dar_alshifa",                                         // 并无活力的活力之家
        "verdant_fields_vantage_point",                                 // 远眺葱茏之野
        "mt_damavand_where_sandstorms_never_cease",                     // 沙暴不息的达马山
        "the_moonblue_canals",                                          // 「月蓝运河」
        "the_tanit_encampment",                                         // 塔尼特部族宿营地
        "the_palace_abandoned_by_the_gods",                             // 被神遗弃的殿阁
        "the_temple_of_buried_dominion",                                // 威权尽葬之殿
        "wenut_tunnels",                                                // 沙虫隧道
        "the_lost_hermitage",                                           // 失落的隐居行宫
        "the_forgotten_river_valley",                                   // 被遗忘的河谷
        "the_gap_of_the_hidden_ruins",                                  // 藏匿遗迹的裂口
        "the_court_of_dried_springs",                                   // 醴泉干涸之殿
        "the_court_of_withered_life",                                   // 生命枯焦之殿
        "where_a_titans_shins_were_broken",                             // 巨人折胫之处
        "safhe_shatranj",                                               // 「神的棋盘」
        "liloupars_gaol",                                               // 利露帕尔的监牢
        "remnants_of_the_ancient_orchard",                              // 旧日园圃的残迹
        "adhoc_headquarters_of_the_fatui_expeditionary_force",          // 愚人众远征队的临时总部
        "the_paradise_of_eternal_peace",                                // 永恒宁静的乐园
        "caveengulfed_palace",                                          // 岩穴吞没的秘殿
        "elder_pine_atop_the_wastes",                                   // 荒原顶上的古松
        "forge_of_the_abandoned_foundry",                               // 废弃工坊的熔炉
        "gate_of_everlasting_mourning",                                 // 永世叹息之门
        "valley_of_the_unsullied",                                      // 不再受垢的渊谷
        "amritanourished_nest",                                         // 甘露滋养的归巢
        "harvisptokhm",                                                 // 万千子种的母树
        "sourcewater_nation",                                           // 源水之国
        // #endregion viewpoint:sumeru

        // #region viewpoint:fontaine
        "scenery_within_elynas_depths",                                 // 厄里那斯深处的风景
        "scenery_within_elynas_deepest_depths",                         // 厄里那斯最深处的风景
        "oratrice_mecanique_danalyse_cardinale",                        // 「谕示裁定枢机」
        "foamy_home",                                                   // 海沫之乡
        "ancient_conch_melody_of_yore",                                 // 旧日古螺的乐章
        "where_dark_tides_echo",                                        // 暗潮回响之所
        "sunken_glory",                                                 // 水下的光荣
        "court_of_dew_and_springs",                                     // 白露与泉景之廷
        "land_of_corroded_shadows_and_tainted_currents",                // 蚀影与浊流之地
        "seaworn_cavern",                                               // 海噬之穴
        "narzissenkreuz_kingdom",                                       // 「水仙十字王国」
        "erinnyes_whirling_dance",                                      // 伊黎耶的旋舞
        "memories_of_mont_esus",                                        // 「芒索斯山麓的回忆」
        "view_from_mont_automnequi",                                    // 「于秋分山远眺」
        "fontaine_hot_springs",                                         // 「枫丹热泉」
        "morning_in_the_beryl_mountains_clear_weather",                 // 「苍晶山地的晴朗清晨」
        "the_seaside_village",                                          // 「边村风景」
        "graveyard_of_ships",                                           // 船之墓
        "the_remnants_of_brilliant_wisdom",                             // 璀璨才智的留遗
        "the_wreck_of_shattered_dreams",                                // 破碎梦想的余迹
        "a_sea_of_exile",                                               // 流逐之海
        "the_copper_keep",                                              // 铸铜的要塞
        "scattered_references",                                         // 零余的参照
        "erinnyess_watery_weeping_willow",                              // 伊黎耶的水色垂柳
        "the_drunkards_ship",                                           // 载醉之舟
        "a_distant_harbor",                                             // 远港
        "tower_of_gestalt",                                             // 格式塔
        "the_worlds_amniotic_fluid",                                    // 世界的胎水
        "the_lovely_legends_of_petrichor",                              // 佩特莉可的美丽传说
        "stage_of_faded_gold",                                          // 黄金褪色的舞台
        "secret_locale_of_the_ancient_order",                           // 古老教团的奥秘之所
        "slumbering_eternal_city",                                      // 沉睡的永恒之城
        "where_only_the_bell_tolls",                                    // 惟余钟声之处
        "gradus_ad_capitolium",                                         // 通往卡皮托林之阶
        "domus_requiem",                                                // 安息的殿堂
        "harmonys_shadow",                                              // 谐律的投影
        "the_end_of_an_ancient_dream",                                  // 旧日梦想的终点
        // #endregion viewpoint:fontaine

        // #region viewpoint:natlan
        "land_of_many_echoes",                                          // 回声作响之地
        "canopy_of_the_clifftops",                                      // 崖壁空悬的聚落
        "home_of_hot_springs_and_flowing_waters",                       // 流水与温泉之乡
        "arena_of_glory_and_triumph",                                   // 追逐胜利与荣耀的战场
        "pins_of_rock_entwined_with_golden_runes",                      // 金文萦绕的岩钉
        "stone_chamber_of_shifting_crystal_pillars",                    // 晶柱迁动的石室
        "plane_of_pure_desolation",                                     // 渺无人迹的净土
        "temple_of_ancient_forebears",                                  // 远古先民的庙宇
        "mother_tree_of_fruitful_plenty",                               // 硕果累累的母树
        "where_the_painted_realm_unfolds",                              // 画境开辟之所
        "venture_to_a_secret_isle",                                     // 跋涉而至的秘屿
        "mural_of_sworn_pledges",                                       // 立誓的壁画
        "trial_grounds_of_restive_nightsouls",                          // 夜魂游荡的试炼场
        "among_the_painted_peaks",                                      // 在彩绘群山之中
        "cavern_of_tranquil_light",                                     // 谧光的洞窟
        "bloodlines_control_hub",                                       // 属血气者的统律中枢
        "collapse_of_the_white_tower",                                  // 白色巨塔的倒塌
        "the_unfinished_ashen_city",                                    // 未完工的灰烬之城
        "the_foothills_where_the_nightwind_and_riddles_grow",           // 迷烟与谜语生长的山麓
        "great_nightspirit_graffiti",                                   // 灵谜的大涂鸦
        "ceremonial_site_lost_in_nights_dim_light",                     // 迷途夜色的祭祀所
        "lost_ceremonial_site",                                         // 失落祭祀所
        "before_the_tezcatepetonco_range",                              // 在镜璧之山前
        "satellite_floating_amongst_the_clouds",                        // 飘浮在云间的卫星
        "the_story_recorded",                                           // 被记述的故事
        "old_core_of_chuulel",                                          // 旧日的统律之心
        "where_feathers_are_intertwined_like_flowers",                  // 翎羽如花相结之处
        "sacred_mountain_of_the_undying_flame",                         // 永蕴常火的圣山
        "a_bountiful_land_of_farming_and_fecundity",                    // 丰藏与耕种的沃野
        "floating_rock_skyfire_circlet",                                // 天火浮岩之冠
        "oncesealed_ancient_city",                                      // 曾受封绝的古城
        "fiery_flowing_sea_of_sentience",                               // 识海的流炎地
        "condensed_altar",                                              // 聚缩的祭炼台
        "court_of_the_dragons",                                         // 众龙的审判所
        "a_hollow_in_the_heart",                                        // 心中的孔窍
        "pleasant_street",                                              // 惬意之街
        "scroll_on_the_shore",                                          // 海崖上的绘卷
        "summer_bay_by_the_sea",                                        // 洋流拂过的夏湾
        "a_night_of_uninhibited_dance",                                 // 狂舞之乐夜
        "a_hilly_hideyhole_for_nectar",                                 // 蜜酎秘醅山馆
        "the_town_in_the_rock",                                         // 地岩中的集镇
        "cavern_of_stone_and_prickly_pears",                            // 岩石与刺梨的洞穴
        // #endregion viewpoint:natlan

        // #region viewpoint:nod-krai
        "echoes_of_the_far_north",                                      // 终北的遗响
        "pilgrimage_to_the_moon",                                       // 觐月的旅路
        "moonbathed_courtyard",                                         // 月下的庭院
        "lies_of_the_faithless",                                        // 无信者的谎言
        "silent_shallows",                                              // 寂静的浅滩
        "clinky_clanky_craftshop",                                      // 叮铃哐啷的工坊
        "border_town",                                                  // 边地小镇
        "fortress_of_steel",                                            // 钢铸的城塞
        "new_worlds_prelude",                                           // 新世界的先声
        "secret_research",                                              // 秘密的研究
        "neonate_aberration",                                           // 新诞的舛讹
        "iron_whales_dream",                                            // 铁鲸之梦
        "light_of_oaths_sworn",                                         // 矢誓的灯火
        "beacon_in_the_long_night",                                     // 守望长夜的明灯
        "elysiums_final_treasure",                                      // 乐园最后的宝藏
        "dawn_over_the_dark_chasm",                                     // 夜壑的黎明
        "bunker_no_0",                                                  // 零号避难所
        "palaces_of_times_bygone",                                      // 遗世的仙庭
        "tower_piercing_into_the_sky",                                  // 刺向苍穹的塔
        "nightmare_omen",                                               // 噩梦的预兆
        "hall_of_resounding_valor",                                     // 战歌回荡的厅堂
        "wonderland_in_the_rabbit_hole",                                // 兔子洞里的仙境

        // 霜月场景（源图鉴仍归挪德卡莱）
        "silent_barrens",                                               // 静默荒原
        "a_gaze_toward_the_stars",                                      // 凝望群星之眼
        "sanctuary_of_life",                                            // 生灵的休养地
        "spine_of_the_skyship",                                         // 天艏的脊骨
        "a_gaze_upon_the_world",                                        // 投向世界的一眸
        "sea_of_broken_skies",                                          // 天幕破碎之海
        "the_dark_fortress",                                            // 漆黑要塞
        "moonheart_gap",                                                // 月心的罅隙
        "heart_of_the_moon",                                            // 月亮的心
        "the_iridescent_lake",                                          // 绚彩的湖泊
        "land_of_raging_storms",                                        // 风暴肆虐之地
        "the_boatmans_songhouse",                                       // 船工的颂屋
        "shelter_of_the_blackbody",                                     // 黑体的收容所
        "the_fallen_moongazer",                                         // 坠落的望月者
        "silent_stone_circle",                                          // 无言的寂石阵
        "the_next_journey",                                             // 「下一次启程」
        "the_concealing_veil",                                          // 遮蔽之笼
        // #endregion viewpoint:nod-krai

        // #region viewpoint:snezhnaya
        "borderlands_town",                                             // 连接边地的小镇
        "snowentombed_crownlands",                                      // 雪葬王冕之地
        "central_railway_hub",                                          // 铁路汇集的中枢
        "glacial_palace_of_the_polestar",                               // 极星的冰雪之宫
        "everburning_hearth_core",                                      // 永恒燃烧的炉心
        "citadel_of_fools",                                             // 愚人们的卫城
        "where_dancers_and_singers_weave_their_dreams",                 // 舞者与歌者织梦之地
        "prime_ice_excavation_site",                                    // 臻冰发掘所
        "a_lonely_mansion_against_the_whiteout",                        // 风雪山中之馆
        "faes_hidden_settlement",                                       // 小妖精们的聚落
        "fiery_plumage_valley",                                         // 叶如火羽的山谷
        "where_warriors_sing_the_sea_shanties",                         // 唱响渔歌的勇士乡
        "cavern_of_melodic_tides",                                      // 潮汐如歌的洞窟
        "where_the_first_dawn_breaks",                                  // 曙光重新升起之处
        "where_frost_entombs_all_sorrows",                              // 将悲哀冰封之处
        "where_slope_meets_captured_lightning",                         // 远雷如冰凝结的山麓
        "where_kristall_roots_run_deep",                                // 晶石如林生长之地
        "chasm_ascent_junction",                                        // 峡间升降的枢纽
        "a_city_forged_of_towering_kristall",                           // 耸立晶石所铸的城市
        "where_ice_picks_clink",                                        // 冰镐叮当作响之处
        "sanctum_once_lit_by_the_kristall_tree",                        // 晶树一度映照的净土
        "an_emerald_amid_the_pale_snowland",                            // 苍白雪原上的碧玉
        "the_harbor_that_never_freezes",                                // 永不冻结之港
        "a_peak_thrust_skyward_like_a_wing",                            // 如翼挥向天空之峰
        "city_of_the_ancient_kristallblight",                           // 古老晶灾之城
        "hollow_of_scaled_kristall",                                    // 晶如鳞石的空窟
        "palace_of_deathly_reflections",                                // 镜映死相之宫
        // #endregion viewpoint:snezhnaya

        // #region viewpoint:temple_of_space
        "amidst_the_inktinged_mist",                                    // 墨染轻岚间
        "hall_of_a_thousand_pillars",                                   // 千柱之殿
        "pavilion_of_scorching_sands_and_blazing_sun",                  // 炽沙与骄阳的高阁
        "the_moving_finger_writes",                                     // 指动字成
        "of_vastness_and_the_infinitesimal",                            // 五百由旬一极微
        // #endregion viewpoint:temple_of_space
    ],
    "dungeon": [
        // #region dungeon:others
        "spiral_abyss",                                                 // 深境螺旋
        "fantasia_tome",                                                // 「幻剧之书」
        "stygian_onslaught",                                            // 「幽境危战」
        // #endregion dungeon:others

        // #region dungeon:mondstadt
        "temple_of_the_wolf",                                           // 北风之狼的庙宇
        "temple_of_the_falcon",                                         // 西风之鹰的庙宇
        "temple_of_the_lion",                                           // 南风之狮的庙宇
        "confront_stormterror",                                         // 深入风龙废墟
        "eagles_gate",                                                  // 鹰之门
        "valley_of_remembrance",                                        // 铭记之谷
        "forsaken_rift",                                                // 忘却之峡
        "midsummer_courtyard",                                          // 仲夏庭园
        "cecilia_garden",                                               // 塞西莉亚苗圃
        "peak_of_vindagnyr",                                            // 芬德尼尔之顶
        "unresolved_chess_game",                                        // 待解「弈局」
        // #endregion dungeon:mondstadt

        // #region dungeon:liyue
        "hidden_palace_of_guizang_formula",                             // 华清归藏密宫
        "taishan_mansion",                                              // 太山府
        "domain_of_forsaken_ruins",                                     // 墟散人离之处
        "hidden_palace_of_lianshan_formula",                            // 震雷连山密宫
        "domain_of_guyun",                                              // 孤云凌霄之处
        "clear_pool_and_mountain_cavern",                               // 华池岩岫
        "domain_of_the_wayward_path",                                   // 曲径通幽之处
        "enter_the_golden_house",                                       // 进入「黄金屋」
        "beneath_the_dragonqueller",                                    // 「伏龙树」之底
        "ridge_watch",                                                  // 山脊守望
        "the_lost_valley",                                              // 岩中幽谷
        // #endregion dungeon:liyue

        // #region dungeon:inazuma
        "shakkei_pavilion",                                             // 借景之馆
        "violet_court",                                                 // 菫色之庭
        "empty_boat_of_a_thousand_gates",                               // 千门虚舟
        "palace_in_a_pool",                                             // 池中宅邸
        "formation_estate",                                             // 阵代屋敷
        "momijidyed_court",                                             // 椛染之庭
        "court_of_flowing_sand",                                        // 砂流之庭
        "narukami_island_tenshukaku",                                   // 鸣神岛·天守
        "moshiri_kara",                                                 // 茂知之壳
        "slumbering_court",                                             // 沉眠之庭
        "end_of_the_oneiric_euthymia",                                  // 梦想乐土之殁
        // #endregion dungeon:inazuma

        // #region dungeon:sumeru
        "steeple_of_ignorance",                                         // 昏识塔
        "spire_of_solitary_enlightenment",                              // 缘觉塔
        "tower_of_abject_pride",                                        // 有顶塔
        "the_dark_valley",                                              // 河谷的黯道
        "fragment_of_childhood_dreams",                                 // 童梦的切片
        "under_the_umbrellas_shade",                                    // 伞盖的荫蔽
        "the_coordinates_of_sun_and_rain",                              // 晴雨的经纬
        "altar_of_mirages",                                             // 蜃景祭场
        "red_desert_threshold",                                         // 赤沙之槛
        "garden_of_endless_pillars",                                    // 千柱的花园
        "city_of_the_deceased",                                         // 「亡者之城」
        "fane_of_panjvahe",                                             // 五绿洲之殿堂
        "joururi_workshop",                                             // 净琉璃工坊
        "city_of_gold",                                                 // 赤金的城墟
        "molten_iron_fortress",                                         // 熔铁的孤塞
        "purification_spring",                                          // 净罪之井
        "somalata_inland_sea",                                          // 地中的香海
        "the_realm_of_beginnings",                                      // 肇始之乡
        // #endregion dungeon:sumeru

        // #region dungeon:fontaine
        "echoes_of_the_deep_tides",                                     // 深潮的余响
        "pale_forgotten_glory",                                         // 苍白的遗荣
        "denouement_of_sin",                                            // 罪祸的终末
        "shadow_of_another_world",                                      // 异界余影
        "waterfall_wen",                                                // 临瀑之城
        "faded_theater",                                                // 褪色的剧场
        // #endregion dungeon:fontaine
        "scattered_ruins",                                              // 零落丘墟

        // #region dungeon:natlan
        "blazing_ruins",                                                // 蕴火的幽墟
        "ancient_watchtower",                                           // 深古瞭望所
        "sanctum_of_rainbow_spirits",                                   // 虹灵的净土
        "derelict_masonry_dock",                                        // 荒废砌造坞
        "stone_stele_records",                                          // 碑碣的记录
        // #endregion dungeon:natlan

        // #region dungeon:nod-krai
        "lightless_capital",                                            // 无光的深都
        "frostladen_machinery",                                         // 霜凝的机枢
        "lost_mooncourt",                                               // 失落的月庭
        "moonchilds_treasures",                                         // 月童的库藏
        "false_moon_institute",                                         // 赝月的研究所
        // #endregion dungeon:nod-krai

        // #region dungeon:snezhnaya
        "inverted_glacier",                                             // 逆悬的冰河
        "relics_of_the_fallen_grace",                                   // 荒坠的圣迹
        "scars_of_cursed_obsession",                                    // 妄念的创痕
        // #endregion dungeon:snezhnaya
    ],
    // 大地区使用 regionintros 的英文文件名，按活动版本排序，此目录只决定是否导出。
    "region_intro": [
        "enkanomiya",                                                                  // 2.4 渊下宫
        "the_chasm",                                                                   // 2.6 层岩巨渊
        "dharma_forest",                                                               // 3.0 诸法丛林
        "searing_dreams_in_the_sea_of_sand",                                           // 3.1 沙海热梦
        "desert_of_hadramaveth",                                                       // 3.4 千壑沙地
        "girdle_of_the_sands",                                                         // 3.6 苍漠囿土
        "the_terrestrial_sea_origin_of_all_waters",                                    // 4.0 地上之海，万水源流
        "variation_on_debris_and_metal",                                               // 4.1 残垣与铁壁的变奏
        "about_lakelight_and_foggy_forests_the_terrestrial_sea_and_fathomless_tower",  // 4.2 关于湖光与幽林，地海与深塔
        "lithic_oath_in_chenyu",                                                       // 4.4 万壑千岩沉玉间
        "the_undersea_capital_the_lost_homeland",                                      // 4.6 海底的王都，失落的故土
        "land_of_vibrant_stone_and_flaming_springs",                                   // 5.0 彩石与焰泉之国
        // "land_of_vibrant_stone_and_flaming_springs_5_1",                               // 5.1 彩石与焰泉之国（与 5.0 重复，不导出）
        "facing_the_windborne_cliff_and_city_of_flowing_ash",                          // 5.2 朝向领风之崖与流灰之都
        "the_sacred_mountain_and_sanctified_land",                                     // 5.5 圣山所在是安饶之陆
        "an_easybreezy_natlan_in_an_easybreezy_summer",                                // 5.8 悠悠纳塔，悠悠夏天！
        "the_isle_of_cold_moonlight",                                                  // 6.0 冷月逸照的乐屿
        "the_lament_of_the_cliffshadowed_hollow",                                      // 6.3 荒崖与墟壑的诗篇
        "the_stilled_interstice_of_a_thousand_winds",                                  // 6.5 千风凝滞之隙
        "when_we_look_up_at_the_moon",                                                 // 6.7 当我们抬头望月亮
        "the_godforsaken_frostlands",                                                  // 7.0 无神怜爱的冻土
        "where_kristall_roots_run_deep",                                               // 7.2 晶石如林生长之地
    ],
};

export default data;
