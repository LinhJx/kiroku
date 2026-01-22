/*
 * 介護記録サポートアプリ - Data
 * Copyright © 2025 TRAN VI LINH
 * All Rights Reserved
 */

const DEFAULT_DATA = [
    // ========== 食事 (Bữa ăn) ==========
    // 単語 (Từ vựng)
    {
        id: 1,
        category: "食事",
        type: "vocab",
        jp: "全量摂取",
        furigana: "ぜんりょうせっしゅ",
        meaning_vi: "Ăn hết phần",
        example: "昼食を全量摂取しました。",
        source: "default"
    },
    {
        id: 2,
        category: "食事",
        type: "vocab",
        jp: "半量摂取",
        furigana: "はんりょうせっしゅ",
        meaning_vi: "Ăn một nửa",
        example: "朝食を半量摂取しました。",
        source: "default"
    },
    {
        id: 3,
        category: "食事",
        type: "vocab",
        jp: "少量摂取",
        furigana: "しょうりょうせっしゅ",
        meaning_vi: "Ăn ít",
        example: "少量摂取されました。",
        source: "default"
    },
    {
        id: 4,
        category: "食事",
        type: "vocab",
        jp: "摂取拒否",
        furigana: "せっしゅきょひ",
        meaning_vi: "Từ chối ăn",
        example: "摂取拒否がありました。",
        source: "default"
    },
    {
        id: 5,
        category: "食事",
        type: "vocab",
        jp: "食欲良好",
        furigana: "しょくよくりょうこう",
        meaning_vi: "Ăn ngon miệng",
        example: "食欲良好でした。",
        source: "default"
    },
    {
        id: 6,
        category: "食事",
        type: "vocab",
        jp: "食欲不振",
        furigana: "しょくよくふしん",
        meaning_vi: "Chán ăn",
        example: "食欲不振が見られました。",
        source: "default"
    },
    {
        id: 7,
        category: "食事",
        type: "vocab",
        jp: "むせ込み",
        furigana: "むせこみ",
        meaning_vi: "Sặc, hóc",
        example: "むせ込みがありました。",
        source: "default"
    },
    {
        id: 8,
        category: "食事",
        type: "vocab",
        jp: "誤嚥",
        furigana: "ごえん",
        meaning_vi: "Sặc vào phổi",
        example: "誤嚥の可能性があります。",
        source: "default"
    },
    {
        id: 9,
        category: "食事",
        type: "vocab",
        jp: "自力摂取",
        furigana: "じりきせっしゅ",
        meaning_vi: "Tự ăn được",
        example: "自力摂取されました。",
        source: "default"
    },
    {
        id: 10,
        category: "食事",
        type: "vocab",
        jp: "一部介助",
        furigana: "いちぶかいじょ",
        meaning_vi: "Hỗ trợ một phần",
        example: "一部介助で摂取しました。",
        source: "default"
    },
    {
        id: 11,
        category: "食事",
        type: "vocab",
        jp: "全介助",
        furigana: "ぜんかいじょ",
        meaning_vi: "Hỗ trợ hoàn toàn",
        example: "全介助で摂取しました。",
        source: "default"
    },
    {
        id: 12,
        category: "食事",
        type: "vocab",
        jp: "おかゆ",
        furigana: "おかゆ",
        meaning_vi: "Cháo",
        example: "おかゆを提供しました。",
        source: "default"
    },
    {
        id: 13,
        category: "食事",
        type: "vocab",
        jp: "きざみ食",
        furigana: "きざみしょく",
        meaning_vi: "Thức ăn băm nhỏ",
        example: "きざみ食を提供しました。",
        source: "default"
    },
    {
        id: 14,
        category: "食事",
        type: "vocab",
        jp: "ミキサー食",
        furigana: "みきさーしょく",
        meaning_vi: "Thức ăn xay nhuyễn",
        example: "ミキサー食を提供しました。",
        source: "default"
    },
    {
        id: 15,
        category: "食事",
        type: "vocab",
        jp: "とろみ",
        furigana: "とろみ",
        meaning_vi: "Chất làm đặc",
        example: "とろみをつけました。",
        source: "default"
    },
    {
        id: 16,
        category: "食事",
        type: "vocab",
        jp: "声かけ",
        furigana: "こえかけ",
        meaning_vi: "Nhắc nhở, động viên",
        example: "声かけを行いました。",
        source: "default"
    },
    {
        id: 17,
        category: "食事",
        type: "vocab",
        jp: "見守り",
        furigana: "みまもり",
        meaning_vi: "Giám sát",
        example: "見守りを行いました。",
        source: "default"
    },
    {
        id: 18,
        category: "食事",
        type: "vocab",
        jp: "完食",
        furigana: "かんしょく",
        meaning_vi: "Ăn hết sạch",
        example: "完食されました。",
        source: "default"
    },
    {
        id: 19,
        category: "食事",
        type: "vocab",
        jp: "口腔ケア",
        furigana: "こうくうけあ",
        meaning_vi: "Chăm sóc răng miệng",
        example: "食後に口腔ケアを行いました。",
        source: "default"
    },
    {
        id: 20,
        category: "食事",
        type: "vocab",
        jp: "義歯",
        furigana: "ぎし",
        meaning_vi: "Răng giả",
        example: "義歯を装着しました。",
        source: "default"
    },

    // 文例 (Câu mẫu)
    {
        id: 21,
        category: "食事",
        type: "grammar",
        jp: "朝食を全量摂取しました",
        furigana: "ちょうしょくをぜんりょうせっしゅしました",
        meaning_vi: "Đã ăn hết bữa sáng",
        example: "朝食を全量摂取しました。",
        source: "default"
    },
    {
        id: 22,
        category: "食事",
        type: "grammar",
        jp: "昼食を半量残されました",
        furigana: "ちゅうしょくをはんりょうのこされました",
        meaning_vi: "Còn lại một nửa bữa trưa",
        example: "昼食を半量残されました。",
        source: "default"
    },
    {
        id: 23,
        category: "食事",
        type: "grammar",
        jp: "食事を拒否されました",
        furigana: "しょくじをきょひされました",
        meaning_vi: "Đã từ chối bữa ăn",
        example: "食事を拒否されました。",
        source: "default"
    },
    {
        id: 24,
        category: "食事",
        type: "grammar",
        jp: "むせ込みがありました",
        furigana: "むせこみがありました",
        meaning_vi: "Có hiện tượng sặc",
        example: "食事中にむせ込みがありました。",
        source: "default"
    },
    {
        id: 25,
        category: "食事",
        type: "grammar",
        jp: "食欲良好でした",
        furigana: "しょくよくりょうこうでした",
        meaning_vi: "Ăn uống tốt",
        example: "本日は食欲良好でした。",
        source: "default"
    },
    {
        id: 26,
        category: "食事",
        type: "grammar",
        jp: "一部介助で摂取しました",
        furigana: "いちぶかいじょでせっしゅしました",
        meaning_vi: "Ăn với hỗ trợ một phần",
        example: "一部介助で摂取しました。",
        source: "default"
    },
    {
        id: 27,
        category: "食事",
        type: "grammar",
        jp: "声かけにて完食されました",
        furigana: "こえかけにてかんしょくされました",
        meaning_vi: "Ăn hết sau khi động viên",
        example: "声かけにて完食されました。",
        source: "default"
    },
    {
        id: 28,
        category: "食事",
        type: "grammar",
        jp: "おかゆを提供しました",
        furigana: "おかゆをていきょうしました",
        meaning_vi: "Đã phục vụ cháo",
        example: "おかゆを提供しました。",
        source: "default"
    },
    {
        id: 29,
        category: "食事",
        type: "grammar",
        jp: "きざみ食に変更しました",
        furigana: "きざみしょくにへんこうしました",
        meaning_vi: "Đã đổi sang thức ăn băm nhỏ",
        example: "きざみ食に変更しました。",
        source: "default"
    },
    {
        id: 30,
        category: "食事",
        type: "grammar",
        jp: "食後に口腔ケアを行いました",
        furigana: "しょくごにこうくうけあをおこないました",
        meaning_vi: "Đã chăm sóc răng miệng sau bữa ăn",
        example: "食後に口腔ケアを行いました。",
        source: "default"
    },

    // ========== 排泄 (Vệ sinh) ==========
    // 単語
    {
        id: 31,
        category: "排泄",
        type: "vocab",
        jp: "排尿",
        furigana: "はいにょう",
        meaning_vi: "Đi tiểu",
        example: "排尿がありました。",
        source: "default"
    },
    {
        id: 32,
        category: "排泄",
        type: "vocab",
        jp: "排便",
        furigana: "はいべん",
        meaning_vi: "Đi đại tiện",
        example: "排便がありました。",
        source: "default"
    },
    {
        id: 33,
        category: "排泄",
        type: "vocab",
        jp: "失禁",
        furigana: "しっきん",
        meaning_vi: "Tiểu không tự chủ",
        example: "失禁がありました。",
        source: "default"
    },
    {
        id: 34,
        category: "排泄",
        type: "vocab",
        jp: "便秘",
        furigana: "べんぴ",
        meaning_vi: "Táo bón",
        example: "便秘が続いています。",
        source: "default"
    },
    {
        id: 35,
        category: "排泄",
        type: "vocab",
        jp: "下痢",
        furigana: "げり",
        meaning_vi: "Tiêu chảy",
        example: "下痢の症状がありました。",
        source: "default"
    },
    {
        id: 36,
        category: "排泄",
        type: "vocab",
        jp: "普通便",
        furigana: "ふつうべん",
        meaning_vi: "Phân bình thường",
        example: "普通便でした。",
        source: "default"
    },
    {
        id: 37,
        category: "排泄",
        type: "vocab",
        jp: "軟便",
        furigana: "なんべん",
        meaning_vi: "Phân mềm",
        example: "軟便でした。",
        source: "default"
    },
    {
        id: 38,
        category: "排泄",
        type: "vocab",
        jp: "オムツ交換",
        furigana: "おむつこうかん",
        meaning_vi: "Thay bỉm",
        example: "オムツ交換を行いました。",
        source: "default"
    },
    {
        id: 39,
        category: "排泄",
        type: "vocab",
        jp: "トイレ誘導",
        furigana: "といれゆうどう",
        meaning_vi: "Dẫn đi vệ sinh",
        example: "トイレ誘導を行いました。",
        source: "default"
    },
    {
        id: 40,
        category: "排泄",
        type: "vocab",
        jp: "尿意",
        furigana: "にょうい",
        meaning_vi: "Ý thức muốn đi tiểu",
        example: "尿意の訴えがありました。",
        source: "default"
    },
    {
        id: 41,
        category: "排泄",
        type: "vocab",
        jp: "便意",
        furigana: "べんい",
        meaning_vi: "Ý thức muốn đi cầu",
        example: "便意の訴えがありました。",
        source: "default"
    },
    {
        id: 42,
        category: "排泄",
        type: "vocab",
        jp: "陰部洗浄",
        furigana: "いんぶせんじょう",
        meaning_vi: "Vệ sinh vùng kín",
        example: "陰部洗浄を行いました。",
        source: "default"
    },
    {
        id: 43,
        category: "排泄",
        type: "vocab",
        jp: "ポータブルトイレ",
        furigana: "ぽーたぶるといれ",
        meaning_vi: "Bô di động",
        example: "ポータブルトイレを使用しました。",
        source: "default"
    },

    // 文例
    {
        id: 44,
        category: "排泄",
        type: "grammar",
        jp: "トイレにて排尿がありました",
        furigana: "といれにてはいにょうがありました",
        meaning_vi: "Đã đi tiểu ở toilet",
        example: "トイレにて排尿がありました。",
        source: "default"
    },
    {
        id: 45,
        category: "排泄",
        type: "grammar",
        jp: "オムツ交換を行いました",
        furigana: "おむつこうかんをおこないました",
        meaning_vi: "Đã thay bỉm",
        example: "オムツ交換を行いました。",
        source: "default"
    },
    {
        id: 46,
        category: "排泄",
        type: "grammar",
        jp: "便秘が続いています",
        furigana: "べんぴがつづいています",
        meaning_vi: "Táo bón kéo dài",
        example: "3日間便秘が続いています。",
        source: "default"
    },
    {
        id: 47,
        category: "排泄",
        type: "grammar",
        jp: "下痢の症状がありました",
        furigana: "げりのしょうじょうがありました",
        meaning_vi: "Có triệu chứng tiêu chảy",
        example: "下痢の症状がありました。",
        source: "default"
    },
    {
        id: 48,
        category: "排泄",
        type: "grammar",
        jp: "普通便が出ました",
        furigana: "ふつうべんがでました",
        meaning_vi: "Đã đi phân bình thường",
        example: "普通便が出ました。",
        source: "default"
    },
    {
        id: 49,
        category: "排泄",
        type: "grammar",
        jp: "トイレ誘導にて排便がありました",
        furigana: "といれゆうどうにてはいべんがありました",
        meaning_vi: "Đã đi cầu sau khi dẫn đi vệ sinh",
        example: "トイレ誘導にて排便がありました。",
        source: "default"
    },
    {
        id: 50,
        category: "排泄",
        type: "grammar",
        jp: "尿意の訴えがありトイレ誘導しました",
        furigana: "にょういのうったえがありといれゆうどうしました",
        meaning_vi: "Có nói muốn đi tiểu nên đã dẫn đi vệ sinh",
        example: "尿意の訴えがありトイレ誘導しました。",
        source: "default"
    },
    {
        id: 51,
        category: "排泄",
        type: "grammar",
        jp: "陰部洗浄を行いました",
        furigana: "いんぶせんじょうをおこないました",
        meaning_vi: "Đã vệ sinh vùng kín",
        example: "陰部洗浄を行いました。",
        source: "default"
    },

    // ========== 入浴 (Tắm rửa) ==========
    // 単語
    {
        id: 52,
        category: "入浴",
        type: "vocab",
        jp: "入浴介助",
        furigana: "にゅうよくかいじょ",
        meaning_vi: "Hỗ trợ tắm",
        example: "入浴介助を行いました。",
        source: "default"
    },
    {
        id: 53,
        category: "入浴",
        type: "vocab",
        jp: "清拭",
        furigana: "せいしき",
        meaning_vi: "Lau người",
        example: "清拭を行いました。",
        source: "default"
    },
    {
        id: 54,
        category: "入浴",
        type: "vocab",
        jp: "シャワー浴",
        furigana: "しゃわーよく",
        meaning_vi: "Tắm vòi sen",
        example: "シャワー浴を行いました。",
        source: "default"
    },
    {
        id: 55,
        category: "入浴",
        type: "vocab",
        jp: "足浴",
        furigana: "そくよく",
        meaning_vi: "Ngâm chân",
        example: "足浴を行いました。",
        source: "default"
    },
    {
        id: 56,
        category: "入浴",
        type: "vocab",
        jp: "洗髪",
        furigana: "せんぱつ",
        meaning_vi: "Gội đầu",
        example: "洗髪を行いました。",
        source: "default"
    },
    {
        id: 57,
        category: "入浴",
        type: "vocab",
        jp: "湯温",
        furigana: "ゆおん",
        meaning_vi: "Nhiệt độ nước",
        example: "湯温を確認しました。",
        source: "default"
    },
    {
        id: 58,
        category: "入浴",
        type: "vocab",
        jp: "保湿",
        furigana: "ほしつ",
        meaning_vi: "Dưỡng ẩm",
        example: "入浴後に保湿を行いました。",
        source: "default"
    },

    // 文例
    {
        id: 59,
        category: "入浴",
        type: "grammar",
        jp: "入浴介助を行いました",
        furigana: "にゅうよくかいじょをおこないました",
        meaning_vi: "Đã hỗ trợ tắm",
        example: "入浴介助を行いました。",
        source: "default"
    },
    {
        id: 60,
        category: "入浴",
        type: "grammar",
        jp: "気持ちよく入浴されました",
        furigana: "きもちよくにゅうよくされました",
        meaning_vi: "Đã tắm thoải mái",
        example: "気持ちよく入浴されました。",
        source: "default"
    },
    {
        id: 61,
        category: "入浴",
        type: "grammar",
        jp: "体調不良のため清拭に変更しました",
        furigana: "たいちょうふりょうのためせいしきにへんこうしました",
        meaning_vi: "Do không khỏe nên đã đổi sang lau người",
        example: "体調不良のため清拭に変更しました。",
        source: "default"
    },
    {
        id: 62,
        category: "入浴",
        type: "grammar",
        jp: "足浴を実施し喜ばれました",
        furigana: "そくよくをじっししよろこばれました",
        meaning_vi: "Đã ngâm chân và được vui vẻ",
        example: "足浴を実施し喜ばれました。",
        source: "default"
    },
    {
        id: 63,
        category: "入浴",
        type: "grammar",
        jp: "洗髪を行いさっぱりされました",
        furigana: "せんぱつをおこないさっぱりされました",
        meaning_vi: "Đã gội đầu và cảm thấy sảng khoái",
        example: "洗髪を行いさっぱりされました。",
        source: "default"
    },

    // ========== 服薬 (Uống thuốc) ==========
    // 単語
    {
        id: 64,
        category: "服薬",
        type: "vocab",
        jp: "服薬",
        furigana: "ふくやく",
        meaning_vi: "Uống thuốc",
        example: "服薬しました。",
        source: "default"
    },
    {
        id: 65,
        category: "服薬",
        type: "vocab",
        jp: "与薬",
        furigana: "よやく",
        meaning_vi: "Cho uống thuốc",
        example: "与薬を行いました。",
        source: "default"
    },
    {
        id: 66,
        category: "服薬",
        type: "vocab",
        jp: "服薬拒否",
        furigana: "ふくやくきょひ",
        meaning_vi: "Từ chối uống thuốc",
        example: "服薬拒否がありました。",
        source: "default"
    },
    {
        id: 67,
        category: "服薬",
        type: "vocab",
        jp: "朝食後",
        furigana: "ちょうしょくご",
        meaning_vi: "Sau bữa sáng",
        example: "朝食後に服薬しました。",
        source: "default"
    },
    {
        id: 68,
        category: "服薬",
        type: "vocab",
        jp: "就寝前",
        furigana: "しゅうしんまえ",
        meaning_vi: "Trước khi ngủ",
        example: "就寝前に服薬しました。",
        source: "default"
    },
    {
        id: 69,
        category: "服薬",
        type: "vocab",
        jp: "頓服",
        furigana: "とんぷく",
        meaning_vi: "Thuốc uống khi cần",
        example: "頓服を服用しました。",
        source: "default"
    },

    // 文例
    {
        id: 70,
        category: "服薬",
        type: "grammar",
        jp: "朝食後に服薬しました",
        furigana: "ちょうしょくごにふくやくしました",
        meaning_vi: "Đã uống thuốc sau bữa sáng",
        example: "朝食後に服薬しました。",
        source: "default"
    },
    {
        id: 71,
        category: "服薬",
        type: "grammar",
        jp: "問題なく服薬できました",
        furigana: "もんだいなくふくやくできました",
        meaning_vi: "Uống thuốc không có vấn đề",
        example: "問題なく服薬できました。",
        source: "default"
    },
    {
        id: 72,
        category: "服薬",
        type: "grammar",
        jp: "服薬を確認しました",
        furigana: "ふくやくをかくにんしました",
        meaning_vi: "Đã xác nhận uống thuốc",
        example: "服薬を確認しました。",
        source: "default"
    },
    {
        id: 73,
        category: "服薬",
        type: "grammar",
        jp: "就寝前の服薬を介助しました",
        furigana: "しゅうしんまえのふくやくをかいじょしました",
        meaning_vi: "Đã hỗ trợ uống thuốc trước khi ngủ",
        example: "就寝前の服薬を介助しました。",
        source: "default"
    },

    // ========== 水分補給 (Bổ sung nước) ==========
    // 単語
    {
        id: 74,
        category: "水分補給",
        type: "vocab",
        jp: "水分摂取",
        furigana: "すいぶんせっしゅ",
        meaning_vi: "Uống nước",
        example: "水分摂取しました。",
        source: "default"
    },
    {
        id: 75,
        category: "水分補給",
        type: "vocab",
        jp: "お茶",
        furigana: "おちゃ",
        meaning_vi: "Trà",
        example: "お茶を提供しました。",
        source: "default"
    },
    {
        id: 76,
        category: "水分補給",
        type: "vocab",
        jp: "麦茶",
        furigana: "むぎちゃ",
        meaning_vi: "Trà lúa mạch",
        example: "麦茶を提供しました。",
        source: "default"
    },
    {
        id: 77,
        category: "水分補給",
        type: "vocab",
        jp: "スポーツドリンク",
        furigana: "すぽーつどりんく",
        meaning_vi: "Nước uống thể thao",
        example: "スポーツドリンクを提供しました。",
        source: "default"
    },
    {
        id: 78,
        category: "水分補給",
        type: "vocab",
        jp: "脱水",
        furigana: "だっすい",
        meaning_vi: "Mất nước",
        example: "脱水症状に注意しました。",
        source: "default"
    },

    // 文例
    {
        id: 79,
        category: "水分補給",
        type: "grammar",
        jp: "水分補給を行いました",
        furigana: "すいぶんほきゅうをおこないました",
        meaning_vi: "Đã bổ sung nước",
        example: "水分補給を行いました。",
        source: "default"
    },
    {
        id: 80,
        category: "水分補給",
        type: "grammar",
        jp: "お茶を200ml摂取しました",
        furigana: "おちゃを200mlせっしゅしました",
        meaning_vi: "Đã uống 200ml trà",
        example: "お茶を200ml摂取しました。",
        source: "default"
    },
    {
        id: 81,
        category: "水分補給",
        type: "grammar",
        jp: "こまめに水分補給を促しました",
        furigana: "こまめにすいぶんほきゅうをうながしました",
        meaning_vi: "Đã khuyến khích uống nước thường xuyên",
        example: "こまめに水分補給を促しました。",
        source: "default"
    },

    // ========== 体調 (Sức khỏe) ==========
    // 単語
    {
        id: 82,
        category: "体調",
        type: "vocab",
        jp: "体調良好",
        furigana: "たいちょうりょうこう",
        meaning_vi: "Sức khỏe tốt",
        example: "体調良好でした。",
        source: "default"
    },
    {
        id: 83,
        category: "体調",
        type: "vocab",
        jp: "発熱",
        furigana: "はつねつ",
        meaning_vi: "Sốt",
        example: "発熱がありました。",
        source: "default"
    },
    {
        id: 84,
        category: "体調",
        type: "vocab",
        jp: "咳",
        furigana: "せき",
        meaning_vi: "Ho",
        example: "咳が見られました。",
        source: "default"
    },
    {
        id: 85,
        category: "体調",
        type: "vocab",
        jp: "痰",
        furigana: "たん",
        meaning_vi: "Đờm",
        example: "痰がありました。",
        source: "default"
    },
    {
        id: 86,
        category: "体調",
        type: "vocab",
        jp: "頭痛",
        furigana: "ずつう",
        meaning_vi: "Đau đầu",
        example: "頭痛の訴えがありました。",
        source: "default"
    },
    {
        id: 87,
        category: "体調",
        type: "vocab",
        jp: "腹痛",
        furigana: "ふくつう",
        meaning_vi: "Đau bụng",
        example: "腹痛の訴えがありました。",
        source: "default"
    },
    {
        id: 88,
        category: "体調",
        type: "vocab",
        jp: "嘔吐",
        furigana: "おうと",
        meaning_vi: "Nôn mửa",
        example: "嘔吐がありました。",
        source: "default"
    },
    {
        id: 89,
        category: "体調",
        type: "vocab",
        jp: "血圧測定",
        furigana: "けつあつそくてい",
        meaning_vi: "Đo huyết áp",
        example: "血圧測定を行いました。",
        source: "default"
    },
    {
        id: 90,
        category: "体調",
        type: "vocab",
        jp: "体温測定",
        furigana: "たいおんそくてい",
        meaning_vi: "Đo thân nhiệt",
        example: "体温測定を行いました。",
        source: "default"
    },
    {
        id: 91,
        category: "体調",
        type: "vocab",
        jp: "めまい",
        furigana: "めまい",
        meaning_vi: "Chóng mặt",
        example: "めまいの訴えがありました。",
        source: "default"
    },
    {
        id: 92,
        category: "体調",
        type: "vocab",
        jp: "倦怠感",
        furigana: "けんたいかん",
        meaning_vi: "Mệt mỏi",
        example: "倦怠感が見られました。",
        source: "default"
    },

    // 文例
    {
        id: 93,
        category: "体調",
        type: "grammar",
        jp: "体調良好で過ごされました",
        furigana: "たいちょうりょうこうですごされました",
        meaning_vi: "Đã sinh hoạt với sức khỏe tốt",
        example: "体調良好で過ごされました。",
        source: "default"
    },
    {
        id: 94,
        category: "体調",
        type: "grammar",
        jp: "37.5度の発熱がありました",
        furigana: "37.5どのはつねつがありました",
        meaning_vi: "Có sốt 37.5 độ",
        example: "37.5度の発熱がありました。",
        source: "default"
    },
    {
        id: 95,
        category: "体調",
        type: "grammar",
        jp: "血圧は120/80でした",
        furigana: "けつあつは120/80でした",
        meaning_vi: "Huyết áp là 120/80",
        example: "血圧は120/80でした。",
        source: "default"
    },
    {
        id: 96,
        category: "体調",
        type: "grammar",
        jp: "バイタルサインを測定しました",
        furigana: "ばいたるさいんをそくていしました",
        meaning_vi: "Đã đo các dấu hiệu sinh tồn",
        example: "定時にバイタルサインを測定しました。",
        source: "default"
    },
    {
        id: 97,
        category: "体調",
        type: "grammar",
        jp: "めまいの訴えがありベッドで休まれました",
        furigana: "めまいのうったえがありべっどでやすまれました",
        meaning_vi: "Nói chóng mặt nên đã nghỉ ngơi trên giường",
        example: "めまいの訴えがありベッドで休まれました。",
        source: "default"
    },

    // ========== 事故・異常 (Tai nạn/Bất thường) ==========
    // 単語
    {
        id: 98,
        category: "事故・異常",
        type: "vocab",
        jp: "転倒",
        furigana: "てんとう",
        meaning_vi: "Té ngã",
        example: "転倒がありました。",
        source: "default"
    },
    {
        id: 99,
        category: "事故・異常",
        type: "vocab",
        jp: "転落",
        furigana: "てんらく",
        meaning_vi: "Rơi xuống",
        example: "転落がありました。",
        source: "default"
    },
    {
        id: 100,
        category: "事故・異常",
        type: "vocab",
        jp: "打撲",
        furigana: "だぼく",
        meaning_vi: "Bầm tím",
        example: "打撲しました。",
        source: "default"
    },
    {
        id: 101,
        category: "事故・異常",
        type: "vocab",
        jp: "擦過傷",
        furigana: "さっかしょう",
        meaning_vi: "Trầy xước",
        example: "擦過傷がありました。",
        source: "default"
    },
    {
        id: 102,
        category: "事故・異常",
        type: "vocab",
        jp: "異常なし",
        furigana: "いじょうなし",
        meaning_vi: "Không có bất thường",
        example: "異常なしでした。",
        source: "default"
    },
    {
        id: 103,
        category: "事故・異常",
        type: "vocab",
        jp: "外傷",
        furigana: "がいしょう",
        meaning_vi: "Vết thương",
        example: "外傷を確認しました。",
        source: "default"
    },
    {
        id: 104,
        category: "事故・異常",
        type: "vocab",
        jp: "報告",
        furigana: "ほうこく",
        meaning_vi: "Báo cáo",
        example: "家族に報告しました。",
        source: "default"
    },

    // 文例
    {
        id: 105,
        category: "事故・異常",
        type: "grammar",
        jp: "転倒されましたが外傷はありませんでした",
        furigana: "てんとうされましたががいしょうはありませんでした",
        meaning_vi: "Té nhưng không có vết thương",
        example: "転倒されましたが外傷はありませんでした。",
        source: "default"
    },
    {
        id: 106,
        category: "事故・異常",
        type: "grammar",
        jp: "本日は異常ありませんでした",
        furigana: "ほんじつはいじょうありませんでした",
        meaning_vi: "Hôm nay không có bất thường",
        example: "本日は異常ありませんでした。",
        source: "default"
    },
    {
        id: 107,
        category: "事故・異常",
        type: "grammar",
        jp: "看護師に報告し指示を受けました",
        furigana: "かんごしにほうこくしじしをうけました",
        meaning_vi: "Đã báo cáo y tá và nhận chỉ thị",
        example: "看護師に報告し指示を受けました。",
        source: "default"
    },

    // ========== その他 (Khác) ==========
    // 単語
    {
        id: 108,
        category: "その他",
        type: "vocab",
        jp: "レクリエーション",
        furigana: "れくりえーしょん",
        meaning_vi: "Giải trí",
        example: "レクリエーションに参加しました。",
        source: "default"
    },
    {
        id: 109,
        category: "その他",
        type: "vocab",
        jp: "散歩",
        furigana: "さんぽ",
        meaning_vi: "Đi dạo",
        example: "散歩を行いました。",
        source: "default"
    },
    {
        id: 110,
        category: "その他",
        type: "vocab",
        jp: "面会",
        furigana: "めんかい",
        meaning_vi: "Thăm viếng",
        example: "ご家族の面会がありました。",
        source: "default"
    },
    {
        id: 111,
        category: "その他",
        type: "vocab",
        jp: "就寝",
        furigana: "しゅうしん",
        meaning_vi: "Đi ngủ",
        example: "就寝しました。",
        source: "default"
    },
    {
        id: 112,
        category: "その他",
        type: "vocab",
        jp: "起床",
        furigana: "きしょう",
        meaning_vi: "Thức dậy",
        example: "起床されました。",
        source: "default"
    },
    {
        id: 113,
        category: "その他",
        type: "vocab",
        jp: "機嫌良好",
        furigana: "きげんりょうこう",
        meaning_vi: "Tâm trạng tốt",
        example: "機嫌良好でした。",
        source: "default"
    },
    {
        id: 114,
        category: "その他",
        type: "vocab",
        jp: "午睡",
        furigana: "ごすい",
        meaning_vi: "Ngủ trưa",
        example: "午睡されました。",
        source: "default"
    },
    {
        id: 115,
        category: "その他",
        type: "vocab",
        jp: "テレビ鑑賞",
        furigana: "てれびかんしょう",
        meaning_vi: "Xem TV",
        example: "テレビ鑑賞されました。",
        source: "default"
    },
    {
        id: 116,
        category: "その他",
        type: "vocab",
        jp: "読書",
        furigana: "どくしょ",
        meaning_vi: "Đọc sách",
        example: "読書を楽しまれました。",
        source: "default"
    },
    {
        id: 117,
        category: "その他",
        type: "vocab",
        jp: "体操",
        furigana: "たいそう",
        meaning_vi: "Thể dục",
        example: "体操に参加しました。",
        source: "default"
    },
    {
        id: 118,
        category: "その他",
        type: "vocab",
        jp: "笑顔",
        furigana: "えがお",
        meaning_vi: "Nụ cười",
        example: "笑顔が見られました。",
        source: "default"
    },
    {
        id: 119,
        category: "その他",
        type: "vocab",
        jp: "会話",
        furigana: "かいわ",
        meaning_vi: "Trò chuyện",
        example: "会話を楽しまれました。",
        source: "default"
    },
    {
        id: 120,
        category: "その他",
        type: "vocab",
        jp: "おやつ",
        furigana: "おやつ",
        meaning_vi: "Đồ ăn vặt",
        example: "おやつを召し上がりました。",
        source: "default"
    },

    // 文例
    {
        id: 121,
        category: "その他",
        type: "grammar",
        jp: "レクリエーションに参加されました",
        furigana: "れくりえーしょんにさんかされました",
        meaning_vi: "Đã tham gia giải trí",
        example: "レクリエーションに参加されました。",
        source: "default"
    },
    {
        id: 122,
        category: "その他",
        type: "grammar",
        jp: "笑顔で過ごされました",
        furigana: "えがおですごされました",
        meaning_vi: "Đã sinh hoạt với nụ cười",
        example: "笑顔で過ごされました。",
        source: "default"
    },
    {
        id: 123,
        category: "その他",
        type: "grammar",
        jp: "穏やかに過ごされました",
        furigana: "おだやかにすごされました",
        meaning_vi: "Đã sinh hoạt yên tĩnh",
        example: "穏やかに過ごされました。",
        source: "default"
    },
    {
        id: 124,
        category: "その他",
        type: "grammar",
        jp: "ご家族の面会がありました",
        furigana: "ごかぞくのめんかいがありました",
        meaning_vi: "Có gia đình thăm viếng",
        example: "ご家族の面会がありました。",
        source: "default"
    },
    {
        id: 125,
        category: "その他",
        type: "grammar",
        jp: "散歩を楽しまれました",
        furigana: "さんぽをたのしまれました",
        meaning_vi: "Đã tận hưởng việc đi dạo",
        example: "天気が良く散歩を楽しまれました。",
        source: "default"
    },
    {
        id: 126,
        category: "その他",
        type: "grammar",
        jp: "午睡後にすっきりされました",
        furigana: "ごすいごにすっきりされました",
        meaning_vi: "Đã sảng khoái sau khi ngủ trưa",
        example: "午睡後にすっきりされました。",
        source: "default"
    },
    {
        id: 127,
        category: "その他",
        type: "grammar",
        jp: "テレビを見て笑われました",
        furigana: "てれびをみてわらわれました",
        meaning_vi: "Đã cười khi xem TV",
        example: "テレビを見て笑われました。",
        source: "default"
    },
    {
        id: 128,
        category: "その他",
        type: "grammar",
        jp: "体操に積極的に参加されました",
        furigana: "たいそうにせっきょくてきにさんかされました",
        meaning_vi: "Đã tích cực tham gia thể dục",
        example: "体操に積極的に参加されました。",
        source: "default"
    },
    {
        id: 129,
        category: "その他",
        type: "grammar",
        jp: "他の利用者と会話を楽しまれました",
        furigana: "ほかのりようしゃとかいわをたのしまれました",
        meaning_vi: "Đã vui vẻ trò chuyện với người dùng khác",
        example: "他の利用者と会話を楽しまれました。",
        source: "default"
    },
    {
        id: 130,
        category: "その他",
        type: "grammar",
        jp: "おやつの時間を楽しまれました",
        furigana: "おやつのじかんをたのしまれました",
        meaning_vi: "Đã tận hưởng giờ ăn vặt",
        example: "おやつの時間を楽しまれました。",
        source: "default"
    }
];