import type { Q } from './grammar.ts'

// Two practice papers, written for this site. No question is copied from a real test or from the lessons.
// Questions: [japanese, english, options, why], the right option first. [漢字] is the underlined word and has no reading on purpose.
type Read = { jp: string[]; en: string; questions: Q[] }
type Heard = [lines: string[], q: Q]
/** `P` particles, `S` sentences, `V` verb forms, `A` comparing and describing: the lesson topic to practice after a mistake. */
type Grammar = ['P' | 'S' | 'V' | 'A', Q]
export interface Paper {
  kanji: Q[]; spelling: Q[]; context: Q[]; same: Q[]
  grammar: Grammar[]; order: Q[]; text: { jp: string[]; en: string; questions: Grammar[] }; short: Read[]; middle: Read; notice: Read
  task: Heard[]; point: Heard[]; say: Q[]; reply: Q[]
}

const one: Paper = {
  kanji: [
    ['{毎朝|まいあさ}、[新聞]を{読|よ}みます。', 'I read the newspaper every morning.', 'しんぶん / しんぷん / しぶん / しんもん', '新聞 is read しんぶん, newspaper.'],
    ['[来週]、{国|くに}へ{帰|かえ}ります。', 'I will go back to my country next week.', 'らいしゅう / らいしゅ / こんしゅう / せんしゅう', '来週 is read らいしゅう, next week. The う makes the sound long.'],
    ['{駅|えき}の[北口]で{会|あ}いましょう。', 'Let’s meet at the north exit of the station.', 'きたぐち / きたくち / ほくぐち / にしぐち', '北口 is read きたぐち. くち changes to ぐち here.'],
    ['この{川|かわ}は[長い]です。', 'This river is long.', 'ながい / たかい / ふるい / ひろい', '長い is read ながい, long.'],
    ['りんごを[六つ]{買|か}いました。', 'I bought six apples.', 'むっつ / みっつ / やっつ / いつつ', '六つ is むっつ. みっつ is three and やっつ is eight.'],
    ['[父]は{医者|いしゃ}です。', 'My father is a doctor.', 'ちち / はは / あに / おとうと', '父 is read ちち, my father.'],
    ['{今日|きょう}は[天気]がいいですね。', 'The weather is good today.', 'てんき / でんき / げんき / てんぎ', '天気 is てんき, weather. 電気 is でんき and 元気 is げんき.']],
  spelling: [
    ['[くるま]で{会社|かいしゃ}へ{行|い}きます。', 'I go to work by car.', '車 / 東 / 電 / 書', '車 is くるま, car. 東 is east.'],
    ['この{建物|たてもの}は[たかい]です。', 'This building is tall.', '高い / 長い / 古い / 多い', '高い is たかい. 長い is long, 古い is old and 多い is many.'],
    ['{毎日|まいにち}{水|みず}を[のみます]。', 'I drink water every day.', '飲みます / 食みます / 読みます / 書みます', '飲みます is のみます. 読みます is よみます, to read.'],
    ['{椅子|いす}の[した]に{猫|ねこ}がいます。', 'There is a cat under the chair.', '下 / 上 / 中 / 外', '下 is した, under. 上 is on, 中 is inside and 外 is outside.'],
    ['[がっこう]は{八時半|はちじはん}からです。', 'School starts at 8:30.', '学校 / 学枚 / 字校 / 学行', '学校 is がっこう. 枚 looks like 校 but counts flat things.']],
  context: [
    ['{寒|さむ}いですから、{窓|まど}を（　　）ください。', 'It is cold, so please close the window.', 'しめて = close / あけて = open / けして = turn off / つけて = turn on', 'When it is cold you close the window: 閉めてください.'],
    ['シャツを{二|に}（　　）{買|か}いました。', 'I bought two shirts.', '{枚|まい} = flat things / {本|ほん} = long things / {台|だい} = machines / {冊|さつ} = books', 'Shirts, paper and plates are counted with 枚.'],
    ['{頭|あたま}が（　　）、{病院|びょういん}へ{行|い}きました。', 'My head hurt, so I went to the hospital.', 'いたくて = hurt / あまくて = sweet / やすくて = cheap / くらくて = dark', '頭が痛い means “my head hurts”.'],
    ['{部屋|へや}が{暗|くら}いですから、{電気|でんき}を（　　）。', 'The room is dark, so I will turn on the light.', 'つけます = turn on / けします = turn off / あけます = open / しめます = close', 'You turn on a light with つけます. 開けます is for doors and windows.'],
    ['{国|くに}の{家族|かぞく}に{荷物|にもつ}を（　　）。', 'I will send a package to my family back home.', 'おくります = send / かぶります = wear on the head / のります = ride / すみます = live', '送ります means to send.'],
    ['この{言葉|ことば}の{意味|いみ}が（　　）{分|わ}かりません。', 'I do not understand the meaning of this word at all.', 'ぜんぜん = at all / とても = very / たくさん = many / もっと = more', '全然 goes with ～ません and means “not at all”.']],
  same: [
    ['ここは{食堂|しょくどう}です。', 'This is a cafeteria.', 'ここでご{飯|はん}を{食|た}べます。 = I eat here. / ここで{本|ほん}を{借|か}ります。 = I borrow books here. / ここで{手紙|てがみ}を{出|だ}します。 = I mail letters here. / ここで{服|ふく}を{買|か}います。 = I buy clothes here.', '食堂 is a place to eat.'],
    ['{兄|あに}は{先生|せんせい}です。', 'My older brother is a teacher.', '{兄|あに}は{学校|がっこう}で{教|おし}えています。 = He teaches at a school. / {兄|あに}は{学校|がっこう}で{習|なら}っています。 = He learns at a school. / {兄|あに}は{学校|がっこう}を{休|やす}んでいます。 = He is absent from school. / {兄|あに}は{学校|がっこう}を{作|つく}っています。 = He is building a school.', 'A teacher teaches: 教えています. 習っています means learning.'],
    ['この{宿題|しゅくだい}はやさしいです。', 'This homework is easy.', 'この{宿題|しゅくだい}は{難|むずか}しくないです。 = It is not difficult. / この{宿題|しゅくだい}は{面白|おもしろ}くないです。 = It is not interesting. / この{宿題|しゅくだい}は{多|おお}くないです。 = There is not much. / この{宿題|しゅくだい}は{長|なが}くないです。 = It is not long.', 'やさしい (easy) is the opposite of 難しい (difficult).']],
  grammar: [
    ['P', ['{私|わたし}は{毎日|まいにち}バス（　　）{会社|かいしゃ}へ{行|い}きます。', 'I go to work by bus every day.', 'で / を / に / が', 'で shows how you go: バスで, by bus.']],
    ['P', ['{昨日|きのう}、{友|とも}だち（　　）{映画|えいが}を{見|み}ました。', 'I saw a movie with a friend yesterday.', 'と / を / へ / で', 'と shows who you did it with.']],
    ['S', ['{冷蔵庫|れいぞうこ}に{牛乳|ぎゅうにゅう}が（　　）。', 'There is milk in the refrigerator.', 'あります / います / します / なります', 'Use あります for things and います for people and animals.']],
    ['A', ['{先週|せんしゅう}の{日曜日|にちようび}は、とても（　　）。', 'Last Sunday was very hot.', '{暑|あつ}かったです / {暑|あつ}いです / {暑|あつ}いでした / {暑|あつ}くでした', 'The past of an い adjective is ～かったです.']],
    ['V', ['この{水|みず}はきれいじゃありませんから、（　　）ください。', 'This water is not clean, so please do not drink it.', '{飲|の}まないで / {飲|の}んで / {飲|の}む / {飲|の}みます', '～ないでください means “please do not”.']],
    ['V', ['{京都|きょうと}へ{行|い}った（　　）がありますか。', 'Have you ever been to Kyoto?', 'こと / もの / とき / ところ', '～たことがあります means you have done it before.']],
    ['A', ['{電車|でんしゃ}はバス（　　）{速|はや}いです。', 'The train is faster than the bus.', 'より / まで / だけ / しか', 'AはBより速い means A is faster than B.']],
    ['S', ['「{暑|あつ}いですね。{窓|まど}を{開|あ}け（　　）。」「ええ、お{願|ねが}いします。」', '“It is hot. Shall I open the window?” “Yes, please.”', 'ましょうか / ましたか / ませんでした / ています', '～ましょうか offers help. The answer お願いします accepts it.']],
    ['V', ['{寝|ね}る（　　）、{歯|は}を{磨|みが}きます。', 'I brush my teeth before I go to bed.', '{前|まえ}に / {後|あと}で / てから / ながら', 'The dictionary form + 前に means “before doing”. 後で needs the た form.']]],
  order: [
    ['{机|つくえ}の ＿＿ ＿＿ ★ ＿＿ あります。', 'There is a book on the desk.', '{本|ほん} / {上|うえ} / に / が', 'The order is 机の 上 に 本 が あります. ★ is 本.'],
    ['これは ＿＿ ＿＿ ★ ＿＿ です。', 'This is a watch I got from my mother.', 'もらった / {母|はは} / に / {時計|とけい}', 'The order is これは 母 に もらった 時計 です. ★ is もらった.'],
    ['{昨日|きのう}、 ＿＿ ＿＿ ★ ＿＿ {行|い}きました。', 'I went shopping with a friend yesterday.', '{買|か}い{物|もの} / {友|とも}だち / と / に', 'The order is 友だち と 買い物 に 行きました. ★ is 買い物.'],
    ['{私|わたし}は{肉|にく} ＿＿ ＿＿ ★ ＿＿ {好|す}きです。', 'I like fish more than meat.', 'の / より / {魚|さかな} / ほうが', 'The order is 肉 より 魚 の ほうが 好きです. ★ is の.']],
  text: {
    jp: ['{私|わたし}はベトナムのリンです。{去年|きょねん}の{四月|しがつ}（１）{日本|にほん}へ{来|き}ました。', '{今|いま}、{大阪|おおさか}の{工場|こうじょう}で（２）。{仕事|しごと}は{大変|たいへん}です（３）、{楽|たの}しいです。', '{休|やす}みの{日|ひ}は、{朝|あさ}、{部屋|へや}を{掃除|そうじ}します。（４）、{友|とも}だちと{公園|こうえん}へ{行|い}きます。{来年|らいねん}は{北海道|ほっかいどう}へ{行|い}きたいです。'],
    en: 'I am Linh from Vietnam. I came to Japan in April last year. Now I work at a factory in Osaka. The work is hard, but it is fun. On my days off, I clean my room in the morning. After that, I go to the park with friends. Next year I want to go to Hokkaido.',
    questions: [
      ['P', ['（１）', 'Blank 1', 'に / を / が / で', 'に marks a point in time: 四月に, in April.']],
      ['V', ['（２）', 'Blank 2', '{働|はたら}いています = I work / {働|はたら}きませんか = Won’t you work? / {働|はたら}いてください = Please work / {働|はたら}きませんでした = I did not work', '今 and a job need ～ています.']],
      ['S', ['（３）', 'Blank 3', 'が = but / から = because / と = when / も = also', 'Hard, but fun. が joins two opposite ideas.']],
      ['S', ['（４）', 'Blank 4', 'それから = after that / あまり = not very / まだ = still / だけ = only', 'それから says what comes next.']]] },
  short: [
    { jp: ['サラさんへ', '{今日|きょう}は{会議|かいぎ}が{長|なが}いですから、{八時|はちじ}に{帰|かえ}ります。{先|さき}に{晩|ばん}ご{飯|はん}を{食|た}べてください。{冷蔵庫|れいぞうこ}にカレーがあります。', '{牛乳|ぎゅうにゅう}がありませんから、{買|か}ってきてください。', 'メイ'],
      en: 'To Sara. The meeting is long today, so I will be home at eight. Please eat dinner first. There is curry in the refrigerator. There is no milk, so please go and buy some. Mei.',
      questions: [['サラさんは{何|なに}をしますか。', 'What will Sara do?', '{牛乳|ぎゅうにゅう}を{買|か}う = Buy milk / カレーを{作|つく}る = Make curry / {会議|かいぎ}に{出|で}る = Go to a meeting / {八時|はちじ}に{帰|かえ}る = Come home at eight', 'Mei writes 牛乳を買ってきてください. The curry is already made, and the meeting is Mei’s.']] },
    { jp: ['{私|わたし}の{家|いえ}の{前|まえ}に{公園|こうえん}があります。{公園|こうえん}の{隣|となり}は{病院|びょういん}です。{病院|びょういん}の{後|うし}ろに{学校|がっこう}があります。{私|わたし}は{毎日|まいにち}{公園|こうえん}の{中|なか}を{歩|ある}いて、{学校|がっこう}へ{行|い}きます。'],
      en: 'There is a park in front of my house. Next to the park is a hospital. Behind the hospital there is a school. Every day I walk through the park to school.',
      questions: [['{学校|がっこう}はどこにありますか。', 'Where is the school?', '{病院|びょういん}の{後|うし}ろ = Behind the hospital / {公園|こうえん}の{隣|となり} = Next to the park / {家|いえ}の{前|まえ} = In front of the house / {公園|こうえん}の{中|なか} = In the park', 'The text says 病院の後ろに学校があります.']] }],
  middle: {
    jp: ['{先週|せんしゅう}の{土曜日|どようび}、{会社|かいしゃ}の{人|ひと}たちと{海|うみ}へ{行|い}きました。{朝|あさ}{七時|しちじ}にバスで{出|で}て、{十時|じゅうじ}に{着|つ}きました。', '{天気|てんき}はよかったですが、{水|みず}はとても{冷|つめ}たかったです。ですから、{泳|およ}ぎませんでした。{海|うみ}の{近|ちか}くの{店|みせ}で{魚|さかな}の{料理|りょうり}を{食|た}べました。とてもおいしかったです。', '{帰|かえ}りのバスで、みんな{寝|ね}ました。{次|つぎ}は{夏|なつ}に{行|い}って、たくさん{泳|およ}ぎたいです。'],
    en: 'Last Saturday I went to the sea with people from work. We left by bus at seven in the morning and arrived at ten. The weather was good, but the water was very cold, so we did not swim. We ate fish dishes at a restaurant near the sea. They were very good. On the bus home, everyone slept. Next time I want to go in summer and swim a lot.',
    questions: [
      ['どうして{泳|およ}ぎませんでしたか。', 'Why did they not swim?', '{水|みず}が{冷|つめ}たかったから = The water was cold / {天気|てんき}が{悪|わる}かったから = The weather was bad / {時間|じかん}がなかったから = There was no time / {水|みず}がきれいじゃなかったから = The water was not clean', '水はとても冷たかったです comes just before ですから, “so”.'],
      ['{海|うみ}の{近|ちか}くで{何|なに}をしましたか。', 'What did they do near the sea?', '{魚|さかな}の{料理|りょうり}を{食|た}べた = Ate fish dishes / {魚|さかな}を{買|か}った = Bought fish / たくさん{泳|およ}いだ = Swam a lot / みんなで{寝|ね}た = Slept together', 'They ate at a restaurant near the sea. They slept on the bus.']] },
  notice: {
    jp: ['{市民|しみん}センター　{日本語|にほんご}クラス', 'Ａ　{月曜日|げつようび}・{水曜日|すいようび}　{午前|ごぜん}{十時|じゅうじ}～{十一時半|じゅういちじはん}　{一回|いっかい}{五百円|ごひゃくえん}', 'Ｂ　{火曜日|かようび}・{木曜日|もくようび}　{午後|ごご}{七時|しちじ}～{八時半|はちじはん}　{一回|いっかい}{五百円|ごひゃくえん}', 'Ｃ　{土曜日|どようび}　{午前|ごぜん}{十時|じゅうじ}～{十二時|じゅうにじ}　{一回|いっかい}{八百円|はっぴゃくえん}', 'Ｄ　{日曜日|にちようび}　{午後|ごご}{二時|にじ}～{四時|よじ}　お{金|かね}はいりません'],
    en: 'City center Japanese classes. A: Monday and Wednesday, 10:00 to 11:30 a.m., 500 yen each time. B: Tuesday and Thursday, 7:00 to 8:30 p.m., 500 yen each time. C: Saturday, 10 a.m. to noon, 800 yen each time. D: Sunday, 2 to 4 p.m., free.',
    questions: [['アンさんは{月曜日|げつようび}から{金曜日|きんようび}まで、{五時|ごじ}まで{働|はたら}きます。{日曜日|にちようび}は{友|とも}だちに{会|あ}います。{一回|いっかい}{六百円|ろっぴゃくえん}までのクラスがいいです。どのクラスに{行|い}きますか。', 'An works until five from Monday to Friday and meets friends on Sunday. An wants a class that costs up to 600 yen each time. Which class will An go to?', 'Ｂ / Ａ / Ｃ / Ｄ', 'A is during work, C costs 800 yen and D is on Sunday. B is after work and costs 500 yen.']] },
  task: [
    [['リンさん、{卵|たまご}と{牛乳|ぎゅうにゅう}を{買|か}ってきてください。', '{牛乳|ぎゅうにゅう}はまだありますよ。', 'そうですか。じゃ、{卵|たまご}だけお{願|ねが}いします。'], ['リンさんは{何|なに}を{買|か}いますか。', 'What will Linh buy?', '{卵|たまご} = Eggs / {牛乳|ぎゅうにゅう} = Milk / {卵|たまご}と{牛乳|ぎゅうにゅう} = Eggs and milk / {何|なに}も{買|か}わない = Nothing', 'There is still milk, so it is 卵だけ, only eggs.']],
    [['{会議|かいぎ}は{三時|さんじ}からですね。', 'いいえ、{三時半|さんじはん}からになりました。', 'わかりました。じゃ、{三時二十分|さんじにじゅっぷん}に{部屋|へや}へ{行|い}きます。'], ['{会議|かいぎ}は{何時|なんじ}に{始|はじ}まりますか。', 'What time does the meeting start?', '3:30 / 3:00 / 3:20 / 2:30', 'The start changed to 三時半. 3:20 is when the person goes to the room.']],
    [['マリアさん、この{紙|かみ}をコピーしてください。', 'はい。{机|つくえ}の{上|うえ}に{置|お}きますか。', 'いいえ、{田中|たなか}さんに{渡|わた}してください。'], ['マリアさんはコピーをどうしますか。', 'What will Maria do with the copies?', '{田中|たなか}さんに{渡|わた}す = Give them to Tanaka / {机|つくえ}の{上|うえ}に{置|お}く = Put them on the desk / {鞄|かばん}に{入|い}れる = Put them in a bag / {家|いえ}に{送|おく}る = Send them home', 'いいえ says no to the desk. Then you hear 田中さんに渡してください.']],
    [['{市役所|しやくしょ}へ{行|い}きたいです。{五番|ごばん}のバスですか。', '{五番|ごばん}は{病院|びょういん}へ{行|い}きます。{市役所|しやくしょ}は{八番|はちばん}ですよ。', 'ありがとうございます。'], ['この{人|ひと}は{何番|なんばん}のバスに{乗|の}りますか。', 'Which bus will this person take?', '8{番|ばん} / 5{番|ばん} / 3{番|ばん} / 10{番|ばん}', 'Number 5 goes to the hospital. Number 8 goes to the city hall.']],
    [['{明日|あした}の{旅行|りょこう}は{何|なに}がいりますか。', '{帽子|ぼうし}を{持|も}ってきてください。お{弁当|べんとう}は{会社|かいしゃ}が{買|か}います。', '{傘|かさ}はいりますか。', '{天気|てんき}がいいですから、いりません。'], ['{明日|あした}、{何|なに}を{持|も}って{行|い}きますか。', 'What will the person take tomorrow?', '{帽子|ぼうし} = A hat / {傘|かさ} = An umbrella / お{弁当|べんとう} = A packed lunch / {帽子|ぼうし}と{傘|かさ} = A hat and an umbrella', 'The company buys the lunch, and the umbrella is not needed.']],
    [['この{薬|くすり}は、{朝|あさ}と{夜|よる}、ご{飯|はん}の{後|あと}で{飲|の}んでください。', '{昼|ひる}は{飲|の}みませんか。', 'はい、{昼|ひる}は{飲|の}まないでください。'], ['{薬|くすり}をいつ{飲|の}みますか。', 'When does the person take the medicine?', '{朝|あさ}と{夜|よる}、ご{飯|はん}の{後|あと} = Morning and night, after meals / {朝|あさ}と{夜|よる}、ご{飯|はん}の{前|まえ} = Morning and night, before meals / {朝|あさ}と{昼|ひる}、ご{飯|はん}の{後|あと} = Morning and noon, after meals / {昼|ひる}と{夜|よる}、ご{飯|はん}の{前|まえ} = Noon and night, before meals', 'You hear 朝と夜 and ご飯の後で.']],
    [['{土曜日|どようび}、{駅|えき}で{会|あ}いますか。', '{駅|えき}は{人|ひと}が{多|おお}いですから、{映画館|えいがかん}の{前|まえ}はどうですか。', '{映画館|えいがかん}の{隣|となり}に{喫茶店|きっさてん}がありますね。そこで{会|あ}いましょう。', 'いいですね。'], ['{二人|ふたり}はどこで{会|あ}いますか。', 'Where will the two people meet?', '{喫茶店|きっさてん} = At the coffee shop / {駅|えき} = At the station / {映画館|えいがかん}の{前|まえ} = In front of the movie theater / {公園|こうえん} = At the park', 'The last idea is the coffee shop, and the answer is いいですね.']]],
  point: [
    [['{昨日|きのう}、{会社|かいしゃ}に{来|き}ませんでしたね。{病気|びょうき}でしたか。', 'いいえ、{子|こ}どもに{熱|ねつ}がありました。', 'そうですか。{大変|たいへん}でしたね。'], ['この{人|ひと}は、どうして{会社|かいしゃ}を{休|やす}みましたか。', 'Why was this person absent from work?', '{子|こ}どもに{熱|ねつ}があったから = The child had a fever / {自分|じぶん}が{病気|びょうき}だったから = The person was sick / {旅行|りょこう}に{行|い}ったから = The person went on a trip / {仕事|しごと}がなかったから = There was no work', 'いいえ says the person was not sick. It was the child.']],
    [['リンさんの{家族|かぞく}は{四人|よにん}ですか。', 'いいえ、{五人|ごにん}です。{両親|りょうしん}と{兄|あに}と{妹|いもうと}がいます。'], ['リンさんの{家族|かぞく}は{何人|なんにん}ですか。', 'How many people are in Linh’s family?', '5{人|にん} / 4{人|にん} / 3{人|にん} / 6{人|にん}', 'You hear 五人: two parents, a brother, a sister and Linh.']],
    [['{京都|きょうと}はどうでしたか。', 'お{寺|てら}もきれいでしたが、{食|た}べ{物|もの}がいちばんよかったです。', '{買|か}い{物|もの}もしましたか。', 'いいえ、{時間|じかん}がありませんでした。'], ['{京都|きょうと}で{何|なに}がいちばんよかったですか。', 'What was best in Kyoto?', '{食|た}べ{物|もの} = The food / お{寺|てら} = The temples / {買|か}い{物|もの} = Shopping / ホテル = The hotel', 'いちばんよかった comes after 食べ物が.']],
    [['{朝|あさ}は{雨|あめ}でしたね。', 'ええ。でも、{今|いま}は{晴|は}れていますよ。', '{夜|よる}は{雪|ゆき}になりますから、{早|はや}く{帰|かえ}りましょう。'], ['{今|いま}の{天気|てんき}はどうですか。', 'What is the weather like now?', '{晴|は}れ = Sunny / {雨|あめ} = Rain / {雪|ゆき} = Snow / {曇|くも}り = Cloudy', 'Rain was in the morning and snow is tonight. 今は晴れています.']],
    [['{田中|たなか}さんの{誕生日|たんじょうび}は{七月|しちがつ}ですか。', 'いいえ、{九月|くがつ}ふつかです。', 'そうですか。{私|わたし}は{九月|くがつ}はつかです。'], ['{田中|たなか}さんの{誕生日|たんじょうび}はいつですか。', 'When is Tanaka’s birthday?', '9{月|がつ}{2日|ふつか} = September 2 / 9{月|がつ}{20日|はつか} = September 20 / 7{月|がつ}{2日|ふつか} = July 2 / 7{月|がつ}{20日|はつか} = July 20', 'ふつか is the 2nd and はつか is the 20th. The 20th is the other person’s birthday.']],
    [['{日本語|にほんご}が{上手|じょうず}ですね。{学校|がっこう}で{習|なら}いましたか。', 'いいえ。{毎晩|まいばん}、{日本|にほん}のテレビを{見|み}ています。', '{本|ほん}も{読|よ}みますか。', '{漢字|かんじ}が{難|むずか}しいですから、{読|よ}みません。'], ['この{人|ひと}はどうやって{日本語|にほんご}を{勉強|べんきょう}していますか。', 'How does this person study Japanese?', 'テレビを{見|み}る = Watching TV / {学校|がっこう}へ{行|い}く = Going to school / {本|ほん}を{読|よ}む = Reading books / {友|とも}だちと{話|はな}す = Talking with friends', 'The person says no to school and to books.']]],
  say: [
    ['{朝|あさ}、{会社|かいしゃ}の{人|ひと}に{会|あ}いました。{何|なん}と{言|い}いますか。', 'You meet a coworker in the morning. What do you say?', 'おはようございます。 = Good morning. / おやすみなさい。 = Good night. / ごちそうさまでした。 = Thank you for the meal.', 'おはようございます is the morning greeting.'],
    ['{友|とも}だちの{本|ほん}を{借|か}りたいです。{何|なん}と{言|い}いますか。', 'You want to borrow a friend’s book. What do you say?', 'この{本|ほん}、{貸|か}してください。 = Please lend me this book. / この{本|ほん}、{借|か}りてください。 = Please borrow this book. / この{本|ほん}、{返|かえ}してください。 = Please give this book back.', 'The friend lends, so you ask 貸してください.'],
    ['この{服|ふく}は{小|ちい}さいです。{店|みせ}の{人|ひと}に{何|なん}と{言|い}いますか。', 'These clothes are too small. What do you say to the shop staff?', 'もっと{大|おお}きいのはありますか。 = Do you have a bigger one? / もっと{小|ちい}さいのはありますか。 = Do you have a smaller one? / これは{誰|だれ}のですか。 = Whose is this?', 'It is small, so you ask for もっと大きいの.'],
    ['{仕事|しごと}が{終|お}わりました。{先|さき}に{帰|かえ}ります。{何|なん}と{言|い}いますか。', 'You finished work and leave before the others. What do you say?', 'お{先|さき}に{失礼|しつれい}します。 = Excuse me for leaving first. / いらっしゃいませ。 = Welcome to our shop. / いただきます。 = Said before eating.', 'お先に失礼します is said to people who are still working.'],
    ['{電車|でんしゃ}の{中|なか}です。おばあさんが{立|た}っています。{何|なん}と{言|い}いますか。', 'You are on a train and an old woman is standing. What do you say?', 'どうぞ、{座|すわ}ってください。 = Please sit down. / ここに{座|すわ}ってもいいですか。 = May I sit here? / どうも、{座|すわ}りました。 = Thanks, I sat down.', 'どうぞ offers your seat.']],
  reply: [
    ['お{名前|なまえ}は{何|なん}ですか。', 'What is your name?', 'リンです。 = I am Linh. / ベトナムです。 = It is Vietnam. / {学生|がくせい}です。 = I am a student.', 'The question asks your name.'],
    ['コーヒー、いかがですか。', 'Would you like some coffee?', 'はい、いただきます。 = Yes, thank you. / はい、どういたしまして。 = Yes, you are welcome. / はい、いってきます。 = Yes, I am leaving now.', 'いただきます accepts food or drink politely.'],
    ['いつ{日本|にほん}へ{来|き}ましたか。', 'When did you come to Japan?', '{去年|きょねん}{来|き}ました。 = I came last year. / {飛行機|ひこうき}で{来|き}ました。 = I came by plane. / {友|とも}だちと{来|き}ました。 = I came with a friend.', 'いつ asks when.'],
    ['{一緒|いっしょ}に{昼|ひる}ご{飯|はん}を{食|た}べませんか。', 'Would you like to have lunch together?', 'ええ、{食|た}べましょう。 = Yes, let’s. / ええ、{食|た}べません。 = Yes, I do not eat. / ええ、{食|た}べてください。 = Yes, please eat.', '～ませんか invites, and ～ましょう accepts.'],
    ['{手伝|てつだ}いましょうか。', 'Shall I help you?', 'ありがとうございます。お{願|ねが}いします。 = Thank you. Yes, please. / はい、{手伝|てつだ}いました。 = Yes, I helped. / いいえ、{手伝|てつだ}いませんでした。 = No, I did not help.', 'お願いします accepts the offer.'],
    ['ここに{座|すわ}ってもいいですか。', 'May I sit here?', 'ええ、どうぞ。 = Yes, please. / ええ、{座|すわ}りました。 = Yes, I sat down. / いいえ、{椅子|いす}です。 = No, it is a chair.', 'どうぞ gives permission.']],
}

