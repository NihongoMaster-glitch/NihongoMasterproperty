// Kanji rows: char / meaning / on / kun / strokes / word=reading=meaning;...
type List = [id: string, title: string, rows: string]

export const N4_KANJI: List[] = [
  ['seasons', 'Seasons and times of day', `
春 / spring / シュン / はる / 9 / 春=はる=spring;春休み=はるやすみ=spring vacation
夏 / summer / カ / なつ / 10 / 夏=なつ=summer;夏休み=なつやすみ=summer vacation
秋 / autumn / シュウ / あき / 9 / 秋=あき=autumn;今年の秋=ことしのあき=this autumn
冬 / winter / トウ / ふゆ / 5 / 冬=ふゆ=winter;冬休み=ふゆやすみ=winter vacation
朝 / morning / チョウ / あさ / 12 / 朝=あさ=morning;朝食=ちょうしょく=breakfast (formal)
昼 / noon, daytime / チュウ / ひる / 9 / 昼=ひる=noon, daytime;昼休み=ひるやすみ=lunch break
夕 / evening / － / ゆう / 3 / 夕方=ゆうがた=early evening;夕食=ゆうしょく=dinner (formal)
夜 / night / ヤ / よる、よ / 8 / 夜=よる=night;今夜=こんや=tonight`],
  ['family', 'Family', `
私 / I, private / シ / わたし、わたくし / 7 / 私=わたし=I, me;私立=しりつ=private (school)
兄 / older brother / ケイ、キョウ / あに / 5 / 兄=あに=my older brother;お兄さん=おにいさん=older brother
弟 / younger brother / ダイ / おとうと / 7 / 弟=おとうと=younger brother;兄弟=きょうだい=brothers and sisters
姉 / older sister / シ / あね / 8 / 姉=あね=my older sister;お姉さん=おねえさん=older sister
妹 / younger sister / マイ / いもうと / 8 / 妹=いもうと=younger sister;姉妹=しまい=sisters
親 / parent, close / シン / おや、した（しい） / 16 / 親=おや=parent;両親=りょうしん=parents
族 / family, group / ゾク / － / 11 / 家族=かぞく=family;水族館=すいぞくかん=aquarium`],
  ['food', 'Food', `
肉 / meat / ニク / － / 6 / 牛肉=ぎゅうにく=beef;肉屋=にくや=butcher shop
魚 / fish / ギョ / さかな / 11 / 魚=さかな=fish;金魚=きんぎょ=goldfish
飯 / meal, cooked rice / ハン / めし / 12 / ご飯=ごはん=cooked rice, meal;昼ご飯=ひるごはん=lunch
茶 / tea / チャ、サ / － / 9 / お茶=おちゃ=tea;茶色=ちゃいろ=brown
牛 / cow / ギュウ / うし / 4 / 牛=うし=cow;牛乳=ぎゅうにゅう=milk
料 / materials, fee / リョウ / － / 10 / 料理=りょうり=cooking;料金=りょうきん=fee, charge
味 / taste / ミ / あじ / 8 / 味=あじ=taste;意味=いみ=meaning`],
  ['colors', 'Colors and nature', `
赤 / red / セキ / あか、あか（い） / 7 / 赤い=あかい=red;赤ちゃん=あかちゃん=baby
青 / blue / セイ / あお、あお（い） / 8 / 青い=あおい=blue;青年=せいねん=young person
黒 / black / コク / くろ、くろ（い） / 11 / 黒い=くろい=black;黒板=こくばん=blackboard
色 / color / ショク / いろ / 6 / 色=いろ=color;何色=なにいろ=what color
海 / sea / カイ / うみ / 9 / 海=うみ=sea;海外=かいがい=overseas
風 / wind, style / フウ / かぜ / 9 / 風=かぜ=wind;台風=たいふう=typhoon
野 / field / ヤ / の / 11 / 野菜=やさい=vegetables;長野=ながの=Nagano (a prefecture)`],
  ['living-things', 'Animals and land', `
犬 / dog / ケン / いぬ / 4 / 犬=いぬ=dog;子犬=こいぬ=puppy
鳥 / bird / チョウ / とり / 11 / 鳥=とり=bird;小鳥=ことり=small bird
田 / rice field / デン / た / 5 / 田中さん=たなかさん=Tanaka (a family name);水田=すいでん=rice paddy
町 / town / チョウ / まち / 7 / 町=まち=town;町長=ちょうちょう=town mayor
地 / ground / チ、ジ / － / 6 / 地図=ちず=map;土地=とち=land
京 / capital / キョウ / － / 8 / 京都=きょうと=Kyoto;上京=じょうきょう=going to Tokyo`],
  ['buildings', 'Buildings and rooms', `
家 / house / カ / いえ、うち / 10 / 家=いえ=house;家内=かない=my wife
屋 / shop, roof / オク / や / 9 / 花屋=はなや=flower shop;屋上=おくじょう=rooftop
室 / room / シツ / － / 9 / 教室=きょうしつ=classroom;会議室=かいぎしつ=meeting room
場 / place / ジョウ / ば / 12 / 工場=こうじょう=factory;売り場=うりば=sales counter
館 / large building / カン / － / 16 / 図書館=としょかん=library;旅館=りょかん=Japanese inn
院 / institution / イン / － / 10 / 病院=びょういん=hospital;入院=にゅういん=entering a hospital
堂 / hall / ドウ / － / 11 / 食堂=しょくどう=cafeteria;講堂=こうどう=lecture hall
住 / live / ジュウ / す（む） / 7 / 住む=すむ=to live;住所=じゅうしょ=address`],
  ['studying', 'Studying', `
勉 / make an effort / ベン / － / 10 / 勉強=べんきょう=study;勉強会=べんきょうかい=study meeting
強 / strong / キョウ / つよ（い） / 11 / 強い=つよい=strong;強風=きょうふう=strong wind
教 / teach / キョウ / おし（える） / 11 / 教える=おしえる=to teach;教室=きょうしつ=classroom
習 / learn / シュウ / なら（う） / 11 / 習う=ならう=to learn;練習=れんしゅう=practice
字 / letter, character / ジ / － / 6 / 字=じ=letter, character;文字=もじ=letters, writing
漢 / Chinese / カン / － / 13 / 漢字=かんじ=kanji;漢和辞書=かんわじしょ=kanji dictionary
文 / sentence, writing / ブン、モン / － / 4 / 作文=さくぶん=short essay;文化=ぶんか=culture`],
  ['tests', 'Tests and research', `
問 / question / モン / と（う） / 11 / 問題=もんだい=problem, question;質問=しつもん=question
題 / topic / ダイ / － / 18 / 宿題=しゅくだい=homework;話題=わだい=topic of conversation
答 / answer / トウ / こた（える）、こた（え） / 12 / 答える=こたえる=to answer;回答=かいとう=a reply
試 / try / シ / ため（す） / 13 / 試合=しあい=match, game;試す=ためす=to try out
験 / test, effect / ケン / － / 18 / 試験=しけん=exam;経験=けいけん=experience
質 / quality / シツ / － / 15 / 品質=ひんしつ=quality of goods;体質=たいしつ=one's constitution
研 / polish / ケン / － / 9 / 研究=けんきゅう=research;研修=けんしゅう=job training
究 / study deeply / キュウ / － / 7 / 研究室=けんきゅうしつ=research room;研究者=けんきゅうしゃ=researcher`],
  ['moving', 'Moving', `
走 / run / ソウ / はし（る） / 7 / 走る=はしる=to run;走行=そうこう=driving, running (of a vehicle)
歩 / walk / ホ / ある（く） / 8 / 歩く=あるく=to walk;歩道=ほどう=sidewalk
通 / pass, go through / ツウ / とお（る）、かよ（う） / 10 / 通る=とおる=to pass through;通う=かよう=to go regularly
着 / arrive, wear / チャク / き（る）、つ（く） / 12 / 着る=きる=to wear;着く=つく=to arrive
起 / get up / キ / お（きる）、お（こす） / 10 / 起きる=おきる=to get up;起こす=おこす=to wake someone
動 / move / ドウ / うご（く） / 11 / 動く=うごく=to move;自動車=じどうしゃ=car
運 / carry, luck / ウン / はこ（ぶ） / 12 / 運ぶ=はこぶ=to carry;運動=うんどう=exercise
転 / turn, roll / テン / ころ（ぶ） / 11 / 運転=うんてん=driving;自転車=じてんしゃ=bicycle`],
  ['giving', 'Sending, lending and selling', `
送 / send / ソウ / おく（る） / 9 / 送る=おくる=to send;送料=そうりょう=shipping fee
借 / borrow / シャク / か（りる） / 10 / 借りる=かりる=to borrow;借金=しゃっきん=debt
貸 / lend / タイ / か（す） / 12 / 貸す=かす=to lend;貸し出し=かしだし=lending
売 / sell / バイ / う（る） / 7 / 売る=うる=to sell;売店=ばいてん=small shop, stand
持 / hold, have / ジ / も（つ） / 9 / 持つ=もつ=to hold, to have;気持ち=きもち=feeling
待 / wait / タイ / ま（つ） / 9 / 待つ=まつ=to wait;期待=きたい=expectation`],
  ['start-end', 'Starting and ending', `
始 / begin / シ / はじ（まる）、はじ（める） / 8 / 始まる=はじまる=to begin;開始=かいし=start (formal)
終 / end / シュウ / お（わる） / 11 / 終わる=おわる=to end;終電=しゅうでん=the last train
開 / open / カイ / あ（く）、あ（ける）、ひら（く） / 12 / 開ける=あける=to open;開店=かいてん=opening of a shop
発 / depart, start / ハツ / － / 9 / 出発=しゅっぱつ=departure;発音=はつおん=pronunciation
去 / leave, past / キョ、コ / さ（る） / 5 / 去年=きょねん=last year;去る=さる=to leave (formal)
急 / hurry, sudden / キュウ / いそ（ぐ） / 9 / 急ぐ=いそぐ=to hurry;急行=きゅうこう=express train
集 / gather / シュウ / あつ（まる）、あつ（める） / 12 / 集める=あつめる=to collect;集合=しゅうごう=gathering, meeting up`],
  ['thinking', 'Thinking and speaking', `
思 / think, feel / シ / おも（う） / 9 / 思う=おもう=to think;思い出=おもいで=memory
考 / consider / コウ / かんが（える） / 6 / 考える=かんがえる=to think about;参考=さんこう=reference
知 / know / チ / し（る） / 8 / 知る=しる=to know;知り合い=しりあい=acquaintance
言 / say / ゲン / い（う）、こと / 7 / 言う=いう=to say;言葉=ことば=word, language
意 / mind, meaning / イ / － / 13 / 意見=いけん=opinion;用意=ようい=preparation
心 / heart, mind / シン / こころ / 4 / 心=こころ=heart, mind;安心=あんしん=relief, peace of mind`],
  ['health', 'Body and health', `
体 / body / タイ / からだ / 7 / 体=からだ=body;体重=たいじゅう=body weight
病 / ill / ビョウ / － / 10 / 病気=びょうき=illness;病人=びょうにん=sick person
医 / medicine / イ / － / 7 / 医者=いしゃ=doctor;医学=いがく=medical science
者 / person / シャ / もの / 8 / 若者=わかもの=young people;読者=どくしゃ=reader
死 / die / シ / し（ぬ） / 6 / 死ぬ=しぬ=to die;死者=ししゃ=people who died
力 / power / リョク / ちから / 2 / 力=ちから=power, strength;体力=たいりょく=physical strength`],
  ['work', 'Work', `
仕 / serve / シ / － / 5 / 仕事=しごと=work;仕方=しかた=way of doing
事 / thing, matter / ジ / こと / 8 / 食事=しょくじ=meal;火事=かじ=a fire
員 / member / イン / － / 10 / 会社員=かいしゃいん=company employee;店員=てんいん=shop staff
工 / craft / コウ / － / 3 / 工事=こうじ=construction work;工業=こうぎょう=industry
用 / use, task / ヨウ / もち（いる） / 5 / 用事=ようじ=something to do, errand;使用中=しようちゅう=in use
計 / measure, plan / ケイ / はか（る） / 9 / 計画=けいかく=plan;時計=とけい=clock, watch
建 / build / ケン / た（てる）、た（つ） / 9 / 建てる=たてる=to build;建物=たてもの=building`],
  ['describing', 'Describing things', `
広 / wide / コウ / ひろ（い） / 5 / 広い=ひろい=wide, spacious;広場=ひろば=open square
早 / early / ソウ / はや（い） / 6 / 早い=はやい=early;早朝=そうちょう=early morning
近 / near / キン / ちか（い） / 7 / 近い=ちかい=near;近所=きんじょ=neighborhood
重 / heavy / ジュウ / おも（い）、かさ（ねる） / 9 / 重い=おもい=heavy;重さ=おもさ=weight
明 / bright, clear / メイ / あか（るい） / 8 / 明るい=あかるい=bright;説明=せつめい=explanation
正 / correct / セイ、ショウ / ただ（しい） / 5 / 正しい=ただしい=correct;お正月=おしょうがつ=New Year
悪 / bad / アク / わる（い） / 11 / 悪い=わるい=bad;悪意=あくい=ill will`],
  ['things', 'Things and pictures', `
服 / clothes / フク / － / 8 / 服=ふく=clothes;洋服=ようふく=Western-style clothes
紙 / paper / シ / かみ / 10 / 紙=かみ=paper;手紙=てがみ=letter
物 / thing / ブツ、モツ / もの / 8 / 物=もの=thing;荷物=にもつ=luggage, package
品 / goods / ヒン / しな / 9 / 品物=しなもの=goods;食料品=しょくりょうひん=groceries
写 / copy / シャ / うつ（す） / 5 / 写真=しゃしん=photograph;写す=うつす=to copy
真 / true / シン / ま / 10 / 真ん中=まんなか=the very middle;真夜中=まよなか=the middle of the night
画 / picture, plan / ガ、カク / － / 8 / 映画=えいが=movie;漫画=まんが=comics
映 / reflect, project / エイ / うつ（る） / 9 / 映る=うつる=to be shown, reflected;映画館=えいがかん=movie theater`],
  ['arts', 'Music, English and maps', `
音 / sound / オン / おと / 9 / 音=おと=sound;音楽=おんがく=music
楽 / fun, music / ガク、ラク / たの（しい） / 13 / 楽しい=たのしい=fun;楽な=らくな=easy, comfortable
歌 / song / カ / うた、うた（う） / 14 / 歌う=うたう=to sing;歌手=かしゅ=singer
英 / English / エイ / － / 8 / 英語=えいご=English;英国=えいこく=the United Kingdom
図 / drawing / ズ、ト / － / 7 / 図=ず=drawing, figure;合図=あいず=signal
銀 / silver / ギン / － / 14 / 銀=ぎん=silver;銀行員=ぎんこういん=bank employee`],
  ['world', 'The world and travel', `
世 / world, generation / セ、セイ / よ / 5 / 世話=せわ=care, looking after;二十世紀=にじゅっせいき=20th century
界 / border, world / カイ / － / 9 / 世界=せかい=world;世界中=せかいじゅう=all over the world
洋 / ocean, Western / ヨウ / － / 9 / 西洋=せいよう=the West;東洋=とうよう=the East
旅 / travel / リョ / たび / 10 / 旅行=りょこう=travel;一人旅=ひとりたび=traveling alone
台 / stand, machine / ダイ、タイ / － / 5 / 台所=だいどころ=kitchen;三台=さんだい=three machines
代 / replace, period / ダイ、タイ / か（わる） / 5 / 代わる=かわる=to take someone's place;時代=じだい=period, era
度 / degree, times / ド / － / 9 / 今度=こんど=next time, this time;三十度=さんじゅうど=30 degrees`],
  ['small-words', 'Same, different, special', `
不 / not / フ / － / 4 / 不便=ふべん=inconvenient;不安=ふあん=worry
同 / same / ドウ / おな（じ） / 6 / 同じ=おなじ=same;同時=どうじ=at the same time
別 / separate / ベツ / わか（れる） / 7 / 別れる=わかれる=to part from;特別=とくべつ=special
特 / special / トク / － / 10 / 特に=とくに=especially;特急=とっきゅう=limited express
有 / have, exist / ユウ / あ（る） / 6 / 有名=ゆうめい=famous;有料=ゆうりょう=not free, paid
元 / origin / ゲン / もと / 4 / 元気=げんき=healthy, well;地元=じもと=one's local area
方 / direction, person / ホウ / かた / 4 / 使い方=つかいかた=how to use;方法=ほうほう=method`],
  ['rules', 'Rules and self', `
自 / self / ジ / － / 6 / 自分=じぶん=oneself;自由=じゆう=freedom
主 / main, master / シュ / おも、ぬし / 5 / 主人=しゅじん=my husband;主な=おもな=main
公 / public / コウ / － / 4 / 公園=こうえん=park;公立=こうりつ=public (school)
理 / reason / リ / － / 11 / 理由=りゆう=reason;無理=むり=impossible, too hard
注 / pour, attention / チュウ / そそ（ぐ） / 8 / 注意=ちゅうい=caution;注文=ちゅうもん=an order
以 / from, than / イ / － / 5 / 以上=いじょう=or more;以下=いか=or less
切 / cut / セツ / き（る）、き（れる） / 4 / 切る=きる=to cut;大切=たいせつ=important
曜 / day of the week / ヨウ / － / 18 / 日曜日=にちようび=Sunday;何曜日=なんようび=which day of the week`],
]

