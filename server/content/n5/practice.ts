import type { Q } from './grammar.ts'

export interface Passage { id: string; title: string; summary: string; jp: string[]; en: string; questions: Q[] }
export interface Heard { audio: string[]; q: Q }
export interface Dialogue { id: string; title: string; summary: string; tip: string; lines: [who: string, jp: string, en: string][] }

export const N5_READING: Passage[] = [
  { id: 'my-day', title: 'My day', summary: 'A short diary',
    jp: ['{私|わたし}は{毎朝|まいあさ}{六時|ろくじ}に{起|お}きます。{朝|あさ}ご{飯|はん}を{食|た}べてから、バスで{会社|かいしゃ}へ{行|い}きます。', '{仕事|しごと}は{八時|はちじ}から{五時|ごじ}までです。{昼|ひる}は{食堂|しょくどう}で{友|とも}だちと{食|た}べます。', '{夜|よる}は{一時間|いちじかん}{日本語|にほんご}を{勉強|べんきょう}します。{十一時|じゅういちじ}に{寝|ね}ます。'],
    en: 'I get up at six every morning. After eating breakfast, I go to the company by bus. Work is from eight to five. At noon I eat in the cafeteria with a friend. At night I study Japanese for one hour. I go to bed at eleven.',
    questions: [
      ['この{人|ひと}は{何|なに}で{会社|かいしゃ}へ{行|い}きますか。', 'How does this person go to work?', 'バス = By bus / {電車|でんしゃ} = By train / {車|くるま} = By car / {歩|ある}いて = On foot', 'The text says バスで会社へ行きます.'],
      ['{仕事|しごと}は{何時|なんじ}に{終|お}わりますか。', 'What time does work end?', '{五時|ごじ} = Five / {六時|ろくじ} = Six / {八時|はちじ} = Eight / {十一時|じゅういちじ} = Eleven', '五時まで means until five.'],
      ['{夜|よる}、{何|なに}をしますか。', 'What does this person do at night?', '{日本語|にほんご}の{勉強|べんきょう} = Study Japanese / {買|か}い{物|もの} = Go shopping / {料理|りょうり} = Cook / {散歩|さんぽ} = Take a walk', 'The text says 夜は一時間日本語を勉強します.']] },
  { id: 'memo', title: 'A message on the desk', summary: 'A note from a coworker',
    jp: ['マリアさんへ', '{三時|さんじ}に{山田|やまだ}さんから{電話|でんわ}がありました。{明日|あした}の{会議|かいぎ}は{十時|じゅうじ}からではなくて、{十一時|じゅういちじ}からです。', '{場所|ばしょ}は{二階|にかい}の{部屋|へや}です。{今日|きょう}、{山田|やまだ}さんに{電話|でんわ}してください。', '{田中|たなか}'],
    en: 'To Maria. Yamada called at three. Tomorrow’s meeting starts at eleven, not at ten. The place is the room on the second floor. Please call Yamada today. Tanaka.',
    questions: [
      ['{会議|かいぎ}は{何時|なんじ}からですか。', 'What time does the meeting start?', '{十一時|じゅういちじ} = Eleven / {十時|じゅうじ} = Ten / {三時|さんじ} = Three / {二時|にじ} = Two', '十時からではなくて means “not from ten”.'],
      ['この{手紙|てがみ}を{書|か}いた{人|ひと}は{誰|だれ}ですか。', 'Who wrote this note?', '{田中|たなか}さん = Tanaka / {山田|やまだ}さん = Yamada / マリアさん = Maria / {先生|せんせい} = The teacher', 'The writer’s name is at the end.'],
      ['マリアさんは{今日|きょう}{何|なに}をしますか。', 'What does Maria need to do today?', '{山田|やまだ}さんに{電話|でんわ}する = Call Yamada / {会議|かいぎ}に{出|で}る = Go to the meeting / {二階|にかい}を{掃除|そうじ}する = Clean the second floor / {田中|たなか}さんを{待|ま}つ = Wait for Tanaka', 'The note says 今日、山田さんに電話してください.']] },
  { id: 'library-notice', title: 'A library notice', summary: 'Opening hours and rules',
    jp: ['{市立|しりつ}{図書館|としょかん}のご{案内|あんない}', '{時間|じかん}：{火曜日|かようび}～{金曜日|きんようび} {午前|ごぜん}{九時|くじ}～{午後|ごご}{八時|はちじ}　{土曜日|どようび}・{日曜日|にちようび} {午前|ごぜん}{九時|くじ}～{午後|ごご}{五時|ごじ}', '{休|やす}み：{月曜日|げつようび}', '{本|ほん}は{二週間|にしゅうかん}{借|か}りることができます。{一人|ひとり}{五冊|ごさつ}までです。', '{図書館|としょかん}の{中|なか}で{食|た}べたり{飲|の}んだりしないでください。'],
    en: 'City library guide. Hours: Tuesday to Friday, 9 a.m. to 8 p.m. Saturday and Sunday, 9 a.m. to 5 p.m. Closed: Monday. You can borrow books for two weeks, up to five for each person. Please do not eat or drink in the library.',
    questions: [
      ['{図書館|としょかん}が{休|やす}みの{日|ひ}はいつですか。', 'Which day is the library closed?', '{月曜日|げつようび} = Monday / {火曜日|かようび} = Tuesday / {土曜日|どようび} = Saturday / {日曜日|にちようび} = Sunday', 'The notice says 休み：月曜日.'],
      ['{日曜日|にちようび}は{何時|なんじ}までですか。', 'Until what time is it open on Sunday?', '{午後|ごご}{五時|ごじ} = 5 p.m. / {午後|ごご}{八時|はちじ} = 8 p.m. / {午前|ごぜん}{九時|くじ} = 9 a.m. / {午後|ごご}{九時|くじ} = 9 p.m.', 'Saturday and Sunday are from 9 a.m. to 5 p.m.'],
      ['{一人|ひとり}{何冊|なんさつ}{借|か}りることができますか。', 'How many books can one person borrow?', '{五冊|ごさつ}まで = Up to five / {二冊|にさつ}まで = Up to two / {八冊|はっさつ}まで = Up to eight / {何冊|なんさつ}でもいい = Any number', '一人五冊まで means up to five for each person.']] },
  { id: 'shop-ad', title: 'A supermarket advertisement', summary: 'Prices and days',
    jp: ['スーパーさくら　{今週|こんしゅう}の{安|やす}い{日|ひ}！', '{月曜日|げつようび}：{野菜|やさい}　{全部|ぜんぶ}{百円|ひゃくえん}', '{水曜日|すいようび}：{魚|さかな}と{肉|にく}　{半分|はんぶん}の{値段|ねだん}', '{金曜日|きんようび}：{卵|たまご}　{一人|ひとり}{一|ひと}つまで　{百五十円|ひゃくごじゅうえん}', '{午前|ごぜん}{十時|じゅうじ}から{午後|ごご}{九時|くじ}まで。{毎日|まいにち}{開|あ}いています。'],
    en: 'Supermarket Sakura, this week’s low-price days! Monday: all vegetables 100 yen. Wednesday: fish and meat at half price. Friday: eggs, one per person, 150 yen. From 10 a.m. to 9 p.m. Open every day.',
    questions: [
      ['{安|やす}い{肉|にく}を{買|か}いたいです。いつ{行|い}きますか。', 'You want to buy cheap meat. When do you go?', '{水曜日|すいようび} = Wednesday / {月曜日|げつようび} = Monday / {金曜日|きんようび} = Friday / {日曜日|にちようび} = Sunday', 'Fish and meat are half price on Wednesday.'],
      ['{金曜日|きんようび}、{卵|たまご}を{一人|ひとり}いくつ{買|か}うことができますか。', 'How many packs of eggs can one person buy on Friday?', '{一|ひと}つ = One / {二|ふた}つ = Two / {三|みっ}つ = Three / いくつでもいい = Any number', '一人一つまで means one for each person.'],
      ['この{店|みせ}は{何時|なんじ}に{開|あ}きますか。', 'What time does this shop open?', '{午前|ごぜん}{十時|じゅうじ} = 10 a.m. / {午前|ごぜん}{九時|くじ} = 9 a.m. / {午後|ごご}{九時|くじ} = 9 p.m. / {午後|ごご}{一時|いちじ} = 1 p.m.', '午前十時から means from 10 a.m.']] },
  { id: 'letter-home', title: 'A letter to a friend', summary: 'Life in a new town',
    jp: ['{先月|せんげつ}、{日本|にほん}へ{来|き}ました。{今|いま}、{小|ちい}さい{町|まち}に{住|す}んでいます。', '{町|まち}は{静|しず}かで、とてもきれいです。でも、{駅|えき}から{遠|とお}いですから、{少|すこ}し{不便|ふべん}です。', '{先週|せんしゅう}の{日曜日|にちようび}、{会社|かいしゃ}の{友|とも}だちと{山|やま}に{登|のぼ}りました。{疲|つか}れましたが、{楽|たの}しかったです。', '{来年|らいねん}、{日本|にほん}へ{遊|あそ}びに{来|き}ませんか。'],
    en: 'I came to Japan last month. Now I live in a small town. The town is quiet and very beautiful. But it is far from the station, so it is a little inconvenient. Last Sunday I climbed a mountain with friends from work. I was tired, but it was fun. Would you like to come to Japan to visit next year?',
    questions: [
      ['この{町|まち}はどうして{不便|ふべん}ですか。', 'Why is this town inconvenient?', '{駅|えき}から{遠|とお}いから = It is far from the station / {静|しず}かだから = It is quiet / {人|ひと}が{多|おお}いから = There are many people / {店|みせ}が{高|たか}いから = The shops are expensive', 'The text says 駅から遠いですから.'],
      ['{日曜日|にちようび}に{何|なに}をしましたか。', 'What did the writer do on Sunday?', '{山|やま}に{登|のぼ}った = Climbed a mountain / {海|うみ}で{泳|およ}いだ = Swam in the sea / {友|とも}だちに{手紙|てがみ}を{書|か}いた = Wrote to a friend / {仕事|しごと}をした = Worked', '山に登りました means “climbed a mountain”.'],
      ['この{人|ひと}は{友|とも}だちに{何|なに}を{言|い}っていますか。', 'What is the writer telling the friend?', '{日本|にほん}へ{来|き}てほしい = Please come to Japan / {日本|にほん}へ{来|こ}ないでください = Please do not come / お{金|かね}を{送|おく}ってください = Please send money / {来年|らいねん}{国|くに}へ{帰|かえ}ります = I go home next year', '～ませんか at the end is an invitation.']] },
  { id: 'dormitory-rules', title: 'Dormitory rules', summary: 'Rules for living together',
    jp: ['{寮|りょう}のルール', '１．{夜|よる}{十時|じゅうじ}から{静|しず}かにしてください。', '２．ごみは{月曜日|げつようび}と{木曜日|もくようび}の{朝|あさ}、{八時|はちじ}までに{出|だ}してください。{夜|よる}は{出|だ}さないでください。', '３．{台所|だいどころ}を{使|つか}った{後|あと}で、きれいに{掃除|そうじ}してください。', '４．{部屋|へや}でたばこを{吸|す}ってはいけません。'],
    en: 'Dormitory rules. 1. Please be quiet from 10 p.m. 2. Put out garbage by 8 on Monday and Thursday mornings. Do not put it out at night. 3. After you use the kitchen, please clean it well. 4. You must not smoke in the rooms.',
    questions: [
      ['ごみはいつ{出|だ}しますか。', 'When do you put out the garbage?', '{月曜日|げつようび}と{木曜日|もくようび}の{朝|あさ} = Monday and Thursday mornings / {日曜日|にちようび}の{夜|よる} = Sunday night / {毎日|まいにち}{十時|じゅうじ} = Every day at ten / {月曜日|げつようび}の{夜|よる} = Monday night', 'Rule 2 says Monday and Thursday mornings, by eight.'],
      ['{台所|だいどころ}を{使|つか}った{後|あと}で、{何|なに}をしますか。', 'What do you do after you use the kitchen?', '{掃除|そうじ}する = Clean it / ごみを{出|だ}す = Put out the garbage / {寝|ね}る = Sleep / {鍵|かぎ}をかける = Lock it', 'Rule 3 says 使った後で、掃除してください.'],
      ['してはいけないことは、どれですか。', 'Which one must you not do?', '{部屋|へや}でたばこを{吸|す}う = Smoke in the room / {台所|だいどころ}で{料理|りょうり}する = Cook in the kitchen / {朝|あさ}ごみを{出|だ}す = Put out garbage in the morning / {夜|よる}{静|しず}かにする = Be quiet at night', '～てはいけません means “must not”.']] },
]

