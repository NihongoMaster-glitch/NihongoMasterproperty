// Kanji rows: char / meaning / on / kun / strokes / word=reading=meaning;...
type List = [id: string, title: string, rows: string]

export const N2_KANJI: List[] = [
  ['land', 'Land and nature', `
村 / village / ソン / むら / 7 / 村長=そんちょう=village mayor;村=むら=village
竹 / bamboo / チク / たけ / 6 / 竹=たけ=bamboo;竹林=ちくりん=bamboo grove
森 / forest / シン / もり / 12 / 森林=しんりん=forest, woodland;森=もり=forest
林 / woods / リン / はやし / 8 / 林業=りんぎょう=forestry;林=はやし=woods
谷 / valley / コク / たに / 7 / 谷=たに=valley;谷川=たにがわ=mountain stream
岩 / rock / ガン / いわ / 8 / 岩=いわ=rock;溶岩=ようがん=lava
島 / island / トウ / しま / 10 / 島=しま=island;半島=はんとう=peninsula
泉 / spring, fountain / セン / いずみ / 9 / 泉=いずみ=spring;温泉=おんせん=hot spring`],
  ['living-things', 'Animals and plants', `
虫 / insect / チュウ / むし / 6 / 虫=むし=insect;害虫=がいちゅう=harmful insect
貝 / shellfish / バイ / かい / 7 / 貝=かい=shellfish;貝殻=かいがら=seashell
羽 / feather, wing / ウ / はね / 6 / 羽=はね=feather, wing;羽毛=うもう=down, feathers
角 / corner, angle / カク / かど / 7 / 角度=かくど=angle;四角い=しかくい=square
毛 / hair, fur / モウ / け / 4 / 毛糸=けいと=wool yarn;羊毛=ようもう=wool
根 / root / コン / ね / 10 / 屋根=やね=roof;根本的=こんぽんてき=basic, fundamental
枝 / branch / シ / えだ / 8 / 枝=えだ=branch;小枝=こえだ=twig
植 / plant / ショク / う（える） / 12 / 植物=しょくぶつ=plant;植える=うえる=to plant`],
  ['sky-water', 'Sky and water', `
星 / star / セイ / ほし / 9 / 星=ほし=star;火星=かせい=Mars
雲 / cloud / ウン / くも / 12 / 雲=くも=cloud;雨雲=あまぐも=rain cloud
池 / pond / チ / いけ / 6 / 池=いけ=pond;電池=でんち=battery
湖 / lake / コ / みずうみ / 12 / 湖=みずうみ=lake;湖水=こすい=lake water
湯 / hot water / トウ / ゆ / 12 / お湯=おゆ=hot water;熱湯=ねっとう=boiling water
氷 / ice / ヒョウ / こおり / 5 / 氷=こおり=ice;氷点下=ひょうてんか=below freezing
波 / wave / ハ / なみ / 8 / 波=なみ=wave;電波=でんぱ=radio wave
河 / river / カ / － / 8 / 河川=かせん=rivers;運河=うんが=canal`],
  ['places', 'Areas and addresses', `
県 / prefecture / ケン / － / 9 / 県庁=けんちょう=prefectural office;県立=けんりつ=run by the prefecture
区 / ward, district / ク / － / 4 / 区役所=くやくしょ=ward office;区別=くべつ=distinction
州 / state, province / シュウ / － / 6 / 本州=ほんしゅう=Honshu;九州=きゅうしゅう=Kyushu
府 / government office / フ / － / 8 / 政府=せいふ=government;都道府県=とどうふけん=all the prefectures
央 / center / オウ / － / 5 / 中央=ちゅうおう=center;中央区=ちゅうおうく=Chuo Ward
岸 / shore / ガン / きし / 8 / 海岸=かいがん=coast;岸=きし=shore
郊 / suburb / コウ / － / 9 / 郊外=こうがい=suburbs;近郊=きんこう=area near a city
隅 / corner / グウ / すみ / 12 / 隅=すみ=corner;片隅=かたすみ=one corner`],
  ['buildings', 'Buildings and town', `
戸 / door / コ / と / 4 / 戸=と=door;戸籍=こせき=family register
寺 / temple / ジ / てら / 6 / お寺=おてら=temple;寺院=じいん=temple
階 / floor, stairs / カイ / － / 12 / 階段=かいだん=stairs;段階=だんかい=stage, step
橋 / bridge / キョウ / はし / 16 / 橋=はし=bridge;歩道橋=ほどうきょう=footbridge
庫 / storehouse / コ / － / 10 / 冷蔵庫=れいぞうこ=refrigerator;金庫=きんこ=safe
塔 / tower / トウ / － / 12 / 塔=とう=tower;五重塔=ごじゅうのとう=five-story pagoda
城 / castle / ジョウ / しろ / 9 / 城=しろ=castle;城下町=じょうかまち=castle town
軒 / eaves, houses / ケン / のき / 10 / 一軒家=いっけんや=single house;軒先=のきさき=under the eaves`],
  ['colors-shapes', 'Colors and shapes', `
黄 / yellow / オウ / き / 11 / 黄色=きいろ=yellow;黄金=おうごん=gold
緑 / green / リョク / みどり / 14 / 緑色=みどりいろ=green color;緑茶=りょくちゃ=green tea
紅 / deep red / コウ / べに / 9 / 紅葉=こうよう=autumn leaves;口紅=くちべに=lipstick
灰 / ash / カイ / はい / 6 / 灰色=はいいろ=gray;火山灰=かざんばい=volcanic ash
丸 / round / ガン / まる（い） / 3 / 丸い=まるい=round;弾丸=だんがん=bullet
細 / thin, fine / サイ / ほそ（い） / 11 / 細い=ほそい=thin;詳細=しょうさい=details
短 / short / タン / みじか（い） / 12 / 短期=たんき=short term;短い=みじかい=short
弱 / weak / ジャク / よわ（い） / 10 / 弱点=じゃくてん=weak point;弱い=よわい=weak`],
  ['school', 'Study and numbers', `
算 / calculate / サン / － / 14 / 計算=けいさん=calculation;予算=よさん=budget
線 / line / セン / － / 15 / 線路=せんろ=railway track;直線=ちょくせん=straight line
板 / board / ハン / いた / 8 / 板=いた=board;看板=かんばん=sign
章 / chapter, badge / ショウ / － / 11 / 文章=ぶんしょう=writing, text;第一章=だいいっしょう=chapter one
筆 / writing brush / ヒツ / ふで / 12 / 鉛筆=えんぴつ=pencil;筆=ふで=writing brush
童 / child / ドウ / － / 12 / 児童=じどう=schoolchild;童話=どうわ=children’s story
委 / entrust / イ / － / 8 / 委員=いいん=committee member;委員会=いいんかい=committee
課 / section, lesson / カ / － / 15 / 課題=かだい=task, issue;日課=にっか=daily routine`],
  ['farm-energy', 'Farming and energy', `
農 / farming / ノウ / － / 13 / 農業=のうぎょう=farming;農産物=のうさんぶつ=farm products
鉄 / iron / テツ / － / 13 / 鉄道=てつどう=railway;鉄=てつ=iron
油 / oil / ユ / あぶら / 8 / 石油=せきゆ=oil, petroleum;油断=ゆだん=carelessness
炭 / charcoal, coal / タン / すみ / 9 / 石炭=せきたん=coal;炭火=すみび=charcoal fire
畜 / livestock / チク / － / 10 / 家畜=かちく=farm animals;畜産=ちくさん=livestock farming
綿 / cotton / メン / － / 14 / 綿=めん=cotton;綿花=めんか=raw cotton
鉱 / ore / コウ / － / 13 / 鉱山=こうざん=mine;鉱物=こうぶつ=mineral`],
  ['training', 'Practice and strength', `
練 / practice, knead / レン / ね（る） / 14 / 訓練=くんれん=training;練る=ねる=to knead, to plan carefully
軽 / light / ケイ / かる（い） / 12 / 軽減=けいげん=reduction;気軽=きがる=casual, easygoing
倍 / double, times / バイ / － / 10 / 二倍=にばい=two times as much;倍率=ばいりつ=ratio, magnification
協 / cooperate / キョウ / － / 8 / 協力=きょうりょく=cooperation;協会=きょうかい=association
勇 / brave / ユウ / － / 9 / 勇気=ゆうき=courage;勇ましい=いさましい=brave
競 / compete / キョウ / － / 20 / 競争=きょうそう=competition;競技=きょうぎ=sports event
賞 / prize / ショウ / － / 15 / 賞金=しょうきん=prize money;受賞=じゅしょう=winning a prize
訓 / instruct / クン / － / 10 / 教訓=きょうくん=lesson learned;訓読み=くんよみ=Japanese reading of a kanji`],
  ['body-1', 'The body 1', `
血 / blood / ケツ / ち / 6 / 血液=けつえき=blood;血=ち=blood
皮 / skin / ヒ / かわ / 5 / 皮膚=ひふ=skin;皮=かわ=skin, peel
鼻 / nose / ビ / はな / 14 / 鼻=はな=nose;耳鼻科=じびか=ear and nose clinic
胃 / stomach / イ / － / 9 / 胃=い=stomach;胃腸=いちょう=stomach and intestines
脳 / brain / ノウ / － / 11 / 脳=のう=brain;首脳=しゅのう=top leader
胸 / chest / キョウ / むね / 10 / 胸=むね=chest;度胸=どきょう=courage, nerve
肩 / shoulder / ケン / かた / 8 / 肩=かた=shoulder;肩書き=かたがき=job title
腰 / lower back / ヨウ / こし / 13 / 腰=こし=lower back;腰痛=ようつう=lower back pain`],
  ['body-2', 'The body 2', `
骨 / bone / コツ / ほね / 10 / 骨折=こっせつ=broken bone;骨=ほね=bone
臓 / internal organ / ゾウ / － / 19 / 心臓=しんぞう=heart;内臓=ないぞう=internal organs
腕 / arm / ワン / うで / 12 / 腕=うで=arm;腕力=わんりょく=arm strength
肌 / skin / キ / はだ / 6 / 肌=はだ=skin;素肌=すはだ=bare skin
脂 / fat / シ / あぶら / 10 / 脂肪=しぼう=body fat;脂=あぶら=animal fat
膚 / skin / フ / － / 15 / 皮膚科=ひふか=skin clinic;皮膚炎=ひふえん=skin inflammation
液 / liquid / エキ / － / 11 / 液体=えきたい=liquid;消毒液=しょうどくえき=disinfectant
涙 / tears / ルイ / なみだ / 10 / 涙=なみだ=tears;感涙=かんるい=tears of joy`],
  ['weather-dry', 'Dry, wet and hot', `
温 / warm / オン / あたた（かい） / 12 / 温度=おんど=temperature;温かい=あたたかい=warm
乾 / dry / カン / かわ（く） / 11 / 乾燥=かんそう=dryness;乾く=かわく=to get dry
燥 / parch / ソウ / － / 17 / 乾燥機=かんそうき=dryer;焦燥=しょうそう=impatience
湿 / damp / シツ / しめ（る） / 12 / 湿度=しつど=humidity;湿る=しめる=to get damp
汗 / sweat / カン / あせ / 6 / 汗=あせ=sweat;発汗=はっかん=sweating
涼 / cool / リョウ / すず（しい） / 11 / 涼しい=すずしい=cool;清涼=せいりょう=cool and fresh
凍 / freeze / トウ / こお（る） / 10 / 冷凍=れいとう=freezing;凍る=こおる=to freeze
曇 / cloudy / ドン / くも（る） / 16 / 曇る=くもる=to get cloudy;曇り=くもり=cloudy weather`],
  ['office-1', 'Office words 1', `
各 / each / カク / － / 6 / 各地=かくち=each place;各自=かくじ=each person
副 / vice, sub / フク / － / 11 / 副社長=ふくしゃちょう=vice president;副業=ふくぎょう=side job
総 / total, general / ソウ / － / 14 / 総合=そうごう=overall;総額=そうがく=total amount
専 / special, sole / セン / － / 9 / 専門家=せんもんか=expert;専用=せんよう=for one use only
諸 / various / ショ / － / 15 / 諸国=しょこく=various countries;諸問題=しょもんだい=various problems
承 / accept, know / ショウ / － / 8 / 承知=しょうち=knowing, agreeing;承認=しょうにん=approval
担 / bear, carry / タン / － / 8 / 負担=ふたん=burden;分担=ぶんたん=sharing the work
届 / deliver, report / カイ / とど（く） / 8 / 届け出=とどけで=official report;届く=とどく=to arrive`],
  ['office-2', 'Office words 2', `
印 / seal, mark / イン / しるし / 6 / 印刷=いんさつ=printing;目印=めじるし=mark, landmark
刷 / print / サツ / す（る） / 8 / 刷る=する=to print;増刷=ぞうさつ=printing more copies
録 / record / ロク / － / 16 / 記録=きろく=record;付録=ふろく=supplement, extra
順 / order / ジュン / － / 12 / 順番=じゅんばん=turn, order;順調=じゅんちょう=going well
署 / office, sign / ショ / － / 13 / 警察署=けいさつしょ=police station;部署=ぶしょ=department, post
略 / shorten / リャク / － / 11 / 省略=しょうりゃく=omission;略す=りゃくす=to shorten
簡 / simple / カン / － / 18 / 簡単=かんたん=simple;簡潔=かんけつ=brief and clear
机 / desk / キ / つくえ / 6 / 机=つくえ=desk;机上=きじょう=on paper, in theory`],
  ['contracts', 'Hiring and applying', `
雇 / employ / コ / やと（う） / 12 / 雇用=こよう=employment;雇う=やとう=to hire
募 / recruit / ボ / － / 12 / 応募=おうぼ=application;募金=ぼきん=fund-raising
採 / pick, adopt / サイ / － / 11 / 採用=さいよう=hiring;採点=さいてん=marking, grading
了 / finish, understand / リョウ / － / 2 / 終了=しゅうりょう=end;了解=りょうかい=understanding, OK
依 / rely / イ / － / 8 / 依頼=いらい=request;依然=いぜん=as before, still
被 / receive, suffer / ヒ / こうむ（る） / 10 / 被害=ひがい=damage;被る=こうむる=to suffer a loss`],
  ['money-1', 'Money and tax', `
税 / tax / ゼイ / － / 12 / 税金=ぜいきん=tax;消費税=しょうひぜい=consumption tax
額 / amount, forehead / ガク / ひたい / 18 / 金額=きんがく=amount of money;額=ひたい=forehead
貯 / save / チョ / － / 12 / 貯金=ちょきん=savings;貯蔵=ちょぞう=storage
預 / deposit / ヨ / あず（ける） / 13 / 預金=よきん=bank deposit;預ける=あずける=to leave with someone
億 / hundred million / オク / － / 15 / 一億=いちおく=one hundred million;億万長者=おくまんちょうじゃ=billionaire
兆 / trillion, sign / チョウ / － / 6 / 一兆=いっちょう=one trillion;前兆=ぜんちょう=sign of what is coming
札 / bill, tag / サツ / ふだ / 5 / お札=おさつ=paper money;名札=なふだ=name tag
減 / decrease / ゲン / へ（る） / 12 / 減少=げんしょう=decrease;減る=へる=to decrease`],
  ['trade', 'Trade and business', `
貿 / trade / ボウ / － / 12 / 貿易=ぼうえき=trade;貿易港=ぼうえきこう=trading port
輸 / transport / ユ / － / 16 / 輸入=ゆにゅう=import;輸送=ゆそう=transport
貨 / goods, money / カ / － / 11 / 貨物=かもつ=freight;通貨=つうか=currency
販 / sell / ハン / － / 11 / 販売=はんばい=sale;自動販売機=じどうはんばいき=vending machine
営 / run, manage / エイ / － / 12 / 営業=えいぎょう=business, sales;経営=けいえい=management
損 / loss / ソン / － / 13 / 損害=そんがい=damage, loss;損=そん=loss
均 / equal, average / キン / － / 7 / 平均=へいきん=average;均等=きんとう=equal
券 / ticket / ケン / － / 8 / 乗車券=じょうしゃけん=train ticket;食券=しょっけん=meal ticket`],
  ['factory-1', 'In the factory 1', `
技 / skill / ギ / － / 7 / 技術=ぎじゅつ=technology, skill;特技=とくぎ=special skill
械 / machine / カイ / － / 11 / 機械=きかい=machine;機械化=きかいか=mechanization
造 / make / ゾウ / － / 10 / 製造=せいぞう=manufacturing;木造=もくぞう=made of wood
設 / set up / セツ / － / 11 / 設備=せつび=equipment;設計=せっけい=design, plan
材 / material / ザイ / － / 7 / 材料=ざいりょう=material;木材=もくざい=timber
管 / pipe, control / カン / － / 14 / 管理=かんり=management;水道管=すいどうかん=water pipe
圧 / pressure / アツ / － / 5 / 圧力=あつりょく=pressure;血圧=けつあつ=blood pressure
銅 / copper / ドウ / － / 14 / 銅=どう=copper;銅像=どうぞう=bronze statue`],
  ['factory-2', 'In the factory 2', `
型 / model, type / ケイ / かた / 9 / 大型=おおがた=large size;典型的=てんけいてき=typical
測 / measure / ソク / はか（る） / 12 / 測定=そくてい=measurement;測る=はかる=to measure
準 / standard, semi / ジュン / － / 13 / 基準=きじゅん=standard;水準=すいじゅん=level
効 / effect / コウ / き（く） / 8 / 効果=こうか=effect;効く=きく=to work, to be effective
換 / exchange / カン / － / 12 / 交換=こうかん=exchange;換気=かんき=airing a room
替 / replace / タイ / か（える） / 12 / 両替=りょうがえ=money exchange;取り替える=とりかえる=to replace
溶 / melt / ヨウ / と（ける） / 13 / 溶ける=とける=to melt;溶接=ようせつ=welding
磨 / polish / マ / みが（く） / 16 / 磨く=みがく=to polish;研磨=けんま=grinding`],
  ['building', 'Building work', `
築 / build / チク / － / 16 / 建築=けんちく=architecture;新築=しんちく=newly built
柱 / pillar / チュウ / はしら / 9 / 柱=はしら=pillar;電柱=でんちゅう=utility pole
床 / floor, bed / ショウ / ゆか / 7 / 床=ゆか=floor;起床=きしょう=getting up
塗 / paint / ト / ぬ（る） / 13 / 塗る=ぬる=to paint;塗装=とそう=painting work
掘 / dig / クツ / ほ（る） / 11 / 掘る=ほる=to dig;発掘=はっくつ=digging up
埋 / bury / マイ / う（める） / 10 / 埋める=うめる=to bury, to fill;埋葬=まいそう=burial
針 / needle / シン / はり / 10 / 針=はり=needle;方針=ほうしん=policy
棒 / stick / ボウ / － / 12 / 棒=ぼう=stick;鉄棒=てつぼう=iron bar`],
  ['safety', 'Danger and safety', `
防 / prevent / ボウ / ふせ（ぐ） / 7 / 防止=ぼうし=prevention;防ぐ=ふせぐ=to prevent
禁 / forbid / キン / － / 13 / 禁止=きんし=ban;禁煙=きんえん=no smoking
毒 / poison / ドク / － / 8 / 毒=どく=poison;中毒=ちゅうどく=poisoning, addiction
爆 / explode / バク / － / 19 / 爆発=ばくはつ=explosion;原爆=げんばく=atomic bomb
震 / shake / シン / ふる（える） / 15 / 地震=じしん=earthquake;震える=ふるえる=to tremble
燃 / burn / ネン / も（える） / 16 / 燃料=ねんりょう=fuel;燃える=もえる=to burn
触 / touch / ショク / さわ（る） / 13 / 接触=せっしょく=contact;触る=さわる=to touch`],
  ['transport', 'Transport', `
航 / sail, fly / コウ / － / 10 / 航空=こうくう=aviation;欠航=けっこう=cancelled flight or ship
陸 / land / リク / － / 11 / 陸=りく=land;着陸=ちゃくりく=landing
輪 / wheel, ring / リン / － / 15 / 車輪=しゃりん=wheel;指輪=ゆびわ=ring
停 / stop / テイ / － / 11 / 停止=ていし=stop;停車=ていしゃ=stopping of a train
駐 / park, station / チュウ / － / 15 / 駐車=ちゅうしゃ=parking;駐在=ちゅうざい=being posted abroad
坂 / slope / ハン / さか / 7 / 坂=さか=slope;坂道=さかみち=sloping road
周 / around / シュウ / － / 8 / 周囲=しゅうい=surroundings;一周=いっしゅう=one lap
延 / extend / エン / の（びる） / 8 / 延長=えんちょう=extension;延びる=のびる=to be extended`],
  ['ships', 'Sea and ships', `
漁 / fishing / ギョ、リョウ / － / 14 / 漁業=ぎょぎょう=fishing industry;漁師=りょうし=fisher
湾 / bay / ワン / － / 12 / 東京湾=とうきょうわん=Tokyo Bay;湾岸=わんがん=bay coast
舟 / small boat / シュウ / ふね / 6 / 舟=ふね=small boat;小舟=こぶね=small boat, rowboat
隻 / ship counter / セキ / － / 10 / 一隻=いっせき=one ship;数隻=すうせき=several ships
沈 / sink / チン / しず（む） / 7 / 沈む=しずむ=to sink;沈黙=ちんもく=silence
砂 / sand / サ / すな / 9 / 砂=すな=sand;砂糖=さとう=sugar
泥 / mud / デイ / どろ / 8 / 泥=どろ=mud;泥棒=どろぼう=thief
底 / bottom / テイ / そこ / 8 / 底=そこ=bottom;海底=かいてい=sea floor`],
  ['home-1', 'Things at home 1', `
布 / cloth / フ / － / 5 / 布団=ふとん=bedding;毛布=もうふ=blanket
袋 / bag / タイ / ふくろ / 11 / 袋=ふくろ=bag;手袋=てぶくろ=gloves
筒 / tube / トウ / － / 12 / 封筒=ふうとう=envelope;水筒=すいとう=water bottle
瓶 / bottle / ビン / － / 11 / 瓶=びん=bottle;花瓶=かびん=vase
缶 / can / カン / － / 6 / 缶=かん=can;缶詰=かんづめ=canned food
畳 / tatami, fold / ジョウ / たたみ、たた（む） / 12 / 畳=たたみ=tatami mat;畳む=たたむ=to fold
灯 / lamp / トウ / － / 6 / 電灯=でんとう=electric light;灯台=とうだい=lighthouse
帽 / hat / ボウ / － / 12 / 帽子=ぼうし=hat;脱帽=だつぼう=taking off one’s hat`],
  ['home-2', 'Things at home 2', `
糸 / thread / シ / いと / 6 / 糸=いと=thread;絹糸=きぬいと=silk thread
衣 / clothing / イ / － / 6 / 衣服=いふく=clothes;衣食住=いしょくじゅう=food, clothing and housing
帯 / belt, zone / タイ / おび / 10 / 帯=おび=kimono belt;熱帯=ねったい=tropics
濯 / rinse / タク / － / 17 / 洗濯=せんたく=laundry;洗濯機=せんたくき=washing machine
掃 / sweep / ソウ / は（く） / 11 / 掃除=そうじ=cleaning;掃く=はく=to sweep
捨 / throw away / シャ / す（てる） / 11 / 捨てる=すてる=to throw away;取捨=しゅしゃ=choosing what to keep
拾 / pick up / シュウ / ひろ（う） / 9 / 拾う=ひろう=to pick up;拾得物=しゅうとくぶつ=lost item that was found
裏 / back, reverse / リ / うら / 13 / 裏=うら=back;裏口=うらぐち=back door`],
  ['food-1', 'Food 1', `
麦 / wheat, barley / バク / むぎ / 7 / 小麦=こむぎ=wheat;麦茶=むぎちゃ=barley tea
菜 / vegetable / サイ / － / 11 / 野菜=やさい=vegetable;山菜=さんさい=wild plants for eating
塩 / salt / エン / しお / 13 / 塩=しお=salt;食塩=しょくえん=table salt
卵 / egg / ラン / たまご / 7 / 卵=たまご=egg;産卵=さんらん=laying eggs
乳 / milk / ニュウ / ちち / 8 / 牛乳=ぎゅうにゅう=milk;母乳=ぼにゅう=breast milk
粉 / powder / フン / こな / 10 / 粉=こな=powder;花粉=かふん=pollen
菓 / sweets / カ / － / 11 / お菓子=おかし=sweets;製菓=せいか=making sweets
皿 / plate / ベイ / さら / 5 / 皿=さら=plate;灰皿=はいざら=ashtray`],
  ['food-2', 'Food 2', `
焼 / burn, bake / ショウ / や（く） / 12 / 焼く=やく=to grill;燃焼=ねんしょう=burning
蒸 / steam / ジョウ / む（す） / 13 / 蒸す=むす=to steam;水蒸気=すいじょうき=water vapor
沸 / boil / フツ / わ（かす） / 8 / 沸かす=わかす=to boil;沸騰=ふっとう=boiling
混 / mix / コン / ま（ぜる） / 11 / 混ぜる=まぜる=to mix;混雑=こんざつ=crowding
干 / dry / カン / ほ（す） / 3 / 干す=ほす=to hang out to dry;干潮=かんちょう=low tide
甘 / sweet / カン / あま（い） / 5 / 甘い=あまい=sweet;甘口=あまくち=mild flavor
辛 / spicy, painful / シン / から（い） / 7 / 辛い=からい=spicy;香辛料=こうしんりょう=spice
香 / fragrance / コウ / かお（り） / 9 / 香り=かおり=nice smell;香水=こうすい=perfume`],
  ['texture', 'Hard, soft, thick, thin', `
硬 / hard / コウ / かた（い） / 12 / 硬い=かたい=hard;硬貨=こうか=coin
柔 / soft / ジュウ / やわ（らかい） / 9 / 柔らかい=やわらかい=soft;柔道=じゅうどう=judo
軟 / soft / ナン / やわ（らかい） / 11 / 柔軟=じゅうなん=flexible;軟らかい=やわらかい=soft, tender
厚 / thick / コウ / あつ（い） / 9 / 厚い=あつい=thick;厚生=こうせい=public welfare
薄 / thin, weak / ハク / うす（い） / 16 / 薄い=うすい=thin;希薄=きはく=thin, weak
濃 / thick, dark / ノウ / こ（い） / 16 / 濃い=こい=strong, dark;濃度=のうど=concentration
鋭 / sharp / エイ / するど（い） / 15 / 鋭い=するどい=sharp;鋭利=えいり=sharp-edged
鈍 / dull / ドン / にぶ（い） / 12 / 鈍い=にぶい=dull, slow;鈍感=どんかん=insensitive`],
  ['measure', 'Amount and size', `
量 / amount / リョウ / － / 12 / 量=りょう=amount;大量=たいりょう=large amount
低 / low / テイ / ひく（い） / 7 / 低下=ていか=fall, drop;最低=さいてい=lowest, worst
浅 / shallow / セン / あさ（い） / 9 / 浅い=あさい=shallow;浅瀬=あさせ=shallow water
幅 / width / フク / はば / 12 / 幅=はば=width;大幅=おおはば=large, by a lot
巨 / huge / キョ / － / 5 / 巨大=きょだい=huge;巨人=きょじん=giant
極 / extreme / キョク / － / 12 / 積極的=せっきょくてき=active, positive;極端=きょくたん=extreme
超 / exceed / チョウ / こ（える） / 12 / 超過=ちょうか=going over;超える=こえる=to go over
零 / zero / レイ / － / 13 / 零度=れいど=zero degrees;零点=れいてん=zero points`],
  ['counters', 'Counting things', `
枚 / flat things / マイ / － / 8 / 枚数=まいすう=number of sheets;一枚=いちまい=one sheet
冊 / books / サツ / － / 5 / 一冊=いっさつ=one book;別冊=べっさつ=separate volume
匹 / small animals / ヒツ / ひき / 4 / 一匹=いっぴき=one small animal;匹敵=ひってき=being a match for
個 / piece, individual / コ / － / 10 / 個人=こじん=individual;一個=いっこ=one piece
粒 / grain / リュウ / つぶ / 11 / 一粒=ひとつぶ=one grain;粒子=りゅうし=particle
滴 / drop / テキ / － / 14 / 水滴=すいてき=drop of water;点滴=てんてき=IV drip
秒 / second / ビョウ / － / 9 / 秒=びょう=second;秒速=びょうそく=speed per second
片 / one side, piece / ヘン / かた / 4 / 片方=かたほう=one of a pair;破片=はへん=broken piece`],
  ['order', 'Groups and order', `
団 / group / ダン / － / 6 / 団体=だんたい=group;集団=しゅうだん=crowd, group
群 / flock / グン / む（れ） / 13 / 群れ=むれ=herd, flock;大群=たいぐん=large flock
双 / pair / ソウ / ふた / 4 / 双子=ふたご=twins;双方=そうほう=both sides
並 / line up / ヘイ / なら（ぶ） / 8 / 並ぶ=ならぶ=to line up;並行=へいこう=side by side
層 / layer / ソウ / － / 14 / 高層=こうそう=high-rise;一層=いっそう=even more
域 / area / イキ / － / 11 / 地域=ちいき=area;区域=くいき=zone
境 / border / キョウ / さかい / 14 / 国境=こっきょう=national border;境目=さかいめ=border, dividing line
囲 / surround / イ / かこ（む） / 7 / 囲む=かこむ=to surround;範囲=はんい=range`],
  ['government', 'Government', `
省 / ministry, save / セイ、ショウ / － / 9 / 外務省=がいむしょう=Ministry of Foreign Affairs;反省=はんせい=thinking over one’s mistakes
庁 / government office / チョウ / － / 5 / 官庁=かんちょう=government office;気象庁=きしょうちょう=Meteorological Agency
臣 / retainer / シン、ジン / － / 7 / 大臣=だいじん=minister;総理大臣=そうりだいじん=prime minister
党 / political party / トウ / － / 10 / 政党=せいとう=political party;野党=やとう=opposition party
領 / territory / リョウ / － / 14 / 領土=りょうど=territory;大統領=だいとうりょう=president of a country
令 / order / レイ / － / 5 / 命令=めいれい=order;法令=ほうれい=laws and orders
律 / law / リツ / － / 9 / 規律=きりつ=discipline;一律=いちりつ=the same for all
則 / rule / ソク / － / 9 / 規則=きそく=rule;原則=げんそく=principle`],
  ['history', 'History', `
史 / history / シ / － / 5 / 歴史=れきし=history;世界史=せかいし=world history
歴 / history, career / レキ / － / 14 / 学歴=がくれき=education history;経歴=けいれき=career history
軍 / army / グン / － / 9 / 軍隊=ぐんたい=army;空軍=くうぐん=air force
兵 / soldier / ヘイ / － / 7 / 兵士=へいし=soldier;兵器=へいき=weapon
武 / military / ブ / － / 8 / 武器=ぶき=weapon;武士=ぶし=samurai
将 / general, future / ショウ / － / 10 / 将軍=しょうぐん=general, shogun;将来=しょうらい=future
革 / leather, reform / カク / かわ / 9 / 革命=かくめい=revolution;革靴=かわぐつ=leather shoes
改 / reform / カイ / あらた（める） / 7 / 改善=かいぜん=improvement;改める=あらためる=to change, to correct`],
  ['temples', 'Belief and old things', `
仏 / Buddha / ブツ / ほとけ / 4 / 仏教=ぶっきょう=Buddhism;仏様=ほとけさま=Buddha
宝 / treasure / ホウ / たから / 8 / 宝=たから=treasure;宝石=ほうせき=jewel
玉 / ball, jewel / ギョク / たま / 5 / 玉=たま=ball;玉ねぎ=たまねぎ=onion
像 / statue, image / ゾウ / － / 14 / 仏像=ぶつぞう=statue of Buddha;想像=そうぞう=imagination
殿 / palace, Mr. or Ms. / デン / との / 13 / 宮殿=きゅうでん=palace;殿様=とのさま=feudal lord
祈 / pray / キ / いの（る） / 8 / 祈る=いのる=to pray;祈願=きがん=prayer
拝 / worship / ハイ / おが（む） / 8 / 参拝=さんぱい=visiting a shrine;拝む=おがむ=to pray to
跡 / trace, remains / セキ / あと / 13 / 遺跡=いせき=ruins;足跡=あしあと=footprint`],
  ['events', 'Festivals and seasons', `
祭 / festival / サイ / まつ（る）、まつ（り） / 11 / 祭り=まつり=festival;文化祭=ぶんかさい=school festival
祝 / celebrate / シュク / いわ（う） / 9 / 祝日=しゅくじつ=national holiday;祝う=いわう=to celebrate
季 / season / キ / － / 8 / 季節=きせつ=season;四季=しき=the four seasons
翌 / the next / ヨク / － / 11 / 翌日=よくじつ=the next day;翌年=よくねん=the next year
咲 / bloom / ショウ / さ（く） / 9 / 咲く=さく=to bloom;早咲き=はやざき=early blooming
枯 / wither / コ / か（れる） / 9 / 枯れる=かれる=to wither;枯れ葉=かれは=dead leaf
踊 / dance / ヨウ / おど（る） / 14 / 踊る=おどる=to dance;舞踊=ぶよう=dance
贈 / give a gift / ゾウ / － / 18 / 贈り物=おくりもの=gift;寄贈=きぞう=donation`],
  ['people-1', 'People and family', `
児 / infant, child / ジ / － / 7 / 育児=いくじ=child care;幼児=ようじ=young child
孫 / grandchild / ソン / まご / 10 / 孫=まご=grandchild;子孫=しそん=descendants
仲 / relationship / チュウ / なか / 6 / 仲=なか=relationship;仲間=なかま=friend, member of a group
姓 / family name / セイ / － / 8 / 姓=せい=family name;同姓=どうせい=same family name
籍 / register / セキ / － / 20 / 国籍=こくせき=nationality;書籍=しょせき=books
齢 / age / レイ / － / 17 / 年齢=ねんれい=age;高齢=こうれい=old age
幼 / very young / ヨウ / おさな（い） / 5 / 幼い=おさない=very young;幼稚園=ようちえん=kindergarten
門 / gate / モン / － / 8 / 門=もん=gate;入門=にゅうもん=introduction for beginners`],
  ['feelings-1', 'Feelings 1', `
恋 / love / レン / こい / 10 / 恋=こい=romantic love;恋愛=れんあい=romantic love
悩 / worry / ノウ / なや（む） / 10 / 悩む=なやむ=to worry;苦悩=くのう=suffering, distress
憎 / hate / ゾウ / にく（む）、にく（い） / 14 / 憎い=にくい=hateful;憎しみ=にくしみ=hatred
希 / hope, rare / キ / － / 7 / 希望=きぼう=hope;希少=きしょう=scarce
快 / pleasant / カイ / こころよ（い） / 7 / 快適=かいてき=comfortable;快い=こころよい=pleasant
叫 / shout / キョウ / さけ（ぶ） / 6 / 叫ぶ=さけぶ=to shout;絶叫=ぜっきょう=scream
珍 / rare / チン / めずら（しい） / 9 / 珍しい=めずらしい=unusual;珍味=ちんみ=rare delicacy
賢 / wise / ケン / かしこ（い） / 16 / 賢い=かしこい=smart;賢明=けんめい=wise`],
  ['manners', 'Respect and manners', `
敬 / respect / ケイ / うやま（う） / 12 / 敬語=けいご=polite language;敬う=うやまう=to respect
尊 / respect / ソン / とうと（い） / 12 / 尊重=そんちょう=respecting;尊い=とうとい=precious
召 / summon, eat / ショウ / め（す） / 5 / 召し上がる=めしあがる=to eat (respectful);召集=しょうしゅう=calling together
伺 / visit, ask / シ / うかが（う） / 7 / 伺う=うかがう=to visit, to ask (humble);お伺い=おうかがい=visit, inquiry (humble)
紹 / introduce / ショウ / － / 11 / 紹介=しょうかい=introduction;自己紹介=じこしょうかい=self-introduction
介 / go between / カイ / － / 4 / 介護=かいご=nursing care;紹介状=しょうかいじょう=letter of introduction
絡 / connect / ラク / から（む） / 12 / 連絡=れんらく=contact;絡む=からむ=to get tangled
導 / guide / ドウ / みちび（く） / 15 / 指導=しどう=guidance;導く=みちびく=to lead`],
  ['care', 'Care and hospital', `
療 / heal / リョウ / － / 17 / 治療=ちりょう=medical treatment;医療=いりょう=medical care
患 / suffer / カン / － / 11 / 患者=かんじゃ=patient;急患=きゅうかん=emergency patient
復 / return, repeat / フク / － / 12 / 回復=かいふく=recovery;復習=ふくしゅう=review
補 / supply, help / ホ / おぎな（う） / 12 / 補助=ほじょ=support, aid;補う=おぎなう=to make up for
浴 / bathe / ヨク / あ（びる） / 10 / 入浴=にゅうよく=bathing;浴びる=あびる=to take a shower
清 / clean, pure / セイ / きよ（い） / 11 / 清潔=せいけつ=clean;清い=きよい=pure
汚 / dirty / オ / きたな（い） / 6 / 汚い=きたない=dirty;汚染=おせん=pollution
伸 / stretch / シン / の（びる） / 7 / 伸びる=のびる=to grow, to stretch;伸縮=しんしゅく=stretching and shrinking`],
  ['books', 'Books and media', `
著 / write, notable / チョ / いちじる（しい） / 11 / 著者=ちょしゃ=author;著しい=いちじるしい=remarkable
編 / edit, knit / ヘン / あ（む） / 15 / 編集=へんしゅう=editing;編む=あむ=to knit
刊 / publish / カン / － / 5 / 朝刊=ちょうかん=morning paper;週刊誌=しゅうかんし=weekly magazine
版 / edition / ハン / － / 8 / 出版=しゅっぱん=publishing;初版=しょはん=first edition
誌 / magazine / シ / － / 14 / 雑誌=ざっし=magazine;日誌=にっし=daily log
巻 / roll, volume / カン / ま（く） / 9 / 巻く=まく=to roll, to wrap;上巻=じょうかん=volume one
詞 / word / シ / － / 12 / 歌詞=かし=song words;動詞=どうし=verb
劇 / drama / ゲキ / － / 15 / 演劇=えんげき=theater, drama;劇場=げきじょう=theater`],
  ['study', 'Explaining and studying', `
講 / lecture / コウ / － / 17 / 講義=こうぎ=lecture;講演=こうえん=talk, speech
述 / state / ジュツ / の（べる） / 8 / 述べる=のべる=to state;記述=きじゅつ=description
比 / compare / ヒ / くら（べる） / 4 / 比較=ひかく=comparison;比べる=くらべる=to compare
卒 / graduate / ソツ / － / 8 / 卒業=そつぎょう=graduation;新卒=しんそつ=new graduate
績 / achievement / セキ / － / 17 / 成績=せいせき=grades, results;実績=じっせき=achievements
芸 / art / ゲイ / － / 7 / 芸術=げいじゅつ=art;園芸=えんげい=gardening
象 / elephant, image / ショウ、ゾウ / － / 12 / 象=ぞう=elephant;対象=たいしょう=target, object
複 / double, complex / フク / － / 14 / 複数=ふくすう=more than one;複雑=ふくざつ=complicated`],
  ['change', 'Change and state', `
移 / move / イ / うつ（る） / 11 / 移動=いどう=moving;移る=うつる=to move
昇 / rise / ショウ / － / 8 / 上昇=じょうしょう=rise;昇進=しょうしん=promotion
傾 / lean / ケイ / かたむ（く） / 13 / 傾向=けいこう=tendency;傾く=かたむく=to lean
勢 / force / セイ / いきお（い） / 13 / 勢い=いきおい=force, energy;姿勢=しせい=posture, attitude
況 / situation / キョウ / － / 8 / 状況=じょうきょう=situation;不況=ふきょう=recession
乱 / disorder / ラン / みだ（れる） / 7 / 混乱=こんらん=confusion;乱れる=みだれる=to be disordered
荒 / rough / コウ / あら（い）、あ（れる） / 9 / 荒い=あらい=rough;荒れる=あれる=to be stormy, to get rough
暴 / violent / ボウ / あば（れる） / 15 / 暴力=ぼうりょく=violence;暴れる=あばれる=to act violently`],
  ['time-again', 'Again, long, old', `
再 / again / サイ、サ / ふたた（び） / 6 / 再開=さいかい=starting again;再び=ふたたび=once more
久 / long time / キュウ / － / 3 / 永久=えいきゅう=forever;久しぶり=ひさしぶり=after a long time
永 / eternal / エイ / － / 5 / 永遠=えいえん=eternity;永住=えいじゅう=living permanently
旧 / old, former / キュウ / － / 5 / 旧姓=きゅうせい=former family name;復旧=ふっきゅう=restoration
逆 / reverse / ギャク / さか（らう） / 9 / 逆=ぎゃく=opposite;逆らう=さからう=to go against
固 / firm / コ / かた（い） / 8 / 固い=かたい=firm, hard;固定=こてい=fixing in place
普 / general / フ / － / 12 / 普通=ふつう=ordinary;普及=ふきゅう=spread, becoming common
般 / general / ハン / － / 10 / 一般=いっぱん=general;全般=ぜんぱん=the whole`],
  ['actions-1', 'Hands and actions 1', `
接 / touch, connect / セツ / － / 11 / 直接=ちょくせつ=direct;面接=めんせつ=interview
刺 / stab, card / シ / さ（す） / 8 / 刺す=さす=to stab, to sting;名刺=めいし=business card
挟 / put between / キョウ / はさ（む）、はさ（まる） / 9 / 挟む=はさむ=to put between;挟まる=はさまる=to get caught between
詰 / pack / キツ / つ（める）、つ（まる） / 13 / 詰める=つめる=to pack;詰まる=つまる=to be blocked
包 / wrap / ホウ / つつ（む） / 5 / 包む=つつむ=to wrap;小包=こづつみ=parcel
封 / seal / フウ、ホウ / － / 9 / 同封=どうふう=enclosing in a letter;封建的=ほうけんてき=feudal
含 / include / ガン / ふく（む） / 7 / 含む=ふくむ=to include;含有=がんゆう=containing
装 / dress, equip / ソウ / － / 12 / 服装=ふくそう=clothes, dress;装置=そうち=device`],
  ['actions-2', 'Hands and actions 2', `
捜 / search / ソウ / さが（す） / 10 / 捜す=さがす=to look for;捜査=そうさ=police investigation
占 / occupy, tell fortunes / セン / し（める）、うらな（う） / 5 / 占める=しめる=to occupy, to make up;占い=うらない=fortune-telling
泊 / stay overnight / ハク / と（まる） / 8 / 宿泊=しゅくはく=staying at a hotel;泊まる=とまる=to stay overnight
喫 / consume / キツ / － / 12 / 喫煙=きつえん=smoking;喫茶店=きっさてん=coffee shop
耕 / plow / コウ / たがや（す） / 10 / 耕す=たがやす=to plow;耕作=こうさく=farming the land
照 / shine / ショウ / て（らす） / 13 / 照明=しょうめい=lighting;照らす=てらす=to light up
肯 / agree / コウ / － / 8 / 肯定=こうてい=affirming;肯定的=こうていてき=positive, affirming
郵 / mail / ユウ / － / 11 / 郵便=ゆうびん=mail;郵送=ゆうそう=sending by mail`],
  ['others', 'More useful kanji', `
荷 / luggage, load / カ / に / 10 / 荷物=にもつ=luggage;出荷=しゅっか=shipping goods
辺 / area, side / ヘン / － / 5 / この辺=このへん=around here;周辺=しゅうへん=surrounding area
奥 / inside, back / オウ / おく / 12 / 奥=おく=the back, inside;奥さん=おくさん=someone’s wife
蔵 / storehouse / ゾウ / くら / 15 / 蔵=くら=storehouse;冷蔵=れいぞう=refrigeration
宇 / universe / ウ / － / 6 / 宇宙=うちゅう=space;宇宙船=うちゅうせん=spaceship
欧 / Europe / オウ / － / 8 / 欧米=おうべい=Europe and America;西欧=せいおう=Western Europe
豊 / rich / ホウ / ゆた（か） / 13 / 豊か=ゆたか=rich, plentiful;豊富=ほうふ=plentiful
純 / pure / ジュン / － / 10 / 純粋=じゅんすい=pure;単純=たんじゅん=simple
栄 / prosper / エイ / さか（える） / 9 / 栄養=えいよう=nutrition;栄える=さかえる=to prosper
符 / mark, ticket / フ / － / 11 / 切符=きっぷ=ticket;符号=ふごう=sign, code`],
]