// Word rows: word / reading / meaning
export const N4_VOCABULARY: List[] = [
  ['when-2', 'Time words', `
最近 / さいきん / recently
昔 / むかし / long ago
今度 / こんど / next time, this time
将来 / しょうらい / the future (of a person)
さっき / さっき / a little while ago
これから / これから / from now on
再来週 / さらいしゅう / the week after next
夕べ / ゆうべ / last night
最初 / さいしょ / the first, the beginning
最後 / さいご / the last, the end
途中 / とちゅう / on the way, in the middle
予定 / よてい / plan, schedule`],
  ['people-2', 'People around you', `
夫 / おっと / my husband
妻 / つま / my wife
息子 / むすこ / son
娘 / むすめ / daughter
お子さん / おこさん / child (someone else's)
彼 / かれ / he, boyfriend
彼女 / かのじょ / she, girlfriend
先輩 / せんぱい / senior at school or work
赤ちゃん / あかちゃん / baby
お年寄り / おとしより / elderly person
お客さん / おきゃくさん / customer, guest
店員 / てんいん / shop staff`],
  ['work-2', 'At the company', `
会議 / かいぎ / meeting
受付 / うけつけ / reception desk
事務所 / じむしょ / office
課長 / かちょう / section manager
部長 / ぶちょう / department manager
社員 / しゃいん / company employee
面接 / めんせつ / job interview
準備 / じゅんび / preparation
約束 / やくそく / promise, appointment
用事 / ようじ / something to do, errand
アルバイト / アルバイト / part-time job
名刺 / めいし / business card`],
  ['machines', 'Computers and machines', `
パソコン / パソコン / personal computer
携帯電話 / けいたいでんわ / mobile phone
電源 / でんげん / power, power switch
画面 / がめん / screen
冷蔵庫 / れいぞうこ / refrigerator
洗濯機 / せんたくき / washing machine
電子レンジ / でんしレンジ / microwave oven
エアコン / エアコン / air conditioner
掃除機 / そうじき / vacuum cleaner
充電 / じゅうでん / charging a battery
修理 / しゅうり / repair
自動 / じどう / automatic`],
  ['town-3', 'Around town', `
市役所 / しやくしょ / city hall
空港 / くうこう / airport
港 / みなと / port
神社 / じんじゃ / shrine
お寺 / おてら / temple
美術館 / びじゅつかん / art museum
動物園 / どうぶつえん / zoo
駐車場 / ちゅうしゃじょう / parking lot
床屋 / とこや / barber shop
交差点 / こうさてん / intersection
入口 / いりぐち / entrance
出口 / でぐち / exit`],
  ['trains', 'Trains and trips', `
特急 / とっきゅう / limited express
急行 / きゅうこう / express train
新幹線 / しんかんせん / Shinkansen, bullet train
乗り物 / のりもの / vehicle
乗り場 / のりば / boarding place
席 / せき / seat
予約 / よやく / reservation
運転手 / うんてんしゅ / driver
忘れ物 / わすれもの / something left behind
荷物 / にもつ / luggage, package
お土産 / おみやげ / souvenir
旅館 / りょかん / Japanese inn`],
  ['health-2', 'Health and injury', `
熱 / ねつ / fever, heat
せき / せき / cough
喉 / のど / throat
指 / ゆび / finger
首 / くび / neck
背中 / せなか / back
血 / ち / blood
けが / けが / injury
注射 / ちゅうしゃ / injection
入院 / にゅういん / going into the hospital
退院 / たいいん / leaving the hospital
お見舞い / おみまい / visit to a sick person`],
  ['nature-2', 'Weather and nature', `
台風 / たいふう / typhoon
地震 / じしん / earthquake
火事 / かじ / a fire
雲 / くも / cloud
空気 / くうき / air
気温 / きおん / air temperature
天気予報 / てんきよほう / weather forecast
景色 / けしき / scenery
森 / もり / forest
島 / しま / island
湖 / みずうみ / lake
葉 / は / leaf`],
  ['life', 'Daily life', `
生活 / せいかつ / daily life
引っ越し / ひっこし / moving house
家賃 / やちん / rent
住所 / じゅうしょ / address
近所 / きんじょ / neighborhood
お湯 / おゆ / hot water
布団 / ふとん / Japanese bedding
棚 / たな / shelf
押し入れ / おしいれ / closet
ごみ / ごみ / garbage
鏡 / かがみ / mirror
お祭り / おまつり / festival`],
  ['study-2', 'School and study', `
大学 / だいがく / university
専門 / せんもん / specialty, major
講義 / こうぎ / lecture
会話 / かいわ / conversation
作文 / さくぶん / short essay
発音 / はつおん / pronunciation
説明 / せつめい / explanation
理由 / りゆう / reason
例 / れい / example
復習 / ふくしゅう / review of a lesson
予習 / よしゅう / preparing for a lesson
卒業 / そつぎょう / graduation`],
  ['society', 'News and society', `
経済 / けいざい / economy
政治 / せいじ / politics
文化 / ぶんか / culture
歴史 / れきし / history
法律 / ほうりつ / law
社会 / しゃかい / society
人口 / じんこう / population
技術 / ぎじゅつ / technology, skill
産業 / さんぎょう / industry
貿易 / ぼうえき / trade
放送 / ほうそう / broadcast
国際 / こくさい / international`],
  ['money', 'Shopping and money', `
お釣り / おつり / change (money)
値段 / ねだん / price
割引 / わりびき / discount
現金 / げんきん / cash
カード / カード / card
レジ / レジ / cash register
売り場 / うりば / sales counter
品物 / しなもの / goods
贈り物 / おくりもの / present
無料 / むりょう / free of charge
送料 / そうりょう / shipping fee
サイズ / サイズ / size`],
  ['mind', 'Feelings and ideas', `
気持ち / きもち / feeling
心配 / しんぱい / worry
安心 / あんしん / relief, peace of mind
興味 / きょうみ / interest
趣味 / しゅみ / hobby
夢 / ゆめ / dream
経験 / けいけん / experience
意見 / いけん / opinion
考え / かんがえ / idea, thought
失敗 / しっぱい / failure, mistake
注意 / ちゅうい / caution
お礼 / おれい / thanks`],
  ['adverbs', 'How and how much', `
必ず / かならず / without fail
きっと / きっと / surely (I believe so)
やっと / やっと / at last
ずっと / ずっと / the whole time, by far
だいたい / だいたい / mostly, about
ほとんど / ほとんど / almost all
急に / きゅうに / suddenly
特に / とくに / especially
たまに / たまに / once in a while
なかなか / なかなか / not easily (with ～ない)
そろそろ / そろそろ / about time to
しっかり / しっかり / firmly, properly`],
  ['linking', 'Joining ideas', `
けれども / けれども / however
それに / それに / besides that
つまり / つまり / in other words
すると / すると / and then (something happened)
それで / それで / and so, for that reason
または / または / or (either one is fine)
例えば / たとえば / for example
もし / もし / if
ところで / ところで / by the way
それとも / それとも / or (in a question)`],
]

