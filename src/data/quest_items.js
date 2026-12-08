/** @type {import('./data').QuestItemDirectory} */
// 目录大致按时期维护；导出列表按时期倒序，同期沿用此处顺序。
// 嵌套组仍决定合并页面与封面，组内顺序不要随列表重排。
const data = {
    // #region quest_items:1.x 1.x 时期
    "dvalin_tear": {
        "crimson_crystal": "QuestItem 100135",                                                     // 赤色的结晶
        "teardrop_crystal-v1.x-0": "QuestItem 100158",                                             // 泪滴结晶
        "teardrop_crystal-v1.x-1": "QuestItem 100159",                                             // 泪滴结晶
        "teardrop_crystal-v1.x-2": "QuestItem 100160",                                             // 泪滴结晶
        "clear_dvalin_tear": "QuestItem 100164",                                                   // 清澈的风龙泪滴
    },
    "hidden_key": "QuestItem 100175",                                                              // 秘藏的钥匙
    "holy_lyre_der_himmel-group": {
        "partially_repaired_holy_lyre_der_himmel": "QuestItem 100162",                             // 略微修复的天空之琴
        "completely_repaired_holy_lyre_der_himmel": "QuestItem 100163",                            // 完全修复的天空之琴
        "damaged_holy_lyre_der_himmel": "QuestItem 100165",                                        // 被毁坏的天空之琴
        "holy_lyre_der_himmel": "QuestItem 100161",                                                // 天空之琴
    },
    "tainted_blood": "QuestItem 100584",                                                           // 深邃之血
    "special_almond_tofu-v1.x-0": "QuestItem 100428",                                              // 特制杏仁豆腐
    "noctilucous_jade_sample": {
        "noctilucous_jade_sample-v1.x-0": "QuestItem 100515",                                      // 夜泊石样品
        "noctilucous_jade_sample-v1.x-1": "QuestItem 100520",                                      // 夜泊石样品
        "noctilucous_jade_sample-v1.x-2": "QuestItem 100521",                                      // 夜泊石样品
    },
    "a_bag_of_mora-v1.x-0": "QuestItem 100516",                                                    // 一袋摩拉
    "fates_yearning_perfume-group": {
        "golden_house_maiden": "QuestItem 100487",                                                 // 「金屋藏娇」
        "valley_weaver": "QuestItem 100488",                                                       // 「山阴锦簇」
        "fates_yearning": "QuestItem 100489",                                                      // 「缥缈仙缘」
        "golden_house_maiden_essential_oil": "QuestItem 100490",                                   // 「金屋藏娇」精油
        "valley_weaver_essential_oil": "QuestItem 100491",                                         // 「山阴锦簇」精油
        "fates_yearning_essential_oil": "QuestItem 100492",                                        // 「缥缈仙缘」精油
        "golden_house_maiden_perfume": "QuestItem 100497",                                         // 「金屋藏娇」香膏
        "valley_weaver_perfume": "QuestItem 100498",                                               // 「山阴锦簇」香膏
        "fates_yearning_perfume": "QuestItem 100499",                                              // 「缥缈仙缘」香膏
    },
    "cleansing_bell": "QuestItem 100501",                                                          // 涤尘铃
    "a_huge_bag_of_mora-v1.x-1": "QuestItem 100496",                                               // 一大袋摩拉
    "guizhong_ballista_maintenance_material-group": {
        "guizhong_ballista_maintenance_material-v1.x-0": "QuestItem 100502",                       // 归终机维护材料
        "guizhong_ballista_maintenance_material-v1.x-1": "QuestItem 100523",                       // 归终机维护材料
    },
    "everlasting_incense": "QuestItem 100522",                                                     // 永生香
    "tasty_slime_condensate": "QuestItem 100547",                                                  // 鲜美的史莱姆凝液
    "extrasweet_sweet_flower": "QuestItem 100548",                                                 // 特别甜的甜甜花
    "cage_key-v1.x": "QuestItem 100604",                                                           // 牢笼钥匙
    "sugarfrosted_slime": "QuestItem 100605",                                                      // 「糖霜史莱姆」
    "monolith_fragment": "QuestItem 100585",                                                       // 镇石断片
    "wild_glaze_lily": "QuestItem 100606",                                                         // 野生琉璃百合
    "gliding_instruction_manual": "QuestItem 100236",                                              // 飞行指南
    "wind_courage_and_wings": "QuestItem 100224",                                                  // 风、勇气和翅膀
    "treasure_clue": {
        "treasure_clue_i": "QuestItem 100171",                                                     // 宝藏的线索(一)
        "treasure_clue_ii": "QuestItem 100172",                                                    // 宝藏的线索(二)
    },
    "treasure_map-v1.x-0": "QuestItem 100173",                                                     // 藏宝图
    "1000_years_of_loneliness": "QuestItem 100222",                                                // 千年孤独
    "letter_from_the_abyss_order": "QuestItem 100214",                                             // 来自深渊教团的信
    "nephrite_ring": "QuestItem 100243",                                                           // 玉石戒指
    "experimental_potion": "QuestItem 100704",                                                     // 实验用药剂
    "starsilver_catalyst": {
        "starsilver_catalyst-v1.x-0": "QuestItem 100716",                                          // 星银矿触媒
        "starsilver_catalyst-v1.x-1": "QuestItem 100717",                                          // 星银矿触媒
        "starsilver_catalyst-v1.x-2": "QuestItem 100718",                                          // 星银矿触媒
        "starsilver_catalyst-v1.x-3": "QuestItem 100719",                                          // 星银矿触媒
        "starsilver_catalyst-v1.x-4": "QuestItem 100720",                                          // 星银矿触媒
        "starsilver_catalyst-v1.x-5": "QuestItem 100727",                                          // 星银矿触媒
    },
    "clean_radish": "QuestItem 100355",                                                            // 洗净的白萝卜
    "a_huge_bag_of_mora-v1.x-0": "QuestItem 100363",                                               // 一大袋摩拉
    "childe_and_teucers_mora_pouch-group": {
        "teucers_mora_pouch": "QuestItem 100554",                                                  // 来自托克的摩拉袋
        "childe_and_teucers_mora_pouch": "QuestItem 100555",                                       // 「公子」与托克的摩拉袋
    },
    "mr_cyclops_action_figure": "QuestItem 100625",                                                // 「独眼小宝」玩偶
    "used_training_dummy": "QuestItem 100627",                                                     // 使用过的木桩
    "crude_sack": "QuestItem 100628",                                                              // 粗糙的布袋
    "mysterious_stone_tablet": "QuestItem 100629",                                                 // 神秘的石板
    "invoice_from_second_life": "QuestItem 100699",                                                // 「荣发商铺」的订单收据
    "yakshas_the_guardian_adepti": "QuestItem 100426",                                             // 护法仙众夜叉录
    "sigil_of_permission-v1.x-1": "QuestItem 100709",                                              // 百无禁忌箓
    "congzis_plaustrite_shards": "QuestItem 100684",                                               // 聪子订购的浮生石片
    "lost_adventure_notebook": "QuestItem 100740",                                                 // 遗落的冒险家笔记
    "red_wolfhook": "QuestItem 100744",                                                            // 红色钩钩果
    "fresh_jueyun_chili-v1.x": "QuestItem 100745",                                                 // 新鲜的绝云椒椒
    "fresh_small_lamp_grass": "QuestItem 100552",                                                  // 新鲜的小灯草
    "hard_iron_chunk": "QuestItem 100742",                                                         // 坚硬的铁块
    "hard_crystal_chunk": "QuestItem 100743",                                                      // 坚硬的水晶块
    "handpicked_gift": "QuestItem 100746",                                                         // 精心挑选的礼物
    "of_mountains_and_seas": {
        "of_mountains_and_seas-v1.x-0": "QuestItem 100245",                                        // 山与海之书
        "of_mountains_and_seas-v1.x-1": "QuestItem 100617",                                        // 山与海之书
    },
    "azurite": "QuestItem 100237",                                                                 // 岚生石
    "vermillionite": "QuestItem 100238",                                                           // 霞生石
    "wondrous_lovely_flower": "QuestItem 100762",                                                  // 奇妙而美丽的花
    "special_bottle": "QuestItem 100766",                                                          // 特别的水瓶
    "letter_to_cyrus": "QuestItem 100687",                                                         // 寄给塞琉斯的信
    "collected_fragment": {
        "collected_fragment-v1.x-0": "QuestItem 100457",                                           // 搜集而来的碎片
        "collected_fragment-v1.x-1": "QuestItem 100458",                                           // 搜集而来的碎片
        "collected_fragment-v1.x-2": "QuestItem 100459",                                           // 搜集而来的碎片
    },
    "traveling_merchants_package": "QuestItem 100476",                                             // 客商的包裹
    "katherynes_letter": "QuestItem 100398",                                                       // 凯瑟琳的信
    "orders": "QuestItem 100667",                                                                  // 命令书
    "little_lius_letter": "QuestItem 100626",                                                      // 小六的信
    "jiayis_letter": "QuestItem 100681",                                                           // 嘉义的信
    "viktors_lost_box": "QuestItem 100631",                                                        // 维克多丢失的盒子
    "very_ordinarylooking_sweet_flower": "QuestItem 100623",                                       // 看起来很普通的甜甜花
    "glorys_dandelion_seeds": "QuestItem 100686",                                                  // 葛罗丽的蒲公英籽
    "wanmin_restaurant_takeaway": "QuestItem 100749",                                              // 「万民堂」外送餐品
    "dummys_xiao_lantern": "QuestItem 100723",                                                     // 阿笨做的霄灯
    "herbalist_guis_medicine": "QuestItem 100726",                                                 // 阿桂的药
    "dandelion_seed": "QuestItem 100728",                                                          // 蒲公英籽
    "picture_of_windblume_festival": {
        "picture_of_windblume_festival-v1.x-0": "QuestItem 100759",                                // 风花节风景画片
        "picture_of_windblume_festival-v1.x-1": "QuestItem 100760",                                // 风花节风景画片
        "picture_of_windblume_festival-v1.x-2": "QuestItem 100761",                                // 风花节风景画片
    },
    "rather_fine_dandelion_seeds": "QuestItem 100779",                                             // 品质不错的蒲公英籽
    "rather_fine_windwheel_aster": "QuestItem 100780",                                             // 品质不错的风车菊
    "cyrus_letter_to_iris": "QuestItem 100814",                                                    // 塞琉斯写给玉霞的信
    "picture_of_dragonspine": "QuestItem 100815",                                                  // 雪山风景画片
    "great_snowboar_king_meat": "QuestItem 100636",                                                // 「大雪猪王」的肉
    "ancient_investigation_journal": {
        "ancient_investigation_journal_part_i": "QuestItem 100645",                                // 古老的考察日志·其之一
        "ancient_investigation_journal_part_ii": "QuestItem 100692",                               // 古老的考察日志·其之二
        "ancient_investigation_journal_part_iii": "QuestItem 100693",                              // 古老的考察日志·其之三
    },
    "fresh_raw_meat": "QuestItem 100757",                                                          // 新鲜的兽肉
    "highquality_chilled_meat-v1.x": "QuestItem 100758",                                           // 优质的冷鲜肉
    "good_hunters_specialty_dish": "QuestItem 100542",                                             // 猎鹿人餐馆的「特产餐品」
    "floras_bookmark": "QuestItem 100543",                                                         // 芙萝拉的书签
    "special_beverage_from_angels_share": "QuestItem 100544",                                      // 「天使的馈赠」的特色饮料
    "strange_cocktail_ingredient": "QuestItem 100553",                                             // 奇怪的调酒材料
    "treasure_hoarders_map": "QuestItem 100561",                                                   // 盗宝团成员携带的地图
    "jiayis_gifts-group": {
        "jiayis_gifts": "QuestItem 100560",                                                        // 嘉义的礼物
        "little_lius_gifts": "QuestItem 100594",                                                   // 小六的礼物
    },
    "jacks_map-group": {
        "jacks_map": "QuestItem 100602",                                                           // 杰克的地图
        "jacks_adventurer_handbook": "QuestItem 100603",                                           // 杰克的冒险之证
    },
    "stone_of_remembrance": "QuestItem 100533",                                                    // 追叙之石
    "dull_ring": "QuestItem 100534",                                                               // 晦暗的戒指
    "vermeers_paintbrushes-group": {
        "vermeers_paintbrushes": "QuestItem 100535",                                               // 梵米尔的画笔
        "vermeers_paints": "QuestItem 100536",                                                     // 梵米尔的颜料
    },
    "strange_stone": {
        "strange_stone-v1.x-0": "QuestItem 100540",                                                // 奇怪的石头
        "strange_stone-v1.x-1": "QuestItem 100563",                                                // 奇怪的石头
    },
    "ragged_notebook-v1.x": "QuestItem 100562",                                                    // 残破的笔记
    "cuiers_letter_to_chaoxi-group": {
        "cuiers_letter_to_chaoxi": "QuestItem 100600",                                             // 翠儿写给潮汐的信
        "chaoxis_reply_to_cuier": "QuestItem 100595",                                              // 潮汐给翠儿的回信
    },
    "little_yues_gift": "QuestItem 100596",                                                        // 小月的礼物
    "yinxings_letter_to_bolai": "QuestItem 100597",                                                // 银杏写给博来的信
    "clerk_zhaos_invoice_for_nervous_an-group": {
        "clerk_zhaos_invoice_for_nervous_an": "QuestItem 100599",                                  // 小昭写给小安的单据
        "clerk_zhaos_invoice_for_jiangzhou": "QuestItem 100598",                                   // 小昭写给江舟的单据
    },
    "treasure_hoarders_key": "QuestItem 100528",                                                   // 盗宝团的钥匙
    "dwelling_in_the_clouds_blueprints": "QuestItem 100583",                                       // 「云中仙居」的图纸
    "notice_paper-group": {
        "notice_paper": "QuestItem 100632",                                                        // 写有公告内容的纸条
        "old_business_permit": "QuestItem 100633",                                                 // 旧经营许可证
        "business_premises_and_safety_certificates": "QuestItem 100634",                           // 经营场所证明及经营安全许诺书
        "approved_exit_permit": "QuestItem 100635",                                                // 出海申请批复件
    },
    "verses_of_equilibrium": "QuestItem 100401",                                                   // 玑衡经
    "kamera_picture": {
        "kamera_picture-v1.x-0": "QuestItem 100707",                                               // 「留影机」印出的画
        "kamera_picture-v1.x-1": "QuestItem 100708",                                               // 「留影机」印出的画
    },
    "inscribed_xiao_lantern": "QuestItem 100751",                                                  // 带有题字的霄灯
    "lantern_rite_gift": "QuestItem 100747",                                                       // 海灯节礼品
    "broken_xiao_lantern_lampshade": "QuestItem 100741",                                           // 坏掉的霄灯灯罩
    "soil_sample": "QuestItem 100752",                                                             // 土质样本
    "fresh_qingxin-v1.x-1": "QuestItem 100753",                                                    // 新鲜的清心
    "slimeswallowed_calla_lily": "QuestItem 100754",                                               // 被史莱姆吞下去过的嘟嘟莲
   "fresh_lotus_head": "QuestItem 100755",                                                         // 新鲜的莲蓬
    "wyatts_red_key": "QuestItem 100301",                                                          // 怀尔德的红色钥匙
    "wyatts_black_key": "QuestItem 100302",                                                        // 怀尔德的黑色钥匙
    "meal_fee_pouch": {
        "meal_fee_pouch-v1.x-0": "QuestItem 100304",                                               // 装着餐费的钱包
        "meal_fee_pouch-v1.x-1": "QuestItem 100309",                                               // 装着餐费的钱包
        "meal_fee_pouch-v1.x-2": "QuestItem 100311",                                               // 装着餐费的钱包
    },
    "delicious_sticky_honey_roast-group": {
        "delicious_sticky_honey_roast": "QuestItem 100305",                                        // 美味的蜜酱胡萝卜煎肉
        "delicious_fried_radish_balls": "QuestItem 100312",                                        // 美味的炸萝卜丸子
        "delicious_calla_lily_seafood_soup": "QuestItem 100313",                                   // 美味的嘟嘟莲海鲜羹
    },
    "sturdy_plank": "QuestItem 100306",                                                            // 结实的木板
    "fragile_wooden_plank": "QuestItem 100307",                                                    // 脆弱的木板
    "a_bundle_of_ropes": "QuestItem 100308",                                                       // 一捆绳索
    "tunners_cough_syrup": "QuestItem 100351",                                                     // 特纳先生的止咳药
    "draffs_letter": "QuestItem 100352",                                                           // 杜拉夫的信
    "saras_letter": "QuestItem 100354",                                                            // 莎拉的信
    "training_dummy": {
        "materials_for_training_dummy": "QuestItem 100353",                                        // 木桩材料
        "intact_training_dummy": "QuestItem 100365",                                               // 完整的木桩
    },
    "special_mondstadt_hash_brown-v1.x-0": "QuestItem 100453",                                     // 特制蒙德土豆饼
    "a_letter_by_timmie": "QuestItem 100472",                                                      // 提米的亲笔信
    "draft_lines_of_hilichurlian_poetry": "QuestItem 100469",                                      // 存疑的丘丘人语单句
    "dendroprocessed_berry-group": {
        "dendroprocessed_berry": "QuestItem 100454",                                               // 被草史莱姆吞下去过的树莓
        "thick_hydro_slime_condensate": "QuestItem 100455",                                        // 水史莱姆的浓厚凝液
        "windcaressed_aster": "QuestItem 100456",                                                  // 被风史莱姆吹拂过的风车菊
    },
    "marjories_recommended_gift": "QuestItem 100473",                                              // 由玛乔丽推荐的「礼物」
    "a_gift_from_quinn": "QuestItem 100474",                                                       // 来自昆恩的「礼物」
    "saras_special_dish": "QuestItem 100475",                                                      // 莎拉小姐的特色餐品
    "normas_order": "QuestItem 100506",                                                            // 诺玛订的餐品
    "viles_gift": "QuestItem 100510",                                                              // 薇尔的「礼物」
    "sturdy_wooden_plank": "QuestItem 100524",                                                     // 坚固的木板
    "chilled_meat": "QuestItem 100705",                                                            // 「冷鲜肉」
    "harris_special_cream_stew": "QuestItem 100710",                                               // 哈里斯特制白汁时蔬烩肉
    "mitachurl_loot-group": {
        "mitachurl_loot": "QuestItem 100517",                                                      // 丘丘人暴徒战利品
        "treasure_hoarder_loot": "QuestItem 100518",                                               // 盗宝团战利品
        "ruin_guard_loot": "QuestItem 100519",                                                     // 遗迹守卫战利品
    },
    "box_of_leaves": "QuestItem 100525",                                                           // 装有树叶的盒子
    "meal_box_by_smiley_yanxiao_for_jiangxue": "QuestItem 100376",                                 // 言笑做给江雪的饭
    "stolen_relic-group": {
        "dropped_package": "QuestItem 100429",                                                     // 遗落的包裹
        "baoers_empty_box": "QuestItem 100493",                                                    // 宝儿的空盒子
        "heavy_box-v1.x": "QuestItem 100494",                                                      // 沉重的盒子
        "a_box_of_gadgets": "QuestItem 100500",                                                    // 装有「小玩意」的盒子
        "stolen_relic": "QuestItem 100511",                                                        // 被盗的文物
    },
    "a_log_of_ships_coming_in_and_out": {
        "a_log_of_ships_coming_in_and_out_by_little_lulu-v1.x-0": "QuestItem 100377",              // 璐璐关于船只进出的见闻
        "a_log_of_ships_coming_in_and_out_by_little_lulu-v1.x-1": "QuestItem 100378",              // 璐璐关于船只进出的见闻
        "a_log_of_ships_coming_in_and_out_by_little_lulu-v1.x-2": "QuestItem 100379",              // 璐璐关于船只进出的见闻
        "a_log_of_ships_coming_in_and_out_by_little_fei-v1.x-0": "QuestItem 100380",               // 阿飞关于船只进出的见闻
        "a_log_of_ships_coming_in_and_out_by_little_fei-v1.x-1": "QuestItem 100381",               // 阿飞关于船只进出的见闻
        "a_log_of_ships_coming_in_and_out_by_little_fei-v1.x-2": "QuestItem 100382",               // 阿飞关于船只进出的见闻
        "a_log_of_ships_coming_in_and_out_by_little_meng-v1.x-0": "QuestItem 100383",              // 小蒙关于船只进出的见闻
        "a_log_of_ships_coming_in_and_out_by_little_meng-v1.x-1": "QuestItem 100384",              // 小蒙关于船只进出的见闻
        "a_log_of_ships_coming_in_and_out_by_little_meng-v1.x-2": "QuestItem 100385",              // 小蒙关于船只进出的见闻
    },
    "linlings_anthology_of_selected_poetry": "QuestItem 100484",                                   // 霖铃精选诗集
    "goods_invoice": "QuestItem 100485",                                                           // 货物单
    "invoice_of_goods_quantities": "QuestItem 100486",                                             // 确认了货物数量的货物单
    "page_of_scribbled_writing-group": {
        "sopping_wet_page": "QuestItem 100495",                                                    // 被水打湿的书页
        "a_torn_out_page": "QuestItem 100513",                                                     // 被撕下来的书页
        "page_of_scribbled_writing": "QuestItem 100514",                                           // 胡乱涂写的书页
    },
    "sealed_package": "QuestItem 100386",                                                          // 封住的包裹
    "special_perfume_group": {
        "mint_essential_oil": "QuestItem 100546",                                                  // 薄荷精油
        "special_perfume": "QuestItem 100545",                                                     // 特制香膏
    },
    "fresh_qingxin-v1.x-0": "QuestItem 100541",                                                    // 新鲜的清心
    "along_with_divinity_prologue": "QuestItem 100181",                                            // 与神性同行·序言
    "letter_to_the_treasure_hoarders": "QuestItem 100242",                                         // 给盗宝团的信
    "coin_pouch": "QuestItem 100303",                                                              // 钱袋
    "lost_coin_pouch": "QuestItem 100310",                                                         // 丢失的钱包
    "bag_of_goods": "QuestItem 100314",                                                            // 一袋货物
    "godwins_letter": "QuestItem 100348",                                                          // 古德温的信
    "someones_drifting_bottle": "QuestItem 100349",                                                // 某人的漂流瓶
    "ring_of_raining_blades": {
        "the_wrath_of_haishan": "QuestItem 100370",                                                // 《海山履云记》
        "ring_of_raining_blades_i": "QuestItem 100373",                                            // 《裁雨声·上》
        "ring_of_raining_blades_ii": "QuestItem 100374",                                           // 《裁雨声·中》
    },
    "first_apprentice_of_guhua": "QuestItem 100387",                                               // 古华派的大师兄
    "poorlysealed_box": "QuestItem 100395",                                                        // 封得松松垮垮的盒子
    "tightlysealed_box": "QuestItem 100396",                                                       // 封得很紧的盒子
    "stone_tablet_compilations_vol_i": "QuestItem 100404",                                         // 石书辑录·卷一
    "humor_from_tianheng": "QuestItem 100405",                                                     // 天衡绝倒集
    "history_of_kings_and_clans_prologue": "QuestItem 100409",                                     // 列王与宗室史·序
    "biography_of_gunnhildr": "QuestItem 100410",                                                  // 古恩希尔德小传
    "teyvat_wilderness_survivalists_recipes": "QuestItem 100413",                                  // 提瓦特野外救急食谱
    "witness_sigil": "QuestItem 100427",                                                           // 降魔印
    "sigil_of_permission-v1.x-0": "QuestItem 100430",                                              // 百无禁忌箓
    "transcription_from_a_stone_tablet": {
        "transcription_from_a_stone_tablet-v1.x-0": "QuestItem 100460",                            // 从石碑上抄下来的文字
        "transcription_from_a_stone_tablet-v1.x-1": "QuestItem 100461",                            // 从石碑上抄下来的文字
        "transcription_from_a_stone_tablet-v1.x-2": "QuestItem 100462",                            // 从石碑上抄下来的文字
        "transcription_from_a_stone_tablet-v1.x-3": "QuestItem 100463",                            // 从石碑上抄下来的文字
        "transcription_from_a_stone_tablet-v1.x-4": "QuestItem 100464",                            // 从石碑上抄下来的文字
        "transcription_from_a_ruin-v1.x-0": "QuestItem 100465",                                    // 从遗迹中抄下来的文字
        "transcription_from_a_ruin-v1.x-1": "QuestItem 100466",                                    // 从遗迹中抄下来的文字
    },
    "box_of_goods_invoices": {
        "box_of_goods_invoices-v1.x-0": "QuestItem 100477",                                        // 装着货单的盒子
        "box_of_goods_invoices-v1.x-1": "QuestItem 100478",                                        // 装着货单的盒子
        "box_of_goods_invoices-v1.x-2": "QuestItem 100479",                                        // 装着货单的盒子
    },
    "a_record_of_qiming_and_zhihuas_conversation-group": {
        "a_record_of_qiming_and_zhihuas_conversation": "QuestItem 100503",                         // 绮命与志华的对话记录
        "a_record_of_sisi_and_chaoxis_conversation": "QuestItem 100504",                           // 思思与潮汐的对话记录
        "a_record_of_little_meng_little_fei_and_little_lulus_conversation": "QuestItem 100505",    // 小蒙、阿飞与璐璐的对话记录
    },
    "alranis_note": "QuestItem 100529",                                                            // 爱拉尼的便签
    "nameless_treasure": {
        "nameless_treasure-v1.x-0": "QuestItem 100530",                                            // 无名的宝藏
        "nameless_treasure-v1.x-1": "QuestItem 100531",                                            // 无名的宝藏
        "nameless_treasure-v1.x-2": "QuestItem 100532",                                            // 无名的宝藏
    },
    "black_and_white_sketch-group": {
        "black_and_white_sketch": "QuestItem 100537",                                              // 黑白的画稿
        "color_sketch": "QuestItem 100538",                                                        // 彩色的画稿
        "nameless_sketch": "QuestItem 100539",                                                     // 无名的画稿
    },
    "fresh_sweet_flower": "QuestItem 100549",                                                      // 新鲜的甜甜花
    "fresh_cecilia": "QuestItem 100550",                                                           // 新鲜的塞西莉亚花
    "fresh_windwheel_aster": "QuestItem 100551",                                                   // 新鲜的风车菊
    "knights_of_favonius_handbook_5th_edition": "QuestItem 100564",                                // 骑士团指导手册·第五版
    "thick_notebook": "QuestItem 100601",                                                          // 厚厚的笔记
    "princess_box-group": {
        "princess_box": "QuestItem 100620",                                                        // 公主之匣
        "priests_box": "QuestItem 100621",                                                         // 祭司之匣
        "scribes_box": "QuestItem 100622",                                                         // 记事者之匣
    },
    "treasure_hoarder_scouting_report": "QuestItem 100630",                                        // 盗宝团的「侦察情报」
    "meadow_of_gems-v1.x-0": "QuestItem 100639",                                                   // 珠玑宝矿
    "special_mondstadt_hash_brown-group": {
        "special_mondstadt_hash_brown-v1.x-1": "QuestItem 100646",                                 // 特制的蒙德土豆饼
        "special_almond_tofu-v1.x-1": "QuestItem 100647",                                          // 特制的杏仁豆腐
        "special_jewelry_soup-v1.x-0": "QuestItem 100648",                                         // 特制的珍珠翡翠白玉汤
        "special_sweet_madame": "QuestItem 100649",                                                // 特制的甜甜花酿鸡
        "special_matsutake_meat_rolls": "QuestItem 100650",                                        // 特制的松茸酿肉卷
        "special_jade_parcels": "QuestItem 100651",                                                // 特制的翡玉什锦袋
        "special_flaming_red_bolognese": "QuestItem 100652",                                       // 特制的火火肉酱面
        "special_blackback_perch_stew-v1.x-0": "QuestItem 100653",                                 // 特制的水煮黑背鲈
        "special_mora_meat": "QuestItem 100654",                                                   // 特制的摩拉肉
        "special_tea_break_pancake": "QuestItem 100655",                                           // 特制的庄园烤松饼
        "special_come_and_get_it-v1.x-0": "QuestItem 100656",                                      // 特制的来来菜
        "special_jueyun_chili_chicken": "QuestItem 100657",                                        // 特制的香嫩椒椒鸡
        "special_mondstadt_hash_brown-v1.x-2": "QuestItem 100658",                                 // 特制的蒙德土豆饼
        "special_blackback_perch_stew-v1.x-1": "QuestItem 100659",                                 // 特制的水煮黑背鲈
        "special_come_and_get_it-v1.x-1": "QuestItem 100660",                                      // 特制的来来菜
        "special_mondstadt_grilled_fish": "QuestItem 100661",                                      // 特制的蒙德烤鱼
        "special_stirfried_filet": "QuestItem 100662",                                             // 特制的爆炒肉片
        "special_lotus_seed_and_bird_egg_soup": "QuestItem 100663",                                // 特制的莲子禽蛋羹
        "special_fishermans_toast": "QuestItem 100664",                                            // 特制的渔人吐司
        "special_almond_tofu-v1.x-2": "QuestItem 100665",                                          // 特制的杏仁豆腐
        "special_jewelry_soup-v1.x-1": "QuestItem 100666",                                         // 特制的珍珠翡翠白玉汤
    },
    "nostalgic_jueyun_chili_chicken": "QuestItem 100682",                                          // 童年风味香嫩椒椒鸡
    "luxurious_toybox": "QuestItem 100683",                                                        // 华丽玩具箱
    "custommade_xiao_lantern": "QuestItem 100685",                                                 // 特制的霄灯
    "qingzhous_signature": "QuestItem 100688",                                                     // 清昼的签名
    "package_of_fresh_flowers": {
        "package_of_fresh_flowers-v1.x-0": "QuestItem 100689",                                     // 装有鲜花的包裹
        "package_of_fresh_flowers-v1.x-1": "QuestItem 100690",                                     // 装有鲜花的包裹
        "package_of_fresh_flowers-v1.x-2": "QuestItem 100700",                                     // 装有鲜花的包裹
        "package_of_fresh_flowers-v1.x-3": "QuestItem 100701",                                     // 装有鲜花的包裹
        "package_of_fresh_flowers-v1.x-4": "QuestItem 100702",                                     // 装有鲜花的包裹
    },
    "thankyou_letter": "QuestItem 100703",                                                         // 感谢信
    "treasure_map-v1.x-1": "QuestItem 100711",                                                     // 藏宝图
    "strange_note": "QuestItem 100712",                                                            // 奇怪的纸条
    "a_bag_of_mora-v1.x-1": "QuestItem 100713",                                                    // 一袋摩拉
    "waterlogged_box": "QuestItem 100714",                                                         // 被水泡过的盒子
   "meadow_of_gems-v1.x-1": "QuestItem 100715",                                                    // 珠玑宝矿
   "unnamed_mingxiao_lantern": "QuestItem 100724",                                                 // 未署名的明霄灯
   "siyus_xiao_lantern": "QuestItem 100729",                                                       // 思妤的霄灯
    "aunt_qiaos_almond_tofu": "QuestItem 100737",                                                  // 给乔姨的杏仁豆腐
    "zhuyus_golden_shrimp_balls": "QuestItem 100738",                                              // 给茱萸的金丝虾球
   "ominous_dish": "QuestItem 100739",                                                             // 散发不幸的一道菜
    "pyro_whopperflower_nectar": "QuestItem 100748",                                               // 炽热的骗骗花蜜
    "strange_box": "QuestItem 100750",                                                             // 奇怪的盒子
   "plank": "QuestItem 100756",                                                                    // 木板
   "watch_out": "QuestItem 100763",                                                                // 「小心！」
   "notes_of_some_kind": "QuestItem 100767",                                                       // 似乎是笔记？
    "special_beverage": {
        "special_beverage-v1.x-0": "QuestItem 100781",                                             // 特制饮品
        "special_beverage-v1.x-1": "QuestItem 100782",                                             // 特制饮品
    },
    "picture_of_cape_oath-group": {
        "picture_of_cape_oath": "QuestItem 100811",                                                // 「誓言岬」的风景画
        "picture_of_starsnatch_cliff": "QuestItem 100812",                                         // 「摘星崖」的风景画
        "picture_of_windrise": "QuestItem 100813",                                                 // 「风起地」的风景画
    },
    "tea_break_pancake_cooked_by_lily": "QuestItem 100818",                                        // 莉莉亲手烤制的庄园烤松饼
    "wellpackaged_gebratenes_fleisch_mit_sauerkraut": "QuestItem 100817",                          // 包装好的「酱菜煎肉」
    "fresh_valberry": "QuestItem 100764",                                                          // 新鲜的落落莓
    "pyro_slime_condensate": "QuestItem 100765",                                                   // 火史莱姆凝液
    "fresh_fish_scales": "QuestItem 100828",                                                       // 新鲜的鱼鳞
    "fresh_slime_condensate-v1.5": "QuestItem 100840",                                             // 新鲜的史莱姆凝液
    "fresh_fish-v1.5": "QuestItem 100846",                                                         // 新鲜的鱼肉
    "smaragdus_jadeite": "QuestItem 100835",                                                       // 翠珏岩
    "smaragdus_nephrite_fragment": "QuestItem 100836",                                             // 翠含岩碎片
    "the_jade_mysterys_affidavit": "QuestItem 100837",                                             // 「解翠行」的证明文书
    "ministry_of_civil_affairs_affidavit": "QuestItem 100838",                                     // 总务司备案文件
    "bubu_pharmacys_affidavit": "QuestItem 100839",                                                // 「不卜庐」的药理证明
    "handy_handbook_of_hilichurlian": "QuestItem 100788",                                          // 丘丘语速查手册
   "cat_food-v1.5": "QuestItem 100826",                                                            // 猫饭
   "cat_toy": "QuestItem 100827",                                                                  // 猫玩具
   "some_strange_drink": "QuestItem 100829",                                                       // 奇怪的…饮品？
    "archaic_stone-v1.5": "QuestItem 100831",                                                      // 老石
    "pale_yellow_scale-group": {
        "pale_yellow_scale": "QuestItem 100823",                                                   // 浅黄色的鱼鳞
        "pale_blue_scale": "QuestItem 100824",                                                     // 浅蓝色的鱼鳞
        "pale_red_scale": "QuestItem 100825",                                                      // 浅红色的鱼鳞
    },
    "island_mural-group": {
        "minacious_isle_mural": "QuestItem 100841",                                                // 「危危岛」的壁画
        "broken_isle_mural": "QuestItem 100842",                                                   // 「破破岛」的壁画
        "nameless_island_mural": "QuestItem 100843",                                               // 无名岛屿的壁画
        "twinning_isle_mural": "QuestItem 100844",                                                 // 「双双岛」的壁画
        "nameless_islet_mural": "QuestItem 100851",                                                // 无名小岛的壁画
    },
    "realm_dispatch": "QuestItem 101515",                                                          // 洞天关牒
    "slightly_damaged_wooden_plank": "QuestItem 100832",                                           // 有些残破的木板
    "somewhat_rotten_wooden_plank": "QuestItem 100833",                                            // 略有腐坏的木板
    "the_crux_clash_champion_medal": "QuestItem 100816",                                           // 「南十字武斗会」冠军奖牌
    "mysterious_mechanical_part": "QuestItem 100819",                                              // 神秘的机关零件
    "pale_yellow_crystal-group": {
        "pale_yellow_crystal": "QuestItem 100820",                                                 // 浅黄色的水晶
        "pale_red_crystal": "QuestItem 100821",                                                    // 浅红色的水晶
        "pale_blue_crystal": "QuestItem 100822",                                                   // 浅蓝色的水晶
    },
    "illegible_notes": "QuestItem 100845",                                                         // 笔迹已经模糊的笔记
    // #endregion quest_items:1.x

    // #region quest_items:2.x 2.x 时期
    "yellowed_letter": "QuestItem 100891",                                                         // 泛黄的信件
    "special_sakura_bloom": "QuestItem 101517",                                                    // 特殊的绯樱绣球
    "thunder_sakura_crab": "QuestItem 101518",                                                     // 生活在雷樱树旁的螃蟹
    "crab_bait": "QuestItem 101539",                                                               // 螃蟹诱饵
    "fresh_seagrass": "QuestItem 101519",                                                          // 新鲜的海草
    "ward": {
        "ward-v2.0-0": "QuestItem 100768",                                                         // 「镇物」
        "ward-v2.0-1": "QuestItem 100769",                                                         // 「镇物」
        "iorois_ward": "QuestItem 100770",                                                         // 五百藏交给你的「镇物」
        "scrollshaped_ward": "QuestItem 100771",                                                   // 卷形的「镇物」
        "keyshaped_ward": "QuestItem 100772",                                                      // 钥形的「镇物」
    },
    "sacred_sakura_cleansing_summary": "QuestItem 101537",                                         // 神樱大祓要略
    "old_key": "QuestItem 100774",                                                                 // 老旧的钥匙
    "purse_by_the_driedup_well": "QuestItem 100830",                                               // 在枯井旁找到的钱袋
    "ragged_list_of_goods": "QuestItem 100849",                                                    // 残破的货品清单
    "cargo_bag_fished_out_from_water": "QuestItem 100850",                                         // 水中找到的货物袋
    "rustworn_key-v2.0": "QuestItem 100864",                                                       // 锈蚀的钥匙
    "clear_image": "QuestItem 100852",                                                             // 清晰的记录画片
    "kamuijima_cannon_map": "QuestItem 100978",                                                    // 「神居岛崩炮」位置图
    "unsealed_letter": "QuestItem 100974",                                                         // 开封的信笺
    "inaba_tousaburou_kyuuzous_final_words": "QuestItem 100975",                                   // 稻叶藤三郎久藏 绝笔
    "naku_weed_seed": "QuestItem 100966",                                                          // 「鸣草」的种子
    "old_stone_slate": {
        "old_stone_slate-v2.0-0": "QuestItem 100775",                                              // 古老的石板
        "old_stone_slate-v2.0-1": "QuestItem 100776",                                              // 古老的石板
        "old_stone_slate-v2.0-2": "QuestItem 100777",                                              // 古老的石板
        "old_stone_slate-v2.0-3": "QuestItem 100778",                                              // 古老的石板
    },
    "atsukos_letter": "QuestItem 100882",                                                          // 竺子的家书
    "chang_the_ninths_gift": "QuestItem 100875",                                                   // 给常九爷的礼物
    "zhenyus_gift": "QuestItem 100876",                                                            // 给「枕玉」的礼物
    "illegible_fortune_slip": "QuestItem 100883",                                                  // 字迹模糊的签
    "damaged_note": "QuestItem 100884",                                                            // 破损的纸条
    "chef_maos_special_jueyun_chili_chicken": "QuestItem 100889",                                  // 卯师傅特制香嫩椒椒鸡
    "xianglings_handwritten_notes": "QuestItem 100890",                                            // 香菱的手抄笔记
    "fresh_snapdragon": "QuestItem 101521",                                                        // 新鲜的金鱼草
    "fresh_bird_egg": "QuestItem 101522",                                                          // 新鲜的鸟蛋
    "fresh_sakura_bloom": "QuestItem 101520",                                                      // 新鲜的绯樱绣球
    "fresh_mushroom": "QuestItem 101538",                                                          // 新鲜的蘑菇
    "strange_fortune_slip": {
        "strange_fortune_slip-v2.0-0": "QuestItem 100807",                                         // 诡谲的「御神签」
        "strange_fortune_slip-v2.0-1": "QuestItem 100808",                                         // 诡谲的「御神签」
        "strange_fortune_slip-v2.0-2": "QuestItem 100809",                                         // 诡谲的「御神签」
        "strange_fortune_slip-v2.0-3": "QuestItem 100810",                                         // 诡谲的「御神签」
    },
    "somewhat_clear_image": "QuestItem 100853",                                                    // 还算清晰的记录画片
    "rather_foggy_image": "QuestItem 100854",                                                      // 略有模糊的记录画片
    "a_discarded_blade": "QuestItem 100855",                                                       // 一把被废弃的刀
    "a_jug_of_wine": "QuestItem 100856",                                                           // 一壶酒
    "a_masterless_blade": "QuestItem 100857",                                                      // 一把无主的刀
    "bag_of_flower_seeds": "QuestItem 100858",                                                     // 一袋花种
    "mysterious_conch": "QuestItem 100859",                                                        // 奇异的海螺
    "the_sage_aetolia_will_die_tomorrow": "QuestItem 100861",                                      // 将于明日逝去的贤者埃托莉亚
    "the_honest_cats_little_lie": "QuestItem 100862",                                              // 诚实猫的小范围谎言
    "literature_club": "QuestItem 100863",                                                         // 文学团
    "the_violet_onis_blade": "QuestItem 100866",                                                   // 「堇鬼」的刀
    "the_crimson_onis_blade": "QuestItem 100867",                                                  // 「赤鬼」的刀
    "cage_key-v2.0": "QuestItem 100880",                                                           // 牢笼钥匙
    "metal_key-v2.0": "QuestItem 100881",                                                          // 金属钥匙
    "luxurious_silk_cloth": "QuestItem 100885",                                                    // 华美的丝绸
    "special_recipe_mushroom_pizza": "QuestItem 100886",                                           // 特制食谱：烤蘑菇披萨
    "vahids_kneaded_onigiri": "QuestItem 100892",                                                  // 瓦希德捏制的饭团
    "naganohara_fireworks_note": "QuestItem 100893",                                               // 「长野原烟花店」的纸条
    "hidden_ledger": "QuestItem 100901",                                                           // 被藏匿的账本
    "komore_teahouse_invitation_letter": "QuestItem 100902",                                       // 「木漏茶室」邀请函
    "a_love_letter": "QuestItem 100903",                                                           // 似乎是一封情信
    "cooked_meat": "QuestItem 100904",                                                             // 被煮熟的肉
    "the_seventh_samurai_script": "QuestItem 100905",                                              // 《第七个武士》台本
    "a_note_left_by_someone": "QuestItem 100907",                                                  // 某人留下的纸条
    "lightlyperfumed_letter": "QuestItem 100916",                                                  // 略带香味的书信
    "travel_permit": "QuestItem 100917",                                                           // 通行凭证
    "kujou_kamajis_letter": "QuestItem 100918",                                                    // 九条镰治的亲笔信
    "snack_box": "QuestItem 100919",                                                               // 点心盒
    "key_to_some_place": {
        "key_to_some_place-v2.0-0": "QuestItem 100946",                                            // 通往某处的钥匙
        "key_to_some_place-v2.0-1": "QuestItem 100947",                                            // 通往某处的钥匙
        "key_to_some_place-v2.0-2": "QuestItem 100948",                                            // 通往某处的钥匙
    },
    "sundried_sweet_flower": "QuestItem 100949",                                                   // 晒干的甜甜花
    "an_onikabuto_affected_by_tatarigami": "QuestItem 100955",                                     // 被「祟神」影响的鬼兜虫
    "missing_components": "QuestItem 100956",                                                      // 遗失的零件
    "pillar_warding_stone": {
        "musoujin_gorge_rock_pillar_pearl": "QuestItem 100958",                                    // 无想刃狭间·磐柱镶珠
        "musoujin_gorge_rock_pillar_warding_stone": "QuestItem 100959",                            // 无想刃狭间·磐柱镇石
        "serpents_head_rock_pillar_pearl": "QuestItem 100960",                                     // 蛇神之首·磐柱镶珠
        "serpents_head_rock_pillar_warding_stone": "QuestItem 100961",                             // 蛇神之首·磐柱镇石
        "jakotsu_mine_rock_pillar_pearl": "QuestItem 100962",                                      // 蛇骨矿洞·磐柱镶珠
        "jakotsu_mine_rock_pillar_warding_stone": "QuestItem 100963",                              // 蛇骨矿洞·磐柱镇石
        "fort_mumei_rock_pillar_pearl": "QuestItem 100964",                                        // 无明砦·磐柱镶珠
        "fort_mumei_rock_pillar_warding_stone": "QuestItem 100965",                                // 无明砦·磐柱镇石
    },
    "family_letter": "QuestItem 100969",                                                           // 一封家信
    "tattered_letter": "QuestItem 100970",                                                         // 残破的信笺
   "treasury_key": "QuestItem 100985",                                                             // 「宝库」的钥匙
   "incomplete_notes": "QuestItem 100986",                                                         // 残缺的笔记
   "tattered_paper-v2.0": "QuestItem 100987",                                                      // 破烂的纸条
    "torn_page_toki_alley_tales": {
        "torn_page_toki_alley_tales_prologue": "QuestItem 101501",                                 // 《鹮巷物语·序》残页
        "torn_page_toki_alley_tales_i": "QuestItem 101502",                                        // 《鹮巷物语·一》残页
        "torn_page_toki_alley_tales_ii": "QuestItem 101503",                                       // 《鹮巷物语·二》残页
        "torn_page_toki_alley_tales_iii": "QuestItem 101504",                                      // 《鹮巷物语·三》残页
        "torn_page_toki_alley_tales_iv": "QuestItem 101505",                                       // 《鹮巷物语·四》残页
        "torn_page_toki_alley_tales_v": "QuestItem 101506",                                        // 《鹮巷物语·五》残页
    },
    "sangonomiya_chronicles": "QuestItem 101528",                                                  // 珊瑚宫记
    "pharmacists_notebook": {
        "pharmacists_notebook_i": "QuestItem 100971",                                              // 药师的笔记本·一
        "pharmacists_notebook_ii": "QuestItem 100972",                                             // 药师的笔记本·二
        "pharmacists_notebook_iii": "QuestItem 100973",                                            // 药师的笔记本·三
    },
    "bamboo_slip": {
        "bamboo_slip-v2.0-0": "QuestItem 100789",                                                  // 竹签
        "bamboo_slip-v2.0-1": "QuestItem 100790",                                                  // 竹签
        "bamboo_slip-v2.0-2": "QuestItem 100791",                                                  // 竹签
        "bamboo_slip-v2.0-3": "QuestItem 100792",                                                  // 竹签
        "bamboo_slip-v2.0-4": "QuestItem 100793",                                                  // 竹签
        "bamboo_slip-v2.0-5": "QuestItem 100794",                                                  // 竹签
        "bamboo_slip-v2.0-6": "QuestItem 100795",                                                  // 竹签
        "bamboo_slip-v2.0-7": "QuestItem 100796",                                                  // 竹签
        "bamboo_slip-v2.0-8": "QuestItem 100797",                                                  // 竹签
        "bamboo_slip-v2.0-9": "QuestItem 100908",                                                  // 竹签
        "bamboo_slip-v2.0-10": "QuestItem 100909",                                                 // 竹签
        "bamboo_slip-v2.0-11": "QuestItem 100910",                                                 // 竹签
        "bamboo_slip-v2.0-12": "QuestItem 100911",                                                 // 竹签
        "bamboo_slip-v2.0-13": "QuestItem 100912",                                                 // 竹签
        "bamboo_slip-v2.0-14": "QuestItem 100913",                                                 // 竹签
        "bamboo_slip-v2.0-15": "QuestItem 100914",                                                 // 竹签
        "fortune_slip-v2.0-0": "QuestItem 100798",                                                 // 「御神签」
        "fortune_slip-v2.0-1": "QuestItem 100799",                                                 // 「御神签」
        "fortune_slip-v2.0-2": "QuestItem 100800",                                                 // 「御神签」
        "fortune_slip-v2.0-3": "QuestItem 100801",                                                 // 「御神签」
        "fortune_slip-v2.0-4": "QuestItem 100802",                                                 // 「御神签」
        "fortune_slip-v2.0-5": "QuestItem 100803",                                                 // 「御神签」
        "fortune_slip-v2.0-6": "QuestItem 100804",                                                 // 「御神签」
        "fortune_slip-v2.0-7": "QuestItem 100805",                                                 // 「御神签」
        "fortune_slip-v2.0-8": "QuestItem 100806",                                                 // 「御神签」
        "fortune_slip-v2.0-9": "QuestItem 100868",                                                 // 「御神签」
        "fortune_slip-v2.0-10": "QuestItem 100869",                                                // 「御神签」
        "fortune_slip-v2.0-11": "QuestItem 100870",                                                // 「御神签」
        "fortune_slip-v2.0-12": "QuestItem 100871",                                                // 「御神签」
        "fortune_slip-v2.0-13": "QuestItem 100872",                                                // 「御神签」
        "fortune_slip-v2.0-14": "QuestItem 100873",                                                // 「御神签」
        "fortune_slip-v2.0-15": "QuestItem 100874",                                                // 「御神签」
    },
    "supersized_firework": "QuestItem 101545",                                                     // 特大号烟花
    "funerary_mask": "QuestItem 100957",                                                           // 戴丧面具
    "grand_narukami_shrine_omamori": {
        "grand_narukami_shrine_omamori-v2.1-0": "QuestItem 101542",                                // 鸣神大社的御守
        "grand_narukami_shrine_omamori-v2.1-1": "QuestItem 101561",                                // 鸣神大社的御守
    },
    "pass_permit": "QuestItem 101513",                                                             // 通行证明
    "spirit_pearl": "QuestItem 100894",                                                            // 御灵珠
    "key_of_the_moonbathed_deep": "QuestItem 100895",                                              // 月浴渊之钥
    "box_of_nails": "QuestItem 101571",                                                            // 一盒钉子
    "planks": "QuestItem 101572",                                                                  // 木板
    "rope": "QuestItem 101573",                                                                    // 绳子
    "peculiar_pinion": "QuestItem 100950",                                                         // 奇特的羽毛
    "fossil_bag": "QuestItem 100984",                                                              // 装着化石的袋子
    "ore_slag": "QuestItem 101547",                                                                // 矿渣
    "special_magical_crystal_ore": "QuestItem 101546",                                             // 特殊的魔晶矿
    "fujiwara_toshikos_treasure_map": "QuestItem 100992",                                          // 藤原俊子的「宝图」
    "picture_commemorating_seirai_island-group": {
        "picture_commemorating_seirai_island": "QuestItem 100988",                                 // 「清籁岛」的记录画片
        "picture_commemorating_seirai_island_ii": "QuestItem 100989",                              // 「清籁岛」的记录画片·之二
        "picture_commemorating_seirai_island_iii": "QuestItem 100990",                             // 「清籁岛」的记录画片·之三
        "picture_commemorating_seirai_island_iv": "QuestItem 100991",                              // 「清籁岛」的记录画片·之四
    },
    "kiminami_annas_invigorating_kitty_meal": "QuestItem 101591",                                  // 木南杏奈的「活力喵饭」
    "strange_bottle": "QuestItem 100896",                                                          // 奇特的水瓶
    "water_welling_with_wishes": "QuestItem 100897",                                               // 饱含「愿望」的水
    "spiritherb_water": "QuestItem 100898",                                                        // 「灵草」所需的水
    "rinzous_letter": "QuestItem 100899",                                                          // 林藏的信
    "rinzous_signet": "QuestItem 100900",                                                          // 林藏的徽记
    "highquality_chilled_meat-v2.1": "QuestItem 100967",                                           // 优质「冷鲜肉」
    "pipinghot_braised_meat": "QuestItem 100968",                                                  // 热腾腾的红烩兽肉
   "secret_notes": "QuestItem 100979",                                                             // 秘密笔记
   "highquality_rice": "QuestItem 100980",                                                         // 优质稻米
   "fragrant_rice_pudding": "QuestItem 100981",                                                    // 清香的米饭布丁
   "anemo_slimeswallowed_bamboo_shoots": "QuestItem 100982",                                       // 被风史莱姆吞下过的竹笋
   "pipinghot_oncidium_tofu": "QuestItem 100983",                                                  // 热腾腾的文心豆腐
    "rightside_photo-group": {
        "rightside_photo": "QuestItem 100995",                                                     // 从右侧拍摄的画片
        "leftside_photo": "QuestItem 100996",                                                      // 从左侧拍摄的画片
    },
    "dango_milk": "QuestItem 101514",                                                              // 团子牛奶
    "official_tenryou_commission_document": "QuestItem 101543",                                    // 天领奉行上奏公文
    "tenryou_commission_secret_letter": "QuestItem 101544",                                        // 天领奉行的密信
    "drifting_bottle_with_letter": "QuestItem 101559",                                             // 装有信件的漂流瓶
    "onibudou": "QuestItem 101560",                                                                // 鬼武道
    "intact_key-group": {
        "rustworn_key-v2.1": "QuestItem 101583",                                                   // 锈蚀的钥匙
        "heavy_key": "QuestItem 101584",                                                           // 沉重的钥匙
        "intact_key": "QuestItem 101585",                                                          // 完整的钥匙
    },
   "new_firework_model": "QuestItem 101587",                                                       // 新型烟花
    "maushiro": {
        "maushiro-v2.2-0": "QuestItem 100951",                                                     // 木簧笛
        "maushiro-v2.2-1": "QuestItem 100952",                                                     // 木簧笛
    },
    "sumidas_letter": "QuestItem 101586",                                                          // 墨田的信
   "autake_slate": "QuestItem 101592",                                                             // 逢岳的石块
    "mysterious_stone": "QuestItem 101600",                                                        // 神秘的石块
    "general_purpose_directional_conduction_component": {
        "general_purpose_directional_conduction_component-v2.2-0": "QuestItem 101582",             // 通用型定向传导元件
        "general_purpose_directional_conduction_component-v2.2-1": "QuestItem 101593",             // 通用型定向传导元件
        "general_purpose_directional_conduction_component-v2.2-2": "QuestItem 101594",             // 通用型定向传导元件
        "general_purpose_directional_conduction_component-v2.2-3": "QuestItem 101595",             // 通用型定向传导元件
    },
    "starshaped_gem": "QuestItem 100976",                                                          // 如星的宝珠
    "stone_slate": "QuestItem 100977",                                                             // 石板
    "lucky_omamori": "QuestItem 101570",                                                           // 招运御守
    "kitos_sachet": "QuestItem 101575",                                                            // 木户的香包
    "a_treasure_map_left_for_shitoki-group": {
        "treasure_map_fragment-v2.2-0": "QuestItem 101576",                                        // 「藏宝图」的碎片
        "treasure_map_fragment-v2.2-1": "QuestItem 101577",                                        // 「藏宝图」的碎片
        "treasure_map_fragment-v2.2-2": "QuestItem 101578",                                        // 「藏宝图」的碎片
        "treasure_map_fragment-v2.2-3": "QuestItem 101579",                                        // 「藏宝图」的碎片
        "a_treasure_map_left_for_shitoki": "QuestItem 101580",                                     // 留给岻伽的「藏宝图」
    },
    "makiris_charm": "QuestItem 101581",                                                           // 牧梨的护身符
    "a_preliminary_study_of_sangonomiya_folk_belief": "QuestItem 101596",                          // 珊瑚宫民间信仰初勘
    "the_life_of_mouun_the_shrine_maiden": "QuestItem 101597",                                     // 巫女曚云小传
    "debates_on_the_viceroy_of_the_east": "QuestItem 101598",                                      // 「东王」史辩
    "fresh_meat": "QuestItem 101602",                                                              // 新鲜的禽肉
   "fresh_fish-v2.2": "QuestItem 101603",                                                          // 新鲜的鱼肉
    "a_bag_of_beans": "QuestItem 100993",                                                          // 一袋豆子
    "pile_of_lavender_melons": "QuestItem 101656",                                                 // 堆放的堇瓜
    "northland_bank_check": "QuestItem 101589",                                                    // 北国银行钱票
    "neatlywritten_note": "QuestItem 101616",                                                      // 字迹工整的信
    "quality_starsilver-group": {
        "inferior_starsilver": "QuestItem 100997",                                                 // 成色较差的星银矿石
        "quality_starsilver": "QuestItem 100998",                                                  // 成色较好的星银矿石
    },
    "key-v2.3": "QuestItem 100999",                                                                // 钥匙
   "scrawled_treasure_map": "QuestItem 101590",                                                    // 十分潦草的藏宝图
   "mysterious_flyer": "QuestItem 101606",                                                         // 谜之传单
    "the_serpent_and_drakes_of_tokoyokoku-group": {
        "the_serpent_and_drakes_of_tokoyokoku": "QuestItem 100929",                                // 常世国龙蛇传
        "bathysmal_vishap_experimental_records": "QuestItem 100930",                               // 深海龙蜥实验记录
        "before_sun_and_moon": "QuestItem 100931",                                                 // 日月前事
        "hydrological_studies_in_byakuyakoku": "QuestItem 100932",                                 // 白夜国地理水文考
        "in_the_light_beneath_the_shadow": "QuestItem 100933",                                     // 光昼影底集
    },
    "starsplinter_iron": "QuestItem 101609",                                                       // 碎星铁矿
    "subrosium": "QuestItem 101610",                                                               // 秘华石
    "wonder_core": "QuestItem 101611",                                                             // 千奇核心
    "adepti_sigil": "QuestItem 101612",                                                            // 仙家符箓
    "records_of_a_changing_village": "QuestItem 101613",                                           // 村庄变迁记录
    "mountainous_miscellany": "QuestItem 101615",                                                  // 山石杂谈
    "ragged_notebook-v2.4": "QuestItem 101614",                                                    // 残破的笔记
    "yun_jins_personal_letter": "QuestItem 101671",                                                // 云堇的亲笔信
    "repaired_comb": "QuestItem 101605",                                                           // 修好的梳子
    "bag_of_retrieved_items": "QuestItem 101604",                                                  // 一袋回收品
    "plump_fish": "QuestItem 101669",                                                              // 丰美的鱼肉
    "a_note_someone_stuffed_you": "QuestItem 101660",                                              // 被人塞在身上的纸片
    "special_bamboo_slip": "QuestItem 101661",                                                     // 特制的「竹签」
    "cell_key": "QuestItem 101649",                                                                // 牢房的钥匙
    "lyudochkas_mora_purse": "QuestItem 101673",                                                   // 柳达希卡的摩拉袋
    "golden_bridle-group": {
        "dull_golden_bridle": "QuestItem 100920",                                                  // 暗淡御辔
        "golden_bridle": "QuestItem 100921",                                                       // 御辔
    },
    "bloodbranch_coral": "QuestItem 100939",                                                       // 血枝珊瑚
    "fine_incense": "QuestItem 101657",                                                            // 上好的香
    "offerings_of_the_narrows-group": {
        "offerings_of_the_narrows": "QuestItem 100926",                                            // 狭间的供奉
        "offerings_of_the_temple": "QuestItem 100927",                                             // 庙前的供奉
        "offerings_of_the_serpents_heart": "QuestItem 100928",                                     // 蛇心的供奉
    },
    "ruin_machine_core-v2.4": "QuestItem 101654",                                                  // 遗迹机关的核心
    "waters_of_lethe": "QuestItem 100944",                                                         // 忘川之水
    "dates_medal_of_recognition": {
        "dates_medal_of_recognition-v2.4-0": "QuestItem 100941",                                   // 伊达的认可状
        "dates_medal_of_recognition-v2.4-1": "QuestItem 100942",                                   // 伊达的认可状
    },
    "light_purse": "QuestItem 101675",                                                             // 轻飘飘的钱袋
    "freshlypicked_calla_lily": "QuestItem 101650",                                                // 刚摘下的嘟嘟莲
    "freshlypicked_small_lamp_grass": "QuestItem 101651",                                          // 刚摘下的小灯草
    "freshlypicked_cecilia": "QuestItem 101652",                                                   // 刚摘下的塞西莉亚花
    "marjories_gift": "QuestItem 101676",                                                          // 玛乔丽的礼物
    "viktors_gift": "QuestItem 101677",                                                            // 维克多的礼物
    "fresh_wolfhooks": "QuestItem 101678",                                                         // 新鲜的钩钩果
    "little_mengs_drifting_bottle": "QuestItem 101617",                                            // 小蒙的漂流瓶
    "yue_chuans_drifting_bottle": "QuestItem 101645",                                              // 岳川的漂流瓶
    "reins_of_revival-group": {
        "reins_of_revival_fragment_the_narrows": "QuestItem 100922",                               // 狭间的苏生之辔碎片
        "reins_of_revival_fragment_temple": "QuestItem 100923",                                    // 庙前的苏生之辔碎片
        "reins_of_revival_fragment_serpents_heart": "QuestItem 100924",                            // 蛇心的苏生之辔碎片
        "reins_of_revival": "QuestItem 100925",                                                    // 苏生之辔
    },
    "divine_bridle": "QuestItem 100940",                                                           // 神舆之辔
    "secret_room_key": "QuestItem 100943",                                                         // 密室钥匙
    "dragonbone_orb": "QuestItem 100945",                                                          // 龙骨花凝珠
    "box_of_clothes": "QuestItem 101000",                                                          // 装衣服的方盒
   "rigorous_schedule": "QuestItem 101607",                                                        // 严谨的日程安排表
   "simple_schedule": "QuestItem 101608",                                                          // 简要的日程安排表
   "dates_key": "QuestItem 101655",                                                                // 伊达的钥匙
   "final_instructions": "QuestItem 101662",                                                       // 「最终指令」
   "bag_of_clothes": "QuestItem 101663",                                                           // 装衣服的纸包
   "special_fortune_slip-v2.4": "QuestItem 101664",                                                // 特别的「御神签」
   "light_mora_purse": "QuestItem 101667",                                                         // 轻飘飘的摩拉袋
   "full_mora_purse": "QuestItem 101668",                                                          // 充实的摩拉袋
    "beautifullywritten_note": "QuestItem 101670",                                                 // 字迹娟秀的留信
    "lyudochkas_letter": "QuestItem 101672",                                                       // 柳达希卡的信
    "fatui_code_sheet": "QuestItem 101674",                                                        // 「愚人众暗语表」
    "lyudochkas_fortune_slip": "QuestItem 101679",                                                 // 柳达希卡的签文
    "hakuen_michimitsu_amenoma": "QuestItem 101707",                                               // 「薄缘满光天目」
    "fragmented_accessory": {
        "fragmented_accessory-v2.5-0": "QuestItem 101703",                                         // 破碎的饰品
        "fragmented_accessory-v2.5-1": "QuestItem 101704",                                         // 破碎的饰品
    },
    "tsumis_map": "QuestItem 101706",                                                              // 阿祇的地图
    "damaged_stone_slate": "QuestItem 101709",                                                     // 破损的石板
    "mysterious_stone_slate": "QuestItem 101710",                                                  // 神秘的石板
    "the_miraculous_adventures_of_the_traveler": {
        "the_miraculous_adventures_of_the_traveler-v2.5-0": "QuestItem 101685",                    // 《旅行者的奇妙冒险》
        "the_miraculous_adventures_of_the_traveler-v2.5-1": "QuestItem 101686",                    // 《旅行者的奇妙冒险》
        "the_miraculous_adventures_of_the_traveler-v2.5-2": "QuestItem 101687",                    // 《旅行者的奇妙冒险》
        "the_miraculous_adventures_of_the_traveler-v2.5-3": "QuestItem 101688",                    // 《旅行者的奇妙冒险》
    },
   "a_firsthand_guide_to_summoning_spirits": "QuestItem 101698",                                   // 《真实探灵笔记》
   "dream_sakura": "QuestItem 101699",                                                             // 梦樱
    "aphotium_ore": "QuestItem 101700",                                                            // 渊海髓矿
    "tokoyo_legume": "QuestItem 101701",                                                           // 常世之荚
    "husk_gem": "QuestItem 101702",                                                                // 壳之宝石
    "the_five_kasens_splendor": {
        "the_five_kasens_splendor_suikou": "QuestItem 101727",                                     // 《五歌仙容彩·翠光篇》
        "the_five_kasens_splendor_aoi_no_okina": "QuestItem 101728",                               // 《五歌仙容彩·葵之翁篇》
        "the_five_kasens_splendor_akahito": "QuestItem 101729",                                    // 《五歌仙容彩·赤人篇》
        "the_five_kasens_splendor_sumizome-v2.6-0": "QuestItem 101730",                            // 《五歌仙容彩·墨染篇》
        "the_five_kasens_splendor_sumizome-v2.6-1": "QuestItem 101731",                            // 《五歌仙容彩·墨染篇》
    },
    "five_kasen_summary": "QuestItem 101726",                                                      // 五歌仙资料汇总
    "mora_purse": "QuestItem 101697",                                                              // 摩拉钱袋
    "lumenstone": "QuestItem 101618",                                                              // 流明石
    "munings_note-v2.6-1": "QuestItem 101690",                                                     // 沐宁的纸条
    "storehouse_security_key_no": {
        "storehouse_security_key_no_1": "QuestItem 101622",                                        // 库房安全钥匙·甲字号
        "storehouse_security_key_no_2": "QuestItem 101623",                                        // 库房安全钥匙·乙字号
    },
    "a_set_of_cannonballs": "QuestItem 101624",                                                    // 一组弹丸
    "special_unmoving_essential_oil": "QuestItem 101625",                                          // 特殊的磐石精油
    "mountainator_cannonball_fuse_attached": "QuestItem 101633",                                   // 装有引信的「开山炮」炮弹
    "curious_cube": "QuestItem 101659",                                                            // 奇特的「魔方」
    "strange_object": "QuestItem 101665",                                                          // 奇怪的物件
    "toy_doll": "QuestItem 101634",                                                                // 玩具娃娃
    "blessings_of_wisdom": "QuestItem 101632",                                                     // 「才慧之瑞佑」
    "yanbos_note": "QuestItem 101711",                                                             // 彦博的字条
    "bag_of_ornaments": "QuestItem 101795",                                                        // 一包首饰
    "brass_ring": "QuestItem 101641",                                                              // 黄铜戒指
    "treasure_map_fragment-v2.6": "QuestItem 101620",                                              // 藏宝图碎片
    "hiraizumis_goods": "QuestItem 101648",                                                        // 平泉的货物
    "sayus_salary": "QuestItem 101754",                                                            // 早柚的工资袋
    "statue_of_her_excellency_the_almighty_narukami_ogosho_god_of_thunder": "QuestItem 101755",    // 御建鸣神主尊大御所大人像
    "kokomis_shopping_list": "QuestItem 101756",                                                   // 心海的采购单
    "toy_fox": "QuestItem 101757",                                                                 // 狐狸玩偶
   "munings_note-v2.6-0": "QuestItem 101619",                                                      // 沐宁的纸条
   "key_to_a_stony_hall": "QuestItem 101626",                                                      // 「岩厅之钥」
   "photo_of_a_strange_rock": "QuestItem 101627",                                                  // 奇怪岩石照片
   "orb_of_the_blue_depths": "QuestItem 101629",                                                   // 渊青宝珠
   "metal_key-v2.6": "QuestItem 101630",                                                           // 铁制的钥匙
   "miners_key": "QuestItem 101631",                                                               // 矿工的钥匙
    "flower_of_farsight-group": {
        "flower_of_farsight": "QuestItem 101635",                                                  // 远眺之花
        "skyfeather": "QuestItem 101636",                                                          // 高翔之翎
        "sundial_of_ages": "QuestItem 101637",                                                     // 岁时之晷
        "cup_of_commons": "QuestItem 101638",                                                      // 共饮之杯
        "helm_of_warding": "QuestItem 101639",                                                     // 庇佑之冠
        "warriors_spear": "QuestItem 101640",                                                      // 同泽之枪
    },
   "archaic_stone-v2.6": "QuestItem 101642",                                                       // 老石
    "shriveled_seed": "QuestItem 101643",                                                          // 干枯的种子
   "bedrock_key_location_diagram": "QuestItem 101666",                                             // 「磐键」位置示意图
   "frostglaze_crystal": "QuestItem 101691",                                                       // 琉璃寒晶
   "bloodied_sergeants_insignia": "QuestItem 101694",                                              // 染血的士官徽记
    "wooden_cage_key": "QuestItem 101708",                                                         // 木笼的钥匙
    "zhiqiongs_letter": "QuestItem 101724",                                                        // 志琼的信
    "arrival_schedule": "QuestItem 101725",                                                        // 到港时刻表
    "ancient_forging_blueprint": "QuestItem 101732",                                               // 古老的锻造图谱
    "kaedehara_yoshinoris_letter": "QuestItem 101733",                                             // 枫原义庆的信
   "taliesins_manuscript": "QuestItem 101734",                                                     // 塔列辛的诗稿
    "shogun_almighty_reborn_as_raiden_with_unlimited_power": "QuestItem 101767",                   // 转生成为雷电将军，然后天下无敌
    "pretty_please_kitsune_guuji": "QuestItem 101768",                                             // 拜托了我的狐仙宫司
    "lets_go_dodoco": {
        "lets_go_dodoco-v2.6-0": "QuestItem 101769",                                               // 出发吧！嘟嘟可
        "lets_go_dodoco-v2.6-1": "QuestItem 101797",                                               // 出发吧！嘟嘟可
    },
    "jinwus_soup": "QuestItem 101782",                                                             // 瑾武的汤
    "akademiya_recommendation_letter": "QuestItem 101628",                                         // 教令院举荐信
   "kapral_nikolays_diary-v2.6-0": "QuestItem 101695",                                             // 尼古拉下士的笔记
   "kapral_nikolays_diary-v2.6-1": "QuestItem 101696",                                             // 尼古拉下士的日志
   "worksite_records": "QuestItem 101717",                                                         // 工地记录
    "salary_bag": "QuestItem 101758",                                                              // 装有「工资」的包裹
   "the_almighty_arataki_great_and_glorious_drumalong_festival": "QuestItem 101716",               // 荒泷盛世豪鼓大祭典！
    "dragonspine_supplies_ham": "QuestItem 101909",                                                // 雪山补给·火腿
    "tenryou_commissions_missing_person_poster": "QuestItem 101916",                               // 奉行所的寻人委托
    "forensic_office_research_log_excerpt": "QuestItem 101893",                                    // 法医室的研究日志内页
    "rock_garden_rough": {
        "rock_garden_rough_stone_left": "QuestItem 101840",                                        // 假山原石（左）
        "rock_garden_rough_stone_right": "QuestItem 101841",                                       // 假山原石（右）
        "leisurely_rocks_left": "QuestItem 101854",                                                // 优悠山石·左
        "leisurely_rocks_right": "QuestItem 101855",                                               // 优悠山石·右
        "hoverlight_rocks_left": "QuestItem 101856",                                               // 浮光山石·左
        "hoverlight_rocks_right": "QuestItem 101857",                                              // 浮光山石·右
        "unyielding_rocks_left": "QuestItem 101858",                                               // 磐固山石·左
        "unyielding_rocks_right": "QuestItem 101859",                                              // 磐固山石·右
    },
    "rock_garden_carving_tools": {
        "rock_garden_carving_tools-v2.8-0": "QuestItem 101842",                                    // 假山雕刻工具
        "rock_garden_carving_tools-v2.8-1": "QuestItem 101843",                                    // 假山雕刻工具
    },
    "key-v2.8": "QuestItem 101835",                                                                // 钥匙
    "bottle_of_spring_water": "QuestItem 101836",                                                  // 装满泉水的瓶子
    "asterism_shard": {
        "asterism_shard-v2.8-0": "QuestItem 101801",                                               // 星象碎片
        "asterism_shard-v2.8-1": "QuestItem 101802",                                               // 星象碎片
        "asterism_shard-v2.8-2": "QuestItem 101803",                                               // 星象碎片
        "asterism_shard-v2.8-3": "QuestItem 101804",                                               // 星象碎片
        "asterism_shard-v2.8-4": "QuestItem 101805",                                               // 星象碎片
        "asterism_shard-v2.8-5": "QuestItem 101806",                                               // 星象碎片
        "asterism_shard-v2.8-6": "QuestItem 101807",                                               // 星象碎片
        "asterism_shard-v2.8-7": "QuestItem 101808",                                               // 星象碎片
        "asterism_shard-v2.8-8": "QuestItem 101834",                                               // 星象碎片
    },
    "persikovs_manuscript": "QuestItem 101964",                                                    // 佩尔西科夫的手稿
    "mushounin_script": {
        "mushounin_script-v2.8-0": "QuestItem 101765",                                             // 《无生忍》台本
        "mushounin_script-v2.8-1": "QuestItem 101780",                                             // 《无生忍》台本
        "mushounin_script-v2.8-2": "QuestItem 101781",                                             // 《无生忍》台本
    },
    "akos_treasure_location": {
        "akos_treasure_location_1": "QuestItem 101770",                                            // 赤穗秘宝所藏·其一
        "akos_treasure_location_2": "QuestItem 101771",                                            // 赤穗秘宝所藏·其二
        "akos_treasure_location_3": "QuestItem 101772",                                            // 赤穗秘宝所藏·其三
        "akos_treasure_location_4": "QuestItem 101773",                                            // 赤穗秘宝所藏·其四
    },
    "a_complete_chart_of_akos_treasure": "QuestItem 101760",                                       // 秘宝所藏之海图·全
    "sea_route_log": "QuestItem 101798",                                                           // 航路留书
    "route_log": {
        "route_log_i": "QuestItem 101799",                                                         // 循路留书·其一
        "route_log_ii": "QuestItem 101800",                                                        // 循路留书·其二
    },
    "silver_pocket_watch": "QuestItem 101945",                                                     // 镀银怀表
    "old_insignia-v2.8": "QuestItem 101946",                                                       // 老旧的徽记
    "misplaced_conch": {
        "misplaced_conch_1": "QuestItem 101935",                                                   // 错位的海螺一
        "misplaced_conch_2": "QuestItem 101936",                                                   // 错位的海螺二
        "misplaced_conch_3": "QuestItem 101937",                                                   // 错位的海螺三
    },
    "a_new_letter": "QuestItem 101903",                                                            // 方才的来信
    "a_box_of_components": "QuestItem 101861",                                                     // 一盒零件
    "outlander_brigade_when_the_wind_of_death_blew_towards_the_blond_samurai_script": "QuestItem 101764", // 《异邦人喧哗旅：吹向金发武士的死亡之风》台本
    "frozen_souls_petal": "QuestItem 101837",                                                      // 冰封之心的花瓣
    "crystalline_core": {
        "crystalline_core-v2.8-0": "QuestItem 101896",                                             // 晶核
        "crystalline_core-v2.8-1": "QuestItem 101897",                                             // 晶核
        "crystalline_core-v2.8-2": "QuestItem 101898",                                             // 晶核
    },
    "reverberating_key": "QuestItem 101902",                                                       // 余音之匙
    "sea_saltcrusted_key": "QuestItem 101917",                                                     // 沾有海盐的钥匙
    "twilight_theater_heads_notes": "QuestItem 101993",                                            // 暮夜剧团团长的手稿
    "mysterious_letter": "QuestItem 101900",                                                       // 神秘来信
    // #endregion quest_items:2.x

    // #region quest_items:3.x 3.x 时期
    "fresh_nilotpala_lotus": "QuestItem 101951",                                                   // 新鲜的月莲
    "tighnaris_introduction_letter": "QuestItem 101928",                                           // 提纳里的介绍信
    "package_of_canned_knowledge": "QuestItem 101930",                                             // 罐装知识包裹
    "canned_knowledge_swordfighting_techniques_viii-group": {
        "activatedcanned_knowledge": "QuestItem 101963",                                           // 已激活·罐装知识
        "canned_knowledge_swordfighting_techniques_viii": "QuestItem 101931",                      // 罐装知识「单手剑战斗技巧·八」
    },
    "bag_of_intel_transaction_funds": "QuestItem 101932",                                          // 购买情报的资金袋
    "picture_of_the_transaction": "QuestItem 101933",                                              // 交易现场画片
    "strange_sumeru_rose": "QuestItem 101956",                                                     // 异常的须弥蔷薇
    "freshlypicked_harra_fruit": "QuestItem 101994",                                               // 刚摘下的香辛果
    "stories_of_you_and_the_aranara": "QuestItem 101832",                                          // 关于你与兰那罗的故事
    "the_best_water": "QuestItem 101944",                                                          // 「最好喝的水」
    "yajna_grass-group": {
        "yajna_grass": "QuestItem 101774",                                                         // 耶然草
        "zohrah_mushroom": "QuestItem 101775",                                                     // 须罗蕈
        "barsam_flower": "QuestItem 101776",                                                       // 钵参花
    },
    "arahaoma": "QuestItem 101779",                                                                // 兰赫玛
    "rose_sprout": "QuestItem 101952",                                                             // 幼嫩的蔷薇
    "little_dried_flower": "QuestItem 101962",                                                     // 风干的小花
    "jazaris_mora_purse": "QuestItem 120006",                                                      // 加扎里的摩拉袋
    "dried_flower": "QuestItem 120002",                                                            // 风干的花朵
    "amiti_device_fragment": {
        "amiti_device_fragment_i": "QuestItem 120003",                                             // 阿麦塔机关的碎片·其一
        "amiti_device_fragment_ii": "QuestItem 120004",                                            // 阿麦塔机关的碎片·其二
        "amiti_device_fragment_iii": "QuestItem 120005",                                           // 阿麦塔机关的碎片·其三
    },
    "the_ultra_invincible_adventure_handbook": "QuestItem 120007",                                 // 「终极无敌」的冒险手册
    "vasoma_fruit": "QuestItem 101809",                                                            // 恒素果
    "garland": {
        "aranas_flower": "QuestItem 101814",                                                       // 兰拉娜的花
        "arajas_flower": "QuestItem 101815",                                                       // 兰拉迦的花
        "nameless_flower": "QuestItem 101816",                                                     // 无名的花
        "arapandus_flower": "QuestItem 101817",                                                    // 兰般度的花
        "arakuntis_flower": "QuestItem 101818",                                                    // 兰贡迪的花
        "aranakulas_flower": "QuestItem 101819",                                                   // 兰那库拉的花
        "arabalikas_flower": "QuestItem 101820",                                                   // 兰百梨迦的花
        "aranagas_flower": "QuestItem 101821",                                                     // 兰纳迦的花
        "aranakins_flower": "QuestItem 101822",                                                    // 兰纳真的花
        "aragarus_flower": "QuestItem 101823",                                                     // 兰迦鲁的花
        "ararycans_flower": "QuestItem 101824",                                                    // 兰利遮的花
        "araeshas_flower": "QuestItem 101825",                                                     // 兰伊舍的花
        "arakaras_flower": "QuestItem 101826",                                                     // 兰伽卢的花
        "the_siblings_flowers": "QuestItem 101827",                                                // 「兄妹们」的花
        "the_song_gatherers_flowers": "QuestItem 101828",                                          // 采歌者的花
        "aralila_and_aranishats_flowers": "QuestItem 101829",                                      // 兰梨娄与兰难世的花
        "arakantas_flower": "QuestItem 101830",                                                    // 兰犍多的花
        "garland-v3.0-0": "QuestItem 101811",                                                      // 「花冠」
        "garland-v3.0-1": "QuestItem 101812",                                                      // 「花冠」
    },
    "bija": "QuestItem 101813",                                                                    // 惟耶之实
    "emergency_adjustment_plan": "QuestItem 101833",                                               // 「紧急调整计划图」
    "a_research_paper_by_pir_kavikavus": "QuestItem 120001",                                       // 迦毗鸠师的论文
    "a_note_alrani_left_for_niloofar": "QuestItem 120000",                                         // 爱拉尼给妮露法的便签
    "javis_dream": "QuestItem 120016",                                                             // 贾维的「梦想」
    "freshlypicked_mushroom": "QuestItem 101955",                                                  // 原产地的新鲜蘑菇
    "discarded_concresoil": "QuestItem 101915",                                                    // 废弃的「凝成泥土」
    "normal_wood": "QuestItem 101965",                                                             // 普通的木头
    "fatui_meal": "QuestItem 101966",                                                              // 愚人众的餐食
    "sarehs_note": {
        "sarehs_note-v3.0-0": "QuestItem 101948",                                                  // 莎莉的便签
        "sarehs_note-v3.0-1": "QuestItem 101949",                                                  // 莎莉的便签
        "sarehs_note-v3.0-2": "QuestItem 101950",                                                  // 莎莉的便签
    },
    "fresh_slime_condensate-v3.0": "QuestItem 101947",                                             // 新鲜的史莱姆凝液
    "prescription_medication_from_bimarstan": {
        "prescription_medication_from_bimarstan_for_gurgen": "QuestItem 101938",                   // 「健康之家」给古尔根的处方药
        "prescription_medication_from_bimarstan_for_azra": "QuestItem 101939",                     // 「健康之家」给阿兹拉的处方药
        "prescription_medication_from_bimarstan_for_aftab": "QuestItem 101940",                    // 「健康之家」给阿夫塔的处方药
    },
    "vasmrti": "QuestItem 101796",                                                                 // 桓斯弥利底
    "living_spring": "QuestItem 101860",                                                           // 活源水
    "slime_condensatesoaked_soil": "QuestItem 101905",                                             // 浸有史莱姆凝液的泥土
    "whopperflower_root_soil": {
        "whopperflower_root_soil-v3.0-0": "QuestItem 101906",                                      // 骗骗花根系的泥土
        "whopperflower_root_soil-v3.0-1": "QuestItem 101913",                                      // 骗骗花根系的泥土
    },
    "moist_soil": "QuestItem 101907",                                                              // 阴湿的泥土
    "special_concresoil_for_toys": "QuestItem 101911",                                             // 玩具专用·「凝成泥土」
    "fertile_soil_reportedly": "QuestItem 101914",                                                 // 据说很肥沃的泥土
    "special_bird_egg-group": {
        "special_bird_egg": "QuestItem 101919",                                                    // 特别的鸟蛋
        "special_mushroom": "QuestItem 101920",                                                    // 特别的蘑菇
        "special_mint": "QuestItem 101921",                                                        // 特别的薄荷
        "special_harra_fruit": "QuestItem 101922",                                                 // 特别的香辛果
        "special_sweet_flower": "QuestItem 101923",                                                // 特别的甜甜花
        "fresh_harra_fruit": "QuestItem 101941",                                                   // 新鲜的香辛果
        "fresh_zaytun_peach": "QuestItem 101942",                                                  // 新鲜的墩墩桃
    },
    "box_lunch_from_tighnari": "QuestItem 101925",                                                 // 提纳里的便当盒
    "letter_to_haypasia": "QuestItem 101926",                                                      // 给海芭夏的信
    "box_lunch_from_the_traveler": "QuestItem 101927",                                             // 旅行者手制便当
    "bag_of_transaction_funds": "QuestItem 101929",                                                // 交易资金袋
    "informant_code_chart": "QuestItem 101934",                                                    // 线人暗号表
    "florescent_talisman": "QuestItem 101954",                                                     // 花朵护身符
    "riddle_note": {
        "riddle_note-v3.0-0": "QuestItem 101957",                                                  // 写有谜语的纸条
        "riddle_note-v3.0-1": "QuestItem 101958",                                                  // 写有谜语的纸条
        "riddle_note-v3.0-2": "QuestItem 101959",                                                  // 写有谜语的纸条
        "riddle_note-v3.0-3": "QuestItem 101960",                                                  // 写有谜语的纸条
    },
    "rafiqs_shipbuilding_materials": "QuestItem 101961",                                           // 拉菲克的造船材料
    "treasure_map_in_a_box": "QuestItem 101967",                                                   // 箱底的藏宝图
    "unsigned_note": "QuestItem 101995",                                                           // 没有署名的纸条
    "remelting_device": "QuestItem 101997",                                                        // 重熔装置
    "remelting_tablet": "QuestItem 101998",                                                        // 重熔片剂
    "lost_energy_block": "QuestItem 120008",                                                       // 遗落的能量块
    "mysterious_parchment-group": {
        "strange_parchment": "QuestItem 120009",                                                   // 诡异的羊皮卷
        "unsealed_parchment": "QuestItem 120032",                                                  // 启封的羊皮卷
        "guiding_parchment": "QuestItem 120033",                                                   // 引路的羊皮卷
        "whispering_parchment": "QuestItem 120034",                                                // 低语的羊皮卷
        "mysterious_parchment": "QuestItem 120035",                                                // 神秘的羊皮卷
    },
    "withered_kusava": "QuestItem 120011",                                                         // 枯萎的苦舍桓
    "gulabgirs_special_pet_snake_food": "QuestItem 120012",                                        // 古拉布吉尔的特制宠物蛇口粮
    "strange_bead": "QuestItem 120013",                                                            // 奇怪的珠子
    "strange_tiny_hats": "QuestItem 120014",                                                       // 奇怪的小型帽子
    "shabby_rack": "QuestItem 120015",                                                             // 破旧的架子
    "tattered_paper-v3.0": "QuestItem 120017",                                                     // 残破的纸片
    "the_shepherd_and_the_magic_bottle": "QuestItem 120018",                                       // 牧童与魔瓶的故事
    "the_lay_of_alahmar": "QuestItem 120021",                                                      // 阿赫玛尔的故事
    "an_ode_to_khvarena": "QuestItem 120028",                                                      // 灵光颂
    "an_elegantlywritten_note": "QuestItem 120059",                                                // 字迹优雅的笔记本
    "purchased_goods": {
        "purchased_goods-v3.1-0": "QuestItem 120043",                                              // 采购物资
        "purchased_goods-v3.1-1": "QuestItem 120044",                                              // 采购物资
        "purchased_goods-v3.1-2": "QuestItem 120045",                                              // 采购物资
        "purchased_goods-v3.1-3": "QuestItem 120046",                                              // 采购物资
    },
    "cynos_introduction_letter": "QuestItem 120113",                                               // 赛诺的介绍信
    "ancient_map": "QuestItem 120114",                                                             // 古旧地图
    "auction_information": "QuestItem 120115",                                                     // 拍卖会资料
    "limited_edition_desert_special_travel_pack": "QuestItem 120123",                              // 「限定款沙漠特别旅行包」
    "a_short_letter": "QuestItem 120126",                                                          // 一封短信
    "transparent_ruins_record": {
        "transparent_ruins_record_i": "QuestItem 101988",                                          // 透明遗迹的记录·其一
        "transparent_ruins_record_ii": "QuestItem 120029",                                         // 透明遗迹的记录·其二
        "transparent_ruins_record_iii": "QuestItem 120030",                                        // 透明遗迹的记录·其三
        "record_of_lambdevourer_rock": "QuestItem 101989",                                         // 吞羊岩的记录
        "record_of_the_tomb_of_carouses": "QuestItem 101990",                                      // 饱饮之陵的记录
        "record_of_aarus_shut": "QuestItem 101992",                                                // 阿如的倒影的记录
    },
    "soheils_old_notes": "QuestItem 101991",                                                       // 索赫尔的考古笔记
    "shevirmes_funds": "QuestItem 120049",                                                         // 沙瓦玛的「采购资金」
    "quqings_funds": "QuestItem 120050",                                                           // 曲清的「采购资金」
    "guanchuis_funds": "QuestItem 120051",                                                         // 关垂的「采购资金」
    "zakariyas_medicine_for_maruf": "QuestItem 120056",                                            // 扎卡里亚给马鲁夫的药
    "azalais_payment": "QuestItem 120118",                                                         // 阿扎莱的货款
    "sacred_seal": {
        "sacred_seal_valley": "QuestItem 101969",                                                  // 圣章石·谷地
        "sacred_seal_bird_head": "QuestItem 101970",                                               // 圣章石·鸟首
        "sacred_seal_raised_arm": "QuestItem 101971",                                              // 圣章石·举臂
        "sacred_seal_sandstorm": "QuestItem 101972",                                               // 圣章石·沙暴
        "sacred_seal_auricle": "QuestItem 101973",                                                 // 圣章石·耳郭
        "sacred_seal_forest": "QuestItem 101974",                                                  // 圣章石·树木
        "sacred_seal_thunderstrike": "QuestItem 101975",                                           // 圣章石·雷霆
        "sacred_seal_danger": "QuestItem 101976",                                                  // 圣章石·危险
        "sacred_seal_chisel_hammer": "QuestItem 101977",                                           // 圣章石·凿锤
        "sacred_seal_sunrise": "QuestItem 101978",                                                 // 圣章石·日升
        "sacred_seal_right_to_rule": "QuestItem 101979",                                           // 圣章石·王权
        "sacred_seal_sheep_head": "QuestItem 101980",                                              // 圣章石·羊首
        "sacred_seal_crocodile_head": "QuestItem 101981",                                          // 圣章石·鳄首
        "sacred_seal_giant_serpent": "QuestItem 101982",                                           // 圣章石·巨蛇
        "sacred_seal_ceremony": "QuestItem 101983",                                                // 圣章石·祭祀
        "sacred_seal_labor": "QuestItem 101984",                                                   // 圣章石·劳作
        "sacred_seal_dune": "QuestItem 101985",                                                    // 圣章石·沙丘
        "sacred_seal_precipice": "QuestItem 120105",                                               // 圣章石·峭崖
        "sacred_seal_grand_door": "QuestItem 120106",                                              // 圣章石·巨门
    },
    "golden_rose_seeds": "QuestItem 101987",                                                       // 金蔷薇种子
    "ancient_key": "QuestItem 120031",                                                             // 陈旧的钥匙
    "zakariyas_prescription_for_maruf": {
        "zakariyas_prescription_for_maruf-v3.1-0": "QuestItem 120052",                             // 扎卡里亚开给马鲁夫的「药方」
        "zakariyas_prescription_for_maruf-v3.1-1": "QuestItem 120053",                             // 扎卡里亚开给马鲁夫的「药方」
        "zakariyas_prescription_for_maruf-v3.1-2": "QuestItem 120054",                             // 扎卡里亚开给马鲁夫的「药方」
    },
    "nermins_minty_bean_soup": "QuestItem 120061",                                                 // 内尔敏制作的「薄荷豆汤」
    "future_star": "QuestItem 120063",                                                             // 未来星
    "raefs_package": "QuestItem 120065",                                                           // 里夫的包裹
    "nermins_perfume_ingredients": "QuestItem 120066",                                             // 内尔敏的香料
    "keystone": {
       "keystone_i": "QuestItem 120067",                                                           // 锁钥之石·其一
        "keystone_ii": "QuestItem 120117",                                                         // 锁钥之石·其二
    },
    "torn_page_a_thousand_nights_i": "QuestItem 120068",                                           // 《千夜故事集·一》残页
    "torn_page_a_thousand_nights_ii": "QuestItem 120069",                                          // 《千夜故事集·二》残页
    "torn_page_a_thousand_nights_iii": "QuestItem 120070",                                         // 《千夜故事集·三》残页
    "torn_page_a_thousand_nights_iv": "QuestItem 120071",                                          // 《千夜故事集·四》残页
    "torn_page_a_thousand_nights_v": "QuestItem 120072",                                           // 《千夜故事集·五》残页
    "torn_page_a_thousand_nights_vi": "QuestItem 120073",                                          // 《千夜故事集·六》残页
    "shevirmes_invoice": "QuestItem 120082",                                                       // 沙瓦玛的订货单据
    "quqings_invoice": "QuestItem 120083",                                                         // 曲清的订货单据
    "guanchuis_invoice": "QuestItem 120084",                                                       // 关垂的订货单据
    "sealed_materials_the_court_of_desolation": "QuestItem 120116",                                // 封藏资料「归寂之庭」
    "ramas_receipt": "QuestItem 120119",                                                           // 拉玛的收货单
    "butrus_receipt": "QuestItem 120120",                                                          // 布特罗斯的收货单
    "juts_receipt": "QuestItem 120121",                                                            // 朱特的收货单
    "jahangirs_receipt": "QuestItem 120122",                                                       // 贾汉吉尔的收货单
    "silver_twig": "QuestItem 120127",                                                             // 初生白枝
    "laylas_list_of_orders": "QuestItem 120157",                                                   // 莱依拉的订货单
    "initial_investigation_clues": "QuestItem 120158",                                             // 初步调查的线索
    "clues_for_yae_miko": "QuestItem 120155",                                                      // 准备提供给八重神子的线索
    "haniyyahs_notes-group": {
        "haniyyahs_notes_first_part": "QuestItem 120153",                                          // 海妮耶的笔记 第一段
        "haniyyahs_notes_second_part": "QuestItem 120154",                                         // 海妮耶的笔记 第二段
        "haniyyahs_notes": "QuestItem 120159",                                                     // 海妮耶的笔记
    },
    "cynos_missive": "QuestItem 120156",                                                           // 赛诺的来信
    "special_wisdom_orb": "QuestItem 120160",                                                      // 特别的「意智宝珠」
    "mysterious_fatui_letter": "QuestItem 120161",                                                 // 神秘的愚人众信件
    "derived_contents": "QuestItem 120180",                                                        // 解读出的内容
    "xudongs_letter": "QuestItem 120181",                                                          // 旭东的信
    "random_weapon_shards": "QuestItem 120216",                                                    // 某种武器的「碎片」
    "hiltlike_object": "QuestItem 120162",                                                         // 看似为「剑柄」之物
    "a_brief_analysis_of_possible_events_of_historical_importance_in_the_tatarasuna_area": {
        "a_brief_analysis_of_possible_events_of_historical_importance_in_the_tatarasuna_area-v3.3-0": "QuestItem 120163", // 《有关稻妻踏鞴砂地区可能存在的重大历史事件简析》
        "a_brief_analysis_of_possible_events_of_historical_importance_in_the_tatarasuna_area-v3.3-1": "QuestItem 120165", // 《有关稻妻踏鞴砂地区可能存在的重大历史事件简析》
    },
    "the_isle_of_darkling_clouds": {
        "the_isle_of_darkling_clouds-v3.3-0": "QuestItem 120164",                                  // 《黯云之岛》
        "the_isle_of_darkling_clouds-v3.3-1": "QuestItem 120166",                                  // 《黯云之岛》
    },
    "boxful_of_homeland_soil": "QuestItem 120179",                                                 // 一盒「乡土」
    "player_badge": {
        "beginner_player_badge": "QuestItem 339901",                                               // 初级牌手徽章
        "advanced_player_badge": "QuestItem 339902",                                               // 高级牌手徽章
        "expert_player_badge": "QuestItem 339903",                                                 // 专家牌手徽章
        "master_player_badge": "QuestItem 339904",                                                 // 大师牌手徽章
        "legend_player_badge": "QuestItem 339905",                                                 // 传说牌手徽章
    },
    "nascent_bamboo_shoots": "QuestItem 120124",                                                   // 萌蘖的竹笋
    "warriors_spirit_swordfighting_arena_ticket": "QuestItem 120251",                              // 「演武传心」大赛入场券
    "fatui_stronghold_key": "QuestItem 120104",                                                    // 愚人众据点钥匙
    "energy_transformation_capacitor": "QuestItem 120064",                                         // 充能转化容器
    "soulferry-group": {
        "soulferry": "QuestItem 120086",                                                           // 「渡魂之舟」
        "khajnisut": "QuestItem 120087",                                                           // 「圣显厅」
        "border_fort": "QuestItem 120088",                                                         // 「边境堡垒」
        "king_deshrets_pillar": "QuestItem 120089",                                                // 「赤王之柱」
        "temple_of_gurabad": "QuestItem 120091",                                                   // 「居尔城神殿」
    },
    "activation_device": {
        "activation_device_the_mausoleum_of_king_deshret": "QuestItem 120092",                     // 激活器件·「赤王陵」
        "activation_device_deshrets_glass_goblet": "QuestItem 120093",                             // 激活器件·「赤王的水晶杯」
        "activation_device_soulferry": "QuestItem 120094",                                         // 激活器件·「渡魂之舟」
        "activation_device_khajnisut": "QuestItem 120095",                                         // 激活器件·「圣显厅」
        "activation_device_border_fort": "QuestItem 120096",                                       // 激活器件·「边境堡垒」
        "activation_device_king_deshrets_pillar": "QuestItem 120097",                              // 激活器件·「赤王之柱」
        "activation_device_temple_of_gurabad": "QuestItem 120099",                                 // 激活器件·「居尔城神殿」
    },
    "memories_of_the_eternal_oasis": {
        "memories_of_the_eternal_oasis_i": "QuestItem 120100",                                     // 永恒绿洲的记忆·一
        "memories_of_the_eternal_oasis_ii": "QuestItem 120101",                                    // 永恒绿洲的记忆·二
        "memories_of_the_eternal_oasis_iii": "QuestItem 120102",                                   // 永恒绿洲的记忆·三
    },
    "tadhlas_feather": "QuestItem 120103",                                                         // 塔德菈的翎羽
    "mysterious_stone-group": {
        "mysterious_stone_slate_i": "QuestItem 120107",                                            // 神秘的石板·一
        "mysterious_stone_slate_ii": "QuestItem 120108",                                           // 神秘的石板·二
        "mysterious_stone_slate_iii": "QuestItem 120109",                                          // 神秘的石板·三
        "mysterious_stone_slate_iv": "QuestItem 120110",                                           // 神秘的石板·四
        "mysterious_stone_slate_v": "QuestItem 120111",                                            // 神秘的石板·五
        "mysterious_stone_slate_vi": "QuestItem 120112",                                           // 神秘的石板·六
    },
    "internal_withdrawal_document": "QuestItem 120142",                                            // 内部撤离行动公文
    "preliminary_test_on_experimental_subject": "QuestItem 120143",                                // 关于实验用个体的初步检测
    "transfer_notification": "QuestItem 120144",                                                   // 转移通知文件
    "red_vultures_feather": "QuestItem 120201",                                                    // 赤鹫翎羽
    "scorpions_sting": "QuestItem 120202",                                                         // 毒蝎尾部
    "flying_serpents_horn": "QuestItem 120203",                                                    // 飞蛇之角
    "unattributed_ramen_voucher": "QuestItem 120217",                                              // 归属不明的拉面优惠券
    "ancient_stone_key": "QuestItem 120221",                                                       // 古老的石制钥匙
    "pipinghot_bamboo_shoot_soup": "QuestItem 120250",                                             // 热腾腾的腌笃鲜
    "strange_mushroom": "QuestItem 120245",                                                        // 异种蘑菇
    "nameless_taboo_medicine_of_the_royal_court": "QuestItem 120246",                              // 无名的王庭禁药
    "caravan_accounts": "QuestItem 120294",                                                        // 商队账务记录
    "ventis_note": "QuestItem 120257",                                                             // 来自温迪的纸条
    "winescented_letter": "QuestItem 120244",                                                      // 沾有酒香的信
    "strange_mushroomwatering_water": "QuestItem 120247",                                          // 异种蘑菇浇灌用水
    "food_and_lodging_arrangements": "QuestItem 120297",                                           // 来宾食宿安排
    "haniyyahs_gift_of_marvelous_jellies": "QuestItem 120317",                                     // 海妮耶的「妙妙琼脂」赠礼
    "picture_left_by_the_wisdom_seelie": "QuestItem 120293",                                       // 「知慧仙灵」留下的画片
    "dry_firewood-v3.6": "QuestItem 120234",                                                       // 干燥的木柴
    "nameless_adventurers_notes": "QuestItem 120345",                                              // 无名冒险家的记录
    "korybantes": {
        "korybantes_vedana": "QuestItem 120283",                                                   // 俱利般地·受
        "korybantes_rupa": "QuestItem 120284",                                                     // 俱利般地·色
        "korybantes_samjna": "QuestItem 120285",                                                   // 俱利般地·想
        "korybantes_sankhara": "QuestItem 120286",                                                 // 俱利般地·行
        "korybantes_vijnana": "QuestItem 120287",                                                  // 俱利般地·识
    },
    "korybantes_score": {
        "korybantes_score_vijnana": "QuestItem 120301",                                            // 俱利般地谱·识
        "korybantes_score_samjna": "QuestItem 120302",                                             // 俱利般地谱·想
        "korybantes_score_rupa": "QuestItem 120303",                                               // 俱利般地谱·色
        "korybantes_score_sankhara": "QuestItem 120304",                                           // 俱利般地谱·行
        "korybantes_score_vedana": "QuestItem 120305",                                             // 俱利般地谱·受
    },
    "in_pursuit_of_the_lost_inscription": "QuestItem 120316",                                      // 失落铭文之探求
    "juliens_luggage": "QuestItem 120290",                                                         // 于连的行李
    "juliens_sketch": "QuestItem 120291",                                                          // 于连的画稿
    "adventurers_experience": "QuestItem 120292",                                                  // 「冒险家的经验」
    "juliens_drawing_board": "QuestItem 120315",                                                   // 于连的画板
    "plump_harra_fruit": "QuestItem 120223",                                                       // 饱满的香辛果
    "juicy_zaytun_peach": "QuestItem 120224",                                                      // 多汁的墩墩桃
    "fresh_apple": "QuestItem 120225",                                                             // 新鲜的苹果
    "great_song_of_khvarena": "QuestItem 120273",                                                  // 灵光绝唱
    "schematic_clipped_inside_notes": "QuestItem 120274",                                          // 夹在笔记中的示意图
    "renes_investigation_notes": "QuestItem 120275",                                               // 雷内的调查笔记
    "notes_left_by_someone": "QuestItem 120276",                                                   // 某人留下的笔记
    "ancient_volume": "QuestItem 120277",                                                          // 古老的书卷
    "udumbara_pistil": "QuestItem 120278",                                                         // 「忧昙花」的花蕊
    "khvarena_inscription_fragment": {
        "khvarena_inscription_fragment-v3.6-0": "QuestItem 120279",                                // 灵光铭文的残片
        "khvarena_inscription_fragment-v3.6-1": "QuestItem 120280",                                // 灵光铭文的残片
        "khvarena_inscription_fragment-v3.6-2": "QuestItem 120281",                                // 灵光铭文的残片
        "khvarena_inscription_fragment-v3.6-3": "QuestItem 120282",                                // 灵光铭文的残片
    },
    "mysterious_energy_block": "QuestItem 120288",                                                 // 神秘的能量块
    "relic_replica_container": {
        "relic_replica_container_i": "QuestItem 120298",                                           // 文物模型·之一
        "relic_replica_container_ii": "QuestItem 120299",                                          // 文物模型·之二
        "relic_replica_container_iii": "QuestItem 120300",                                         // 文物模型·之三
    },
    "box_of_special_potions": "QuestItem 120322",                                                  // 装有「特殊药剂」的盒子
    "food_seeds": "QuestItem 120335",                                                              // 食物种子
    "emberglow_leaf": "QuestItem 120354",                                                          // 蕴光之叶
    "king_of_invokations": "QuestItem 120336",                                                     // 《召唤王》
    "beautifullywrapped_gift_box": "QuestItem 120382",                                             // 包装精美的礼盒
    "ripe_grapes": "QuestItem 120383",                                                             // 成熟的葡萄
    "old_gear": "QuestItem 120318",                                                                // 老旧的齿轮
    "ancient_hexcleansing_remedy": "QuestItem 120339",                                             // 破除魔咒的古老药剂
    "sadifes_marked_map": "QuestItem 120355",                                                      // 赛达菲的标记地图
    "sadifes_case": "QuestItem 120356",                                                            // 赛达菲的箱子
    "memento_collection_box": "QuestItem 120309",                                                  // 「见证物」的收纳盒
    "returning_curios_memento": {
        "returning_curios_memento_i": "QuestItem 120306",                                          // 千奇澴回的见证物·其一
        "returning_curios_memento_ii": "QuestItem 120307",                                         // 千奇澴回的见证物·其二
        "returning_curios_memento_iii": "QuestItem 120308",                                        // 千奇澴回的见证物·其三
    },
    "mysterious_mora_pocketwatch": "QuestItem 120310",                                             // 神秘摩拉状怀表
    "mural_fragment": {
        "mural_fragment_swirling_clouds": "QuestItem 120311",                                      // 壁画残片·流旋绮云
        "mural_fragment_central_hub": "QuestItem 120312",                                          // 壁画残片·核心轮縠
        "mural_fragment_sky_keep": "QuestItem 120313",                                             // 壁画残片·天空高城
        "mural_fragment_flower_of_the_valley": "QuestItem 120314",                                 // 壁画残片·深谷之花
    },
    "mountaineering_rope": "QuestItem 120319",                                                     // 登山绳
    "familiarlooking_candy_box": "QuestItem 120320",                                               // 似曾相识的糖果盒
    "travel_lamp": "QuestItem 120321",                                                             // 旅行灯
    "key_to_the_castles_secret_chamber": "QuestItem 120338",                                       // 古堡密室的钥匙
    "the_great_escape_prop_book": "QuestItem 120340",                                              // 《绝境高飞》道具书
    "prince_qubads_intaglio": "QuestItem 120387",                                                  // 科巴德王子的印珠
    "absolutionseekers_testament": "QuestItem 120462",                                             // 负罪求赎者所遗
    // #endregion quest_items:3.x

    // #region quest_items:4.x 4.x 时期
    "fibery_romaritime_flowers": "QuestItem 120572",                                               // 纤维型海露花
    "magic_pocket": "QuestItem 120575",                                                            // 魔术口袋
    "magic_pocket_materials": "QuestItem 120574",                                                  // 魔术口袋制作材料
    "gift_of_parting": "QuestItem 120428",                                                         // 「离别」的赠礼
    "jabberwocks_holy_sword": "QuestItem 120461",                                                  // 「贾巴沃克圣剑」
    "red_stone": "QuestItem 120432",                                                               // 「红色的石头」
    "enigmatic_page": {
        "enigmatic_page_i": "QuestItem 120342",                                                    // 神秘的书页·其一
        "enigmatic_page_ii": "QuestItem 120343",                                                   // 神秘的书页·其二
        "enigmatic_page_iii": "QuestItem 120344",                                                  // 神秘的书页·其三
        "enigmatic_page_iv": "QuestItem 120463",                                                   // 神秘的书页·其四
        "enigmatic_page_v": "QuestItem 120464",                                                    // 神秘的书页·其五
        "enigmatic_page_vi": "QuestItem 120465",                                                   // 神秘的书页·其六
        "enigmatic_page_vii": "QuestItem 120466",                                                  // 神秘的书页·其七
        "enigmatic_page_viii": "QuestItem 120467",                                                 // 神秘的书页·其八
        "enigmatic_page_ix": "QuestItem 120468",                                                   // 神秘的书页·其九
        "enigmatic_page_x": "QuestItem 120469",                                                    // 神秘的书页·其十
        "enigmatic_page_xi": "QuestItem 120470",                                                   // 神秘的书页·其十一
        "enigmatic_page_xii": "QuestItem 120471",                                                  // 神秘的书页·其十二
        "enigmatic_page_xiii": "QuestItem 120472",                                                 // 神秘的书页·其十三
    },
    "typewriter_keycap": "QuestItem 120437",                                                       // 打字机的键帽
    "strange_ore": "QuestItem 120475",                                                             // 奇异的矿石
    "pucas_token": "QuestItem 120576",                                                             // 芙佳的「信物」
    "holy_blade_of_narzissenkreuz-v4.0": "QuestItem 120434",                                       // 「水仙十字圣剑」
    "holy_blade_of_narzissenkreuz-v4.2": "QuestItem 120723",                                       // 水仙十字圣剑
    "suspicious_fowl": "QuestItem 120571",                                                         // 可疑的禽肉
    "melody_of_vesta": "QuestItem 120473",                                                         // 维斯塔之歌
    "topyass_token": "QuestItem 120474",                                                           // 托皮娅的「信物」
    "enhanced_truesight_potion": "QuestItem 120488",                                               // 「真视药剂」特化版
    "mysterious_core": "QuestItem 120521",                                                         // 神秘的核心
    "special_clock": "QuestItem 120476",                                                           // 特制的钟表
    "heavy_box-v4.0": "QuestItem 120443",                                                          // 沉重的箱子
    "bait": "QuestItem 120490",                                                                    // 鱼饵
    "heavy_pack": "QuestItem 120384",                                                              // 沉甸甸的包裹
    "a_jar_of_fry": "QuestItem 120386",                                                            // 一罐鱼苗
    "specially_cooked_fish": "QuestItem 120487",                                                   // 特制鱼肉
    "strange_part": "QuestItem 120337",                                                            // 奇特的零件
    "active_odor_imitating_bait": "QuestItem 120374",                                              // 「气息模拟主动诱饵」
    "submerged_box": {
        "submerged_box-v4.0-0": "QuestItem 120376",                                                // 沉没的箱子
        "submerged_box-v4.0-1": "QuestItem 120377",                                                // 沉没的箱子
    },
    "delightful_encounter": "QuestItem 120429",                                                    // 「美好相遇」
    "treasure": "QuestItem 120433",                                                                // 「宝物」
    "green_feather_accessory": "QuestItem 120436",                                                 // 墨绿羽饰
    "marcotte": "QuestItem 120439",                                                                // 「茉洁」
    "lakelight": "QuestItem 120440",                                                               // 「湖光」
    "tidalga": "QuestItem 120441",                                                                 // 「汐藻」
    "fry": "QuestItem 120442",                                                                     // 鱼苗
    "coffee_brewing_ingredients": "QuestItem 120486",                                              // 咖啡调制材料
    "drained_conch_cup": "QuestItem 120522",                                                       // 枯竭之螺杯
    "childes_vision": "QuestItem 120573",                                                          // 公子的「神之眼」
    "processed_widget": "QuestItem 120524",                                                        // 加工完成的工件
    "unprocessed_widget": "QuestItem 120523",                                                      // 未加工的工件
    "mutual_aid_network_advertisement": "QuestItem 120640",                                        // 互助会的宣传册
    "hat": "QuestItem 120660",                                                                     // 帽子
    "fresh_jueyun_chili-v4.2": "QuestItem 120641",                                                 // 新鲜的绝云椒椒
    "fresh_berries": "QuestItem 120642",                                                           // 新鲜的树莓
    "arkhium_inhibitor_condenser_component": "QuestItem 120611",                                   // 始基矿抑制器冷凝部件
    "empty_bottle": "QuestItem 120447",                                                            // 空瓶
    "key-v4.2": "QuestItem 120448",                                                                // 「密钥」
    "pankration_fonta_cup": "QuestItem 120526",                                                    // 「拳力斗技」枫达奖杯
    "tears_among_the_stars": "QuestItem 129001",                                                   // 星间之泪
    "material_for_thelxies_weapon": "QuestItem 120596",                                            // 特尔克西的武器材料
    "material_for_thelxies_crown": "QuestItem 120597",                                             // 特尔克西的王冠材料
    "persona": "QuestItem 120721",                                                                 // 「人格」
    "sir_arthurs_wing": "QuestItem 120536",                                                        // 亚瑟先生的翅膀
    "sir_arthurs_body": "QuestItem 120537",                                                        // 亚瑟先生的身体
    "sir_arthurs_head": "QuestItem 120538",                                                        // 亚瑟先生的脑袋
    "rusty_iron_key": "QuestItem 120719",                                                          // 锈蚀的铁钥匙
    "old_insignia-v4.2": "QuestItem 120720",                                                       // 老旧的徽记
    "tripod": "QuestItem 120747",                                                                  // 三脚架
    "nadias_token": "QuestItem 120748",                                                            // 纳蒂亚的信物
    "tiny_conch": "QuestItem 120749",                                                              // 小小的海螺
    "diving_set": "QuestItem 120750",                                                              // 潜水套装
    "sunken_coin_pouch": "QuestItem 120751",                                                       // 沉水的钱袋
    "marvelous_jelly_improved_fontaine_edition": "QuestItem 120714",                               // 「妙妙琼脂·枫丹改良版」
    "gear_drivetrain": "QuestItem 120323",                                                         // 齿轮传动器
    "credit_coupons": "QuestItem 120400",                                                          // 特许券
    "the_art_of_negotiation": "QuestItem 120401",                                                  // 《交涉的艺术》
    "beautifullywritten_letter": "QuestItem 120438",                                               // 「笔迹娟秀的信」
    "pure_pinecone": "QuestItem 120446",                                                           // 纯洁松果
    "experimental_crystal_light_path_component": "QuestItem 120454",                               // 实验型晶体光路器件
    "punched_tape": {
        "punched_tape-v4.2-0": "QuestItem 120455",                                                 // 打孔纸带
        "punched_tape-v4.2-1": "QuestItem 120456",                                                 // 打孔纸带
        "punched_tape-v4.2-2": "QuestItem 120457",                                                 // 打孔纸带
        "punched_tape-v4.2-3": "QuestItem 120598",                                                 // 打孔纸带
        "punched_tape-v4.2-4": "QuestItem 120599",                                                 // 打孔纸带
        "soaked_punched_tape": "QuestItem 120527",                                                 // 湿漉漉的打孔纸带
    },
    "arkhium_lumenite-group": {
        "mysterious_ore": "QuestItem 120458",                                                      // 神秘的矿石
       "arkhium_stock": "QuestItem 120459",                                                        // 始基矿胚料
       "arkhium_lumenite": "QuestItem 120460",                                                     // 始基矿辉晶
    },
    "credit_coupons_for_use_during_investigation": "QuestItem 120489",                             // 调查用特许券
    "fortune_slip": {
        "fortune_slip-v4.2-0": "QuestItem 120491",                                                 // 幸运签
        "fortune_slip-v4.2-1": "QuestItem 120492",                                                 // 幸运签
        "fortune_slip-v4.2-2": "QuestItem 120493",                                                 // 幸运签
        "fortune_slip-v4.2-3": "QuestItem 120494",                                                 // 幸运签
        "fortune_slip-v4.2-4": "QuestItem 120495",                                                 // 幸运签
        "fortune_slip-v4.2-5": "QuestItem 120496",                                                 // 幸运签
        "fortune_slip-v4.2-6": "QuestItem 120497",                                                 // 幸运签
        "fortune_slip-v4.2-7": "QuestItem 120498",                                                 // 幸运签
        "fortune_slip-v4.2-8": "QuestItem 120499",                                                 // 幸运签
        "fortune_slip-v4.2-9": "QuestItem 120500",                                                 // 幸运签
        "fortune_slip-v4.2-10": "QuestItem 120501",                                                // 幸运签
        "fortune_slip-v4.2-11": "QuestItem 120502",                                                // 幸运签
        "fortune_slip-v4.2-12": "QuestItem 120503",                                                // 幸运签
        "fortune_slip-v4.2-13": "QuestItem 120504",                                                // 幸运签
        "fortune_slip-v4.2-14": "QuestItem 120505",                                                // 幸运签
        "fortune_slip-v4.2-15": "QuestItem 120506",                                                // 幸运签
        "fortune_slip-v4.2-16": "QuestItem 120507",                                                // 幸运签
        "fortune_slip-v4.2-17": "QuestItem 120508",                                                // 幸运签
        "fortune_slip-v4.2-18": "QuestItem 120509",                                                // 幸运签
        "fortune_slip-v4.2-19": "QuestItem 120510",                                                // 幸运签
        "fortune_slip-v4.2-20": "QuestItem 120511",                                                // 幸运签
        "fortune_slip-v4.2-21": "QuestItem 120512",                                                // 幸运签
        "fortune_slip-v4.2-22": "QuestItem 120513",                                                // 幸运签
        "fortune_slip-v4.2-23": "QuestItem 120514",                                                // 幸运签
        "fortune_slip-v4.2-24": "QuestItem 120515",                                                // 幸运签
        "fortune_slip-v4.2-25": "QuestItem 120516",                                                // 幸运签
        "fortune_slip-v4.2-26": "QuestItem 120517",                                                // 幸运签
        "fortune_slip-v4.2-27": "QuestItem 120518",                                                // 幸运签
        "fortune_slip-v4.2-28": "QuestItem 120519",                                                // 幸运签
        "fortune_slip-v4.2-29": "QuestItem 120520",                                                // 幸运签
    },
    "spur_gear": {
        "spur_gear_c": "QuestItem 120528",                                                         // 正齿轮「C」
        "spur_gear_c_2": "QuestItem 120529",                                                       // 正齿轮「C」
        "spur_gear_t": "QuestItem 120530",                                                         // 正齿轮「T」
    },
    "leftover_poissonchant_pie": "QuestItem 120540",                                               // 吃剩的「鱼鱼咏唱派」
    "mora_candy": "QuestItem 120555",                                                              // 摩拉糖果
    "quality_wooden_board": "QuestItem 120556",                                                    // 良质木板
    "the_boar_princess_viii": "QuestItem 120557",                                                  // 野猪公主·卷八
    "casket_of_tomes_secondhand": "QuestItem 120558",                                              // 秘典之盒（转卖）
    "idol_poster": "QuestItem 120559",                                                             // 偶像海报
    "cute_doll": "QuestItem 120560",                                                               // 可爱玩偶
    "beast_trap": "QuestItem 120561",                                                              // 捕兽夹
    "marvelous_bird_egg": "QuestItem 120562",                                                      // 神奇鸟蛋
    "delicious_tea_leaves": "QuestItem 120563",                                                    // 美味的茶叶
    "pure_water_case": "QuestItem 120564",                                                         // 「纯洁之水」（整箱）
    "fonta_sweet_sakura": "QuestItem 120565",                                                      // 「枫达·轻甜绯樱」
    "fonta_red_berry_blast": "QuestItem 120566",                                                   // 「枫达·赤果合味」
    "handwheel": {
        "handwheel-v4.2-0": "QuestItem 120593",                                                    // 手轮
        "handwheel-v4.2-1": "QuestItem 120594",                                                    // 手轮
        "handwheel-v4.2-2": "QuestItem 120595",                                                    // 手轮
    },
    "special_report": {
        "special_report-v4.2-0": "QuestItem 120612",                                               // 「特别报告」
        "special_report-v4.2-1": "QuestItem 120613",                                               // 「特别报告」
    },
    "rainbow_roses_ideals-group": {
        "liams_ballad-v4.2-0": "QuestItem 120621",                                                 // 利亚姆的高歌
        "liams_ballad-v4.2-1": "QuestItem 120629",                                                 // 利亚姆的高歌
        "rocky_avildsens_disappearance-v4.2-0": "QuestItem 120622",                                // 罗基·艾威尔森的失落
        "rocky_avildsens_disappearance-v4.2-1": "QuestItem 120630",                                // 罗基·艾威尔森的失落
        "athoss_confession-v4.2-0": "QuestItem 120623",                                            // 阿托斯的供词
        "athoss_confession-v4.2-1": "QuestItem 120631",                                            // 阿托斯的供词
        "parkers_hopes-v4.2-0": "QuestItem 120624",                                                // 帕克的期冀
        "parkers_hopes-v4.2-1": "QuestItem 120632",                                                // 帕克的期冀
        "barrows_expectations-v4.2-0": "QuestItem 120625",                                         // 巴罗的期冀
        "barrows_expectations-v4.2-1": "QuestItem 120633",                                         // 巴罗的期冀
        "autumns_regrets-v4.2-0": "QuestItem 120626",                                              // 秋的悔意
        "autumns_regrets-v4.2-1": "QuestItem 120634",                                              // 秋的悔意
        "rouges_writings-v4.2-0": "QuestItem 120627",                                              // 鲁热的信条
        "rouges_writings-v4.2-1": "QuestItem 120635",                                              // 鲁热的信条
        "freemans_announcement-v4.2-0": "QuestItem 120628",                                        // 弗里曼的宣言
        "freemans_announcement-v4.2-1": "QuestItem 120636",                                        // 弗里曼的宣言
        "rainbow_roses_ideals": "QuestItem 120637",                                                // 虹彩蔷薇的理想
    },
    "file_box": {
        "leftside_table_file_box": "QuestItem 120638",                                             // 左边桌上的卷宗箱
        "rightside_table_file_box": "QuestItem 120639",                                            // 右边桌上的卷宗箱
    },
    "full_pankration_fonta_cup": "QuestItem 120643",                                               // 满载的「拳力斗技」枫达奖杯
    "experimental_drink_no": {
        "experimental_drink_no_1": "QuestItem 120644",                                             // 「实验饮品·一号」
        "experimental_drink_no_2": "QuestItem 120645",                                             // 「实验饮品·二号」
        "experimental_drink_no_3": "QuestItem 120646",                                             // 「实验饮品·三号」
        "experimental_drink_no_4": "QuestItem 120647",                                             // 「实验饮品·四号」
        "experimental_drink_no_5": "QuestItem 120648",                                             // 「实验饮品·五号」
        "experimental_drink_no_6": "QuestItem 120649",                                             // 「实验饮品·六号」
        "experimental_drink_no_7": "QuestItem 120650",                                             // 「实验饮品·七号」
        "experimental_drink_no_8": "QuestItem 120651",                                             // 「实验饮品·八号」
    },
    "academic_assembly_hall_picture": "QuestItem 120657",                                          // 「学术会堂」的画片
    "dodocos_bombtastic_adventure": {
        "dodocos_bombtastic_adventure-v4.2-0": "QuestItem 120658",                                 // 嘟嘟可轰轰奇遇记
        "dodocos_bombtastic_adventure-v4.2-1": "QuestItem 120659",                                 // 嘟嘟可轰轰奇遇记
    },
    "dry_firewood-v4.2": "QuestItem 120664",                                                       // 干燥的木柴
    "special_key": {
        "special_key-v4.2-0": "QuestItem 120665",                                                  // 特殊的钥匙
        "special_key-v4.2-1": "QuestItem 120666",                                                  // 特殊的钥匙
        "special_key-v4.2-2": "QuestItem 120667",                                                  // 特殊的钥匙
        "special_key-v4.2-3": "QuestItem 120668",                                                  // 特殊的钥匙
    },
    "fontaine_research_institute_of_kinetic_energy_engineering_certificate": {
        "fontaine_research_institute_of_kinetic_energy_engineering_certificate-v4.2-0": "QuestItem 120669", // 枫丹动能工程科学研究院奖励状
        "fontaine_research_institute_of_kinetic_energy_engineering_certificate-v4.2-1": "QuestItem 120670", // 枫丹动能工程科学研究院奖励状
    },
    "teardrop_key": "QuestItem 120671",                                                            // 泪滴之钥
    "blanches_letter": "QuestItem 120699",                                                         // 布兰奇的信
    "location_materials-group": {
        "location_no_1_materials": "QuestItem 120702",                                             // 一号地点的资料
        "location_no_2_materials": "QuestItem 120703",                                             // 二号地点的资料
        "location_no_3_materials": "QuestItem 120704",                                             // 三号地点的资料
    },
    "iridescent_glory": "QuestItem 120705",                                                        // 「虹彩荣耀」
    "unlocked_treasure": "QuestItem 120722",                                                       // 开启的「宝物」
    "a_new_lifes_beginning": "QuestItem 120726",                                                   // 「新生活的开始」
    "root_cycle": {
        "root_cycle-v4.2-0": "QuestItem 120730",                                                   // 根源之轮
        "root_cycle-v4.2-1": "QuestItem 120731",                                                   // 根源之轮
        "root_cycle-v4.2-2": "QuestItem 120732",                                                   // 根源之轮
    },
    "simple_vault_key": {
        "simple_vault_key_i": "QuestItem 120733",                                                  // 简易宝库钥匙·其一
        "simple_vault_key_ii": "QuestItem 120734",                                                 // 简易宝库钥匙·其二
        "simple_vault_key_iii": "QuestItem 120735",                                                // 简易宝库钥匙·其三
    },
    "foggy_forest_branch": "QuestItem 120745",                                                     // 幽林枝
    "mysterious_xenochromatic_crystal": "QuestItem 120760",                                        // 神秘的异色结晶石
    "map_fragment": "QuestItem 120762",                                                            // 地图的残页
    "small_key": "QuestItem 120763",                                                               // 小钥匙
    "spina_di_rosula_uniform_gift_box": "QuestItem 120715",                                        // 刺玫会制服礼盒（4.3；4.2 为占位）
    "strangelyshaped_key": "QuestItem 120716",                                                     // 样式奇特的钥匙（4.3；4.2 为占位）
    "arataki_gangs_instant_ramen": "QuestItem 120744",                                             // 荒泷派的便携拉面
    "autumns_gift": {
        "autumns_gift-v4.3-0": "QuestItem 120759",                                                 // 秋的礼物
        "autumns_gift-v4.3-1": "QuestItem 120807",                                                 // 秋的礼物
    },
    "recruitment_notice-v4.3-0": "QuestItem 120761",                                               // 招工说明
    "shooting_practice_optical_lenses": "QuestItem 120796",                                        // 「射击演练光学镜片」
    "recruitment_notice-v4.3-1": "QuestItem 120803",                                               // 招工说明
    "package_for_the_leroy_family": "QuestItem 120808",                                            // 勒鲁瓦家的包裹
    "xuanlian_sacred_water": "QuestItem 120841",                                                   // 「悬练仙水」
    "ancient_tree_branch": "QuestItem 120724",                                                     // 古树树枝
    "picture_lotus_pond_beneath_the_moon-group": {
        "picture_lotus_pond_beneath_the_moon": "QuestItem 120615",                                 // 画片-明月荷塘
        "picture_guests_of_qiaoying": "QuestItem 120616",                                          // 画片-翘英嘉客
        "picture_tranquil_jademouth": "QuestItem 120617",                                          // 画片-静水宝玦
        "picture_mt_xuanlian": "QuestItem 120618",                                                 // 画片-山如悬练
    },
    "chenyu_vale_scenery_guide": "QuestItem 120619",                                               // 沉玉谷风光指南
    "wangshan_hall_backup_key": "QuestItem 120754",                                                // 王山厅备用钥匙
    "the_paimon_special": "QuestItem 120755",                                                      // 派蒙特制心意料理
    "wolius_drilling_device": "QuestItem 120758",                                                  // 斡流的钻探装置
    "carp_spirit_orb": "QuestItem 120769",                                                         // 苍鲤灵珠
    "ruin_machine_core-v4.4": "QuestItem 120785",                                                  // 遗迹机关的核心
    "jade_fragment": {
        "jade_fragment_left": "QuestItem 120786",                                                  // 玉玦断片·左
        "jade_fragment_right": "QuestItem 120787",                                                 // 玉玦断片·右
    },
    "fragrant_wood": {
        "fragrant_wood_huangcong": "QuestItem 120788",                                             // 香木「黄琮」
        "fragrant_wood_chizhang": "QuestItem 120789",                                              // 香木「赤璋」
    },
    "strange_key": "QuestItem 120792",                                                             // 奇特的钥匙
    "forgotten_key-group": {
        "forgotten_key_i": "QuestItem 120812",                                                     // 遗落的钥匙·其一
        "forgotten_key_ii": "QuestItem 120813",                                                    // 遗落的钥匙·其二
    },
    "ancient_jade_cup": "QuestItem 120842",                                                        // 古老的玉盏
    "someones_ledger": "QuestItem 120843",                                                         // 谁人的账本
    "votive_rainjade": "QuestItem 120845",                                                         // 「祀珑」
    "ancient_city_key": "QuestItem 120853",                                                        // 古城垣钥匙
    "rustworn_key-v4.4": "QuestItem 120854",                                                       // 生锈的钥匙
    "fish_seized_from_a_pelicans_mouth": "QuestItem 120857",                                       // 从「鹈鹕」嘴里抢下的鱼
    "lovely_lumitoile": "QuestItem 120810",                                                        // 漂亮的幽光星星
    "beauteous_beryl_conch": "QuestItem 120855",                                                   // 漂亮的苍晶螺
    "ravishing_romaritime_flower": "QuestItem 120856",                                             // 漂亮的海露花
    "felix_felicium": "QuestItem 120864",                                                          // 「幸运祝福」
    "lynettes_envelope": "QuestItem 120870",                                                       // 琳妮特的信封
    "ancient_score": "QuestItem 120794",                                                           // 古老的曲谱
    "mini_phonograph": "QuestItem 120852",                                                         // 小型留声机
    "blank_score": "QuestItem 120793",                                                             // 空白曲谱
    "lost_grimoire": "QuestItem 120795",                                                           // 遗落的魔导书
    "restored_score-group": {
        "pages_from_a_lost_score_i": "QuestItem 120873",                                           // 遗落的曲谱残页·其一
        "pages_from_a_lost_score_ii": "QuestItem 120917",                                          // 遗落的曲谱残页·其二
        "restored_score": "QuestItem 120872",                                                      // 修复完好的曲谱
    },
    "a_ridiculously_common_branch": "QuestItem 120874",                                            // 随处可见的树枝
    "i_got_reincarnated_as_an_onikabuto_and_flipped_the_world_upside_down": "QuestItem 120880",    // 《转生成为鬼兜虫然后撞翻世界》
    "treasure_map_with_the_vaults_location": "QuestItem 120931",                                   // 指示宝库位置的「藏宝图」
    "concentrated_transoceanic_pearl": "QuestItem 120865",                                         // 浓缩的异海凝珠
    "tainted_hydro_phantasm_extract": "QuestItem 120866",                                          // 浊水幻灵的提取物
    "criminals_testimony": "QuestItem 120891",                                                     // 犯人的口供
    "group_photo_from_an_unknown_time": {
        "group_photo_from_an_unknown_time-v4.7-0": "QuestItem 120894",                             // 不知何时留下的合影
        "group_photo_from_an_unknown_time-v4.7-1": "QuestItem 120928",                             // 不知何时留下的合影
    },
    "marechaussee_hunter_judgment_day_character_album": {
        "marechaussee_hunter_judgment_day_character_album-v4.7-0": "QuestItem 120932",             // 《逐影猎人：审判之时》角色纪念册
        "marechaussee_hunter_judgment_day_character_album-v4.7-1": "QuestItem 120971",             // 《逐影猎人：审判之时》角色纪念册
        "marechaussee_hunter_judgment_day_character_album-v4.7-2": "QuestItem 120972",             // 《逐影猎人：审判之时》角色纪念册
        "marechaussee_hunter_judgment_day_character_album-v4.7-3": "QuestItem 120973",             // 《逐影猎人：审判之时》角色纪念册
        "marechaussee_hunter_judgment_day_character_album-v4.7-4": "QuestItem 120974",             // 《逐影猎人：审判之时》角色纪念册
        "marechaussee_hunter_judgment_day_character_album-v4.7-5": "QuestItem 120975",             // 《逐影猎人：审判之时》角色纪念册
        "marechaussee_hunter_judgment_day_character_album-v4.7-6": "QuestItem 120976",             // 《逐影猎人：审判之时》角色纪念册
        "marechaussee_hunter_judgment_day_character_album-v4.7-7": "QuestItem 120977",             // 《逐影猎人：审判之时》角色纪念册
    },
    "magic_tonic-group": {
        "a_setting_sun_that_never_sets": "QuestItem 121007",                                       // 「永远高挂的落日」
        "a_dragon_that_cannot_fly": "QuestItem 121008",                                            // 「岸上游泳的鱼儿」
        "a_moon_that_only_shines_at_night": "QuestItem 121009",                                    // 「夜晚显现的明月」
        "magic_tonic": "QuestItem 121010",                                                         // 「魔水」
    },
    "brickstacks_longrange_lamp": "QuestItem 120888",                                              // 叠架远光灯
    "secret_elixir": "QuestItem 120925",                                                           // 「秘药」
    "guards_spear": "QuestItem 120926",                                                            // 卫兵长矛
    "great_clockwork_key": "QuestItem 120863",                                                     // 伟大发条
    "fell_dragons_scale-group": {
        "a_weaponlike_dragon_horn": "QuestItem 120889",                                            // 如同「武具」般的龙角
        "fell_dragons_scale": "QuestItem 120890",                                                  // 邪龙的邪鳞
    },
    "scattered_star": "QuestItem 120893",                                                          // 散落的星星
    "special_pickaxe": "QuestItem 120918",                                                         // 特殊矿镐
    "goddesss_manuscript": {
        "goddesss_manuscript_i": "QuestItem 120919",                                               // 女神的手稿·其一
        "goddesss_manuscript_ii": "QuestItem 120920",                                              // 女神的手稿·其二
        "goddesss_manuscript_iii": "QuestItem 120921",                                             // 女神的手稿·其三
    },
    "fell_dragons_picturebook": "QuestItem 121016",                                                // 「邪龙」绘卷
    "dreams_of_the_ancient_capital": "QuestItem 121017",                                           // 《旧都梦夜奇谭》
    // #endregion quest_items:4.x

    // #region quest_items:5.x 5.x 时期
    "ateas_talisman": "QuestItem 121051",                                                          // 阿伽娅的护身符
    "uthabiti": "QuestItem 120984",                                                                // 「乌沙博蒂」
    "aminas_coin_pouch": "QuestItem 121030",                                                       // 阿米娜的钱袋
    "kaulus_recommended_expedition_equipment": "QuestItem 121031",                                 // 卡乌鲁推荐的探险装备
    "photo_with_ata": {
        "photo_with_ata-v5.0-0": "QuestItem 121032",                                               // 与阿塔的合照
        "photo_with_ata-v5.0-1": "QuestItem 121047",                                               // 与阿塔的合照
    },
    "expedition_equipment_purchased_by_mualani": {
        "expedition_equipment_purchased_by_mualani-v5.0-0": "QuestItem 121033",                    // 玛拉妮购置的探险装备
        "expedition_equipment_purchased_by_mualani-v5.0-1": "QuestItem 121045",                    // 玛拉妮购置的探险装备
        "expedition_equipment_purchased_by_mualani-v5.0-2": "QuestItem 121046",                    // 玛拉妮购置的探险装备
    },
    "fresh_sprayfeather_gill": "QuestItem 121042",                                                 // 新鲜的浪沫羽鳃
    "map_left_behind_by_the_first_chief": "QuestItem 121028",                                      // 初代首领留下的地图
    "talisman_of_waxaklahun_ubah_kan": "QuestItem 120871",                                         // 瓦萨克拉胡巴肯的护符
    "iridescent_inscription_fragment": "QuestItem 120965",                                         // 镌光铭印的残片
    "fresh_sour_sauce_ceviche": "QuestItem 120956",                                                // 新鲜的酸汁腌鱼
    "couriers_trial_keystone": "QuestItem 120867",                                                 // 讯使试炼的钥石
    "crude_obsidian_statue": "QuestItem 120929",                                                   // 粗糙的黑曜石像
    "shattered_night_jade": "QuestItem 121004",                                                    // 残夜的碎玉
    "greenedged_paper_slip": "QuestItem 120939",                                                   // 边缘绿油油的纸
    "star_shard": "QuestItem 120927",                                                              // 星星碎片
    "dopey_dazzlers_notes_on_graffiti": "QuestItem 121037",                                        // 「炫彩呆子」的涂鸦手记
    "cazcals_hora_special_care_kit": "QuestItem 120970",                                           // 卡兹加的「霍莱专用护理套装」
    "key_with_notches": {
        "key_with_frontal_notches": "QuestItem 120884",                                            // 豁口在前的钥匙
        "key_with_centered_notches": "QuestItem 120885",                                           // 豁口在中的钥匙
        "key_with_rear_notches": "QuestItem 120886",                                               // 豁口在后的钥匙
    },
    "night_jade": "QuestItem 120916",                                                              // 夜之玉
    "red_metal_key": "QuestItem 120930",                                                           // 赤色的金属钥匙
    "a_gem_meant_as_a_gift": "QuestItem 120957",                                                   // 作为礼物的宝石
    "jewel_artisans_toolbox-group": {
        "jewel_artisans_toolbox": "QuestItem 120958",                                              // 珠宝工匠的工具箱
        "jewel_artisans_box_of_parts": "QuestItem 120959",                                         // 珠宝工匠的零件箱
    },
    "golden_entreaty": {
        "golden_entreaty-v5.0": "QuestItem 120968",                                                // 通牒金盘
        "golden_entreaty-v5.2": "QuestItem 121145",                                                // 通牒金盘
    },
    "purposebuilt_grappling_hook": "QuestItem 120986",                                             // 特制钩索
    "ordinary_obsidian": "QuestItem 120987",                                                       // 普通的黑曜石
    "broken_graffitimarked_stone": "QuestItem 121003",                                             // 绘有涂鸦的裂石
    "contending_spark": "QuestItem 121006",                                                        // 角逐火簇
    "oguns_testimony": "QuestItem 121011",                                                         // 奥贡的证言
    "pampas_testimony": "QuestItem 121012",                                                        // 潘帕的证言
    "the_locusts_purchase_invoice": "QuestItem 121013",                                            // 蚱蜢派的采买清单
    "anelas_testimony": "QuestItem 121014",                                                        // 阿妮拉的证言
    "missing_package": "QuestItem 121019",                                                         // 丢失的快件
    "damaged_package": "QuestItem 121020",                                                         // 污损的快件
    "damaged_letter": "QuestItem 121021",                                                          // 破损的信件
    "slightly_squashed_package": "QuestItem 121022",                                               // 歪歪扭扭的快件
    "torn_letter": "QuestItem 121023",                                                             // 裂了口的信件
    "acats_package": "QuestItem 121024",                                                           // 爱雅的快件
    "chancas_letter": "QuestItem 121025",                                                          // 夏安卡的信件
    "imixs_package": "QuestItem 121026",                                                           // 伊蜜的快件
    "tirdas_letter": "QuestItem 121027",                                                           // 蒂尔妲的信件
    "path_of_turnfire": "QuestItem 121035",                                                        // 回火之路
    "key_to_somewhere": "QuestItem 121044",                                                        // 某处的钥匙
    "commemorative_photo_of_you_and_mualani": {
        "commemorative_photo_of_you_and_mualani-v5.0-0": "QuestItem 121048",                       // 你与玛拉妮的纪念合照
        "commemorative_photo_of_you_and_mualani-v5.0-1": "QuestItem 121049",                       // 你与玛拉妮的纪念合照
    },
    "shiny_shell": "QuestItem 121050",                                                             // 亮闪闪的贝壳
    "wooden_model_alpaca": "QuestItem 121052",                                                     // 绵驮兽木像
    "strange_saurian_cart_key": "QuestItem 121053",                                                // 奇怪的运龙车钥匙
    "scarlet_phlogiston_honey_pearl": "QuestItem 121085",                                          // 赤红燃素蜜珠
    "tequil_the_brave": {
        "somewhat_aged_copy_of_tequil_the_brave": "QuestItem 121070",                              // 略显陈旧的《勇敢的特奎》
        "spanking_new_copy_of_tequil_the_brave": "QuestItem 121071",                               // 整洁崭新的《勇敢的特奎》
    },
    "tepals_tattered_notes": "QuestItem 121099",                                                   // 特帕尔的残缺手记
    "a_nameless_adventurers_notes": {
        "a_nameless_adventurers_notes-v5.2-0": "QuestItem 121079",                                 // 无名冒险家的笔记
        "a_nameless_adventurers_notes-v5.2-1": "QuestItem 121080",                                 // 无名冒险家的笔记
        "a_nameless_adventurers_notes-v5.2-2": "QuestItem 121081",                                 // 无名冒险家的笔记
        "a_nameless_adventurers_notes-v5.2-3": "QuestItem 121122",                                 // 无名冒险家的笔记
    },
    "perfect_heart_of_the_sacred_dragon-group": {
        "ancient_jadestone_fragment": "QuestItem 120952",                                          // 古老的玉石碎片
        "perfect_heart_of_the_sacred_dragon": "QuestItem 120953",                                  // 完美的圣龙之心
    },
    "waterrusted_key": "QuestItem 120951",                                                         // 被水锈蚀的钥匙
    "ancient_flint_key": "QuestItem 121005",                                                       // 古老的燧石钥匙
    "key_from_a_balloon_platform": "QuestItem 121015",                                             // 热气球平台上的钥匙
    "rustspotted_key": "QuestItem 121067",                                                         // 锈迹斑斑的钥匙
    "pyrophosphorite": "QuestItem 121072",                                                         // 火磷石
    "dye_samples": "QuestItem 121073",                                                             // 染料样品
    "medicine_of_greater_efficacy": "QuestItem 121083",                                            // 更有效的药剂
    "medicine_of_superior_taste": "QuestItem 121084",                                              // 更美味的药剂
    "mysterious_weapon_fragment_arrow_rest": "QuestItem 121097",                                   // 神秘的武器碎片·箭台
    "iktomi_scroll_map": "QuestItem 121098",                                                       // 暝视织卷·地图
    "key_found_by_the_painted_stone_challenge_podium": "QuestItem 121101",                         // 「染绘石挑战」台边的钥匙
    "secret_art_grilled_fish_in_mint_sauce": "QuestItem 121102",                                   // 秘技薄荷酱烤鱼
    "nearby_flammabomb_wood": "QuestItem 121120",                                                  // 附近的「燃爆木」
    "nearby_ashen_aratiku_wood": "QuestItem 121121",                                               // 附近的「灰灰楼林木」
    "smoothbitted_key-group": {
        "smoothbitted_key": "QuestItem 121123",                                                    // 齿纹圆滑的钥匙
        "straightbitted_key": "QuestItem 121124",                                                  // 齿纹平直的钥匙
        "messilybitted_key": "QuestItem 121125",                                                   // 齿纹凌乱的钥匙
    },
    "citlalis_handkerchief": "QuestItem 121126",                                                   // 茜特菈莉赠送的手帕
    "legendinscribed_woven_scroll": "QuestItem 121127",                                            // 记载着传说的织卷
    "rattan_toy": "QuestItem 121166",                                                              // 藤编玩具
    "rattan_toy_hu_tao": "QuestItem 121163",                                                       // 藤编玩具·胡桃
    "zhongli_rex_coin": "QuestItem 121165",                                                        // 「钟离·帝钱」
    "obsidian_ancient_name": "QuestItem 129002",                                                   // 黑曜古名
    "shogun_almighty_reborn_as_raiden_with_unlimited_power_first_edition": "QuestItem 121128",     // 《转生成为雷电将军，然后天下无敌》第一版
    "pretty_please_kitsune_guuji_limited_deluxe_edition": "QuestItem 121129",                      // 《拜托了我的狐仙宫司》限量精装版
    "helkas_notes": "QuestItem 121146",                                                            // 赫卡的笔记
    "hu_tao_plum_branch": "QuestItem 121164",                                                      // 「胡桃·梅枝」
    "saurus_crackers": {
        "saurus_crackers_tatankasaurus": "QuestItem 121168",                                       // 龙龙饼干·突角
        "saurus_crackers_qucusaurus": "QuestItem 121169",                                          // 龙龙饼干·绒翼
        "saurus_crackers_yumkasaurus": "QuestItem 121170",                                         // 龙龙饼干·匿叶
        "saurus_crackers_iktomisaurus": "QuestItem 121171",                                        // 龙龙饼干·暝视
        "saurus_crackers_koholasaurus": "QuestItem 121172",                                        // 龙龙饼干·鳍游
        "saurus_crackers_tepetlisaurus": "QuestItem 121173",                                       // 龙龙饼干·嵴锋
    },
    "aisa_bathhouse_credit_coupon": "QuestItem 121160",                                            // 「秋沙钱汤」特许券
    "aisa_bathhouse_vip_pass": "QuestItem 121176",                                                 // 秋沙钱汤贵宾邀请函
    "that_which_was_once_ehecatl": "QuestItem 121175",                                             // 曾是「厄卡特尔」之物
    "green_berryshroom": "QuestItem 121183",                                                       // 绿果果菇
    "permit_to_the_sacred_heart": "QuestItem 121184",                                              // 前往圣心的「许可」
    "phlogiston_unit": "QuestItem 121185",                                                         // 「单位燃素」
    "fusion_profusion_dj_remix_selections": "QuestItem 121196",                                    // 《至强融合·控碟乐师重混甄选》
    "photo_with_travel_companions": {
        "photo_with_travel_companions-v5.5-0": "QuestItem 121209",                                 // 与旅行伙伴的合影
        "photo_with_travel_companions-v5.5-1": "QuestItem 121210",                                 // 与旅行伙伴的合影
    },
    "mysterious_map": "QuestItem 121233",                                                          // 神秘的地图
    "cafe_lutece_house_grounds": "QuestItem 121198",                                               // 露泽咖啡厅限定咖啡
    "chevalmarin_amusement_park_commemorative_map": {
        "chevalmarin_amusement_park_commemorative_map-v5.6-0": "QuestItem 121228",                 // 海薇玛乐园全景纪念图
        "chevalmarin_amusement_park_commemorative_map-v5.6-1": "QuestItem 121229",                 // 海薇玛乐园全景纪念图
        "chevalmarin_amusement_park_commemorative_map-v5.6-2": "QuestItem 121230",                 // 海薇玛乐园全景纪念图
        "chevalmarin_amusement_park_commemorative_map-v5.6-3": "QuestItem 121236",                 // 海薇玛乐园全景纪念图
        "chevalmarin_amusement_park_commemorative_map-v5.6-4": "QuestItem 121237",                 // 海薇玛乐园全景纪念图
        "chevalmarin_amusement_park_commemorative_map-v5.6-5": "QuestItem 121238",                 // 海薇玛乐园全景纪念图
    },
    "handdrawn_map": "QuestItem 121232",                                                           // 手稿中的地图
    "wonderland_cosmosphere": "QuestItem 121234",                                                  // 奇域枢景球
    "key_to_the_hibernation_chamber": "QuestItem 121243",                                          // 「休眠仓」的钥匙
    "ultraamazing_miracle_tonic_guaranteed_to_make_you_taller_with_zero_effort": "QuestItem 121245", // 「保证让人轻轻松松长高超厉害灵药」
    "invitation_letter_for_a_ball_now_past": "QuestItem 121254",                                   // 落幕晚宴的邀请函
    "special_fortune_slip-v5.7": "QuestItem 121257",                                               // 特殊的「御神签」
    "training_review_read": "QuestItem 121272",                                                    // 特训回顾（已阅）
    "sun": "QuestItem 121267",                                                                     // 「太阳」
    "miniature_sun": "QuestItem 121268",                                                           // 迷你「太阳」
    "dark_financiers_cipher": "QuestItem 121288",                                                  // 「黑钱领主」暗语对照表
    "invitation_to_an_auction": "QuestItem 121289",                                                // 拍卖会的邀请函
    "picture_gifted_by_capybara_king": "QuestItem 121293",                                         // 豚兽大王赠与的画片
    "picture_gifted_by_cacasha": "QuestItem 121294",                                               // 「咔阿夏」赠与的画片
    "rantiys_hat": "QuestItem 121241",                                                             // 瑞安提的帽子
    "ayar_heroes_cup_invitation": "QuestItem 121244",                                              // 「阿亚尔英雄杯」邀请函
    "key_important_item": "QuestItem 121246",                                                      // 钥匙（重要道具）
    "investigative_report_bakunawa-group": {
        "investigative_report_bakunawa": "QuestItem 121280",                                       // 调查报告——巴窟纳瓦
        "investigative_report_mare_jivari": "QuestItem 121281",                                    // 调查报告——烬寂海
        "investigative_report_secret_cave": "QuestItem 121282",                                    // 调查报告——秘密洞穴
    },
    "pipilpan_idol_competition_brochure": "QuestItem 121287",                                      // 《皮皮潘偶像大赛宣传册》
    "easybreeze_holiday_resort_map": "QuestItem 121290",                                           // 悠悠度假村地图
    "someones_tattered_notes": {
        "someones_tattered_notes_i": "QuestItem 121295",                                           // 谁人的残破笔记（一）
        "someones_tattered_notes_ii": "QuestItem 121296",                                          // 谁人的残破笔记（二）
        "corroded_tattered_notes_iii": "QuestItem 121297",                                         // 被腐蚀的残破笔记（三）
    },
    "lavawalkers_resolution": "QuestItem 121298",                                                  // 渡火者的决绝
    "easybreeze_badge": "QuestItem 121301",                                                        // 悠悠徽章
    // #endregion quest_items:5.x

    // #region quest_items:6.x 6.x 时期
    "portable_kuuvahki_charging_component": "QuestItem 121240",                                    // 便携式月矩力充能元件
    "medicine_from_the_curatorium_of_secrets": "QuestItem 121311",                                 // 「秘闻馆」提供的治疗药
    "toolkit": "QuestItem 121357",                                                                 // 工具包
    "data_storage_cassette": "QuestItem 121335",                                                   // 存有数据的卡带
    "backup_program_module": "QuestItem 121368",                                                   // 备份程序模组
    "old_portable_bearing": "QuestItem 121363",                                                    // 老旧的便携轴承
    "training_ground_target": "QuestItem 121365",                                                  // 训练场的靶标
    "wellpreserved_punched_tape": "QuestItem 121346",                                              // 保存完好的打孔纸带
    "welcome_to_nasha_town": "QuestItem 121242",                                                   // 《欢迎来到那夏镇！》
    "maites_iou": "QuestItem 121269",                                                              // 梅蒂的欠条
    "investment_coupon": "QuestItem 121300",                                                       // 投资券
    "undying_ones_mourning_bell-group": {
        "undying_ones_mourning_bell": "QuestItem 121308",                                          // 不死者的哀铃
        "a_horn_unwinded": "QuestItem 121309",                                                     // 未吹响的号角
        "dyed_tassel": "QuestItem 121310",                                                         // 被浸染的缨盔
    },
    "wild_hunt_phenomena_location_map": "QuestItem 121312",                                        // 「狂猎」现象定位图
    "proof_of_the_cognoscenti": {
        "memoratacognoscentis_jest": "QuestItem 121316",                                           // 忆识者的戏言
        "inscriptacognoscentis_feather": "QuestItem 121317",                                       // 镌识者的鸦翎
        "devocinacognoscentis_sorrow": "QuestItem 121318",                                         // 眷识者的哀慕
        "weavenexacognoscentis_intoxication": "QuestItem 121319",                                  // 织识者的倾醉
        "stratagemacognoscentis_mask": "QuestItem 121320",                                         // 谋识者的面影
    },
    "bounty_token_tricksters_red_satin": "QuestItem 121327",                                       // 悬赏证物：欺诈师的红绸
    "bounty_token_ladys_brooch": "QuestItem 121328",                                               // 悬赏证物：淑女的胸针
    "bounty_token_mudstained_handguard": "QuestItem 121329",                                       // 悬赏证物：泥染的刀镡
    "conchpatterned_pages": "QuestItem 121341",                                                    // 印有海螺纹样的纸页
    "conchpatterned_notebook": "QuestItem 121344",                                                 // 印有海螺纹样的笔记本
    "semyons_notes": "QuestItem 121345",                                                           // 谢苗的笔记
    "airspace_data_collector_20": "QuestItem 121347",                                              // 空域数据采集器2.0
    "spare_part": "QuestItem 121359",                                                              // 备用部件
    "lever": "QuestItem 121360",                                                                   // 拉杆
    "photo_with_colonel_iron_whale": "QuestItem 121361",                                           // 与「铁鲸上校」合影的画片
    "stellafruit": "QuestItem 121364",                                                             // 「星星果」
    "aunis_notes": "QuestItem 121366",                                                             // 奥妮的笔记
    "conch_notebook": {
        "conch_notebook-v6.0-0": "QuestItem 121383",                                               // 海螺笔记本
        "conch_notebook-v6.0-1": "QuestItem 121384",                                               // 海螺笔记本
    },
    "maites_notes": "QuestItem 121396",                                                            // 梅蒂的笔记
    "wayopening_key": "QuestItem 121375",                                                          // 开启通路的钥匙
    "ragged_notes": "QuestItem 121376",                                                            // 残旧的笔记
    "ordered_notes": "QuestItem 121377",                                                           // 整理后的笔记
    "the_man_who_became_a_mule": "QuestItem 121401",                                               // 变成骡子的人
    "the_soulblazer_saga_volume_2": "QuestItem 121425",                                            // 炽魂斗士战记·第二册
    "rhinedottirs_gift": "QuestItem 121414",                                                       // 莱茵多特的「礼物」
    "ragged_doll": "QuestItem 121415",                                                             // 破旧的「玩偶」
    "moonprayer_candy_from_columbina": {
        "moonprayer_candy_from_columbina-v6.2-0": "QuestItem 121423",                              // 哥伦比娅准备的祈月糖
        "moonprayer_candy_from_columbina-v6.2-1": "QuestItem 121424",                              // 哥伦比娅准备的祈月糖
    },
    "silver_lampwick": {
        "silver_lampwick-v6.3-0": "QuestItem 121467",                                              // 银灯芯
        "silver_lampwick-v6.3-1": "QuestItem 121468",                                              // 银灯芯
        "silver_lampwick-v6.3-2": "QuestItem 121469",                                              // 银灯芯
        "silver_lampwick-v6.3-3": "QuestItem 121470",                                              // 银灯芯
    },
    "the_shiniest_and_brightest_beryl_conch": "QuestItem 121410",                                  // 「最亮最闪」的苍晶螺
    "shutterflash_kamera": "QuestItem 121409",                                                     // 「瞬影」留影机
    "moonprayer_blossom_from_columbina": "QuestItem 129003",                                       // 哥伦比娅赠予你的祈月之花
    "spare_bunker_handwheel": "QuestItem 121326",                                                  // 避难所备用手轮
    "golden_key": "QuestItem 121378",                                                              // 金钥匙
    "silver_key": "QuestItem 121379",                                                              // 银钥匙
    "iron_key": {
        "iron_key-v6.3-0": "QuestItem 121380",                                                     // 铁钥匙
        "iron_key-v6.3-1": "QuestItem 121381",                                                     // 铁钥匙
    },
    "strange_iron_coin": "QuestItem 121382",                                                       // 奇怪的铁钱
    "aged_pinecone": "QuestItem 121403",                                                           // 陈年的松果
    "aged_rye": "QuestItem 121404",                                                                // 陈年的黑麦
    "mysterious_meat": "QuestItem 121405",                                                         // 神秘的肉
    "moonlight-group": {
        "wish": "QuestItem 121439",                                                                // 心愿
        "moonlight": "QuestItem 121440",                                                           // 月光
    },
    "the_white_horse_adeptus_meets_the_white_horse_adeptus_in_liyue_harbor": {
        "the_white_horse_adeptus_meets_the_white_horse_adeptus_in_liyue_harbor-v6.3-0": "QuestItem 121454", // 「白马仙人在璃月港参观白马仙人」
        "the_white_horse_adeptus_meets_the_white_horse_adeptus_in_liyue_harbor-v6.3-1": "QuestItem 121466", // 「白马仙人在璃月港参观白马仙人」
    },
    "fresh_rye": "QuestItem 121463",                                                               // 新鲜的黑麦
    "the_first_iron_coin": "QuestItem 121465",                                                     // 「最初的铁钱」
    "forgotten_key": "QuestItem 121475",                                                           // 遗落的钥匙
    // 121354–121356 的正文已按各自标题收录在 readables.js。
    "bunker_access_card": {
        "tier_i_bunker_access_card-v6.3": "QuestItem 121476",                                      // 避难所密钥卡·初阶
        "tier_ii_bunker_access_card-v6.3": "QuestItem 121477",                                     // 避难所密钥卡·进阶
        "tier_iii_bunker_access_card": "QuestItem 121478",                                         // 避难所密钥卡·高阶
    },
    "highly_elastic_fish_meat": "QuestItem 121495",                                                // 极富弹性的鱼肉
    "access_insignia": "QuestItem 121416",                                                         // 权限徽记
    "multipurpose_negotiation_tool": "QuestItem 121453",                                           // 万能谈判道具
    "severely_contaminated_teardrop_crystal": "QuestItem 121417",                                  // 深度污染的泪滴结晶
    "varkas_invitation_ticket": {
        "varkas_invitation_ticket-v6.4-0": "QuestItem 121520",                                     // 法尔伽的请客券
        "varkas_invitation_ticket-v6.4-1": "QuestItem 121521",                                     // 法尔伽的请客券
    },
    "featherlight_mora": "QuestItem 121494",                                                       // 轻飘飘的摩拉
    "dodocos_enchanted_candy": "QuestItem 121505",                                                 // 「嘟嘟可魔法糖果」
    "a_letter_carried_by_the_wind": "QuestItem 121519",                                            // 由风捎来的信
    "spirit_envoy_championship_champion_medal": "QuestItem 121535",                                // 「灵使竞冠祭礼」冠军奖牌
    "icy_pebble": "QuestItem 121544",                                                              // 寒涌石
    "nocturnal_blossom": "QuestItem 121546",                                                       // 宿影花
    "pine_amber": "QuestItem 121545",                                                              // 松珀香
    "selected_moonfall_silver": "QuestItem 121543",                                                // 经过甄选的月落银
    "winter_icelea": "QuestItem 121548",                                                           // 冬凌草
    "frostlamp_flower": "QuestItem 121547",                                                        // 霜盏花
    "special_perfume_winds_breath": "QuestItem 121536",                                            // 特制香水·风息
    "reassembled_note": "QuestItem 121537",                                                        // 拼凑出的字条
    "cargo_crate_filled_with_heavy_parts": "QuestItem 121538",                                     // 装有沉重零件的货箱
    "lost_balloon": "QuestItem 121539",                                                            // 丢失的气球
    "lohens_work_report": "QuestItem 121552",                                                      // 洛恩的工作报告
    "the_dream_of_rhonabouillet": "QuestItem 121561",                                              // 《罗纳布韦之梦》
    "the_song_of_aykhanoum": "QuestItem 121562",                                                   // 《阿伊·哈努姆之歌》
    "revelations_of_divine_love": "QuestItem 121563",                                              // 《爱、圣启与美德的典律》
    "primal_construct_component": "QuestItem 121582",                                              // 元能构装体零部件
    "lohens_friendship_fee": "QuestItem 121556",                                                   // 洛恩的「朋友费」
    "photo_with_the_little_witches_and_their_imaginary_friends": {
        "photo_with_the_little_witches_and_their_imaginary_friends-v6.6-0": "QuestItem 121565",    // 与小魔女和幻想朋友们的合影
        "photo_with_the_little_witches_and_their_imaginary_friends-v6.6-1": "QuestItem 121566",    // 与小魔女和幻想朋友们的合影
    },
    "anomalous_tree_marrow-group": {
        "anomalous_tree_marrow_i": "QuestItem 121574",                                             // 异质的树髓·一
        "anomalous_tree_marrow_ii": "QuestItem 121575",                                            // 异质的树髓·二
        "anomalous_tree_marrow_iii": "QuestItem 121576",                                           // 异质的树髓·三
        "anomalous_tree_marrow": "QuestItem 121580",                                               // 异质的树髓
    },
    "dango_milk_infused_with_magic": "QuestItem 121581",                                           // 沾染「魔法气息」的团子牛奶
    "paimons_notes": "QuestItem 121524",                                                           // 派蒙的抄写条
    "secret_source_ancient_moons_fount": "QuestItem 121518",                                       // 秘源·古月之源
    "witness_of_the_moon": "QuestItem 121583",                                                     // 「望月的见证」
    "lost_flower_of_ancient_times": "QuestItem 121588",                                            // 失落的远古之花
    "family_portrait_by_mamere": "QuestItem 121606",                                               // 玛梅赫画的「全家福」
    // #endregion quest_items:6.x

    // #region quest_items:7.x 7.x 时期
    "cat_food-v7.0": "QuestItem 121413",                                                           // 猫粮
    "red_key-group": {
        "red_key": "QuestItem 121442",                                                             // 赤钥匙
        "white_key": "QuestItem 121443",                                                           // 白钥匙
        "blue_key": "QuestItem 121444",                                                            // 蓝钥匙
    },
    "severed_fragment_of_ikhor": "QuestItem 121446",                                               // 被分离的伊科尔的碎片
    "peculiar_reagent_sample": "QuestItem 121672",                                                 // 奇怪的试剂样品
    "intricately_patterned_button": "QuestItem 121627",                                            // 纹路精巧的纽扣
    "pebble_of_freezing_heart-group": {
        "pebble_of_freezing_heart": "QuestItem 121541",                                            // 冰结如心的卵石
        "pebble_of_serpentine_algae": "QuestItem 121542",                                          // 藻如蛇影的卵石
        "pebble_of_crystalline_essence": "QuestItem 121411",                                       // 晶结蕴藏的卵石
    },
    "champions_trophy_of_the_first_adventurers_tournament": "QuestItem 121631",                    // 首届「冒险家竞技大赛」冠军奖杯
    "gang_members_forgotten_key": "QuestItem 121612",                                              // 帮派成员遗落的钥匙
    "smelted_kristall_ore": "QuestItem 121613",                                                    // 晶矿熔炼物
    "snegovik_laboratory_key": "QuestItem 121412",                                                 // 雪精研究室的钥匙
    "invitation_to_the_ritual": "QuestItem 121445",                                                // 「仪式」观礼请柬
    "legendary_thiefs_treasure_location": "QuestItem 121551",                                      // 「大盗宝藏」所在处
    "metal_control_wheel": "QuestItem 121597",                                                     // 金属控制轮
    "sewer_lift_control_wheel": "QuestItem 121598",                                                // 下水道升降梯控制轮
    "lift_control_wheel": "QuestItem 121599",                                                      // 升降梯控制轮
    "vip_pass": "QuestItem 121611",                                                                // 贵宾的凭证
    "shadow_realm_vault_access_card": {
        "strange_card": "QuestItem 121615",                                                        // 奇怪的卡片
        "shadow_realm_vault_access_card-v7.0-0": "QuestItem 121616",                               // 影域保管库权限卡
        "shadow_realm_vault_access_card-v7.0-1": "QuestItem 121617",                               // 影域保管库权限卡
        "shadow_realm_vault_access_card-v7.0-2": "QuestItem 121618",                               // 影域保管库权限卡
        "shadow_realm_vault_access_card-v7.0-3": "QuestItem 121619",                               // 影域保管库权限卡
        "shadow_realm_vault_access_card-v7.0-4": "QuestItem 121620",                               // 影域保管库权限卡
        "shadow_realm_vault_access_card-v7.0-5": "QuestItem 121621",                               // 影域保管库权限卡
    },
    "incomplete_data_block-group": {
        "incomplete_data_block_first_upgrade": "QuestItem 121630",                                 // 缺型数据块
        "incomplete_data_block": "QuestItem 121622",                                               // 缺型数据块
    },
    "rumbletwig": "QuestItem 121632",                                                              // 雷殛细枝
    "snowswan_feather-group": {
        "hat_bucket": "QuestItem 121633",                                                          // 帽子·好桶
        "hat_polite": "QuestItem 121634",                                                          // 帽子·礼貌
        "hat_pointy": "QuestItem 121635",                                                          // 帽子·尖尖
        "hat_fun_topper": "QuestItem 121636",                                                      // 帽子·趣顶
        "snowswan_feather": "QuestItem 121637",                                                    // 雪鹄缀羽
        "tidesong_iceflower": "QuestItem 121638",                                                  // 汐歌冰花
        "scarf_warm_red": "QuestItem 121639",                                                      // 围巾·暖红
        "scarf_novelty_brace": "QuestItem 121640",                                                 // 围巾·趣托
        "scarf_plaid": "QuestItem 121641",                                                         // 围巾·格纹
        "scarf_dream_star": "QuestItem 121642",                                                    // 围巾·梦星
        "stalker_hood": "QuestItem 121643",                                                        // 伏猎兜帽
    },
    "key_of_ancient_design": "QuestItem 121644",                                                   // 形制古老的钥匙
    "train_decoration_guide": "QuestItem 121652",                                                  // 《列车装饰指南》
    "odettes_performance_photo": "QuestItem 121654",                                               // 奥黛塔的演出照
    "autographed_black_snow_swan_poster": "QuestItem 121655",                                      // 黑雪鹄签名海报
    "white_feather_bookmark": "QuestItem 121656",                                                  // 白羽书签
    "entrance_door_lever_for_a_certain_basement_room": "QuestItem 121668",                         // 地下室某房间入口门的操纵杆
    "exit_door_lever_for_a_certain_basement_room": "QuestItem 121669",                             // 地下室某房间出口门的操纵杆

    "unnamed_potion_formula": "QuestItem 121567",                                                 // 无名药剂配方
    "notes_by_a_certain_noble_individual": {
        "notes_by_a_certain_noble_individual_i": "QuestItem 121568",                              // 某位高贵之人的笔记·其一
        "notes_by_a_certain_noble_individual_ii": "QuestItem 121569",                             // 某位高贵之人的笔记·其二
        "notes_by_a_certain_noble_individual_iii": "QuestItem 121570",                            // 某位高贵之人的笔记·其三
        "notes_by_a_certain_noble_individual_iv": "QuestItem 121571",                             // 某位高贵之人的笔记·其四
        "notes_by_a_certain_noble_individual_v": "QuestItem 121572",                              // 某位高贵之人的笔记·其五
        "notes_by_a_certain_noble_individual_vi": "QuestItem 121573",                             // 某位高贵之人的笔记·其六
    },
    "scribbled_notes": "QuestItem 121590",                                                        // 笔迹潦草的手记
    "neatlywritten_notes": "QuestItem 121591",                                                    // 笔迹工整的手记
    "notes_left_by_unknown_person": "QuestItem 121592",                                           // 不知谁人留下的笔记
    "izmaylov_guards_journal": "QuestItem 121593",                                                // 「伊兹梅洛」守卫的日志
    "yettobecompleted_new_high_table_rules": "QuestItem 121594",                                  // 未完成的「高桌新律」
    "oddlyshaped_emblem": "QuestItem 121610",                                                     // 造型奇特的徽记
    "sewer_entranceexit_guide-group": {
        "sewer_entranceexit_guide-0": "QuestItem 121614",                                         // 《下水道出入指南》；关联正文
        "sewer_entranceexit_guide-1": "QuestItem 121666",                                         // 《下水道出入指南》
    },
    "order_illustration-group": {
        "order_illustration-0": "QuestItem 121650",                                               // 订单示意图；配图不同
        "order_illustration-1": "QuestItem 121651",                                               // 订单示意图；配图不同
    },
    "branches_of_nastyas_head": "QuestItem 121664",                                               // 娜斯佳头顶的枝叶
    "nastyas_handdrawn_diagram": "QuestItem 121665",                                              // 娜斯佳手绘的示意图
    "young_kids_drawings": "QuestItem 121667",                                                    // 幼童们的涂鸦
    "picture_of_nastya_with_her_mom": "QuestItem 121685",                                         // 娜斯佳与妈妈的合照
    "kresnik_energy": "QuestItem 121671",                                                         // 克什尼克能量
    "polestar_ballet_anthology": {
        "polestar_ballet_anthology_i": "QuestItem 121675",                                        // 极星舞剧集·卷一
        "polestar_ballet_anthology_ii": "QuestItem 121676",                                       // 极星舞剧集·卷二
        "polestar_ballet_anthology_iii": "QuestItem 121677",                                      // 极星舞剧集·卷三
        "polestar_ballet_anthology_iv": "QuestItem 121678",                                       // 极星舞剧集·卷四
    },
    "general_history_of_snezhnaya": {
        "general_history_of_snezhnaya_i": "QuestItem 121679",                                     // 至冬国通史·卷一
        "general_history_of_snezhnaya_ii": "QuestItem 121680",                                    // 至冬国通史·卷二
    },
    "records_of_the_orderbearer": "QuestItem 121686",                                             // 执行命令者的记录
    "investigation_notes": "QuestItem 121687",                                                    // 调查手记
    "the_alchemists_notes": {
        "the_alchemists_notes_i": "QuestItem 121688",                                             // 炼金术士的手记·其一
        "the_alchemists_notes_ii": "QuestItem 121689",                                            // 炼金术士的手记·其二
    },
    "grand_duke_alviss_notes": "QuestItem 121690",                                                // 矮灵王公的手记
    // 道具描述是占位，关联的报纸正文各不相同；编号与阅读物目录一致。
    "snezhnaya_vestnik-0": "QuestItem 121628",                                                    // 至冬先驱报
    "snezhnaya_vestnik-1": "QuestItem 121691",                                                    // 至冬先驱报
    "snezhnaya_vestnik-2": "QuestItem 121692",                                                    // 至冬先驱报
    "snezhnaya_vestnik-3": "QuestItem 121693",                                                    // 至冬先驱报
    "snezhnaya_vestnik-4": "QuestItem 121694",                                                    // 至冬先驱报
    "snezhnaya_vestnik-5": "QuestItem 121695",                                                    // 至冬先驱报
    "snezhnaya_vestnik-6": "QuestItem 121696",                                                    // 至冬先驱报
    "snezhnaya_vestnik-7": "QuestItem 121697",                                                    // 至冬先驱报
    "snezhnaya_vestnik-8": "QuestItem 121698",                                                    // 至冬先驱报
    "snezhnaya_vestnik-9": "QuestItem 121699",                                                    // 至冬先驱报
    "snezhnaya_vestnik-10": "QuestItem 121700",                                                   // 至冬先驱报
    "the_ashen_travelers_notes": "QuestItem 121701",                                              // 蒙灰旅人的记录
    "document_with_yellowed_pages": "QuestItem 121702",                                           // 纸页泛黄的文件

    // "quest_item_121457": "QuestItem 121457",                                                   // 测试占位；无可查询的英文道具
    // "quest_item_121492": "QuestItem 121492",                                                   // 测试占位；无可查询的英文道具
    // "quest_item_121550": "QuestItem 121550",                                                   // 测试占位；无可查询的英文道具
    // "quest_item_121553": "QuestItem 121553",                                                   // 测试占位；无可查询的英文道具
    // "quest_item_121554": "QuestItem 121554",                                                   // 测试占位；无可查询的英文道具
    // "quest_item_121645": "QuestItem 121645",                                                   // 测试占位；无可查询的英文道具
    // "quest_item_121646": "QuestItem 121646",                                                   // 测试占位；无可查询的英文道具
    // "quest_item_121647": "QuestItem 121647",                                                   // 测试占位；无可查询的英文道具
    // "quest_item_121648": "QuestItem 121648",                                                   // 测试占位；无可查询的英文道具
    // "quest_item_121649": "QuestItem 121649",                                                   // 测试占位；无可查询的英文道具
    // "quest_item_121607": "QuestItem 121607",                                                   // 测试道具名；正式正文由阅读物目录收录
    // "quest_item_121608": "QuestItem 121608",                                                   // 测试道具名；正式正文由阅读物目录收录
    // #endregion quest_items:7.x

    // #region quest_items:7.1 7.1 时期
    "high_level_access_card-group": {
        "high_level_access_card-v7.1-0": "QuestItem 121709",                                      // 高级权限卡
        "high_level_access_card-v7.1-1": "QuestItem 121710",                                      // 高级权限卡
    },
    "envoys_medal": "QuestItem 121623",                                                           // 特使勋章
    "gobblefin": "QuestItem 121624",                                                              // 吞吞鲸
    "vesnas_divine_sense_compass": "QuestItem 121684",                                            // 薇斯纳的「神识罗盘」
    "the_sigil_given_by_lan_yan": "QuestItem 121673",                                             // 蓝砚赠与的符箓
    "vodyanitsas_special_notebook": "QuestItem 121658",                                           // 沃雅妮莎的特制笔记本
    "vodyanitsas_special_handwritten_ticket": "QuestItem 121714",                                 // 沃雅妮莎的特别手写票
    "request_to_expand_vip_room": "QuestItem 121707",                                             // 扩建贵宾室申请书
    // "quest_item_121703": "QuestItem 121703",                                                   // （test）徽章；只有测试文案
    // "quest_item_121704": "QuestItem 121704",                                                   // （test）玩具；只有测试文案
    // "okurov_town_sewer_system_design_plan": "QuestItem 121730",                                  // 道具描述标明不进包；正文保留于阅读物
    // #endregion quest_items:7.1

    // #region quest_items:7.2 7.2 时期
    "worksite_key": "QuestItem 121708",                                                           // 工区钥匙
    "power_module": "QuestItem 121711",                                                           // 供能模块
    "treeheart_prism": "QuestItem 121712",                                                        // 树心的棱晶
    "clue_images_from_the_mine": {
        "clue_image_minecart": "QuestItem 121745",                                                // 线索画片·矿车
        "clue_image_furnace_ash": "QuestItem 121746",                                             // 线索画片·炉灰
    },
    "cellar_forge_trade": {
        "the_cellar_forges_heirloom_vintage": "QuestItem 121720",                                 // 「熔炉石窖」的祖传名酒
        "oneinahundred_ore": "QuestItem 121721",                                                  // 百中无一的稀有矿石
        "maryyushkas_treasured_gem": "QuestItem 121719",                                          // 玛柳什卡珍藏的宝石
    },
    "the_pearl_and_its_box": {
        "precious_pearl": "QuestItem 121717",                                                     // 价格不菲的珍珠
        "ordinary_jewelry_box": "QuestItem 121718",                                               // 平平无奇的首饰盒
    },
    "lost_belongings_in_novokitezh": {
        "exquisitely_crafted_glasses": "QuestItem 121722",                                        // 做工精致的眼镜
        "someones_headscarf": "QuestItem 121723",                                                 // 谁人的头巾
        "finely_crafted_suitcase": "QuestItem 121724",                                            // 做工考究的行李箱
        "old_bowler_hat": "QuestItem 121725",                                                     // 老旧的圆顶帽
        "delicate_corsage": "QuestItem 121726",                                                   // 秀美的胸花
    },
    "recommended_dishes": {
        "borscht_recommended_by_buturlina": "QuestItem 121732",                                   // 布图琳娜推荐的红菜汤
        "smoked_sausage_recommended_by_buturlina": "QuestItem 121733",                            // 布图琳娜推荐的熏肠
        "zharkoye_recommended_by_iliana": "QuestItem 121734",                                     // 伊莉雅娜推荐的罐罐焖肉
    },
    "colorful_crystal": "QuestItem 121735",                                                       // 色彩绚烂的结晶
    "letter_copy": "QuestItem 121755",                                                            // 信件副本
    "suspicious_advertisement": "QuestItem 121756",                                               // 可疑的广告
    "between_the_newspaper_pages": "QuestItem 121757",                                            // 报纸夹缝
    // "case_records": {
    //     "case_record_i": "QuestItem 121770",                                                      // 案件档案·其一
    //     "case_record_ii": "QuestItem 121771",                                                     // 案件档案·其二
    //     "case_record_iii": "QuestItem 121772",                                                    // 案件档案·其三
    //     "case_record_iv": "QuestItem 121773",                                                     // 案件档案·其四
    // },
    "general_history_of_snezhnaya_supplement": {
        "general_history_of_snezhnaya_supplement_i": "QuestItem 121764",                            // 至冬国通史补编·卷一
        "general_history_of_snezhnaya_supplement_ii": "QuestItem 121765",                           // 至冬国通史补编·卷二
        "general_history_of_snezhnaya_supplement_iii": "QuestItem 121766",                          // 至冬国通史补编·卷三
    },
    "belyi_and_chernyi": "QuestItem 121767",                                                      // 白与黑
    "heart_of_the_abyssal_beast": "QuestItem 121768",                                              // 渊兽之心
    "snezhnaya_vestnik-11": "QuestItem 121769",                                                   // 至冬先驱报；关联完整报纸正文
    // "quest_item_121741": "QuestItem 121741",                                                   // (test)斯露德的手镯；道具缺英文，实际对白已由任务收录
    // #endregion quest_items:7.2
};

export default data;