// Word rows: word / reading / meaning
export const N2_VOCABULARY: List[] = [
  ['work-system', 'How a company works', `部門 / ぶもん / department
本社 / ほんしゃ / head office
支店 / してん / branch office
取引先 / とりひきさき / business partner
人事 / じんじ / personnel, staffing
就職 / しゅうしょく / getting a job
転勤 / てんきん / job transfer
退職 / たいしょく / leaving a job
有給休暇 / ゆうきゅうきゅうか / paid leave
手当 / てあて / allowance
待遇 / たいぐう / working conditions, treatment
労働組合 / ろうどうくみあい / labor union`],
  ['meeting', 'Meetings and plans', `議題 / ぎだい / topic of a meeting
提案 / ていあん / proposal
賛成 / さんせい / agreement
結論 / けつろん / conclusion
見積もり / みつもり / estimate of cost
企画 / きかく / plan, project idea
打ち合わせ / うちあわせ / planning meeting
日程 / にってい / schedule, dates
進み具合 / すすみぐあい / how far the work has gone
欠席 / けっせき / absence
締切日 / しめきりび / deadline day
優先順位 / ゆうせんじゅんい / order of priority`],
  ['quality', 'Factory and quality', `性能 / せいのう / performance of a machine
品質 / ひんしつ / quality
規格 / きかく / standard, specification
寸法 / すんぽう / size, measurements
欠陥 / けっかん / defect
点検表 / てんけんひょう / checklist
電圧 / でんあつ / voltage
配線 / はいせん / wiring
金属 / きんぞく / metal
部分 / ぶぶん / part
効率 / こうりつ / efficiency
改良 / かいりょう / improvement of a product`],
  ['site', 'Building site', `工事 / こうじ / construction work
足場 / あしば / scaffolding
基礎 / きそ / foundation, basics
鉄筋 / てっきん / steel bar
木材 / もくざい / timber
塗料 / とりょう / paint
重機 / じゅうき / heavy machinery
溶接 / ようせつ / welding
騒音 / そうおん / noise
振動 / しんどう / vibration
地面 / じめん / ground
頂上 / ちょうじょう / top, summit`],
  ['safety-words', 'Safety and rules', `安全帯 / あんぜんたい / safety harness
標識 / ひょうしき / sign, traffic sign
義務 / ぎむ / duty
違反 / いはん / breaking a rule
罰金 / ばっきん / fine
責任 / せきにん / responsibility
許可証 / きょかしょう / permit
禁止事項 / きんしじこう / things that are not allowed
対策 / たいさく / measures, countermeasures
訓練 / くんれん / training
被害 / ひがい / damage
犯罪 / はんざい / crime`],
  ['care-words', 'Care work', `施設 / しせつ / facility
利用者 / りようしゃ / user of a service
食事介助 / しょくじかいじょ / help with eating
着替え / きがえ / changing clothes
寝たきり / ねたきり / bedridden
認知症 / にんちしょう / dementia
床ずれ / とこずれ / bedsore
脱水 / だっすい / dehydration
表情 / ひょうじょう / facial expression
体調 / たいちょう / physical condition
記録用紙 / きろくようし / record sheet
見守り / みまもり / watching over someone`],
  ['illness', 'Illness and health', `頭痛 / ずつう / headache
めまい / めまい / dizziness
吐き気 / はきけ / nausea
発作 / ほっさ / attack, fit
伝染病 / でんせんびょう / infectious disease
予防 / よぼう / prevention
手術 / しゅじゅつ / operation, surgery
麻酔 / ますい / anesthesia
寿命 / じゅみょう / life span
睡眠 / すいみん / sleep
疲労 / ひろう / fatigue
視力 / しりょく / eyesight`],
  ['restaurant', 'Restaurant and food service', `注文 / ちゅうもん / order
定食 / ていしょく / set meal
満席 / まんせき / full, no free seats
衛生 / えいせい / hygiene
食中毒 / しょくちゅうどく / food poisoning
仕入れ / しいれ / buying stock
仕込み / しこみ / preparing food before opening
品切れ / しなぎれ / sold out
接客 / せっきゃく / serving customers
苦情 / くじょう / complaint
売り上げ / うりあげ / sales
生ごみ / なまごみ / kitchen waste`],
  ['farm-sea', 'Farm and sea', `畑 / はたけ / field
田んぼ / たんぼ / rice field
収穫 / しゅうかく / harvest
種 / たね / seed
苗 / なえ / young plant
農薬 / のうやく / farm chemicals
肥料 / ひりょう / fertilizer
家畜 / かちく / farm animals
漁師 / りょうし / fisher
網 / あみ / net
えさ / えさ / animal food, bait
天候 / てんこう / weather conditions`],
  ['city-life', 'City life', `町内会 / ちょうないかい / neighborhood association
住民 / じゅうみん / residents
郊外 / こうがい / suburbs
大通り / おおどおり / main street
行列 / ぎょうれつ / line of people
待合室 / まちあいしつ / waiting room
窓口 / まどぐち / counter
施錠 / せじょう / locking
留守番 / るすばん / staying home to look after the house
物置 / ものおき / storage shed
日当たり / ひあたり / amount of sunlight
間取り / まどり / layout of rooms`],
  ['paperwork', 'Papers and procedures', `手続き / てつづき / procedure
書類 / しょるい / documents
証明書 / しょうめいしょ / certificate
申請書 / しんせいしょ / application form
更新 / こうしん / renewal
期限 / きげん / time limit
有効 / ゆうこう / valid
無効 / むこう / not valid
保険証 / ほけんしょう / insurance card
控え / ひかえ / copy to keep
記入欄 / きにゅうらん / space to fill in
代理人 / だいりにん / person acting for another`],
  ['money-words', 'Money and the economy', `収入 / しゅうにゅう / income
出費 / しゅっぴ / spending
費用 / ひよう / cost
利益 / りえき / profit
赤字 / あかじ / loss, in the red
黒字 / くろじ / profit, in the black
予算 / よさん / budget
景気 / けいき / state of the economy
不景気 / ふけいき / bad economy
消費者 / しょうひしゃ / consumer
請求書 / せいきゅうしょ / bill, invoice
借金 / しゃっきん / debt`],
  ['society-words', 'Society', `制度 / せいど / system
権利 / けんり / right
差別 / さべつ / discrimination
平等 / びょうどう / equality
世代 / せだい / generation
高齢化 / こうれいか / aging of society
福祉 / ふくし / welfare
調査 / ちょうさ / survey, investigation
統計 / とうけい / statistics
割合 / わりあい / rate, proportion
傾向 / けいこう / tendency
影響 / えいきょう / influence`],
  ['nature-words', 'Nature and the environment', `資源 / しげん / resources
地球 / ちきゅう / the earth
大気 / たいき / atmosphere
太陽 / たいよう / the sun
自然災害 / しぜんさいがい / natural disaster
梅雨 / つゆ / rainy season
気候 / きこう / climate
湿気 / しっけ / dampness
生物 / せいぶつ / living things
絶滅 / ぜつめつ / dying out
汚染 / おせん / pollution
再利用 / さいりよう / using again`],
  ['mind-words', 'Character and mind', `性格 / せいかく / personality
長所 / ちょうしょ / strong point
短所 / たんしょ / weak point
自信 / じしん / confidence
意志 / いし / will
感情 / かんじょう / emotion
誇り / ほこり / pride
疑問 / ぎもん / doubt, question
本音 / ほんね / true feelings
建前 / たてまえ / what one says in public
遠慮 / えんりょ / holding back politely
思いやり / おもいやり / kindness to others`],
  ['how-n2-1', 'Words that describe how 1', `せいぜい / せいぜい / at most
いっせいに / いっせいに / all at once
さっさと / さっさと / quickly, without delay
さっぱり / さっぱり / not at all; fresh and clean
ぎりぎり / ぎりぎり / just barely in time
うろうろ / うろうろ / wandering around
ぶつぶつ / ぶつぶつ / muttering
ざっと / ざっと / roughly, briefly
せめて / せめて / at least
あいにく / あいにく / unfortunately
いきなり / いきなり / suddenly, without warning
わざわざ / わざわざ / going to the trouble of`],
  ['how-n2-2', 'Words that describe how 2', `極めて / きわめて / extremely
絶えず / たえず / constantly
徐々に / じょじょに / little by little
再び / ふたたび / once again
既に / すでに / already
直ちに / ただちに / at once
およそ / およそ / about
比較的 / ひかくてき / relatively
一応 / いちおう / just in case, more or less
思い切って / おもいきって / boldly, taking the plunge
案外 / あんがい / more than expected
当然 / とうぜん / naturally, of course`],
  ['connect-n2', 'Linking ideas', `しかも / しかも / and what is more
なお / なお / in addition, note that
もっとも / もっとも / although, mind you
それにしても / それにしても / even so
そこで / そこで / so, for that reason
いわば / いわば / so to speak
いわゆる / いわゆる / what is called
ちなみに / ちなみに / by the way
それどころか / それどころか / far from it, on the contrary
とはいえ / とはいえ / that said
ゆえに / ゆえに / therefore (formal)
さもないと / さもないと / otherwise`],
]