// Listening. The site reads each line aloud with the device voice. The speaker changes with every line.
export const N5_LISTENING: { id: string; title: string; summary: string; items: Heard[] }[] = [
  { id: 'listen-numbers', title: 'Listening: numbers, times and prices', summary: 'Catch the number', items: [
    { audio: ['すみません。このシャツはいくらですか。', '{三千八百円|さんぜんはっぴゃくえん}です。'], q: ['シャツはいくらですか。', 'How much is the shirt?', '3,800{円|えん} / 3,100{円|えん} / 1,800{円|えん} / 3,600{円|えん}', 'You hear 三千八百円, 3,800 yen.'] },
    { audio: ['{会議|かいぎ}は{何時|なんじ}からですか。', '{二時半|にじはん}からです。'], q: ['{会議|かいぎ}は{何時|なんじ}からですか。', 'What time does the meeting start?', '2:30 / 2:00 / 1:30 / 12:30', 'You hear 二時半, half past two.'] },
    { audio: ['{電話番号|でんわばんごう}をお{願|ねが}いします。', '{三|さん}、{四|よん}、{七|なな}、{一|いち}です。'], q: ['{電話番号|でんわばんごう}はどれですか。', 'Which telephone number is it?', '3471 / 3417 / 4371 / 3741', 'You hear 三、四、七、一.'] },
    { audio: ['{誕生日|たんじょうび}はいつですか。', '{四月|しがつ}ようかです。'], q: ['{誕生日|たんじょうび}はいつですか。', 'When is the birthday?', '4{月|がつ}8{日|か} = April 8 / 4{月|がつ}4{日|か} = April 4 / 7{月|がつ}8{日|か} = July 8 / 4{月|がつ}20{日|か} = April 20', 'ようか is the 8th. よっか is the 4th, and はつか is the 20th.'] },
    { audio: ['りんごをください。', 'いくつですか。', '{六|むっ}つお{願|ねが}いします。'], q: ['りんごをいくつ{買|か}いますか。', 'How many apples does the person buy?', '6 / 3 / 8 / 5', 'むっつ is six. みっつ is three, and やっつ is eight.'] }] },
  { id: 'listen-places', title: 'Listening: places and directions', summary: 'Where is it?', items: [
    { audio: ['すみません。{郵便局|ゆうびんきょく}はどこですか。', '{駅|えき}の{前|まえ}です。{銀行|ぎんこう}の{隣|となり}ですよ。'], q: ['{郵便局|ゆうびんきょく}はどこですか。', 'Where is the post office?', '{銀行|ぎんこう}の{隣|となり} = Next to the bank / {銀行|ぎんこう}の{中|なか} = In the bank / {駅|えき}の{中|なか} = In the station / {駅|えき}の{後|うし}ろ = Behind the station', 'You hear 銀行の隣, next to the bank.'] },
    { audio: ['この{道|みち}をまっすぐ{行|い}ってください。{二|ふた}つ{目|め}のかどを{右|みぎ}に{曲|ま}がってください。'], q: ['どこで{曲|ま}がりますか。', 'Where do you turn?', '{二|ふた}つ{目|め}の{角|かど}を{右|みぎ} = Right at the second corner / {二|ふた}つ{目|め}の{角|かど}を{左|ひだり} = Left at the second corner / {一|ひと}つ{目|め}の{角|かど}を{右|みぎ} = Right at the first corner / {一|ひと}つ{目|め}の{角|かど}を{左|ひだり} = Left at the first corner', 'You hear 二つ目の角 and 右.'] },
    { audio: ['{私|わたし}の{鍵|かぎ}はどこですか。', '{机|つくえ}の{上|うえ}にありませんか。', 'いいえ、ありません。あ、{鞄|かばん}の{中|なか}にありました。'], q: ['{鍵|かぎ}はどこにありましたか。', 'Where was the key?', '{鞄|かばん}の{中|なか} = In the bag / {机|つくえ}の{上|うえ} = On the desk / {机|つくえ}の{下|した} = Under the desk / ドアの{前|まえ} = In front of the door', 'The key was not on the desk. It was in the bag.'] },
    { audio: ['{田中|たなか}さんはどこにいますか。', '{今|いま}{二階|にかい}の{食堂|しょくどう}で{食|た}べています。'], q: ['{田中|たなか}さんは{今|いま}どこにいますか。', 'Where is Tanaka now?', '{食堂|しょくどう} = The cafeteria / {会議室|かいぎしつ} = The meeting room / {駅|えき} = The station / {家|いえ} = At home', 'You hear 二階の食堂.'] }] },
  { id: 'listen-plans', title: 'Listening: plans and choices', summary: 'What will they do?', items: [
    { audio: ['{土曜日|どようび}、{映画|えいが}を{見|み}に{行|い}きませんか。', 'すみません。{土曜日|どようび}は{仕事|しごと}があります。{日曜日|にちようび}はどうですか。', 'いいですよ。じゃ、{日曜日|にちようび}に{行|い}きましょう。'], q: ['{二人|ふたり}はいつ{映画|えいが}を{見|み}ますか。', 'When will the two people see the movie?', '{日曜日|にちようび} = Sunday / {土曜日|どようび} = Saturday / {月曜日|げつようび} = Monday / {見|み}ません = They will not', 'One of them works on Saturday, so they choose Sunday.'] },
    { audio: ['コーヒーとお{茶|ちゃ}と、どちらがいいですか。', '{暑|あつ}いですから、{冷|つめ}たい{水|みず}をお{願|ねが}いします。'], q: ['この{人|ひと}は{何|なに}を{飲|の}みますか。', 'What will this person drink?', '{水|みず} = Water / コーヒー = Coffee / お{茶|ちゃ} = Tea / {牛乳|ぎゅうにゅう} = Milk', 'The person asks for cold water, not coffee or tea.'] },
    { audio: ['{今日|きょう}はバスで{帰|かえ}りますか。', 'いいえ、{今日|きょう}は{天気|てんき}がいいですから、{歩|ある}いて{帰|かえ}ります。'], q: ['この{人|ひと}は{今日|きょう}どうやって{帰|かえ}りますか。', 'How will this person go home today?', '{歩|ある}いて = On foot / バスで = By bus / {電車|でんしゃ}で = By train / {自転車|じてんしゃ}で = By bicycle', 'You hear 歩いて帰ります.'] },
    { audio: ['{明日|あした}は{何|なに}を{持|も}って{行|い}きますか。', 'お{弁当|べんとう}と{飲|の}み{物|もの}を{持|も}って{来|き}てください。{傘|かさ}はいりません。'], q: ['{明日|あした}、いらないものは{何|なに}ですか。', 'What is NOT needed tomorrow?', '{傘|かさ} = An umbrella / お{弁当|べんとう} = A packed lunch / {飲|の}み{物|もの} = A drink / お{弁当|べんとう}と{飲|の}み{物|もの} = A packed lunch and a drink', '傘はいりません means an umbrella is not needed.'] }] },
  { id: 'listen-work', title: 'Listening: at work', summary: 'What does the leader want?', items: [
    { audio: ['マリアさん、すみませんが、{窓|まど}を{閉|し}めてください。', 'はい、わかりました。'], q: ['マリアさんは{何|なに}をしますか。', 'What will Maria do?', '{窓|まど}を{閉|し}める = Close the window / {窓|まど}を{開|あ}ける = Open the window / {電気|でんき}を{消|け}す = Turn off the light / ドアを{閉|し}める = Close the door', '閉めてください is a request to close it.'] },
    { audio: ['{仕事|しごと}を{始|はじ}める{前|まえ}に、{手|て}を{洗|あら}ってください。それから、{手袋|てぶくろ}をしてください。'], q: ['はじめに{何|なに}をしますか。', 'What do you do first?', '{手|て}を{洗|あら}う = Wash your hands / {手袋|てぶくろ}をする = Put on gloves / {仕事|しごと}を{始|はじ}める = Start work / {掃除|そうじ}をする = Clean', 'The order is: wash hands, put on gloves, start work.'] },
    { audio: ['{明日|あした}は{八時|はちじ}ですね。', 'いいえ、{明日|あした}は{七時半|しちじはん}に{来|き}てください。'], q: ['{明日|あした}、{何時|なんじ}に{来|き}ますか。', 'What time do you come tomorrow?', '7:30 / 8:00 / 8:30 / 7:00', 'The leader corrects the time to 七時半.'] },
    { audio: ['この{箱|はこ}は{重|おも}いですから、{一人|ひとり}で{持|も}たないでください。{二人|ふたり}で{運|はこ}びましょう。'], q: ['{箱|はこ}をどうしますか。', 'What do they do with the box?', '{二人|ふたり}で{運|はこ}ぶ = Two people carry it / {一人|ひとり}で{運|はこ}ぶ = One person carries it / {箱|はこ}を{開|あ}ける = Open it / {運|はこ}ばない = Do not carry it', '二人で運びましょう means “let’s carry it together”.'] }] },
]

