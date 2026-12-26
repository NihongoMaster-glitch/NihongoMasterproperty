import { jobModule } from './shared.ts'

export const ssw2Accommodation = jobModule(2, 'accommodation', {
  summary: 'Run a shift and look after guests and staff',
  exam: [['The test', 'Knowledge and practical parts, in Japanese, on front desk, planning and PR, guest service and restaurant service, at the level of a person who leads several staff.'], ['Work experience', 'You need experience of leading staff in accommodation work. Read the tourism agency guidelines and ask staff what counts.']],
  examQuestions: [
    ['Know your exam', '{宿泊|しゅくはく}の2{号|ごう}で{求|もと}められる{役割|やくわり}は？', 'What role does SSW 2 accommodation ask for?', [['{複数|ふくすう}の{従業|じゅうぎょう}{員|いん}を{指導|しどう}しながら{働|はたら}くこと', 'Working while leading several staff'], ['{一人|ひとり}で{清掃|せいそう}だけすること', 'Only cleaning alone'], ['{建物|たてもの}を{作|つく}ること', 'Constructing the building'], ['{車|くるま}を{修理|しゅうり}すること', 'Repairing cars']], 'You must handle guests, staff and problems.'],
  ],
  words: `
稼働率 / かどうりつ / occupancy rate
売上 / うりあげ / sales
繁忙期 / はんぼうき / busy season
苦情対応 / くじょうたいおう / handling complaints
個人情報 / こじんじょうほう / personal information
避難誘導 / ひなんゆうどう / evacuation guidance
宿泊約款 / しゅくはくやっかん / accommodation terms
予約管理 / よやくかんり / booking control
人員配置 / じんいんはいち / staff allocation
販売促進 / はんばいそくしん / sales promotion
衛生管理 / えいせいかんり / hygiene control
接遇 / せつぐう / hospitality manners`,
  wordsBridge: ['「{稼働率|かどうりつ}」とは{何|なん}ですか。', 'The share of rooms that are sold.', '{本日|ほんじつ}は{満室|まんしつ}ですので、{応援|おうえん}をお{願|ねが}いします。', 'We are full today, so please send help.'],
  knowledge: {
    texts: [['Numbers a leader reads', 'Occupancy = rooms sold ÷ rooms available. Average daily rate = room sales ÷ rooms sold. High occupancy at a very low price may still lose money.'], ['Complaints', 'Listen without interrupting, apologize for the trouble, check the facts, offer what your authority allows, act fast, then record and share it. Do not promise what you cannot decide.'], ['Safety duties', 'Fire drills, exit checks, food hygiene records and the guest register are legal duties, not extra work.']],
    bridge: ['100{室|しつ}のうち80{室|しつ}が{売|う}れました。{稼働率|かどうりつ}は？', '80 ÷ 100 = 80%.', '{責任|せきにん}{者|しゃ}の{私|わたくし}がお{話|はなし}をお{伺|うかが}いいたします。', 'I am in charge. Please tell me what happened.'],
    questions: [
      ['Managing the hotel', '120{室|しつ}のうち90{室|しつ}が{売|う}れました。{稼働率|かどうりつ}は{何|なん}％ですか。', '90 of 120 rooms are sold. What is the occupancy rate?', [['75％', ''], ['90％', ''], ['80％', ''], ['30％', '']], '90 ÷ 120 = 0.75.'],
      ['Managing the hotel', '{同|おな}じ{部屋|へや}に{予約|よやく}が2{件|けん}{入|はい}っていました。{最初|さいしょ}にすることは？', 'Two bookings were made for the same room. What comes first?', [['{空室|くうしつ}や{近|ちか}くの{宿|やど}を{確認|かくにん}し、おわびして{代|か}わりを{案内|あんない}する', 'Check other rooms or nearby hotels, apologize and offer an alternative'], ['{後|あと}から{来|き}た{客|きゃく}を{帰|かえ}す', 'Send the later guest away'], ['{予約|よやく}の{記録|きろく}を{消|け}す', 'Delete the booking record'], ['{客|きゃく}{同士|どうし}で{話|はな}してもらう', 'Let the guests settle it']], 'Then find out why the system allowed it.'],
      ['Managing the hotel', '{食|しょく}{中毒|ちゅうどく}が{疑|うたが}われる{客|きゃく}が3{人|にん}{出|で}ました。どうしますか。', 'Three guests may have food poisoning. What do you do?', [['{提供|ていきょう}を{止|と}め、{医療|いりょう}と{保健|ほけん}{所|しょ}に{連絡|れんらく}し、{食品|しょくひん}と{記録|きろく}を{残|のこ}す', 'Stop serving, contact medical care and the health center, and keep food and records'], ['{薬|くすり}を{配|くば}って{終|お}わる', 'Give out medicine and finish'], ['{残|のこ}った{料理|りょうり}を{捨|す}てる', 'Throw away the leftover food'], ['{口止|くちど}めする', 'Ask them to keep quiet']], 'Samples and records help find the cause.'],
      ['Guests and law', 'お{客|きゃく}さまの{個人情報|こじんじょうほう}の{扱|あつか}いで、{正|ただ}しいものは？', 'Which is right for guests’ personal information?', [['{必要|ひつよう}な{人|ひと}だけが{見|み}られるように{管理|かんり}する', 'Control it so only people who need it can see it'], ['{名簿|めいぼ}をロビーに{置|お}く', 'Leave the register in the lobby'], ['{友人|ゆうじん}に{見|み}せる', 'Show it to friends'], ['SNSで{紹介|しょうかい}する', 'Post it online']], 'Lock papers, and never leave a screen open at the desk.'],
      ['Guests and law', '{家族|かぞく}ではない{人|ひと}が、{宿泊|しゅくはく}{客|きゃく}の{部屋|へや}のカギを{求|もと}めました。どうしますか。', 'A person who is not family asks for a guest’s key. What do you do?', [['{渡|わた}さず、{本人|ほんにん}に{確認|かくにん}する', 'Do not give it; check with the guest'], ['{名前|なまえ}を{言|い}えたら{渡|わた}す', 'Give it if they know the name'], ['{急|いそ}いでいるなら{渡|わた}す', 'Give it if they are in a hurry'], ['{部屋|へや}{番号|ばんごう}を{教|おし}える', 'Tell them the room number']], 'This protects guests from theft and violence.'],
      ['Promotion', '{外国|がいこく}{人|にん}{客|きゃく}を{増|ふ}やすための{方法|ほうほう}として、{最|もっと}も{適切|てきせつ}なものは？', 'What is the best way to attract more foreign guests?', [['{客|きゃく}の{国|くに}や{目的|もくてき}を{調|しら}べ、{多言語|たげんご}の{案内|あんない}と{予約|よやく}{方法|ほうほう}を{整|ととの}える', 'Study where guests come from and why, and prepare multilingual information and booking'], ['{日本|にほん}{語|ご}だけで{案内|あんない}する', 'Give information only in Japanese'], ['{口|くち}コミを{読|よ}まない', 'Do not read reviews'], ['{値段|ねだん}を{決|き}めない', 'Set no price']], 'Read reviews and answer them politely.'],
    ],
  },
  practice: {
    texts: [['In an emergency', 'Big earthquake: protect heads, stay away from glass, then check guests, exits, gas and lifts. Use simple Japanese and other languages: 「地震です。頭を守ってください。」']],
    questions: [
      ['Decisions on shift', '{夜中|よなか}に{火災|かさい}{報知|ほうち}{器|き}が{鳴|な}りました。{責任|せきにん}{者|しゃ}は{何|なに}をしますか。', 'The fire alarm sounds at night. What does the person in charge do?', [['{現場|げんば}を{確認|かくにん}し、119{番|ばん}と{避難誘導|ひなんゆうどう}を{同時|どうじ}に{指示|しじ}する', 'Check the place and order a 119 call and evacuation at the same time'], ['{朝|あさ}まで{待|ま}つ', 'Wait until morning'], ['{警報|けいほう}を{止|と}めて{寝|ね}る', 'Turn off the alarm and sleep'], ['{客|きゃく}に{確認|かくにん}してもらう', 'Ask guests to check']], 'Even if it may be false, prepare evacuation while you check.'],
      ['Decisions on shift', 'お{客|きゃく}さまが{大声|おおごえ}でスタッフをどなり{続|つづ}けています。どうしますか。', 'A guest keeps shouting at a staff member. What do you do?', [['{自分|じぶん}が{代|か}わり、{複数|ふくすう}で{対応|たいおう}し、{必要|ひつよう}なら{警備|けいび}や{警察|けいさつ}に{連絡|れんらく}する', 'Take over, respond with more than one person, and call security or police if needed'], ['スタッフ{一人|ひとり}に{任|まか}せる', 'Leave it to the staff member'], ['{全員|ぜんいん}で{無視|むし}する', 'Everyone ignores it'], ['{言|い}われたとおりお{金|かね}を{払|はら}う', 'Pay money as told']], 'Protecting staff from abuse is the employer’s duty.'],
      ['Decisions on shift', '{1人|ひとり}が1{時間|じかん}に2{室|しつ}{清掃|せいそう}します。5{人|にん}で40{室|しつ}{清掃|せいそう}するには、{何|なん}{時間|じかん}かかりますか。', 'One person cleans 2 rooms an hour. How long do 5 people need for 40 rooms?', [['4{時間|じかん}', '4 hours'], ['8{時間|じかん}', '8 hours'], ['2{時間|じかん}', '2 hours'], ['20{時間|じかん}', '20 hours']], '2 × 5 = 10 rooms an hour. 40 ÷ 10 = 4.'],
      ['Decisions on shift', '{口|くち}コミに「{朝食|ちょうしょく}の{待|ま}ち{時間|じかん}が{長|なが}い」と{何|なん}{度|ど}も{書|か}かれています。どうしますか。', 'Many reviews say breakfast waiting is long. What do you do?', [['{混|こ}む{時間|じかん}を{調|しら}べ、{席|せき}や{人員|じんいん}、{案内|あんない}の{方法|ほうほう}を{変|か}える', 'Study the busy time and change seating, staff and guidance'], ['{口|くち}コミを{消|け}してもらう', 'Ask to have reviews removed'], ['{朝食|ちょうしょく}をやめる', 'Stop breakfast'], ['{客|きゃく}に{早|はや}く{食|た}べるよう{言|い}う', 'Tell guests to eat faster']], 'Repeated comments show where the process fails.'],
    ],
  },
  work: {
    texts: [],
    bridge: ['{新人|しんじん}が{敬語|けいご}をまちがえました。どうしますか。', 'Teach the right phrase in private and practise it together.', '「{少々|しょうしょう}お{待|ま}ちください」と{言|い}うと、もっとていねいです。', 'It is more polite to say 少々お待ちください.'],
    questions: [
      ['Leading staff', '{新人|しんじん}がお{客|きゃく}さまの{前|まえ}で{失敗|しっぱい}しました。{良|よ}い{指導|しどう}は？', 'A new worker made a mistake in front of a guest. What is good guidance?', [['まずお{客|きゃく}さまに{対応|たいおう}し、{後|あと}で{個別|こべつ}に{教|おし}える', 'Help the guest first, then teach in private'], ['その{場|ば}で{大声|おおごえ}でしかる', 'Scold loudly on the spot'], ['{何|なに}も{教|おし}えない', 'Teach nothing'], ['ほかの{客|きゃく}に{話|はな}す', 'Tell other guests']], 'People learn better when they are not ashamed.'],
      ['Leading staff', '{繁忙期|はんぼうき}のシフトを{作|つく}るとき、{大切|たいせつ}なことは？', 'What matters when you make shifts for the busy season?', [['{予約|よやく}{数|すう}に{合|あ}わせて{人|ひと}を{配置|はいち}し、{休|やす}みも{確保|かくほ}する', 'Match staff to bookings and keep days off'], ['{同|おな}じ{人|ひと}を{毎日|まいにち}{働|はたら}かせる', 'Make the same person work every day'], ['{当日|とうじつ}に{全部|ぜんぶ}{決|き}める', 'Decide everything on the day'], ['{新人|しんじん}だけにする', 'Use only new staff']], 'Tired staff make mistakes and leave.'],
    ],
  },
})
