import { jobModule } from './shared.ts'

export const ssw1Accommodation = jobModule(1, 'accommodation', {
  summary: 'Front desk, service, restaurant and PR',
  exam: [['What to study', 'Front desk (フロント), planning and PR (企画・広報), guest service (接客) and restaurant service (レストランサービス), with safety and hygiene.'], ['The test', 'Knowledge and practical parts, in Japanese. The practical part asks what you would say or do in a hotel situation. Prometric handles bookings for the Center for the accommodation industry’s skills test.'], ['Japanese', 'You also need JFT-Basic, or JLPT N4 or higher. Polite Japanese (敬語) helps you in both tests.']],
  examQuestions: [
    ['Know your exam', '{宿泊|しゅくはく}の{試験|しけん}で{勉強|べんきょう}するものはどれですか。', 'What do you study for the accommodation test?', [['フロント・{接客|せっきゃく}・{企画|きかく}と{広報|こうほう}・レストラン', 'Front desk, service, planning and PR, restaurant'], ['{溶接|ようせつ}・{塗装|とそう}・{配管|はいかん}', 'Welding, painting, piping'], ['{田植|たう}え・{収穫|しゅうかく}', 'Rice planting and harvest'], ['{運転|うんてん}・{荷役|にやく}', 'Driving and loading']], 'Safety and hygiene are part of each.'],
  ],
  words: `
宿泊 / しゅくはく / staying overnight
予約 / よやく / reservation
客室 / きゃくしつ / guest room
満室 / まんしつ / no rooms available
空室 / くうしつ / room available
受付 / うけつけ / reception
貴重品 / きちょうひん / valuables
両替 / りょうがえ / money exchange
領収書 / りょうしゅうしょ / receipt
館内 / かんない / inside the building
案内 / あんない / guidance
朝食 / ちょうしょく / breakfast
浴衣 / ゆかた / light cotton robe
温泉 / おんせん / hot spring
避難口 / ひなんぐち / emergency exit`,
  wordsBridge: ['「{満室|まんしつ}」の{意味|いみ}はどれですか。', 'All rooms are taken.', 'ご{予約|よやく}のお{名前|なまえ}をお{願|ねが}いいたします。', 'May I have the name on the reservation, please?'],
  knowledge: {
    texts: [['At the front desk', 'Check-in: greet, confirm the name and dates, ask the guest to fill in the register, explain breakfast, bath and check-out times, then give the key. A foreign guest with no address in Japan shows a passport, and the hotel keeps a copy.'], ['Prices and privacy', 'Never say a guest’s name or room number aloud. If someone phones and asks “Is Mr. Tanaka staying there?”, do not answer yes or no.'], ['Food service', 'Serve hot food hot and cold food cold. Ask about allergies and religious food rules, and check with the kitchen before you answer.']],
    bridge: ['{宿泊者名簿|しゅくはくしゃめいぼ}には{何|なに}を{書|か}きますか。', 'Name, address and contact details.', 'お{部屋|へや}は5{階|かい}の502{号|ごう}{室|しつ}でございます。こちらがカギです。', 'Point to the number instead of saying it if other people are near.'],
    questions: [
      ['Front desk', '{日本|にほん}に{住所|じゅうしょ}がない{外国|がいこく}{人|にん}のお{客|きゃく}さまに、{何|なに}を{見|み}せてもらいますか。', 'What do you ask to see from a foreign guest with no address in Japan?', [['パスポート', 'Passport'], ['{運転|うんてん}{免許|めんきょ}{証|しょう}だけ', 'Only a driving licence'], ['{銀行|ぎんこう}のカード', 'Bank card'], ['{写真|しゃしん}', 'A photo']], 'Hotels must check the passport and keep a copy.'],
      ['Front desk', '「{田中|たなか}さんは{泊|と}まっていますか」と{電話|でんわ}で{聞|き}かれました。どうしますか。', 'Someone phones and asks if Mr. Tanaka is staying. What do you do?', [['お{答|こた}えできないと{伝|つた}える', 'Say that you cannot answer'], ['{部屋|へや}{番号|ばんごう}を{教|おし}える', 'Tell them the room number'], ['「はい」と{答|こた}える', 'Answer yes'], ['{電話|でんわ}を{切|き}る', 'Hang up']], 'Whether a person is staying is private information.'],
      ['Front desk', 'チェックアウトが10{時|じ}です。お{客|きゃく}さまが「12{時|じ}まで{部屋|へや}にいたい」と{言|い}います。どうしますか。', 'Check-out is at 10. A guest wants to stay until 12. What do you do?', [['できるかどうかと{料金|りょうきん}を{確認|かくにん}して{伝|つた}える', 'Check whether it is possible and the charge, then tell them'], ['すぐ{断|ことわ}る', 'Refuse at once'], ['{無料|むりょう}だと{約束|やくそく}する', 'Promise it is free'], ['{聞|き}こえないふりをする', 'Pretend not to hear']], 'It depends on the next booking and the hotel’s rules.'],
      ['Guest service', 'お{客|きゃく}さまに「{待|ま}ってください」とていねいに{言|い}うのは、どれですか。', 'Which is a polite way to ask a guest to wait?', [['{少々|しょうしょう}お{待|ま}ちください', 'Please wait a moment'], ['ちょっと{待|ま}って', 'Wait a bit'], ['{待|ま}て', 'Wait!'], ['{後|あと}で', 'Later']], 'Use polite Japanese with every guest.'],
      ['Guest service', '{旅館|りょかん}で{浴衣|ゆかた}を{着|き}るとき、{正|ただ}しいのはどれですか。', 'Which is right when wearing a yukata?', [['{左側|ひだりがわ}を{上|うえ}にする', 'Left side over the right'], ['{右側|みぎがわ}を{上|うえ}にする', 'Right side over the left'], ['どちらでもいい', 'Either way'], ['{後|うし}ろで{合|あ}わせる', 'Close it at the back']], 'Right over left is for people who have died.'],
      ['Restaurant', 'お{客|きゃく}さまが「{豚肉|ぶたにく}は{食|た}べられません」と{言|い}います。どうしますか。', 'A guest says they cannot eat pork. What do you do?', [['{料理|りょうり}に{入|はい}っていないか{調理|ちょうり}{場|じょう}に{確認|かくにん}する', 'Check with the kitchen whether the dish has any'], ['「{少|すこ}しだけです」と{言|い}う', 'Say “It is only a little”'], ['{何|なに}も{言|い}わずに{出|だ}す', 'Serve it without a word'], ['{食|た}べるようにすすめる', 'Encourage them to eat it']], 'Soup, sauce and gelatin can contain pork too.'],
      ['Planning and PR', 'ホテルの{広報|こうほう}の{仕事|しごと}はどれですか。', 'Which is PR work for a hotel?', [['{季節|きせつ}の{料理|りょうり}や{部屋|へや}を{写真|しゃしん}で{紹介|しょうかい}する', 'Introduce seasonal food and rooms with photos'], ['{部屋|へや}のごみを{集|あつ}める', 'Collect rubbish from rooms'], ['{皿|さら}を{洗|あら}う', 'Wash dishes'], ['{車|くるま}を{直|なお}す', 'Repair cars']], 'Get permission before a photo shows a guest.'],
    ],
  },
  practice: {
    texts: [['When there is danger', 'Know the exits and the assembly point. In a fire, shout, call, put out a small fire if it is safe, and guide guests by the stairs. Never use the lift.']],
    questions: [
      ['Safety and trouble', '{火事|かじ}です。お{客|きゃく}さまをどこへ{案内|あんない}しますか。', 'There is a fire. Where do you guide guests?', [['{避難口|ひなんぐち}から{階段|かいだん}で{外|そと}へ', 'Outside by the emergency exit and stairs'], ['エレベーターへ', 'To the lift'], ['{部屋|へや}の{中|なか}へ', 'Back into their rooms'], ['{地下|ちか}へ', 'To the basement']], 'A lift can stop or fill with smoke.'],
      ['Safety and trouble', 'お{客|きゃく}さまがロビーで{倒|たお}れました。どうしますか。', 'A guest collapses in the lobby. What do you do?', [['{声|こえ}をかけ、{人|ひと}を{呼|よ}び、119{番|ばん}とAEDを{頼|たの}む', 'Speak to them, call people, ask for 119 and an AED'], ['{写真|しゃしん}をとる', 'Take a photo'], ['{部屋|へや}に{帰|かえ}ってもらう', 'Ask them to go back to the room'], ['{朝|あさ}まで{待|ま}つ', 'Wait until morning']], '119 is for ambulance and fire. 110 is for the police.'],
      ['Safety and trouble', 'お{客|きゃく}さまが「{隣|となり}の{部屋|へや}がうるさい」と{言|い}います。はじめにどうしますか。', 'A guest says the next room is noisy. What do you do first?', [['おわびをして、{部屋|へや}{番号|ばんごう}と{様子|ようす}を{聞|き}く', 'Apologize and ask about the room number and noise'], ['がまんしてもらう', 'Ask them to put up with it'], ['{隣|となり}の{客|きゃく}の{名前|なまえ}を{教|おし}える', 'Tell them the neighbor’s name'], ['{隣|となり}の{客|きゃく}を{怒|おこ}る', 'Shout at the neighbor']], 'Then report it. Staff can speak to the other room or offer a move.'],
      ['Safety and trouble', '{清掃|せいそう}のとき、{客室|きゃくしつ}で{指輪|ゆびわ}を{見|み}つけました。お{客|きゃく}さまはもう{帰|かえ}りました。どうしますか。', 'While cleaning you find a ring. The guest has left. What do you do?', [['{日時|にちじ}と{部屋|へや}{番号|ばんごう}を{記録|きろく}して、{届|とど}ける', 'Record the date and room number and hand it in'], ['{自分|じぶん}でつける', 'Wear it yourself'], ['{捨|す}てる', 'Throw it away'], ['SNSに{写真|しゃしん}を{出|だ}す', 'Post a photo online']], 'Do not phone the guest’s home yourself. The hotel decides how to contact them.'],
    ],
  },
  work: {
    texts: [['Words guests remember', 'おもてなし is noticing what a guest needs before they ask: an umbrella on a rainy day, a chair for a tired person, a map with the route marked.']],
    bridge: ['お{客|きゃく}さまが{道|みち}を{聞|き}いています。どう{対応|たいおう}しますか。', 'Show it on a map, in simple words.', '{駅|えき}までご{案内|あんない}いたします。', 'I will show you to the station.'],
    questions: [
      ['Service in Japanese', '{外|そと}は{雨|あめ}です。お{客|きゃく}さまが{出|で}かけます。よいサービスはどれですか。', 'It is raining and a guest is going out. What is good service?', [['「かさをお{使|つか}いになりますか」と{聞|き}く', 'Ask “Would you like to use an umbrella?”'], ['だまって{見|み}る', 'Watch silently'], ['「{雨|あめ}ですよ」と{笑|わら}う', 'Laugh and say it is raining'], ['ドアを{閉|し}める', 'Close the door']], 'Notice and offer. That is おもてなし.'],
      ['Service in Japanese', 'お{客|きゃく}さまに{名前|なまえ}を{聞|き}くとき、ていねいなのはどれですか。', 'Which is polite when you ask a guest’s name?', [['お{名前|なまえ}をお{伺|うかが}いしてもよろしいでしょうか', 'May I ask your name?'], ['{名前|なまえ}は{何|なん}', 'What’s your name?'], ['だれですか', 'Who are you?'], ['{名前|なまえ}、{書|か}いて', 'Write your name']], 'お伺いする is the humble form of 聞く.'],
      ['Service in Japanese', '{大|だい}{浴場|よくじょう}に{入|はい}る{前|まえ}の{注意|ちゅうい}として{正|ただ}しいものは？', 'Which is a right instruction for the large public bath?', [['{体|からだ}を{洗|あら}ってから、お{湯|ゆ}に{入|はい}る', 'Wash your body before you get into the water'], ['{水着|みずぎ}で{必|かなら}ず{入|はい}る', 'Always wear a swimsuit'], ['タオルをお{湯|ゆ}に{入|い}れる', 'Put your towel in the water'], ['せっけんをお{湯|ゆ}に{入|い}れる', 'Put soap in the water']], 'Many guests from abroad do not know this, so explain kindly.'],
    ],
  },
})