export const N2_VERBS: List[] = [
  ['work-verbs', 'Working', `努める / つとめる / to make an effort
務める / つとめる / to serve as
任せる / まかせる / to leave to someone
指示する / しじする / to give instructions
雇う / やとう / to hire
辞める / やめる / to quit
稼ぐ / かせぐ / to earn
打ち合わせる / うちあわせる / to arrange in advance
見直す / みなおす / to look at again, to review
済ませる / すませる / to finish, to get done
怠ける / なまける / to be lazy
こなす / こなす / to manage, to handle well`],
  ['hand-verbs', 'With your hands', `握る / にぎる / to grip
触れる / ふれる / to touch
掘る / ほる / to dig
塗る / ぬる / to paint
削る / けずる / to shave off, to cut down
縛る / しばる / to tie
ほどく / ほどく / to untie
巻く / まく / to wrap, to roll
刻む / きざむ / to chop finely, to carve
支える / ささえる / to support
持ち上げる / もちあげる / to lift
詰める / つめる / to pack`],
  ['care-verbs', 'Care and body', `支度する / したくする / to get ready
看病する / かんびょうする / to nurse a sick person
付き添う / つきそう / to go along with and help
見守る / みまもる / to watch over
起こす / おこす / to wake, to raise
寝かせる / ねかせる / to lay down, to put to bed
飲み込む / のみこむ / to swallow
噛む / かむ / to bite, to chew
吐く / はく / to vomit, to breathe out
しびれる / しびれる / to go numb
腫れる / はれる / to swell
弱る / よわる / to grow weak`],
  ['compound-1', 'Two verbs together 1', `受け取る / うけとる / to receive
受け入れる / うけいれる / to accept
引き出す / ひきだす / to pull out, to withdraw
引き返す / ひきかえす / to turn back
呼び出す / よびだす / to call out, to page
呼びかける / よびかける / to call on people
見渡す / みわたす / to look out over
見落とす / みおとす / to overlook, to miss
見逃す / みのがす / to let pass, to miss
組み立てる / くみたてる / to assemble
積み重ねる / つみかさねる / to pile up
打ち消す / うちけす / to deny`],
  ['compound-2', 'Two verbs together 2', `言いかける / いいかける / to start to say
話しかける / はなしかける / to speak to
追い越す / おいこす / to overtake
追い出す / おいだす / to drive out
乗り越える / のりこえる / to get over
乗り遅れる / のりおくれる / to miss a train
書き直す / かきなおす / to rewrite
やり直す / やりなおす / to do over again
割り込む / わりこむ / to cut in
飛び込む / とびこむ / to jump in
溶け込む / とけこむ / to fit in, to blend in
売り切れる / うりきれる / to sell out`],
  ['change-verbs', 'Change and movement', `縮む / ちぢむ / to shrink
膨らむ / ふくらむ / to swell, to expand
傾く / かたむく / to lean
崩れる / くずれる / to collapse
沈む / しずむ / to sink
浮く / うく / to float
あふれる / あふれる / to overflow
広がる / ひろがる / to spread
散らかる / ちらかる / to be messy
ずれる / ずれる / to slip out of place
詰まる / つまる / to be blocked
もうかる / もうかる / to be profitable`],
  ['mind-verbs', 'Thinking and feeling', `疑う / うたがう / to doubt
恐れる / おそれる / to fear
恨む / うらむ / to hold a grudge
惜しむ / おしむ / to regret, to spare
敬う / うやまう / to respect
甘やかす / あまやかす / to spoil someone
からかう / からかう / to tease
慕う / したう / to look up to with affection
ためらう / ためらう / to hesitate
思い込む / おもいこむ / to be convinced wrongly
くたびれる / くたびれる / to be worn out
落ち込む / おちこむ / to feel down`],
  ['formal-suru', 'Formal する verbs', `維持する / いじする / to maintain
開始する / かいしする / to start
解決する / かいけつする / to solve
確保する / かくほする / to secure
供給する / きょうきゅうする / to supply
削減する / さくげんする / to cut, to reduce
実施する / じっしする / to carry out
対応する / たいおうする / to deal with
提供する / ていきょうする / to provide
分析する / ぶんせきする / to analyze
保存する / ほぞんする / to preserve, to save
要求する / ようきゅうする / to demand`],
]

