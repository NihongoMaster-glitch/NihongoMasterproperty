import { jobModule } from './shared.ts'

export const ssw1Railway = jobModule(1, 'railway', {
  summary: 'Track, power, rolling stock and train staff',
  exam: [['Choose your division', 'Track maintenance (軌道整備), electrical equipment maintenance (電気設備整備), rolling stock maintenance (車両整備), rolling stock manufacturing (車両製造) and transport staff (運輸係員). Each has its own test and its own testing body.'], ['Japanese', 'Most divisions need JFT-Basic, or JLPT N4 or higher. Transport staff, such as station staff and conductors, need JLPT N3 or higher.'], ['This module', 'It covers the safety rules and basic words all divisions share. Add the official text for your own division.']],
  examQuestions: [
    ['Know your exam', '{運輸|うんゆ}{係員|かかりいん}に{必要|ひつよう}な{日本|にほん}{語|ご}のレベルはどれですか。', 'Which Japanese level do transport staff need?', [['JLPT N3{以上|いじょう}', 'JLPT N3 or higher'], ['JLPT N5だけ', 'Only JLPT N5'], ['{日本|にほん}{語|ご}はいらない', 'No Japanese'], ['ひらがなだけ', 'Only hiragana']], 'They speak with passengers and give safety instructions.'],
  ],
  words: `
線路 / せんろ / railway track
軌道 / きどう / track structure
枕木 / まくらぎ / sleeper, tie
砕石 / さいせき / crushed stone, ballast
架線 / かせん / overhead wire
信号 / しんごう / signal
踏切 / ふみきり / level crossing
車両 / しゃりょう / railway car
車輪 / しゃりん / wheel
駅員 / えきいん / station staff
車掌 / しゃしょう / conductor
列車見張員 / れっしゃみはりいん / train lookout
感電 / かんでん / electric shock
終電 / しゅうでん / last train
運休 / うんきゅう / service cancelled`,
  wordsBridge: ['「{架線|かせん}」とは{何|なん}ですか。', 'The overhead wire that gives electricity to the train.', '{列車|れっしゃ}が{来|き}ます。{待避|たいひ}してください。', 'A train is coming. Move to the safe place.'],
  knowledge: {
    texts: [['The track', 'Rails sit on sleepers, and sleepers sit on ballast. Ballast spreads the weight, softens vibration and drains water. The distance between the rails is the gauge (軌間): 1,067 mm on many lines and 1,435 mm on the Shinkansen.'], ['Rails and heat', 'Steel grows longer in heat. Gaps, special joints or strong fastening control this. In extreme heat a rail can bend (張り出し), so tracks are checked.'], ['Electricity', 'Overhead wires can carry 1,500 V DC, 20,000 V AC or 25,000 V AC. You can get a shock without touching them. Keep yourself, long tools and ladders away unless the power is confirmed off.']],
    bridge: ['{砕石|さいせき}の{役割|やくわり}は{何|なん}ですか。', 'Spreads weight, softens vibration, drains water.', '{停電|ていでん}を{確認|かくにん}しました。', 'I have confirmed the power is off.'],
    questions: [
      ['Track and equipment', '{線路|せんろ}の{下|した}の{砕石|さいせき}の{役割|やくわり}はどれですか。', 'What does the ballast under the track do?', [['{重|おも}さを{分|わ}けて、{振動|しんどう}をやわらげる', 'Spreads weight and softens vibration'], ['{電気|でんき}を{流|なが}す', 'Carries electricity'], ['{列車|れっしゃ}を{温|あたた}める', 'Warms the train'], ['{音|おと}を{大|おお}きくする', 'Makes the sound louder']], 'It also drains rainwater.'],
      ['Track and equipment', '{夏|なつ}の{暑|あつ}い{日|ひ}、レールはどうなりますか。', 'What happens to rails on a hot summer day?', [['のびる', 'They get longer'], ['{短|みじか}くなる', 'They get shorter'], ['{色|いろ}が{消|き}える', 'They lose their color'], ['{軽|かる}くなる', 'They get lighter']], 'If they cannot move, they may bend.'],
      ['Track and equipment', '{新|しん}{幹線|かんせん}の{軌間|きかん}はどれですか。', 'What is the Shinkansen gauge?', [['1,435mm', ''], ['1,067mm', ''], ['762mm', ''], ['2,000mm', '']], 'Many other lines in Japan use 1,067 mm.'],
      ['Track and equipment', 'パンタグラフの{役割|やくわり}は{何|なん}ですか。', 'What does a pantograph do?', [['{架線|かせん}から{電気|でんき}を{取|と}る', 'Takes electricity from the overhead wire'], ['{列車|れっしゃ}を{止|と}める', 'Stops the train'], ['ドアを{開|あ}ける', 'Opens the doors'], ['{席|せき}を{温|あたた}める', 'Warms the seats']], 'It sits on the roof and presses against the wire.'],
      ['Safety near trains', '{線路|せんろ}の{中|なか}で{作業|さぎょう}します。{必要|ひつよう}な{人|ひと}はだれですか。', 'You work inside the track area. Who is needed?', [['{列車見張員|れっしゃみはりいん}', 'A train lookout'], ['{写真|しゃしん}をとる{人|ひと}', 'A photographer'], ['{歌|うた}う{人|ひと}', 'A singer'], ['だれもいらない', 'Nobody']], 'The lookout watches only for trains and does no other work.'],
      ['Safety near trains', '{高|たか}い{電圧|でんあつ}の{架線|かせん}の{近|ちか}くで、{長|なが}い{棒|ぼう}を{持|も}っています。{何|なに}が{危険|きけん}ですか。', 'You carry a long pole near a high-voltage wire. What is the danger?', [['{触|さわ}らなくても{感電|かんでん}することがある', 'You can get a shock without touching'], ['{棒|ぼう}が{重|おも}くなる', 'The pole gets heavier'], ['{棒|ぼう}が{短|みじか}くなる', 'The pole gets shorter'], ['{危険|きけん}はない', 'No danger']], 'Electricity can jump through the air.'],
      ['Safety near trains', '{指差|ゆびさ}し{呼称|こしょう}をする{理由|りゆう}は？', 'Why do railway workers point and call?', [['{目|め}と{声|こえ}で{確認|かくにん}して、{間違|まちが}いを{減|へ}らすため', 'To check with eyes and voice and reduce mistakes'], ['{声|こえ}を{大|おお}きくする{練習|れんしゅう}のため', 'To practise shouting'], ['お{客|きゃく}さまを{笑|わら}わせるため', 'To make passengers laugh'], ['{体|からだ}を{温|あたた}めるため', 'To warm up']], 'For example, 「信号、青、よし！」.'],
    ],
  },
  practice: {
    texts: [['When a train comes', 'Stop work, move yourself and your tools to the safe place (待避場所), and face the train. Go back only when the lookout says so. Check the opposite track too.']],
    questions: [
      ['Judgment on the line', '{列車|れっしゃ}が{近|ちか}づいています。{工具|こうぐ}がまだ{線路|せんろ}の{上|うえ}にあります。どうしますか。', 'A train is close and a tool is still on the track. What do you do?', [['{合図|あいず}のとおり{待避|たいひ}し、すぐ{列車|れっしゃ}を{止|と}める{手配|てはい}を{頼|たの}む', 'Move away as signalled and have the train stopped at once'], ['{走|はし}って{取|と}りに{行|い}く', 'Run to get it'], ['{見|み}ないふりをする', 'Pretend not to see'], ['レールの{上|うえ}に{座|すわ}る', 'Sit on the rail']], 'Nobody goes back in front of a train. Emergency signals can stop it.'],
      ['Judgment on the line', '{夜|よる}の{作業|さぎょう}が{終|お}わりました。{始発|しはつ}の{前|まえ}に{何|なに}を{確認|かくにん}しますか。', 'Night work is finished. What do you check before the first train?', [['{工具|こうぐ}や{材料|ざいりょう}が{線路|せんろ}に{残|のこ}っていないこと', 'That no tools or materials are left on the track'], ['{朝|あさ}ごはん', 'Breakfast'], ['{天気|てんき}{予報|よほう}だけ', 'Only the weather forecast'], ['{何|なに}も{確認|かくにん}しない', 'Nothing']], 'Count tools before and after the work.'],
      ['Judgment on the line', '{踏切|ふみきり}の{中|なか}に{車|くるま}が{止|と}まっています。どうしますか。', 'A car is stuck on a level crossing. What do you do?', [['{非常|ひじょう}ボタンを{押|お}す', 'Press the emergency button'], ['{写真|しゃしん}をとる', 'Take a photo'], ['{車|くるま}の{中|なか}で{待|ま}つ', 'Wait in the car'], ['{歩|ある}いて{帰|かえ}る', 'Walk home']], 'The button warns the driver of the train.'],
      ['Judgment on the line', '{車両|しゃりょう}のブレーキ{部品|ぶひん}が、{決|き}められた{厚|あつ}さより{薄|うす}いです。どうしますか。', 'A brake part on a car is thinner than the limit. What do you do?', [['{使|つか}わないで、{報告|ほうこく}して{交換|こうかん}する', 'Do not use it; report and replace it'], ['もう{一日使|いちにちつか}う', 'Use it one more day'], ['{記録|きろく}を{直|なお}す', 'Change the record'], ['{紙|かみ}をはさむ', 'Put paper in']], 'Limits exist because the next check may be too late.'],
    ],
  },
  work: {
    texts: [['With passengers', 'Delays, illness and lost items happen every day. Speak slowly, give facts, and offer the next step.']],
    bridge: ['{電車|でんしゃ}が{遅|おく}れています。{何|なに}を{伝|つた}えますか。', 'The reason, how late it is, and other routes.', 'ご{迷惑|めいわく}をおかけして{申|もう}し{訳|わけ}ございません。', 'We are sorry for the inconvenience.'],
    questions: [
      ['Working with passengers', 'お{客|きゃく}さまが{線路|せんろ}に{物|もの}を{落|お}としました。どうしますか。', 'A passenger dropped something onto the track. What do you do?', [['「{下|お}りないでください」と{言|い}い、{駅員|えきいん}が{取|と}る', 'Say “Please do not go down”; staff get it'], ['{自分|じぶん}で{取|と}ってもらう', 'Let them get it'], ['{列車|れっしゃ}が{来|く}る{前|まえ}に{急|いそ}いで{下|お}りる', 'Rush down before the train comes'], ['{無視|むし}する', 'Ignore it']], 'Staff use a long grabber after they check it is safe.'],
      ['Working with passengers', '「{運休|うんきゅう}」の{意味|いみ}はどれですか。', 'What does 運休 mean?', [['{列車|れっしゃ}が{走|はし}らないこと', 'The train does not run'], ['{列車|れっしゃ}が{早|はや}く{来|く}ること', 'The train comes early'], ['{席|せき}がないこと', 'There are no seats'], ['{切符|きっぷ}が{安|やす}いこと', 'Tickets are cheap']], '遅延 means a delay.'],
      ['Working with passengers', '{目|め}の{不|ふ}{自由|じゆう}なお{客|きゃく}さまがホームにいます。どうしますか。', 'A blind passenger is on the platform. What do you do?', [['{声|こえ}をかけて、{手伝|てつだ}いが{必要|ひつよう}か{聞|き}く', 'Speak to them and ask if they need help'], ['{急|きゅう}に{腕|うで}を{引|ひ}っ{張|ぱ}る', 'Pull their arm suddenly'], ['だまって{見|み}る', 'Watch silently'], ['{白|しろ}い{杖|つえ}を{持|も}つ', 'Take hold of the white cane']], 'Let them hold your arm, and walk half a step ahead.'],
    ],
  },
})