export const N4_VERBS: List[] = [
  ['pairs-2', 'Something happens, someone does it 1', `
開く / あく / to open (by itself)
閉まる / しまる / to close (by itself)
つく / つく / to turn on (by itself)
消える / きえる / to go off, disappear
止まる / とまる / to stop (by itself)
始める / はじめる / to start (something)
集まる / あつまる / to gather (by themselves)
入れる / いれる / to put in
出す / だす / to take out, hand in
並ぶ / ならぶ / to stand in line
並べる / ならべる / to line things up`],
  ['pairs-3', 'Something happens, someone does it 2', `
壊れる / こわれる / to break (by itself)
壊す / こわす / to break (something)
落ちる / おちる / to fall
落とす / おとす / to drop
変わる / かわる / to change (by itself)
変える / かえる / to change (something)
決まる / きまる / to be decided
決める / きめる / to decide
見つかる / みつかる / to be found
見つける / みつける / to find
続く / つづく / to continue (by itself)
続ける / つづける / to continue (something)`],
  ['work-verbs', 'Work verbs', `
調べる / しらべる / to look up, check
比べる / くらべる / to compare
直す / なおす / to fix, correct
直る / なおる / to be fixed
届ける / とどける / to deliver
届く / とどく / to arrive (a package)
受ける / うける / to take (an exam), receive
間に合う / まにあう / to be in time
遅れる / おくれる / to be late
急ぐ / いそぐ / to hurry
頼む / たのむ / to ask someone to do something
手伝う / てつだう / to help`],
  ['life-verbs', 'Daily life verbs', `
引っ越す / ひっこす / to move house
通う / かよう / to go regularly
慣れる / なれる / to get used to
捨てる / すてる / to throw away
拾う / ひろう / to pick up
乗り換える / のりかえる / to change trains
泊まる / とまる / to stay the night
迎える / むかえる / to go to meet, welcome
植える / うえる / to plant
育てる / そだてる / to raise, bring up
包む / つつむ / to wrap
飾る / かざる / to decorate`],
  ['feeling-verbs', 'Feelings and reactions', `
喜ぶ / よろこぶ / to be glad
怒る / おこる / to get angry
驚く / おどろく / to be surprised
泣く / なく / to cry
笑う / わらう / to laugh
褒める / ほめる / to praise
叱る / しかる / to scold
謝る / あやまる / to apologize
考える / かんがえる / to think about
思い出す / おもいだす / to remember, recall
選ぶ / えらぶ / to choose
信じる / しんじる / to believe`],
  ['suru-2', 'More する verbs', `
準備する / じゅんびする / to prepare
説明する / せつめいする / to explain
案内する / あんないする / to show around
紹介する / しょうかいする / to introduce
予約する / よやくする / to reserve
出発する / しゅっぱつする / to depart
運転する / うんてんする / to drive
心配する / しんぱいする / to worry
招待する / しょうたいする / to invite
注意する / ちゅういする / to be careful, warn
利用する / りようする / to make use of
卒業する / そつぎょうする / to graduate`],
  ['respect-verbs', 'Polite special verbs', `
いらっしゃる / いらっしゃる / to be, go, come (respectful)
召し上がる / めしあがる / to eat, drink (respectful)
おっしゃる / おっしゃる / to say (respectful)
ご覧になる / ごらんになる / to look at (respectful)
なさる / なさる / to do (respectful)
参る / まいる / to go, come (humble)
申す / もうす / to say, be called (humble)
いただく / いただく / to receive, eat (humble)
拝見する / はいけんする / to look at (humble)
伺う / うかがう / to visit, ask (humble)
いたす / いたす / to do (humble)
くださる / くださる / to give me (respectful)`],
]