export const N5_SPEAKING: Dialogue[] = [
  { id: 'introduce', title: 'Introducing yourself', summary: 'The first day', tip: 'Say はじめまして only the first time you meet. Use your own name and country in your lines.', lines: [
    ['You', 'はじめまして。サントスです。', 'Nice to meet you. I am Santos.'], ['Coworker', 'はじめまして。{田中|たなか}です。お{国|くに}はどちらですか。', 'Nice to meet you. I am Tanaka. Which country are you from?'], ['You', 'フィリピンから{来|き}ました。', 'I came from the Philippines.'], ['Coworker', 'いつ{日本|にほん}へ{来|き}ましたか。', 'When did you come to Japan?'], ['You', '{先週|せんしゅう}{来|き}ました。どうぞよろしくお{願|ねが}いします。', 'I came last week. I look forward to working with you.']] },
  { id: 'shopping', title: 'At a shop', summary: 'Asking for a size and a price', tip: 'To ask for a thing, say the thing + をください. To ask a price, use いくらですか.', lines: [
    ['Staff', 'いらっしゃいませ。', 'Welcome.'], ['You', 'すみません、この{靴|くつ}はいくらですか。', 'Excuse me, how much are these shoes?'], ['Staff', '{四千円|よんせんえん}です。', 'They are 4,000 yen.'], ['You', 'もう{少|すこ}し{大|おお}きいのはありますか。', 'Do you have a slightly bigger one?'], ['Staff', 'はい、こちらです。', 'Yes, here you are.'], ['You', 'じゃ、これをください。', 'Then I will take this, please.']] },
  { id: 'directions', title: 'Asking the way', summary: 'Finding the station', tip: 'Repeat the main words, such as 右ですね, to check that you heard them.', lines: [
    ['You', 'すみません、{駅|えき}はどこですか。', 'Excuse me, where is the station?'], ['Person', 'まっすぐ{行|い}って、{信号|しんごう}を{右|みぎ}に{曲|ま}がってください。', 'Go straight and turn right at the traffic light.'], ['You', '{信号|しんごう}を{右|みぎ}ですね。{遠|とお}いですか。', 'Right at the traffic light. Is it far?'], ['Person', 'いいえ、{歩|ある}いて{五分|ごふん}ぐらいです。', 'No, about five minutes on foot.'], ['You', 'ありがとうございます。', 'Thank you.']] },
  { id: 'clinic', title: 'At the clinic', summary: 'Saying what is wrong', tip: 'Body part + が + 痛いです says where it hurts. Say 熱があります for a fever.', lines: [
    ['Doctor', 'どうしましたか。', 'What is the matter?'], ['You', '{昨日|きのう}から{頭|あたま}が{痛|いた}いです。', 'My head has hurt since yesterday.'], ['Doctor', '{熱|ねつ}はありますか。', 'Do you have a fever?'], ['You', 'はい、{少|すこ}しあります。', 'Yes, a little.'], ['Doctor', '{薬|くすり}を{出|だ}します。{今日|きょう}はゆっくり{休|やす}んでください。', 'I will give you medicine. Please rest well today.'], ['You', 'わかりました。ありがとうございました。', 'I understand. Thank you very much.']] },
]