export const N2_ADJECTIVES: List[] = [
  ['people-n2', 'Describing people', `頼もしい / たのもしい / reliable
図々しい / ずうずうしい / shameless
だらしない / だらしない / untidy, sloppy
偉い / えらい / great, admirable
幼い / おさない / very young, childish
慎重な / しんちょうな / careful
率直な / そっちょくな / frank
頑固な / がんこな / stubborn
陽気な / ようきな / cheerful
器用な / きような / good with one's hands
不器用な / ぶきような / clumsy
無口な / むくちな / quiet, not talkative`],
  ['things-n2', 'Describing things', `ふさわしい / ふさわしい / suitable
ややこしい / ややこしい / complicated
頑丈な / がんじょうな / solid, strong
粗末な / そまつな / poor, plain
贅沢な / ぜいたくな / luxurious
快適な / かいてきな / comfortable
順調な / じゅんちょうな / going well
余計な / よけいな / unnecessary
正式な / せいしきな / official
単純な / たんじゅんな / simple
透明な / とうめいな / transparent
莫大な / ばくだいな / huge`],
  ['feelings-n2', 'Feelings and atmosphere', `恐ろしい / おそろしい / terrible, frightening
憎らしい / にくらしい / hateful
情けない / なさけない / shameful, pitiful
切ない / せつない / painfully sad
ありがたい / ありがたい / grateful
心強い / こころづよい / reassuring
心細い / こころぼそい / helpless, uneasy
くだらない / くだらない / silly, worthless
騒々しい / そうぞうしい / noisy
気の毒な / きのどくな / pitiable, unfortunate
憂鬱な / ゆううつな / gloomy
平気な / へいきな / not bothered`],
  ['degree-n2', 'Degree and condition', `激しい / はげしい / violent, intense
著しい / いちじるしい / remarkable
等しい / ひとしい / equal
乏しい / とぼしい / scarce, poor in
貧しい / まずしい / poor
険しい / けわしい / steep, stern
滑らかな / なめらかな / smooth
急激な / きゅうげきな / sudden, rapid
重大な / じゅうだいな / serious, important
適切な / てきせつな / appropriate
微妙な / びみょうな / subtle, uncertain
わずかな / わずかな / slight, only a few`],
]
