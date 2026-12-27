import { jobModule } from './shared.ts'

export const ssw2Fishery = jobModule(2, 'fishery', {
  summary: 'Lead work on a boat or at a fish farm',
  exam: [['The test', 'Fishery (漁業) or aquaculture (養殖業), each with knowledge and practical parts, in Japanese.'], ['Work experience and Japanese', 'The published guidelines ask for two years or more of experience in Japan as a person who assists in managing the work, and JLPT N3 or higher. Technical intern training does not count as this experience.']],
  examQuestions: [
    ['Know your exam', '{漁業|ぎょぎょう}の2{号|ごう}で{必要|ひつよう}な{日本|にほん}{語|ご}のレベルは？', 'Which Japanese level does SSW 2 fishery need?', [['JLPT N3{以上|いじょう}', 'JLPT N3 or higher'], ['JLPT N5', ''], ['ひらがなだけ', 'Only hiragana'], ['{必要|ひつよう}ない', 'None']], 'You also need experience in managing the work.'],
  ],
  words: `
操業 / そうぎょう / fishing operation
漁場 / ぎょじょう / fishing ground
魚群探知機 / ぎょぐんたんちき / fish finder
漁獲枠 / ぎょかくわく / catch quota
禁漁期 / きんりょうき / closed season
給餌 / きゅうじ / feeding
溶存酸素 / ようぞんさんそ / dissolved oxygen
魚病 / ぎょびょう / fish disease
歩留まり / ぶどまり / yield
航海当直 / こうかいとうちょく / navigation watch
救難信号 / きゅうなんしんごう / distress signal
資源管理 / しげんかんり / resource management`,
  wordsBridge: ['「{漁獲枠|ぎょかくわく}」とは{何|なん}ですか。', 'The largest amount you are allowed to catch.', '{溶存酸素|ようぞんさんそ}が{下|さ}がっています。{給餌|きゅうじ}を{止|と}めてください。', 'Dissolved oxygen is falling. Please stop feeding.'],
  knowledge: {
    texts: [['Fish for the future', 'Size limits, closed seasons, quotas and gear rules protect stocks. The leader records the catch correctly: species, amount, place and date.'], ['Reading the water', 'Warm water holds less oxygen, while fish use more. In summer check oxygen early in the morning, when it is lowest. In a red tide, stop feeding and follow the plan.'], ['Feed conversion', 'Feed used ÷ weight gained shows how well fish use feed. If 150 kg of feed gives 100 kg of growth, the figure is 1.5. Lower is better.']],
    bridge: ['{夏|なつ}の{早朝|そうちょう}に{酸素|さんそ}を{測|はか}る{理由|りゆう}は？', 'Plants use oxygen at night, so it is lowest at dawn.', '{風|かぜ}が{強|つよ}くなる{前|まえ}に、{網|あみ}を{上|あ}げましょう。', 'Let’s pull in the net before the wind gets stronger.'],
    questions: [
      ['Resources and rules', '{漁獲枠|ぎょかくわく}に{近|ちか}づいています。リーダーはどうしますか。', 'The catch is near the quota. What does the leader do?', [['{正|ただ}しく{報告|ほうこく}し、{操業|そうぎょう}の{計画|けいかく}を{見直|みなお}す', 'Report correctly and review the fishing plan'], ['{少|すく}なく{報告|ほうこく}する', 'Report less'], ['{夜|よる}に{多|おお}くとる', 'Catch more at night'], ['ほかの{魚|さかな}の{名前|なまえ}で{書|か}く', 'Write another species name']], 'False reports are a crime and damage the whole port.'],
      ['Resources and rules', '{禁漁期|きんりょうき}を{決|き}める{主|おも}な{理由|りゆう}は？', 'What is the main reason for a closed season?', [['{魚|さかな}が{卵|たまご}を{産|う}み、{増|ふ}えるのを{守|まも}るため', 'To protect fish while they spawn and increase'], ['{漁師|りょうし}が{旅行|りょこう}するため', 'So fishers can travel'], ['{海|うみ}をきれいに{見|み}せるため', 'To make the sea look clean'], ['{値段|ねだん}を{下|さ}げるため', 'To lower prices']], 'It keeps fishing possible in the future.'],
      ['Fish farm management', '{水温|すいおん}が{上|あ}がると、{水|みず}の{中|なか}の{酸素|さんそ}はどうなりますか。', 'What happens to oxygen in water when the temperature rises?', [['とける{量|りょう}が{減|へ}る', 'Less can dissolve'], ['とける{量|りょう}が{増|ふ}える', 'More can dissolve'], ['{変|か}わらない', 'No change'], ['{塩|しお}になる', 'It becomes salt']], 'At the same time fish need more oxygen, so summer is dangerous.'],
      ['Fish farm management', '{餌|えさ}を240kg{使|つか}い、{魚|さかな}の{体重|たいじゅう}が{全部|ぜんぶ}で160kg{増|ふ}えました。{増肉係数|ぞうにくけいすう}は？', 'You used 240 kg of feed and the fish gained 160 kg. What is the feed conversion ratio?', [['1.5', ''], ['0.67', ''], ['2.4', ''], ['80', '']], '240 ÷ 160 = 1.5.'],
      ['Fish farm management', '{魚病|ぎょびょう}の{薬|くすり}を{使|つか}うとき、{必|かなら}ず{守|まも}ることは？', 'What must you follow when you use fish medicine?', [['{使|つか}える{魚種|ぎょしゅ}、{量|りょう}、{出荷|しゅっか}{前|まえ}に{休|やす}む{期間|きかん}', 'Permitted species, dose and withdrawal period before shipping'], ['{多|おお}めに{使|つか}うこと', 'Using more than needed'], ['{記録|きろく}しないこと', 'Not recording it'], ['すぐ{出荷|しゅっか}すること', 'Shipping at once']], 'Residues in food are illegal.'],
      ['Quality', '{魚|さかな}の「{活|い}け{締|じ}め」の{目的|もくてき}は？', 'What is the purpose of 活け締め (quick killing and bleeding)?', [['{鮮度|せんど}と{味|あじ}を{長|なが}く{保|たも}つ', 'To keep freshness and taste longer'], ['{重|おも}さを{増|ふ}やす', 'To add weight'], ['{色|いろ}を{黒|くろ}くする', 'To make it black'], ['{骨|ほね}をなくす', 'To remove bones']], 'Less stress and less blood slow the loss of quality.'],
    ],
  },
  practice: {
    texts: [['The decision to turn back', 'Weather gets worse faster than a boat gets home. Decide the limit of wind, waves and visibility before you leave port, and keep to it.']],
    questions: [
      ['Decisions at sea', '{予報|よほう}より{早|はや}く{風|かぜ}が{強|つよ}くなりました。{漁|りょう}はまだ{少|すく}ないです。どうしますか。', 'The wind rises earlier than forecast. The catch is still small. What do you do?', [['{決|き}めた{基準|きじゅん}に{従|したが}い、{船長|せんちょう}と{相談|そうだん}して{早|はや}く{帰港|きこう}する', 'Follow the set limit, talk with the captain and return early'], ['たくさんとれるまで{続|つづ}ける', 'Continue until the catch is large'], ['{救命|きゅうめい}{胴衣|どうい}を{脱|ぬ}いで{急|いそ}ぐ', 'Take off life jackets and hurry'], ['{連絡|れんらく}を{切|き}る', 'Cut communication']], 'No catch is worth a crew.'],
      ['Decisions at sea', '{航海当直|こうかいとうちょく}{中|なか}に、{別|べつ}の{船|ふね}が{近|ちか}づいています。どうしますか。', 'During your watch another vessel comes closer. What do you do?', [['{見張|みは}りとレーダーで{動|うご}きを{確認|かくにん}し、{早|はや}めに{避|さ}けて{船長|せんちょう}に{知|し}らせる', 'Check its movement by lookout and radar, act early and tell the captain'], ['{相手|あいて}が{避|さ}けるのを{待|ま}つだけ', 'Only wait for the other to move'], ['{当直|とうちょく}を{離|はな}れる', 'Leave the watch'], ['ライトを{全部|ぜんぶ}{消|け}す', 'Turn off all lights']], 'A steady bearing with falling distance means a collision course.'],
      ['Decisions at sea', '{養殖|ようしょく}いけすで、{死|し}ぬ{魚|さかな}が{急|きゅう}に{増|ふ}えました。{最初|さいしょ}にすることは？', 'Deaths at a fish pen suddenly increase. What comes first?', [['{給餌|きゅうじ}を{止|と}め、{水質|すいしつ}を{測|はか}り、{魚|さかな}を{検査|けんさ}に{出|だ}す', 'Stop feeding, measure water quality and send fish for testing'], ['{餌|えさ}を2{倍|ばい}にする', 'Double the feed'], ['ほかのいけすに{移|うつ}す', 'Move them to other pens'], ['{記録|きろく}しない', 'Do not record it']], 'Moving fish could spread disease.'],
      ['Decisions at sea', '1{箱|はこ}に{魚|さかな}を15kg{入|い}れます。900kgには{何|なん}{箱|はこ}{必要|ひつよう}ですか。', 'One box holds 15 kg of fish. How many boxes for 900 kg?', [['60{箱|はこ}', ''], ['45{箱|はこ}', ''], ['90{箱|はこ}', ''], ['135{箱|はこ}', '']], '900 ÷ 15 = 60.'],
    ],
  },
  work: {
    texts: [],
    bridge: ['{出港|しゅっこう}{前|まえ}の{確認|かくにん}を、どう{進|すす}めますか。', 'Life jackets, engine, radio, weather, roles, and each person’s health.', '{全員|ぜんいん}、{体調|たいちょう}はどうですか。', 'How is everyone feeling?'],
    questions: [
      ['Leading the crew', '{新|あたら}しい{船員|せんいん}が{船酔|ふなよ}いで{動|うご}けません。どうしますか。', 'A new crew member is seasick and cannot move. What do you do?', [['{危|あぶ}ない{作業|さぎょう}から{外|はず}し、{安全|あんぜん}な{場所|ばしょ}で{休|やす}ませて{様子|ようす}を{見|み}る', 'Take them off dangerous work, let them rest in a safe place and watch them'], ['{甲板|かんぱん}で{一人|ひとり}にする', 'Leave them alone on deck'], ['{無理|むり}に{作業|さぎょう}させる', 'Force them to work'], ['{笑|わら}う', 'Laugh']], 'A weak person on deck can fall into the sea.'],
      ['Leading the crew', '{網|あみ}を{巻|ま}く{作業|さぎょう}の{前|まえ}に、リーダーが{全員|ぜんいん}と{決|き}めておくことは？', 'What does a leader agree on with everyone before hauling a net?', [['{合図|あいず}、{立|た}つ{場所|ばしょ}、{非常|ひじょう}{停止|ていし}をする{人|ひと}', 'Signals, places to stand and who stops the machine'], ['{夕食|ゆうしょく}', 'Dinner'], ['{帰|かえ}りの{電車|でんしゃ}', 'The train home'], ['{服|ふく}の{色|いろ}', 'Clothes color']], 'Three things, thirty seconds, fewer lost hands.'],
    ],
  },
})
