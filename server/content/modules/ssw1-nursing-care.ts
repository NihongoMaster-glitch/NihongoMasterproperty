import { jobModule } from './shared.ts'

export const ssw1NursingCare = jobModule(1, 'nursing-care', {
  summary: 'Nursing care: three tests, not two',
  mock: '45 questions in 60 minutes is the official skills test. This practice exam is shorter. The pass mark for the 2026 fiscal year is 60% or more.',
  exam: [['Three tests to pass', 'For SSW 1 nursing care you need the nursing care skills test (介護技能評価試験), the nursing care Japanese test (介護日本語評価試験) and a general Japanese test: JFT-Basic, or JLPT N4 or higher.'], ['The format', 'Skills test: 45 questions in 60 minutes, 40 on knowledge and 5 on practical skills. The pass mark for the 2026 fiscal year is 60% or more. The nursing care Japanese test has 15 questions in 30 minutes: words, conversation and documents.'], ['What to study', 'Basics of care (介護の基本), body and mind (こころとからだのしくみ), communication (コミュニケーション技術) and daily life support (生活支援技術).']],
  examQuestions: [
    ['Know your exam', '{介護|かいご}の{特定|とくてい}{技能|ぎのう}1{号|ごう}で{必要|ひつよう}な{試験|しけん}はどれですか。', 'Which tests do you need for SSW 1 nursing care?', [['{介護|かいご}{技能|ぎのう}・{介護|かいご}の{日本|にほん}{語|ご}・{日本|にほん}{語|ご}の{試験|しけん}', 'Care skills, care Japanese and general Japanese'], ['{運転|うんてん}{免許|めんきょ}の{試験|しけん}だけ', 'Only a driving test'], ['{溶接|ようせつ}の{試験|しけん}と{英語|えいご}の{試験|しけん}', 'Welding and English'], ['{試験|しけん}はない', 'No tests']], 'Nursing care has its own Japanese test as well.'],
  ],
  words: `
介護 / かいご / nursing care
利用者 / りようしゃ / service user
食事介助 / しょくじかいじょ / help with eating
入浴 / にゅうよく / bathing
排泄 / はいせつ / toileting
着替え / きがえ / changing clothes
車いす / くるまいす / wheelchair
杖 / つえ / walking stick
体位変換 / たいいへんかん / changing body position
床ずれ / とこずれ / pressure sore
誤嚥 / ごえん / food or drink entering the airway
麻痺 / まひ / paralysis
認知症 / にんちしょう / dementia
見守り / みまもり / watching over someone
血圧 / けつあつ / blood pressure`,
  wordsBridge: ['「{誤嚥|ごえん}」の{意味|いみ}はどれですか。', 'Food or drink goes into the airway instead of the stomach.', '{体|からだ}を{起|お}こしますね。よろしいですか。', 'I am going to raise you up. Is that all right?'],
  knowledge: {
    texts: [['Dignity and independence', 'Care supports the person’s own life. Ask before you touch, explain what you will do, let the person choose, and let them do what they can still do. Doing everything for them makes them weaker.'], ['Weak side and strong side', 'The paralysed side is 患側. The strong side is 健側. Clothes: take off from the strong side, put on from the weak side (脱健着患). Stand on the weak side when you support someone who walks.'], ['Safe eating', 'Sit upright, chin slightly down, feet on the floor. Give small amounts, and check that the person has swallowed before the next bite. After the meal, keep the upper body raised for about 30 minutes.']],
    bridge: ['{右片麻痺|みぎかたまひ}の{人|ひと}が{服|ふく}を{着|き}ます。どちらから{着|き}ますか。', 'Right-side paralysis: put clothes on from the right, the weak side.', 'お{茶|ちゃ}をどうぞ。ゆっくり{飲|の}んでください。', 'Here is your tea. Please drink slowly.'],
    questions: [
      ['Basics of care', '{介護|かいご}で{大切|たいせつ}な{考|かんが}え{方|かた}はどれですか。', 'Which idea is important in care?', [['できることは{自分|じぶん}でしてもらう', 'Let people do what they can themselves'], ['{全部|ぜんぶ}{介護|かいご}{職|しょく}がする', 'The care worker does everything'], ['{早|はや}く{終|お}わらせることだけ{考|かんが}える', 'Think only about finishing fast'], ['{利用者|りようしゃ}の{意見|いけん}を{聞|き}かない', 'Do not listen to the user']], 'Using their own strength keeps people independent.'],
      ['Basics of care', '{利用者|りようしゃ}の{病気|びょうき}について、{友|とも}だちに{話|はな}してもいいですか。', 'May you tell a friend about a user’s illness?', [['{話|はな}してはいけない', 'No, you must not'], ['{名前|なまえ}だけならいい', 'The name alone is fine'], ['SNSならいい', 'It is fine on social media'], ['{家|いえ}でなら{話|はな}していい', 'It is fine at home']], 'This is confidential, even after you leave the job.'],
      ['Dressing and moving', '{左片麻痺|ひだりかたまひ}の{人|ひと}が{上着|うわぎ}を{脱|ぬ}ぎます。どちらから{脱|ぬ}ぎますか。', 'A person with left-side paralysis takes off a jacket. Which side first?', [['{右側|みぎがわ}', 'The right side'], ['{左側|ひだりがわ}', 'The left side'], ['{両方|りょうほう}いっしょに', 'Both together'], ['どちらでも{同|おな}じ', 'Either is the same']], 'Take off from the strong side, put on from the weak side.'],
      ['Dressing and moving', '{片|かた}{麻痺|まひ}の{人|ひと}がベッドから{車|くるま}いすに{移|うつ}ります。{車|くるま}いすはどこに{置|お}きますか。', 'A person with one-side paralysis moves from bed to a wheelchair. Where do you put it?', [['{健側|けんそく}', 'On the strong side'], ['{患側|かんそく}', 'On the weak side'], ['{部屋|へや}の{外|そと}', 'Outside the room'], ['ベッドの{下|した}', 'Under the bed']], 'They can hold and stand with the strong side.'],
      ['Eating and swallowing', '{食事|しょくじ}のとき、{安全|あんぜん}な{姿勢|しせい}はどれですか。', 'Which posture is safe for eating?', [['{体|からだ}を{起|お}こして、あごを{少|すこ}し{引|ひ}く', 'Upright, chin slightly down'], ['{仰向|あおむ}けに{寝|ね}る', 'Lying flat on the back'], ['あごを{上|あ}げる', 'Chin up'], ['{体|からだ}を{横|よこ}に{倒|たお}す', 'Leaning over to one side']], 'Chin up opens the airway and makes choking more likely.'],
      ['Body and mind', '{床|とこ}ずれを{防|ふせ}ぐ{方法|ほうほう}はどれですか。', 'How do you prevent pressure sores?', [['{定期|ていき}{的|てき}に{体|からだ}の{向|む}きを{変|か}える', 'Change the body position regularly'], ['{同|おな}じ{姿勢|しせい}で{長|なが}く{寝|ね}る', 'Stay in one position for a long time'], ['シーツをぬれたままにする', 'Leave the sheet wet'], ['{食事|しょくじ}を{減|へ}らす', 'Give less food']], 'Constant pressure stops blood reaching the skin. Dry skin and good food help too.'],
      ['Body and mind', '{認知症|にんちしょう}の{人|ひと}が「ごはんを{食|た}べていない」と{言|い}います。さっき{食|た}べました。どうしますか。', 'A person with dementia says they have not eaten, but they have. What do you do?', [['{否定|ひてい}しないで{話|はなし}を{聞|き}く', 'Listen without denying it'], ['「{食|た}べました」と{強|つよ}く{言|い}う', 'Say firmly “You ate”'], ['{怒|おこ}る', 'Get angry'], ['{無視|むし}する', 'Ignore them']], 'The feeling is real to them. Listen, then offer tea or talk about something else.'],
    ],
  },
  practice: {
    texts: [['Watch, stop, report', 'Before a bath or a move, look at the face, ask how the person feels and check the temperature and blood pressure if that is your workplace’s rule. If something is different from usual, stop and tell the nurse or leader.'], ['Using a wheelchair', 'Lock both brakes before the person sits down or stands up. Lift the footrests first. Go down a steep slope backwards, slowly.']],
    questions: [
      ['Safe care', '{車|くるま}いすに{座|すわ}ってもらう{前|まえ}に、{何|なに}をしますか。', 'What do you do before a person sits in a wheelchair?', [['ブレーキをかける', 'Put on the brakes'], ['{足|あし}をのせる{台|だい}を{下|さ}げる', 'Lower the footrests'], ['{車|くるま}いすを{動|うご}かす', 'Move the wheelchair'], ['{電気|でんき}を{消|け}す', 'Turn off the light']], 'The chair must not move. Footrests go down after the person is seated.'],
      ['Safe care', '{急|きゅう}な{坂|さか}を{車|くるま}いすで{下|お}ります。どうしますか。', 'You go down a steep slope with a wheelchair. How?', [['{後|うし}ろ{向|む}きでゆっくり{下|お}りる', 'Backwards and slowly'], ['{前向|まえむ}きで{速|はや}く{下|お}りる', 'Forwards and fast'], ['{手|て}を{離|はな}す', 'Let go'], ['{利用者|りようしゃ}に{立|た}ってもらう', 'Ask the user to stand up']], 'Going forwards, the person could fall out.'],
      ['Safe care', '{入浴|にゅうよく}のとき、お{湯|ゆ}の{温度|おんど}はどう{確認|かくにん}しますか。', 'How do you check the bath water temperature?', [['{介護|かいご}{職|しょく}が{先|さき}に{手|て}で{確認|かくにん}する', 'The care worker checks by hand first'], ['{利用者|りようしゃ}に{先|さき}に{入|はい}ってもらう', 'Let the user go in first'], ['{色|いろ}を{見|み}る', 'Look at the color'], ['{確認|かくにん}しない', 'Do not check']], 'Also let the person feel the water on the strong side before they get in.'],
      ['Safe care', '{食事|しょくじ}{中|ちゅう}に{急|きゅう}に{苦|くる}しそうになり、{声|こえ}が{出|で}ません。はじめに{何|なに}をしますか。', 'During a meal a person suddenly cannot breathe or speak. What do you do first?', [['{大|おお}きな{声|こえ}で{助|たす}けを{呼|よ}び、すぐ{対応|たいおう}する', 'Call loudly for help and act at once'], ['{水|みず}をたくさん{飲|の}ませる', 'Give a lot of water'], ['{食事|しょくじ}を{続|つづ}ける', 'Continue the meal'], ['{寝|ね}かせて{休|やす}ませる', 'Lay them down to rest']], 'It may be choking. Do not give water. Follow the emergency steps you were trained in.'],
    ],
  },
  work: {
    texts: [['Records that help', 'Write facts: the time, what you saw, what you did. 「10時、右ひざが赤い。看護師に報告」 is useful. 「元気がないと思う」 needs a reason.']],
    bridge: ['{記録|きろく}に{書|か}くのは{事実|じじつ}ですか、{想像|そうぞう}ですか。', 'Write facts, not guesses.', '{田中|たなか}さんの{様子|ようす}がいつもと{違|ちが}います。', 'Mr. Tanaka does not seem the same as usual.'],
    questions: [
      ['Communication', '{耳|みみ}が{聞|き}こえにくい{人|ひと}と{話|はな}します。どうしますか。', 'You talk with someone who is hard of hearing. What do you do?', [['{正面|しょうめん}から、ゆっくり、はっきり{話|はな}す', 'Face them and speak slowly and clearly'], ['{後|うし}ろから{大声|おおごえ}で{話|はな}す', 'Shout from behind'], ['{早口|はやくち}で{話|はな}す', 'Speak fast'], ['{話|はな}さない', 'Do not speak']], 'They can see your mouth and face. A very high, loud voice is harder to hear.'],
      ['Communication', '{部屋|へや}に{入|はい}るとき、はじめに{何|なに}をしますか。', 'What do you do first when you enter a room?', [['ノックして、{声|こえ}をかける', 'Knock and speak to the person'], ['だまって{入|はい}る', 'Go in silently'], ['すぐ{布団|ふとん}を{取|と}る', 'Pull off the bedding at once'], ['{窓|まど}を{開|あ}ける', 'Open the window']], 'The room is the person’s home.'],
      ['Communication', '{利用者|りようしゃ}が{転|ころ}びました。どうしますか。', 'A user has fallen. What do you do?', [['{動|うご}かさずに{様子|ようす}を{見|み}て、すぐ{看護|かんご}{師|し}や{職員|しょくいん}を{呼|よ}ぶ', 'Do not move them; check them and call the nurse or staff at once'], ['すぐに{立|た}たせる', 'Stand them up at once'], ['だれにも{言|い}わない', 'Tell nobody'], ['{次|つぎ}の{日|ひ}に{報告|ほうこく}する', 'Report it the next day']], 'A bone may be broken. Report every fall, even with no injury.'],
    ],
  },
})