export const N4_ADJECTIVES: List[] = [
  ['feelings-2', 'Feelings', `
嬉しい / うれしい / happy, glad
悲しい / かなしい / sad
寂しい / さびしい / lonely
怖い / こわい / scary
恥ずかしい / はずかしい / embarrassed, shy
眠い / ねむい / sleepy
心配な / しんぱいな / worried
残念な / ざんねんな / unfortunate, a pity
変な / へんな / strange
嫌な / いやな / unpleasant`],
  ['things-2', 'Describing things', `
深い / ふかい / deep
浅い / あさい / shallow
厚い / あつい / thick (books, cloth)
薄い / うすい / thin (paper), weak (taste)
太い / ふとい / thick (rope), fat
細い / ほそい / thin (rope), slim
硬い / かたい / hard
柔らかい / やわらかい / soft
美しい / うつくしい / beautiful
丸い / まるい / round
珍しい / めずらしい / rare, unusual
苦い / にがい / bitter`],
  ['na-2', 'More な adjectives', `
安全な / あんぜんな / safe
危険な / きけんな / dangerous
複雑な / ふくざつな / complicated
丁寧な / ていねいな / polite, careful
熱心な / ねっしんな / eager, hard-working
真面目な / まじめな / serious, honest
特別な / とくべつな / special
必要な / ひつような / necessary
自由な / じゆうな / free
十分な / じゅうぶんな / enough
無理な / むりな / impossible, too hard
楽な / らくな / easy, comfortable`],
]