const two: Paper = {
  kanji: [
    ['{子|こ}どもが[外]で{遊|あそ}んでいます。', 'Children are playing outside.', 'そと / なか / よこ / まえ', '外 is read そと, outside.'],
    ['[午後]{三時|さんじ}に{来|き}てください。', 'Please come at three in the afternoon.', 'ごご / こご / ごうご / ごぜん', '午後 is ごご, afternoon. 午前 is ごぜん, morning.'],
    ['この{道|みち}は{車|くるま}が[少ない]です。', 'There are few cars on this road.', 'すくない / すこない / すかない / すけない', '少ない is すくない, few. 少し is すこし, a little.'],
    ['{土曜日|どようび}は{仕事|しごと}を[休みます]。', 'I take Saturday off work.', 'やすみます / よみます / すみます / のみます', '休みます is read やすみます, to rest or be absent.'],
    ['[社長]は{今|いま}、{会議室|かいぎしつ}にいます。', 'The company president is in the meeting room now.', 'しゃちょう / しゃちょ / かいちょう / しゃじょう', '社長 is しゃちょう. The last sound is long.'],
    ['この[花]はきれいですね。', 'This flower is beautiful.', 'はな / そら / やま / いろ', '花 is read はな, flower.'],
    ['[四月]に{日本|にほん}へ{来|き}ました。', 'I came to Japan in April.', 'しがつ / よんがつ / よがつ / しげつ', 'April is しがつ. 四 is not read よん here.']],
  spelling: [
    ['{次|つぎ}の{角|かど}を[ひだり]に{曲|ま}がってください。', 'Please turn left at the next corner.', '左 / 右 / 石 / 友', '左 is ひだり, left. 右 is みぎ, right.'],
    ['[あめ]ですから、バスで{帰|かえ}ります。', 'It is raining, so I will go home by bus.', '雨 / 両 / 電 / 西', '雨 is あめ, rain.'],
    ['{毎晩|まいばん}、{母|はは}と[はなします]。', 'I talk with my mother every night.', '話します / 語します / 読します / 聞します', '話します is はなします, to talk.'],
    ['{田中|たなか}さんに[でんわ]をかけます。', 'I will call Tanaka.', '電話 / 電語 / 天話 / 雨話', '電話 is でんわ, telephone.'],
    ['あの[みせ]でパンを{買|か}います。', 'I buy bread at that shop.', '店 / 広 / 国 / 駅', '店 is みせ, shop. 駅 is えき, station.']],
  context: [
    ['ここで{靴|くつ}を（　　）ください。', 'Please take off your shoes here.', 'ぬいで = take off / きて = wear / かぶって = wear on the head / かいて = write', 'You take off shoes with 脱ぎます. To put them on is はきます.'],
    ['{銀行|ぎんこう}の{角|かど}を{右|みぎ}に（　　）ください。', 'Please turn right at the corner of the bank.', 'まがって = turn / すわって = sit / のって = ride / あけて = open', '角を曲がります means “turn the corner”.'],
    ['この{箱|はこ}は{重|おも}いですから、{一人|ひとり}で（　　）ことができません。', 'This box is heavy, so I cannot hold it alone.', 'もつ = hold / のむ = drink / きく = listen / よむ = read', '持つ means to hold or carry.'],
    ['{会社|かいしゃ}に{車|くるま}が{三|さん}（　　）あります。', 'The company has three cars.', '{台|だい} = machines / {枚|まい} = flat things / {冊|さつ} = books / {本|ぼん} = long things', 'Cars and machines are counted with 台.'],
    ['{冬|ふゆ}は{寒|さむ}いですが、{夏|なつ}は（　　）です。', 'Winter is cold, but summer is hot.', 'あつい = hot / つめたい = cold to touch / からい = spicy / おもい = heavy', '寒い and 暑い are opposites for weather.'],
    ['{本|ほん}を{借|か}りに（　　）へ{行|い}きます。', 'I go to the library to borrow books.', 'としょかん = library / ぎんこう = bank / こうばん = police box / えいがかん = movie theater', 'You borrow books at a 図書館.']],
  same: [
    ['{田中|たなか}さんは{私|わたし}にペンをくれました。', 'Tanaka gave me a pen.', '{私|わたし}は{田中|たなか}さんにペンをもらいました。 = I got a pen from Tanaka. / {私|わたし}は{田中|たなか}さんにペンをあげました。 = I gave Tanaka a pen. / {私|わたし}は{田中|たなか}さんにペンを{貸|か}しました。 = I lent Tanaka a pen. / {私|わたし}は{田中|たなか}さんにペンを{返|かえ}しました。 = I returned a pen to Tanaka.', 'くれました and もらいました tell the same event from two sides.'],
    ['{昨日|きのう}は{暇|ひま}でした。', 'I was free yesterday.', '{昨日|きのう}は{忙|いそが}しくなかったです。 = I was not busy. / {昨日|きのう}は{楽|たの}しくなかったです。 = It was not fun. / {昨日|きのう}は{寒|さむ}くなかったです。 = It was not cold. / {昨日|きのう}は{眠|ねむ}くなかったです。 = I was not sleepy.', '暇 (free) is the opposite of 忙しい (busy).'],
    ['{妹|いもうと}は{今|いま}、{出|で}かけています。', 'My younger sister is out now.', '{妹|いもうと}は{今|いま}、{家|いえ}にいません。 = She is not at home. / {妹|いもうと}は{今|いま}、{寝|ね}ています。 = She is sleeping. / {妹|いもうと}は{今|いま}、{部屋|へや}にいます。 = She is in the room. / {妹|いもうと}は{今|いま}、{料理|りょうり}をしています。 = She is cooking.', '出かけています means she went out and is not back yet.']],
  grammar: [
    ['P', ['{机|つくえ}の{上|うえ}に{本|ほん}（　　）{辞書|じしょ}などがあります。', 'There are books, dictionaries and other things on the desk.', 'や / を / へ / で', 'や … など gives some examples from a longer list.']],
    ['P', ['{仕事|しごと}は{九時|くじ}（　　）{五時|ごじ}までです。', 'Work is from nine to five.', 'から / より / だけ / へ', '～から～まで means “from … to …”.']],
    ['P', ['{私|わたし}は{音楽|おんがく}（　　）{好|す}きです。', 'I like music.', 'が / を / に / で', '好きです takes が, not を.']],
    ['S', ['「{誰|だれ}か{来|き}ましたか。」「いいえ、（　　）{来|き}ませんでした。」', '“Did someone come?” “No, nobody came.”', '{誰|だれ}も / {誰|だれ}が / {誰|だれ}か / {誰|だれ}を', '誰も + ～ません means “nobody”.']],
    ['V', ['{日本|にほん}で{車|くるま}の{仕事|しごと}を（　　）たいです。', 'I want to do car work in Japan.', 'し / する / して / した', 'Take ます off and add たいです: します → したいです.']],
    ['A', ['この{町|まち}は（　　）、きれいです。', 'This town is quiet and beautiful.', '{静|しず}かで / {静|しず}かに / {静|しず}かな / {静|しず}かくて', 'A な adjective joins with で. ～くて is for い adjectives.']],
    ['V', ['{毎朝|まいあさ}、{顔|かお}を{洗|あら}って（　　）、{朝|あさ}ご{飯|はん}を{食|た}べます。', 'Every morning I wash my face and then eat breakfast.', 'から / まで / より / まえに', '～てから means “after doing”.']],
    ['A', ['{薬|くすり}を{飲|の}みましたから、{元気|げんき}（　　）なりました。', 'I took medicine, so I got better.', 'に / で / く / が', 'A な adjective + になります shows a change.']],
    ['S', ['{子|こ}ども（　　）とき、{小|ちい}さい{町|まち}に{住|す}んでいました。', 'When I was a child, I lived in a small town.', 'の / な / に / を', 'A noun joins とき with の: 子どものとき.']]],
  order: [
    ['{私|わたし}は ＿＿ ＿＿ ★ ＿＿ あります。', 'I have driven a car in Japan.', '{運転|うんてん}した / {日本|にほん}で / {車|くるま}を / ことが', 'The order is 日本で 車を 運転した ことが あります. ★ is 運転した.'],
    ['これは ＿＿ ＿＿ ★ ＿＿ です。', 'This is a photo I took in Kyoto yesterday.', '{撮|と}った / {昨日|きのう} / {京都|きょうと}で / {写真|しゃしん}', 'The order is 昨日 京都で 撮った 写真 です. ★ is 撮った.'],
    ['ご{飯|はん} ＿＿ ＿＿ ★ ＿＿ を{飲|の}みます。', 'I take medicine after eating a meal.', 'から / を / {食|た}べて / {薬|くすり}', 'The order is ご飯 を 食べて から 薬 を飲みます. ★ is から.'],
    ['すみません、{窓|まど} ＿＿ ＿＿ ★ ＿＿ か。', 'Excuse me, may I open the window?', 'も / を / {開|あ}けて / いいです', 'The order is 窓 を 開けて も いいです か. ★ is も.']],
  text: {
    jp: ['{私|わたし}の{町|まち}に{小|ちい}さいパン{屋|や}があります。{駅|えき}（１）{近|ちか}くです。', '{朝|あさ}{六時|ろくじ}に{開|あ}きます。{私|わたし}は{会社|かいしゃ}へ{行|い}く（２）、パンを{買|か}います。{店|みせ}の{人|ひと}は（３）、{親切|しんせつ}です。', 'パンは{安|やす}くないです。（４）、とてもおいしいです。{明日|あした}も{買|か}いに{行|い}きます。'],
    en: 'There is a small bakery in my town. It is near the station. It opens at six in the morning. I buy bread before I go to work. The shop person is cheerful and kind. The bread is not cheap. But it is very good. I will go and buy some tomorrow too.',
    questions: [
      ['P', ['（１）', 'Blank 1', 'の / を / が / へ', 'の joins two nouns: 駅の近く, near the station.']],
      ['V', ['（２）', 'Blank 2', '{前|まえ}に = before / {後|あと}で = after / てから = after doing / ながら = while', '行く is the dictionary form, so it takes 前に. 後で needs 行った.']],
      ['A', ['（３）', 'Blank 3', '{元気|げんき}で / {元気|げんき}に / {元気|げんき}な / {元気|げんき}くて', 'A な adjective joins the next one with で.']],
      ['S', ['（４）', 'Blank 4', 'でも = but / だから = so / それから = after that / たぶん = maybe', 'Not cheap, but very good. でも shows the opposite idea.']]] },
  short: [
    { jp: ['{山本|やまもと}さん', '{明日|あした}の{映画|えいが}は{六時|ろくじ}に{始|はじ}まります。{五時半|ごじはん}に{映画館|えいがかん}の{前|まえ}で{会|あ}いましょう。{切符|きっぷ}はもう{買|か}いました。{晩|ばん}ご{飯|はん}は{映画|えいが}の{後|あと}で{食|た}べませんか。', 'リン'],
      en: 'Yamamoto, tomorrow’s movie starts at six. Let’s meet in front of the theater at five thirty. I already bought the tickets. Shall we eat dinner after the movie? Linh.',
      questions: [['{明日|あした}、{二人|ふたり}は{映画|えいが}の{前|まえ}に{何|なに}をしますか。', 'What will the two do before the movie tomorrow?', '{映画館|えいがかん}の{前|まえ}で{会|あ}う = Meet in front of the theater / {切符|きっぷ}を{買|か}う = Buy tickets / {晩|ばん}ご{飯|はん}を{食|た}べる = Eat dinner / {電話|でんわ}をかける = Make a call', 'The tickets are already bought, and dinner is after the movie.']] },
    { jp: ['{私|わたし}は{先月|せんげつ}まで、{朝|あさ}ご{飯|はん}を{食|た}べませんでした。{朝|あさ}はいつも{眠|ねむ}くて、{時間|じかん}がありませんでした。', '{今月|こんげつ}から、{夜|よる}{十時|じゅうじ}に{寝|ね}ています。{朝|あさ}{早|はや}く{起|お}きて、ご{飯|はん}を{食|た}べます。{今|いま}は{毎日|まいにち}{元気|げんき}です。'],
      en: 'Until last month I did not eat breakfast. I was always sleepy in the morning and had no time. From this month I go to bed at ten. I get up early and eat. Now I feel well every day.',
      questions: [['この{人|ひと}は{今|いま}、どうですか。', 'How is this person now?', '{朝|あさ}ご{飯|はん}を{食|た}べている = Eats breakfast / {朝|あさ}、{時間|じかん}がない = Has no time in the morning / {夜|よる}{遅|おそ}く{寝|ね}ている = Goes to bed late / いつも{眠|ねむ}い = Is always sleepy', 'The change starts at 今月から. The other answers are about last month.']] }],
  middle: {
    jp: ['{日曜日|にちようび}、{初|はじ}めてお{祭|まつ}りに{行|い}きました。{友|とも}だちのアンさんと{駅|えき}で{会|あ}って、{一緒|いっしょ}に{歩|ある}いて{行|い}きました。', '{人|ひと}がとても{多|おお}かったです。{食|た}べたり、{写真|しゃしん}を{撮|と}ったりしました。{八時|はちじ}ごろ、アンさんがいなくなりました。{電話|でんわ}をかけましたが、アンさんは{出|で}ませんでした。', '{私|わたし}は{駅|えき}へ{行|い}きました。アンさんは{駅|えき}の{前|まえ}で{待|ま}っていました。アンさんは「すみません。{電話|でんわ}を{家|いえ}に{忘|わす}れました」と{言|い}いました。'],
    en: 'On Sunday I went to a festival for the first time. I met my friend An at the station and we walked there together. There were a lot of people. We ate, took photos and so on. At about eight, An was gone. I called, but An did not answer. I went to the station. An was waiting in front of it. An said, “Sorry. I left my phone at home.”',
    questions: [
      ['アンさんは、どうして{電話|でんわ}に{出|で}ませんでしたか。', 'Why did An not answer the phone?', '{電話|でんわ}が{家|いえ}にあったから = The phone was at home / {写真|しゃしん}を{撮|と}っていたから = An was taking photos / {駅|えき}がうるさかったから = The station was noisy / {電話|でんわ}を{買|か}わなかったから = An did not buy a phone', 'An said 電話を家に忘れました.'],
      ['{八時|はちじ}の{後|あと}、{二人|ふたり}はどこで{会|あ}いましたか。', 'Where did the two meet after eight?', '{駅|えき}の{前|まえ} = In front of the station / お{祭|まつ}りの{店|みせ} = At a festival stall / アンさんの{家|いえ} = At An’s home / {公園|こうえん} = At the park', 'The text says 駅の前で待っていました.']] },
  notice: {
    jp: ['みどり{公園|こうえん}へ{行|い}くバス', '１{番|ばん}　{駅|えき}　9:00　→　{公園|こうえん}　9:30　{三百円|さんびゃくえん}', '２{番|ばん}　{駅|えき}　9:40　→　{公園|こうえん}　9:55　{六百円|ろっぴゃくえん}', '３{番|ばん}　{駅|えき}　10:00　→　{公園|こうえん}　10:30　{三百円|さんびゃくえん}', '４{番|ばん}　{駅|えき}　10:20　→　{公園|こうえん}　10:35　{六百円|ろっぴゃくえん}', '{月曜日|げつようび}は、１{番|ばん}と２{番|ばん}のバスはありません。'],
    en: 'Buses to Midori Park. No. 1: station 9:00, park 9:30, 300 yen. No. 2: station 9:40, park 9:55, 600 yen. No. 3: station 10:00, park 10:30, 300 yen. No. 4: station 10:20, park 10:35, 600 yen. On Mondays there are no buses 1 and 2.',
    questions: [['{今日|きょう}は{月曜日|げつようび}です。{十時四十分|じゅうじよんじゅっぷん}までに{公園|こうえん}に{着|つ}きたいです。{安|やす}いバスがいいです。どのバスに{乗|の}りますか。', 'Today is Monday. You want to arrive at the park by 10:40, on a cheap bus. Which bus will you take?', '３{番|ばん} / １{番|ばん} / ２{番|ばん} / ４{番|ばん}', 'Buses 1 and 2 do not run on Monday. Bus 3 costs 300 yen and bus 4 costs 600 yen.']] },
  task: [
    [['この{荷物|にもつ}は{玄関|げんかん}に{置|お}きますか。', 'いいえ、{玄関|げんかん}は{狭|せま}いですから、{台所|だいどころ}にお{願|ねが}いします。', '{重|おも}い{箱|はこ}もですか。', 'はい、{全部|ぜんぶ}お{願|ねが}いします。'], ['{荷物|にもつ}をどこに{置|お}きますか。', 'Where will the person put the packages?', '{台所|だいどころ} = In the kitchen / {玄関|げんかん} = At the entrance / {庭|にわ} = In the garden / {二階|にかい} = Upstairs', 'The entrance is small, so everything goes to the kitchen.']],
    [['{店|みせ}の{電話番号|でんわばんごう}は、{二|に}、{八|はち}、{五|ご}、{一|いち}ですか。', 'いいえ、{二|に}、{八|はち}、{一|いち}、{五|ご}です。', 'わかりました。かけます。'], ['この{人|ひと}は{何番|なんばん}に{電話|でんわ}しますか。', 'What number will this person call?', '2815 / 2851 / 8215 / 2185', 'The second speaker corrects it to 二、八、一、五.']],
    [['{掃除|そうじ}を{始|はじ}めましょう。{床|ゆか}を{洗|あら}いますか。', 'その{前|まえ}に、{窓|まど}を{開|あ}けてください。', 'はい。ごみは{後|あと}で{出|だ}しますね。'], ['はじめに{何|なに}をしますか。', 'What does the person do first?', '{窓|まど}を{開|あ}ける = Open the window / {床|ゆか}を{洗|あら}う = Wash the floor / ごみを{出|だ}す = Take out the garbage / {机|つくえ}を{洗|あら}う = Wash the desk', 'その前に means “before that”, so the window is first.']],
    [['レストランは{六人|ろくにん}で{予約|よやく}しますか。', '{山田|やまだ}さんは{来|き}ませんから、{五人|ごにん}です。', 'あ、{山田|やまだ}さんも{来|き}ますよ。', 'そうですか。じゃ、{六人|ろくにん}でお{願|ねが}いします。'], ['{何人|なんにん}で{予約|よやく}しますか。', 'For how many people is the reservation?', '6{人|にん} / 5{人|にん} / 7{人|にん} / 4{人|にん}', 'Yamada is coming after all, so it goes back to six.']],
    [['マリアさん、{今日|きょう}{病院|びょういん}へ{行|い}きますか。', '{今日|きょう}は{病院|びょういん}が{休|やす}みです。', 'じゃ、{明日|あした}の{朝|あさ}ですか。', '{朝|あさ}は{仕事|しごと}がありますから、{午後|ごご}{行|い}きます。'], ['マリアさんはいつ{病院|びょういん}へ{行|い}きますか。', 'When will Maria go to the hospital?', '{明日|あした}の{午後|ごご} = Tomorrow afternoon / {明日|あした}の{朝|あさ} = Tomorrow morning / {今日|きょう}の{午後|ごご} = This afternoon / {今日|きょう}の{夜|よる} = Tonight', 'The hospital is closed today, and Maria works tomorrow morning.']],
    [['カレーとサラダをください。', 'すみません。{今日|きょう}はサラダがありません。スープはありますよ。', 'じゃ、カレーとスープをお{願|ねが}いします。'], ['お{客|きゃく}さんは{何|なに}を{食|た}べますか。', 'What will the customer eat?', 'カレーとスープ = Curry and soup / カレーとサラダ = Curry and salad / スープとサラダ = Soup and salad / カレーだけ = Only curry', 'There is no salad today, so the customer changes to soup.']],
    [['{公園|こうえん}までバスで{行|い}きますか。', 'バスは{少|すく}ないですから、{電車|でんしゃ}で{行|い}きましょう。', '{駅|えき}から{遠|とお}いですか。', 'いいえ、すぐ{近|ちか}くですよ。'], ['{二人|ふたり}はどうやって{公園|こうえん}へ{行|い}きますか。', 'How will the two go to the park?', '{電車|でんしゃ} = By train / バス = By bus / {自転車|じてんしゃ} = By bicycle / {車|くるま} = By car', 'There are few buses, so they choose the train.']]],
  point: [
    [['{新|あたら}しいアパートに{行|い}きますか。{今|いま}の{部屋|へや}は{狭|せま}いですか。', 'いいえ、{広|ひろ}いです。でも、{会社|かいしゃ}から{遠|とお}いです。', 'そうですか。'], ['この{人|ひと}は、どうして{新|あたら}しいアパートに{行|い}きますか。', 'Why is this person moving to a new apartment?', '{会社|かいしゃ}から{遠|とお}いから = It is far from work / {部屋|へや}が{狭|せま}いから = The room is small / {部屋|へや}が{高|たか}いから = The room is expensive / {部屋|へや}が{古|ふる}いから = The room is old', 'The room is big. The problem is 会社から遠い.']],
    [['{山田|やまだ}さんは、あの{帽子|ぼうし}の{人|ひと}ですか。', 'いいえ、{帽子|ぼうし}の{人|ひと}は{田中|たなか}さんです。{山田|やまだ}さんは{眼鏡|めがね}をかけています。', 'ああ、あの{座|すわ}っている{人|ひと}ですね。', 'はい、そうです。'], ['{山田|やまだ}さんはどの{人|ひと}ですか。', 'Which person is Yamada?', '{眼鏡|めがね}をかけて、{座|すわ}っている{人|ひと} = Sitting, with glasses / {眼鏡|めがね}をかけて、{立|た}っている{人|ひと} = Standing, with glasses / {帽子|ぼうし}をかぶって、{座|すわ}っている{人|ひと} = Sitting, with a hat / {帽子|ぼうし}をかぶって、{立|た}っている{人|ひと} = Standing, with a hat', 'Yamada has glasses and is sitting. The person with the hat is Tanaka.']],
    [['{昨日|きのう}の{夜|よる}、サッカーを{見|み}ましたか。', 'いいえ。{見|み}たかったですが、{仕事|しごと}で{疲|つか}れましたから、{早|はや}く{寝|ね}ました。'], ['この{人|ひと}は{昨日|きのう}の{夜|よる}、{何|なに}をしましたか。', 'What did this person do last night?', '{早|はや}く{寝|ね}た = Went to bed early / サッカーを{見|み}た = Watched soccer / サッカーをした = Played soccer / {友|とも}だちに{会|あ}った = Met a friend', '見たかったですが means the person wanted to, but did not.']],
    [['このりんごは{一|ひと}つ{百五十円|ひゃくごじゅうえん}ですか。', 'はい。でも、{三|みっ}つで{四百円|よんひゃくえん}ですよ。', 'じゃ、{三|みっ}つください。'], ['この{人|ひと}はいくら{払|はら}いますか。', 'How much will this person pay?', '400{円|えん} / 150{円|えん} / 450{円|えん} / 300{円|えん}', 'Three apples together cost 四百円.']],
    [['リンさんは、{日本|にほん}に{来|き}て{一年|いちねん}ですか。', 'いいえ、もう{二年|にねん}です。{来年|らいねん}、{国|くに}へ{帰|かえ}ります。'], ['リンさんはどのくらい{日本|にほん}にいますか。', 'How long has Linh been in Japan?', '2{年|ねん} / 1{年|ねん} / 3{年|ねん} / 4{年|ねん}', 'You hear もう二年です, already two years.']],
    [['{新|あたら}しい{会社|かいしゃ}はどうですか。', '{仕事|しごと}は{難|むずか}しいですが、みんな{親切|しんせつ}です。', '{家|いえ}から{近|ちか}いですか。', 'いいえ、バスで{一時間|いちじかん}です。'], ['{新|あたら}しい{会社|かいしゃ}は、{何|なに}がいいですか。', 'What is good about the new company?', '{人|ひと}が{親切|しんせつ}です。 = The people are kind. / {仕事|しごと}がやさしいです。 = The work is easy. / {家|いえ}から{近|ちか}いです。 = It is close to home. / {休|やす}みが{多|おお}いです。 = There are many days off.', 'The work is difficult and the company is an hour away. みんな親切です is the good point.']]],
  say: [
    ['{前|まえ}に{人|ひと}がいます。{電車|でんしゃ}を{降|お}りたいです。{何|なん}と{言|い}いますか。', 'People are in front of you and you want to get off the train. What do you say?', 'すみません、{降|お}ります。 = Excuse me, I am getting off. / どうぞ、{乗|の}ってください。 = Please get on. / ここに{座|すわ}ってください。 = Please sit here.', 'すみません、降ります asks people to let you through.'],
    ['{今|いま}の{時間|じかん}を{知|し}りたいです。{何|なん}と{言|い}いますか。', 'You want to know the time now. What do you say?', 'すみません、{今|いま}{何時|なんじ}ですか。 = Excuse me, what time is it now? / すみません、{今日|きょう}は{何曜日|なんようび}ですか。 = Excuse me, what day is it today? / すみません、{時間|じかん}がありますか。 = Excuse me, do you have time?', '何時ですか asks the time. 時間がありますか asks if someone is free.'],
    ['{友|とも}だちが{病気|びょうき}です。{何|なん}と{言|い}いますか。', 'Your friend is sick. What do you say?', 'お{大事|だいじ}に。 = Take care. / おめでとうございます。 = Congratulations. / ごちそうさまでした。 = Thank you for the meal.', 'お大事に is said to a person who is sick.'],
    ['{仕事|しごと}に{遅|おく}れました。{何|なん}と{言|い}いますか。', 'You are late for work. What do you say?', '{遅|おく}れて、すみません。 = I am sorry I am late. / {遅|おく}れないでください。 = Please do not be late. / お{先|さき}に{失礼|しつれい}します。 = Excuse me for leaving first.', '遅れて、すみません says sorry for being late.'],
    ['トイレに{行|い}きたいですが、{場所|ばしょ}がわかりません。{何|なん}と{言|い}いますか。', 'You want to go to the toilet but do not know where it is. What do you say?', 'すみません、トイレはどこですか。 = Excuse me, where is the toilet? / すみません、トイレはいくらですか。 = Excuse me, how much is the toilet? / すみません、トイレに{行|い}きましたか。 = Excuse me, did you go to the toilet?', 'どこ asks for a place.']],
  reply: [
    ['{行|い}ってきます。', 'I am leaving now.', 'いってらっしゃい。 = See you later. / おかえりなさい。 = Welcome back. / いらっしゃいませ。 = Welcome to our shop.', 'いってらっしゃい is said to a person who is leaving.'],
    ['{週末|しゅうまつ}、{何|なに}をしましたか。', 'What did you do on the weekend?', '{家|いえ}で{休|やす}みました。 = I rested at home. / {土曜日|どようび}です。 = It is Saturday. / {海|うみ}へ{行|い}きたいです。 = I want to go to the sea.', 'しましたか asks about the past, so the answer ends in ました.'],
    ['この{傘|かさ}は{誰|だれ}のですか。', 'Whose umbrella is this?', '{私|わたし}のです。 = It is mine. / {私|わたし}です。 = It is me. / {傘|かさ}です。 = It is an umbrella.', '誰の asks who owns it: 私の.'],
    ['{日本|にほん}の{食|た}べ{物|もの}はどうですか。', 'How do you like Japanese food?', 'とてもおいしいです。 = It is very good. / はい、{食|た}べ{物|もの}です。 = Yes, it is food. / レストランです。 = It is a restaurant.', 'どうですか asks what you think.'],
    ['{窓|まど}を{閉|し}めてください。', 'Please close the window.', 'はい、わかりました。 = All right. / はい、{閉|し}めてください。 = Yes, please close it. / いいえ、{窓|まど}です。 = No, it is a window.', 'わかりました accepts a request.'],
    ['お{子|こ}さんは{何歳|なんさい}ですか。', 'How old is your child?', '{五歳|ごさい}です。 = Five years old. / {二人|ふたり}です。 = Two people. / {五月|ごがつ}です。 = It is May.', '何歳 asks the age.']],
}

export const PAPERS: Paper[] = [one, two]