export const N5_WRITING: { id: string; title: string; text: string; prompt: string; jp: string; en: string }[] = [
  { id: 'my-family', title: 'My family', text: 'Write four or five sentences about your family. Say how many people there are, who they are, and what they do. Use います, の and です.', prompt: 'Write about your family in Japanese.',
    jp: '{私|わたし}の{家族|かぞく}は{五人|ごにん}です。{父|ちち}と{母|はは}と{姉|あね}と{弟|おとうと}がいます。{父|ちち}は{会社員|かいしゃいん}です。{姉|あね}は{料理|りょうり}が{上手|じょうず}です。{弟|おとうと}は{学生|がくせい}です。', en: 'There are five people in my family. I have a father, a mother, an older sister and a younger brother. My father is a company employee. My older sister is good at cooking. My younger brother is a student.' },
  { id: 'last-weekend', title: 'Last weekend', text: 'Write four or five sentences about last weekend. Say where you went, who you were with, and how it was. Use ました, でした and かったです.', prompt: 'Write about last weekend in Japanese.',
    jp: '{土曜日|どようび}は{友|とも}だちと{海|うみ}へ{行|い}きました。{天気|てんき}がよかったです。{泳|およ}いでから、{魚|さかな}を{食|た}べました。とてもおいしかったです。{日曜日|にちようび}は{家|いえ}で{休|やす}みました。', en: 'On Saturday I went to the sea with a friend. The weather was good. After swimming, we ate fish. It was very good. On Sunday I rested at home.' },
  { id: 'my-dream', title: 'What I want to do in Japan', text: 'Write four or five sentences about what you want to do in Japan and why. Use たいです, から and と思います.', prompt: 'Write about what you want to do in Japan.',
    jp: '{私|わたし}は{日本|にほん}で{働|はたら}きたいです。{日本|にほん}の{仕事|しごと}を{習|なら}いたいですから。{今|いま}、{毎日|まいにち}{日本語|にほんご}を{勉強|べんきょう}しています。{日本語|にほんご}は{難|むずか}しいですが、{面白|おもしろ}いと{思|おも}います。', en: 'I want to work in Japan, because I want to learn how work is done in Japan. I am studying Japanese every day now. Japanese is difficult, but I think it is interesting.' },
]
