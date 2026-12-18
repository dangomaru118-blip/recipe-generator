export type Tag = '10分以内' | 'レンジ可' | 'フライパン1つ' | '包丁いらず' | '1品で完結';

export interface Recipe {
  name: string;
  ingredients: string[];
  time: string;
  tags: Tag[];
  comment: string;
  /** 人気度スコア: 1〜5（5が超定番・大人気） */
  popularity: number;
}

export const recipes: Recipe[] = [
  // --- 肉料理 ---
  { name: '豚のしょうが焼き', ingredients: ['豚肉', '玉ねぎ', 'キャベツ'], time: '15分', tags: ['フライパン1つ'], comment: '甘辛いたれがご飯を呼ぶ、日本の夜ごはんの王道！', popularity: 5 },
  { name: '鶏肉のから揚げ', ingredients: ['鶏肉', '卵', '小麦粉'], time: '25分', tags: ['フライパン1つ'], comment: 'おかずの王者。揚げたての熱々は格別です', popularity: 5 },
  { name: '肉じゃが', ingredients: ['じゃがいも', '豚肉', '玉ねぎ', 'にんじん'], time: '25分', tags: ['フライパン1つ'], comment: 'おふくろの味の代名詞。ほっこりあたたまる定番煮物', popularity: 5 },
  { name: 'ハンバーグ', ingredients: ['ひき肉', '卵', 'パン', '玉ねぎ'], time: '25分', tags: ['フライパン1つ'], comment: '子供も大人も大喜び。デミソースでごちそうに', popularity: 5 },
  { name: '麻婆豆腐', ingredients: ['豆腐', 'ひき肉', 'ねぎ'], time: '20分', tags: ['フライパン1つ'], comment: '市販の麻婆豆腐の素でも十分。白ご飯が無限に進む', popularity: 5 },
  { name: 'カレーライス', ingredients: ['豚肉', 'じゃがいも', 'にんじん', '玉ねぎ', 'ご飯'], time: '30分', tags: ['1品で完結'], comment: '隠し味のはちみつでまろやか。翌日のカレーも楽しみ', popularity: 5 },
  { name: '牛丼', ingredients: ['牛肉', '玉ねぎ', 'ご飯', '卵'], time: '15分', tags: ['フライパン1つ', '1品で完結'], comment: 'めんつゆと砂糖で簡単再現。紅生姜と七味をのせて完成', popularity: 5 },
  { name: '親子丼', ingredients: ['鶏肉', '卵', '玉ねぎ', 'ご飯'], time: '15分', tags: ['フライパン1つ', '1品で完結'], comment: 'ふわとろ卵の親子丼。これ一本で晩御飯が完結します', popularity: 5 },
  { name: '餃子', ingredients: ['ひき肉', 'キャベツ'], time: '20分', tags: ['フライパン1つ'], comment: '羽根つき餃子は焼き色が決め手。ビールもご飯も進む', popularity: 4 },
  { name: '照り焼きチキン', ingredients: ['鶏肉', '玉ねぎ'], time: '15分', tags: ['フライパン1つ'], comment: '皮をパリッと焼いて甘辛いタレをからめる。お弁当にも', popularity: 4 },
  { name: 'チキン南蛮', ingredients: ['鶏肉', '卵', '小麦粉'], time: '25分', tags: ['フライパン1つ'], comment: '甘酢とタルタルのコンビネーション。宮崎の味をご自宅で', popularity: 4 },
  { name: '回鍋肉（ホイコーロー）', ingredients: ['豚肉', 'キャベツ', 'キムチ'], time: '15分', tags: ['フライパン1つ'], comment: 'キムチを入れると時短で味も決まる。キャベツがいくらでも食べられる', popularity: 3 },
  { name: '牛肉のすき焼き風煮物', ingredients: ['牛肉', '玉ねぎ', '豆腐', 'じゃがいも'], time: '20分', tags: ['フライパン1つ'], comment: '甘辛く煮込むだけでお店の味。卵をつけるとさらに本格的', popularity: 4 },
  { name: '和風ハンバーグ おろしポン酢', ingredients: ['ひき肉', '卵', '大根'], time: '25分', tags: ['フライパン1つ'], comment: '大根おろしとポン酢でヘルシー。保存食にもなる一品', popularity: 3 },
  { name: '鶏つくねの照り焼き', ingredients: ['ひき肉', '卵', 'ねぎ'], time: '20分', tags: ['フライパン1つ'], comment: 'ひき肉とねぎで作る簡単つくね。お弁当のおかずにも大活躍', popularity: 3 },
  { name: 'タンドリーチキン', ingredients: ['鶏肉', '玉ねぎ'], time: '20分', tags: ['フライパン1つ'], comment: '下味冷凍しておけば焼くだけ。焼きたてはジューシー絶品', popularity: 3 },
  { name: '鶏肉のチーズ焼き', ingredients: ['鶏肉', 'チーズ', '玉ねぎ'], time: '20分', tags: ['レンジ可'], comment: 'とろけるチーズと鶏肉は相性抜群。フライパンなしでOK', popularity: 3 },
  { name: '牛肉のうま塩炒め', ingredients: ['牛肉', 'もやし', 'にんじん'], time: '10分', tags: ['10分以内', 'フライパン1つ'], comment: '塩とガーリックパウダーだけ。牛肉の旨みを最大限に生かす', popularity: 3 },
  { name: '焼肉風のタレ炒め', ingredients: ['牛肉', 'キャベツ', '玉ねぎ'], time: '15分', tags: ['フライパン1つ'], comment: '市販の焼肉のタレで味は完璧。ご飯のおかずにぴったり', popularity: 3 },
  { name: 'ビビンバ丼', ingredients: ['ひき肉', 'もやし', '卵', 'ご飯', 'キムチ'], time: '20分', tags: ['フライパン1つ', '1品で完結'], comment: 'ナムルを炒めもの代わりにすれば時短。コチュジャンで辛さ調整', popularity: 4 },
  { name: 'ロコモコ丼', ingredients: ['ひき肉', '卵', 'ご飯', '玉ねぎ'], time: '20分', tags: ['1品で完結'], comment: 'ハンバーグが丼になれば、一気にハワイアンな夜に', popularity: 4 },
  { name: 'ステーキ丼', ingredients: ['牛肉', 'ご飯', '卵', '玉ねぎ'], time: '15分', tags: ['フライパン1つ', '1品で完結'], comment: 'ねぎ塩ダレか、わさび醤油か。贅沢な気分になれる丼', popularity: 4 },
  { name: 'かつ丼', ingredients: ['豚肉', '卵', 'ご飯', '小麦粉'], time: '25分', tags: ['1品で完結'], comment: '衣をパン粉から作らなければ意外と簡単。卵でとじる幸せ', popularity: 4 },
  { name: 'スタミナ丼', ingredients: ['豚肉', 'ご飯', '卵', '玉ねぎ'], time: '15分', tags: ['フライパン1つ', '1品で完結'], comment: 'にんにくと豆板醤で元気百倍。疲れた夜の救世主', popularity: 3 },
  { name: '麻婆茄子', ingredients: ['ひき肉', 'ピーマン'], time: '15分', tags: ['フライパン1つ'], comment: 'なすがとろっとろ。白ご飯が何杯でもいける味', popularity: 3 },
  { name: '八宝菜', ingredients: ['豚肉', 'キャベツ', 'にんじん', '玉ねぎ'], time: '20分', tags: ['フライパン1つ'], comment: 'とろみあんが野菜をまとめてごちそうに。体もあたたまる', popularity: 3 },
  { name: 'チンジャオロース', ingredients: ['豚肉', 'ピーマン', 'しめじ'], time: '15分', tags: ['フライパン1つ'], comment: '中華の定番。オイスターソースと豆板醤で本格的な味に', popularity: 3 },
  { name: 'ウインナーとキャベツの炒め物', ingredients: ['キャベツ', '卵'], time: '10分', tags: ['10分以内', 'フライパン1つ'], comment: 'ウインナーの脂でキャベツが甘くなる。お酒の締めにも', popularity: 3 },
  { name: '豚肉のみそマヨ丼', ingredients: ['鶏肉', '卵', 'ご飯'], time: '15分', tags: ['フライパン1つ', '1品で完結'], comment: 'みそマヨが万能すぎる！のせるだけでごちそう丼になる', popularity: 4 },
  { name: 'ニラレバ炒め', ingredients: ['もやし', '卵'], time: '15分', tags: ['フライパン1つ'], comment: '下処理したレバーを強火でさっと炒める。鉄分補給に！', popularity: 2 },
  { name: 'キムチ豚丼', ingredients: ['豚肉', 'キムチ', '卵', 'ご飯'], time: '10分', tags: ['10分以内', 'フライパン1つ', '1品で完結'], comment: 'キムチと豚肉を炒めてのせるだけ。ピリ辛で箸が止まらない', popularity: 4 },
  { name: '肉野菜のオイスターソース炒め', ingredients: ['牛肉', 'キャベツ', 'もやし', 'にんじん'], time: '10分', tags: ['10分以内', 'フライパン1つ'], comment: '強火で一気に炒めてオイスターソースで味付け。これだけ！', popularity: 3 },
  { name: 'もやしと豚肉の塩炒め', ingredients: ['もやし', '豚肉', 'ねぎ'], time: '10分', tags: ['10分以内', 'フライパン1つ'], comment: '安いもやしでボリューム満点。鶏ガラ素と塩だけでOK', popularity: 4 },
  { name: '肉豆腐', ingredients: ['牛肉', '豆腐', '玉ねぎ'], time: '20分', tags: ['フライパン1つ'], comment: '豆腐が肉の旨みを吸ってとろける。あたたまる一品', popularity: 3 },
  { name: '豚バラと大根の煮物', ingredients: ['豚肉', '大根'], time: '25分', tags: ['フライパン1つ'], comment: '大根が豚肉の旨みを吸ってやみつきに。翌日もおいしい', popularity: 3 },
  { name: '豚汁', ingredients: ['豚肉', 'じゃがいも', 'にんじん', '玉ねぎ'], time: '20分', tags: ['フライパン1つ'], comment: '体の芯からあたたまる味噌仕立て。野菜消費にも最適', popularity: 4 },
  { name: '豆腐とひき肉のあんかけ', ingredients: ['豆腐', 'ひき肉', 'ねぎ'], time: '15分', tags: ['フライパン1つ'], comment: '片栗粉でとろみをつけてあんかけに。ご飯にぴったり', popularity: 3 },
  { name: '豚肉のカレー粉炒め丼', ingredients: ['豚肉', '玉ねぎ', 'ご飯'], time: '10分', tags: ['10分以内', 'フライパン1つ', '1品で完結'], comment: 'カレー粉だけで作る、意外とやみつきなスパイス丼', popularity: 2 },
  { name: '中華丼', ingredients: ['豚肉', 'キャベツ', 'にんじん', '玉ねぎ', 'ご飯'], time: '20分', tags: ['フライパン1つ', '1品で完結'], comment: 'あんかけが野菜と豚肉をまとめてご飯にのせる。満足度大', popularity: 3 },
  { name: 'カレー風味の炒めうどん', ingredients: ['冷凍うどん', '牛肉', 'ピーマン', '玉ねぎ'], time: '15分', tags: ['フライパン1つ', '1品で完結'], comment: 'カレー粉とウスターソースでしっかり味。夕飯の救世主', popularity: 2 },

  // --- 魚・ツナ缶 ---
  { name: '鮭のちゃんちゃん焼き', ingredients: ['キャベツ', '玉ねぎ'], time: '15分', tags: ['フライパン1つ'], comment: '味噌マヨダレと鮭の脂が最高。北海道の漁師めし', popularity: 4 },
  { name: '鮭のホイル焼き', ingredients: ['玉ねぎ', 'にんじん'], time: '20分', tags: ['レンジ可'], comment: 'ホイルに包んでレンジへ。洗い物がほぼ出ない優秀メニュー', popularity: 4 },
  { name: '鮭のバターしょうゆ焼き', ingredients: ['しめじ'], time: '15分', tags: ['フライパン1つ'], comment: 'バターとしょうゆだけでお店の味。皮のパリパリが絶品', popularity: 3 },
  { name: 'ツナとキャベツのパスタ', ingredients: ['パスタ', 'ツナ缶', 'キャベツ'], time: '15分', tags: ['フライパン1つ', '1品で完結'], comment: 'ツナ缶とキャベツだけで作れる、時短パスタの決定版！', popularity: 4 },
  { name: 'トマトツナパスタ', ingredients: ['パスタ', 'ツナ缶'], time: '15分', tags: ['フライパン1つ', '1品で完結'], comment: 'ツナ缶とトマト缶（またはケチャップ）だけで酸味さわやか', popularity: 4 },
  { name: '納豆ツナ丼', ingredients: ['納豆', 'ツナ缶', 'ご飯', '卵'], time: '10分', tags: ['10分以内', '包丁いらず', '1品で完結'], comment: '納豆とツナ缶の意外な相性。まぜまぜするだけで完成', popularity: 3 },
  { name: 'ツナと卵のサンドイッチ', ingredients: ['パン', 'ツナ缶', '卵'], time: '10分', tags: ['10分以内', '包丁いらず'], comment: '夜食にぴったりの定番サンド。ツナマヨは最低限の味付けで', popularity: 3 },
  { name: 'ちくわのチーズ詰め焼き', ingredients: ['チーズ'], time: '10分', tags: ['10分以内', 'レンジ可', '包丁いらず'], comment: 'ちくわにチーズを詰めて焼くだけ。お酒のあても楽々', popularity: 3 },
  { name: 'ピザトースト', ingredients: ['パン', 'チーズ', 'ピーマン'], time: '10分', tags: ['10分以内', 'レンジ可', '包丁いらず'], comment: 'トースターで焼くだけの永久不滅メニュー。手軽で美味しい', popularity: 4 },
  { name: 'ツナ缶のご飯で作る簡単ドリア', ingredients: ['ご飯', 'ツナ缶', '卵', 'チーズ'], time: '15分', tags: ['レンジ可', '1品で完結'], comment: 'レンジでチンして完成。チーズがとろける幸せドリア', popularity: 4 },
  { name: 'ツナ缶のリゾット', ingredients: ['ご飯', 'ツナ缶', 'チーズ', '玉ねぎ'], time: '15分', tags: ['レンジ可', '1品で完結'], comment: '冷ごはんとツナ缶があっという間にリゾットに。味はコンソメで', popularity: 4 },
  { name: 'ツナとキャベツのスープ', ingredients: ['ツナ缶', 'キャベツ', '卵'], time: '15分', tags: ['フライパン1つ'], comment: 'ツナ缶の旨みが溶け出す、コクのある簡単スープ', popularity: 3 },

  // --- 卵・豆腐 ---
  { name: '卵と納豆の丼', ingredients: ['卵', '納豆', 'ご飯'], time: '10分', tags: ['10分以内', '包丁いらず', '1品で完結'], comment: '混ぜてのせるだけ。納豆と卵の最強コンビで朝晩いつでも', popularity: 3 },
  { name: '納豆オムレツ', ingredients: ['卵', '納豆', 'チーズ'], time: '10分', tags: ['10分以内', 'レンジ可', '包丁いらず'], comment: '納豆と卵は相性抜群。たれとからめて濃厚な一品に', popularity: 3 },
  { name: '出汁巻き玉子', ingredients: ['卵'], time: '15分', tags: ['フライパン1つ'], comment: '出汁の風味が決め手。ご飯のおかずにもお弁当にも', popularity: 4 },
  { name: '目玉焼き丼', ingredients: ['卵', 'ご飯'], time: '10分', tags: ['10分以内', '包丁いらず', '1品で完結'], comment: 'しょうゆとバターが決め手。シンプルこそ最高の夜ごはん', popularity: 3 },
  { name: '茶碗蒸し', ingredients: ['卵', '鶏肉'], time: '15分', tags: ['レンジ可'], comment: 'レンジで簡単。出汁の風味があればお店の味に', popularity: 3 },
  { name: 'スパニッシュオムレツ', ingredients: ['卵', 'じゃがいも', '玉ねぎ'], time: '20分', tags: ['フライパン1つ'], comment: '切り分けるごとに大満足。ポテトと卵のボリュームおかず', popularity: 3 },
  { name: '揚げ出し豆腐', ingredients: ['豆腐', '卵'], time: '20分', tags: ['フライパン1つ'], comment: '外はカリッと中はふっくら。出汁あんをかけて召し上がれ', popularity: 3 },
  { name: '豆腐ステーキ', ingredients: ['豆腐', '卵'], time: '15分', tags: ['フライパン1つ', '包丁いらず'], comment: '水分を拭いてから焼くのがポイント。ポン酢でさっぱり', popularity: 2 },
  { name: '卵焼きと納豆の晩御飯セット', ingredients: ['卵', '納豆', 'ご飯', 'キャベツ'], time: '10分', tags: ['10分以内'], comment: '炊きたてご飯と納豆、出汁巻き卵。シンプルこそ最高の晩御飯', popularity: 2 },
  { name: 'チーズ納豆トースト', ingredients: ['納豆', 'チーズ', 'パン'], time: '10分', tags: ['10分以内', 'レンジ可', '包丁いらず'], comment: 'トースターで焼くだけ。意外と美味しい夜食系チョイス', popularity: 2 },

  // --- 麺類 ---
  { name: 'カレーうどん', ingredients: ['冷凍うどん', '豚肉', '玉ねぎ', 'にんじん'], time: '15分', tags: ['フライパン1つ', '1品で完結'], comment: 'とろとろカレーだしが麺にからんで寒い夜にぴったり', popularity: 4 },
  { name: 'きつねうどん', ingredients: ['冷凍うどん'], time: '10分', tags: ['10分以内', '1品で完結'], comment: '甘辛く煮た油揚げが主役。あたたまる日本の国民食', popularity: 4 },
  { name: '肉うどん', ingredients: ['冷凍うどん', '鶏肉', '玉ねぎ'], time: '15分', tags: ['フライパン1つ', '1品で完結'], comment: 'だしと鶏肉の旨みで優しい味わい。具だくさんで満足', popularity: 4 },
  { name: 'カルボうどん', ingredients: ['冷凍うどん', '卵', 'チーズ', 'ベーコン'], time: '15分', tags: ['フライパン1つ', '1品で完結'], comment: 'うどんがカルボナーラになる幸せ。まろやかコクでやみつき', popularity: 3 },
  { name: '担々風うどん', ingredients: ['冷凍うどん', 'ひき肉', 'もやし'], time: '15分', tags: ['フライパン1つ', '1品で完結'], comment: 'ごまだれと豆板醤でピリ辛まったり。汁なしでもおいしい', popularity: 3 },
  { name: '塩焼きうどん', ingredients: ['冷凍うどん', '豚肉', 'もやし', 'キャベツ'], time: '10分', tags: ['10分以内', 'フライパン1つ', '1品で完結'], comment: '麺から炒めるのが時短のコツ。ごま油と塩で香ばしさ倍増', popularity: 3 },
  { name: '卵ぶっかけうどん', ingredients: ['冷凍うどん', '卵', 'ねぎ'], time: '10分', tags: ['10分以内', '1品で完結'], comment: '冷凍うどんにかけるだけ。つゆと卵でまったりいただく', popularity: 3 },
  { name: '焼きそば', ingredients: ['豚肉', 'キャベツ'], time: '15分', tags: ['フライパン1つ', '1品で完結'], comment: 'ソースの香りが食欲をそそる。紅生姜と青のりを忘れずに', popularity: 4 },
  { name: 'カルボナーラ風パスタ', ingredients: ['パスタ', 'ベーコン', '卵', 'チーズ'], time: '15分', tags: ['フライパン1つ', '1品で完結'], comment: '卵とチーズでまろやか濃厚。手軽に自店レベルのパスタに', popularity: 4 },
  { name: 'ナポリタン', ingredients: ['パスタ', 'ベーコン', 'ピーマン', '玉ねぎ'], time: '15分', tags: ['フライパン1つ', '1品で完結'], comment: 'ケチャップの香りが懐かしい。喫茶店の味をご自宅で', popularity: 4 },
  { name: 'ペペロンチーノ', ingredients: ['パスタ', 'ベーコン'], time: '15分', tags: ['フライパン1つ', '1品で完結'], comment: 'にんにくと唐辛子の香るシンプルパスタ。具材が少なくても成立', popularity: 3 },
  { name: 'きのこの和風パスタ', ingredients: ['パスタ', 'しめじ', 'ベーコン'], time: '15分', tags: ['フライパン1つ', '1品で完結'], comment: 'きのこの旨みとしょうゆの香ばしさ。和風だしで味わい深く', popularity: 3 },
  { name: '明太子パスタ', ingredients: ['パスタ'], time: '10分', tags: ['10分以内', '1品で完結'], comment: '絡めるだけで完成する贅沢パスタ。刻みのりをのせて', popularity: 4 },

  // --- スープ・汁物 ---
  { name: 'わかめスープ', ingredients: ['卵', 'わかめ'], time: '10分', tags: ['10分以内', '包丁いらず'], comment: '中華だしと卵だけで完成する体あたたまるスープ', popularity: 3 },
  { name: 'コーンスープ', ingredients: ['卵'], time: '10分', tags: ['10分以内', 'レンジ可', '包丁いらず'], comment: 'コーン缶と牛乳でクリーミー。なめらかで子供も大好き', popularity: 3 },
  { name: '鶏肉と野菜のスープ', ingredients: ['鶏肉', 'じゃがいも', 'にんじん', '玉ねぎ'], time: '25分', tags: ['フライパン1つ'], comment: 'じっくり煮込むと鶏肉の旨みが溶け出す。野菜もたっぷり', popularity: 3 },
  { name: 'ミネストローネ', ingredients: ['キャベツ', 'にんじん', '玉ねぎ'], time: '25分', tags: ['フライパン1つ'], comment: 'トマトの酸味でさっぱり。冷凍保存も可能な優秀スープ', popularity: 3 },
  { name: 'かぼちゃポタージュ', ingredients: ['かぼちゃ', '玉ねぎ', '牛乳'], time: '20分', tags: ['レンジ可'], comment: 'かぼちゃをレンジで柔らかくして混ぜるだけ。甘みが優しい', popularity: 3 },

  // --- レンジ・時短飯 ---
  { name: 'レンジ蒸し鶏', ingredients: ['鶏肉', 'もやし'], time: '15分', tags: ['レンジ可', '包丁いらず'], comment: '鶏肉ともやしをレンジへ。ポン酢でさっぱりヘルシー', popularity: 3 },
  { name: '焼きおにぎり', ingredients: ['ご飯'], time: '15分', tags: ['フライパン1つ', '包丁いらず'], comment: 'しょうゆの香ばしさがたまらない。おにぎりが主役の夜に', popularity: 3 },
  { name: 'お好み焼き', ingredients: ['卵', 'キャベツ', '豚肉', '小麦粉'], time: '20分', tags: ['フライパン1つ', '1品で完結'], comment: 'キャベツたっぷりで満足感抜群。ソースとマヨはたっぷりと', popularity: 4 },
  { name: 'かぼちゃの煮物と焼き鮭セット', ingredients: ['かぼちゃ'], time: '25分', tags: ['フライパン1つ'], comment: '和定食っぽい組み合わせ。優しい味にほっとする夜', popularity: 2 },
];
