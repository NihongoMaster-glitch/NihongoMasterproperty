import { jobModule } from './shared.ts'

export const ssw1FoodManufacturing = jobModule(1, 'food-manufacturing', {
  summary: 'Make food safely in a factory',
  exam: [['What to study', 'Food safety and hygiene (衛生管理), HACCP, quality and process control, and safety at work (労働安全衛生).'], ['The test', 'OTAFF gives the test, with knowledge and practical parts. The official questions are not published, so study from the official text.'], ['A change is coming', 'From 1 April 2027 the field is planned to split into two divisions: food and beverage manufacturing, and seafood processing (水産加工業). Ask staff which one fits your job.']],
  examQuestions: [
    ['Know your exam', '{飲食料|いんしょくりょう}{品|ひん}{製造業|せいぞうぎょう}でいちばん{大切|たいせつ}な{勉強|べんきょう}は？', 'What is the most important subject in this field?', [['{食品|しょくひん}の{衛生|えいせい}と{安全|あんぜん}', 'Food hygiene and safety'], ['{車|くるま}の{運転|うんてん}', 'Driving'], ['{絵|え}のかき{方|かた}', 'Drawing'], ['{外国|がいこく}の{歴史|れきし}', 'Foreign history']], 'Hygiene appears in knowledge, practical and everyday work.'],
  ],
  words: `
製造 / せいぞう / manufacturing
原材料 / げんざいりょう / raw materials
衛生 / えいせい / hygiene
殺菌 / さっきん / killing germs
加熱 / かねつ / heating
冷却 / れいきゃく / cooling
包装 / ほうそう / packaging
異物混入 / いぶつこんにゅう / foreign objects in food
金属探知機 / きんぞくたんちき / metal detector
作業着 / さぎょうぎ / work clothes
交差汚染 / こうさおせん / cross-contamination
温度 / おんど / temperature
計量 / けいりょう / weighing, measuring
表示 / ひょうじ / labelling
廃棄 / はいき / disposal`,
  wordsBridge: ['「{異物混入|いぶつこんにゅう}」とは{何|なん}ですか。', 'Something that is not food gets into the product.', '{手|て}を{洗|あら}ってから{入|はい}ってください。', 'Please wash your hands before you come in.'],
  knowledge: {
    texts: [['HACCP', 'HACCP finds the dangers in each step and controls the most important steps (CCP), such as heating and metal detection. You measure, record, and act when a value is outside the limit.'], ['Three kinds of danger', 'Biological: germs and viruses. Chemical: detergent, allergens. Physical: metal, glass, hair, plastic.'], ['Before you enter', 'Work clothes, cap over all hair, mask, clean shoes. No rings, watches, false nails or phones. Use the sticky roller, wash hands, disinfect, go through the air shower.']],
    bridge: ['{加熱|かねつ}の{温度|おんど}が{基準|きじゅん}より{低|ひく}かったです。どうしますか。', 'Stop the product, report it and follow the set action.', '{温度|おんど}を{記録|きろく}しました。', 'I have recorded the temperature.'],
    questions: [
      ['HACCP', 'HACCPで{特|とく}に{大切|たいせつ}な{管理|かんり}をする{工程|こうてい}を{何|なん}と{言|い}いますか。', 'What is the most important control step in HACCP called?', [['{重要|じゅうよう}{管理|かんり}{点|てん}（CCP）', 'Critical control point (CCP)'], ['{休憩|きゅうけい}{時間|じかん}', 'Break time'], ['{入口|いりぐち}', 'Entrance'], ['{出荷|しゅっか}{先|さき}', 'Delivery address']], 'Heating is a common CCP because it kills germs.'],
      ['HACCP', '{金属|きんぞく}は、どの{種類|しゅるい}の{危険|きけん}ですか。', 'Which kind of danger is metal?', [['{物理|ぶつり}{的|てき}な{危険|きけん}', 'Physical'], ['{生物|せいぶつ}{的|てき}な{危険|きけん}', 'Biological'], ['{化学|かがく}{的|てき}な{危険|きけん}', 'Chemical'], ['{危険|きけん}ではない', 'Not a danger']], 'Glass, stones and hard plastic are physical dangers too.'],
      ['HACCP', '{温度|おんど}を{記録|きろく}する{理由|りゆう}は{何|なん}ですか。', 'Why do you record temperatures?', [['{安全|あんぜん}に{作|つく}ったことを{後|あと}で{確認|かくにん}できるから', 'So you can prove later that it was made safely'], ['{時間|じかん}を{使|つか}うため', 'To use up time'], ['{字|じ}の{練習|れんしゅう}のため', 'To practise writing'], ['{上司|じょうし}が{好|す}きだから', 'Because the boss likes it']], 'Write the real value at the real time. Never fill it in later.'],
      ['Hygiene', '{工場|こうじょう}に{入|はい}る{前|まえ}に、{外|はず}す{物|もの}はどれですか。', 'What do you take off before you enter the factory?', [['{指輪|ゆびわ}や{時計|とけい}', 'Rings and watches'], ['{帽子|ぼうし}', 'Cap'], ['マスク', 'Mask'], ['{作業着|さぎょうぎ}', 'Work clothes']], 'They hold germs and can fall into food.'],
      ['Hygiene', '{加熱|かねつ}した{食品|しょくひん}と{生|なま}の{材料|ざいりょう}を、どう{置|お}きますか。', 'How do you place cooked food and raw materials?', [['{場所|ばしょ}を{分|わ}けて{置|お}く', 'In separate places'], ['{同|おな}じ{台|だい}に{重|かさ}ねる', 'Stacked on one table'], ['{同|おな}じ{箱|はこ}に{入|い}れる', 'In the same box'], ['{床|ゆか}に{並|なら}べる', 'On the floor']], 'This prevents cross-contamination.'],
      ['Hygiene', '{食|しょく}{中毒|ちゅうどく}の{菌|きん}がよく{増|ふ}える{温度|おんど}はどれですか。', 'At which temperature do food poisoning germs grow fast?', [['30〜40℃', '30 to 40°C'], ['−20℃', '−20°C'], ['0℃', '0°C'], ['90℃', '90°C']], 'Cool cooked food quickly through this range.'],
      ['Labels and allergens', '{小麦|こむぎ}を{使|つか}った{後|あと}、{小麦|こむぎ}を{使|つか}わない{商品|しょうひん}を{作|つく}ります。{何|なに}をしますか。', 'After a product with wheat you make one without wheat. What do you do?', [['{機械|きかい}と{道具|どうぐ}をよく{洗|あら}う', 'Wash the machine and tools well'], ['そのまま{作|つく}る', 'Start as it is'], ['{少|すこ}しだけなら{問題|もんだい}ないと{思|おも}う', 'Think a little is fine'], ['{表示|ひょうじ}を{消|け}す', 'Remove the label']], 'Even a trace can cause a serious reaction.'],
    ],
  },
  practice: {
    texts: [['Machines in a food factory', 'Slicers, mixers and conveyors cause many injuries. Turn off the power and unplug before cleaning. Never put your hand in while it is moving, even to save the product.']],
    questions: [
      ['Judgment in the factory', '{金属探知機|きんぞくたんちき}が{鳴|な}りました。どうしますか。', 'The metal detector sounds. What do you do?', [['その{商品|しょうひん}を{分|わ}けて、{責任|せきにん}{者|しゃ}に{報告|ほうこく}する', 'Separate the product and report it'], ['もう{一|いち}{度|ど}{流|なが}して、{鳴|な}らなければ{出荷|しゅっか}する', 'Run it again and ship it if it is quiet'], ['{音|おと}を{止|と}めて{続|つづ}ける', 'Turn off the sound and continue'], ['{開|あ}けて{食|た}べてみる', 'Open it and taste it']], 'Set it aside. The person in charge decides by the procedure.'],
      ['Judgment in the factory', '{手袋|てぶくろ}に{小|ちい}さい{穴|あな}があります。どうしますか。', 'There is a small hole in your glove. What do you do?', [['{作業|さぎょう}を{止|と}めて{替|か}え、{破片|はへん}がないか{確認|かくにん}する', 'Stop, change it and check for a missing piece'], ['そのまま{続|つづ}ける', 'Continue'], ['テープをはる', 'Put tape on it'], ['{昼休|ひるやす}みに{替|か}える', 'Change it at lunch']], 'A piece may already be in the product.'],
      ['Judgment in the factory', 'スライサーを{掃除|そうじ}します。はじめに{何|なに}をしますか。', 'You clean a slicer. What do you do first?', [['{電源|でんげん}を{切|き}って、プラグを{抜|ぬ}く', 'Turn it off and unplug it'], ['{刃|は}を{手|て}で{触|さわ}る', 'Touch the blade'], ['{水|みず}をかける', 'Pour water on it'], ['{動|うご}かしながらふく', 'Wipe it while it runs']], 'Then use cut-resistant gloves for the blade.'],
      ['Judgment in the factory', '{朝|あさ}から{吐|は}き{気|け}があります。どうしますか。', 'You have felt sick since the morning. What do you do?', [['{作業|さぎょう}の{前|まえ}に{責任|せきにん}{者|しゃ}に{言|い}う', 'Tell the person in charge before work'], ['だまって{働|はたら}く', 'Work without saying anything'], ['マスクを{二|に}{枚|まい}する', 'Wear two masks'], ['{薬|くすり}を{飲|の}んで{働|はたら}く', 'Take medicine and work']], 'You may be sent home or moved to work without food.'],
    ],
  },
  work: {
    texts: [['The words on the wall', 'Factories use short signs: 手洗い徹底 wash hands properly, 関係者以外立入禁止 staff only, 土足禁止 no outdoor shoes, 高温注意 hot.']],
    bridge: ['「{土足|どそく}{禁止|きんし}」の{部屋|へや}に、{外|そと}の{靴|くつ}で{入|はい}ってもいいですか。', 'No. Change your shoes.', '{計量|けいりょう}をお{願|ねが}いします。500グラムです。', 'Please weigh it. It is 500 grams.'],
    questions: [
      ['Instructions and numbers', '「{関係|かんけい}{者|しゃ}{以外|いがい}{立入|たちいり}{禁止|きんし}」の{意味|いみ}はどれですか。', 'What does 関係者以外立入禁止 mean?', [['{働|はたら}いている{人|ひと}だけ{入|い}れる', 'Only staff may enter'], ['だれでも{入|い}れる', 'Anyone may enter'], ['{子|こ}どもだけ{入|い}れる', 'Only children may enter'], ['{走|はし}って{入|はい}る', 'Run in']], '以外 means “except”.'],
      ['Instructions and numbers', '{材料|ざいりょう}は、{商品|しょうひん}1{個|こ}に50g{必要|ひつよう}です。200{個|こ}{作|つく}ります。{何|なん}kg{必要|ひつよう}ですか。', 'One product needs 50 g. You make 200. How many kg do you need?', [['10kg', ''], ['1kg', ''], ['100kg', ''], ['5kg', '']], '50 × 200 = 10,000 g = 10 kg.'],
      ['Instructions and numbers', '{床|ゆか}に{落|お}ちた{商品|しょうひん}はどうしますか。', 'What do you do with a product that fell on the floor?', [['{決|き}められた{入|い}れ{物|もの}に{廃棄|はいき}して、{数|すう}を{報告|ほうこく}する', 'Dispose of it in the set container and report the number'], ['ふいて{戻|もど}す', 'Wipe it and put it back'], ['{洗|あら}って{出荷|しゅっか}する', 'Wash it and ship it'], ['{食|た}べる', 'Eat it']], 'The number matters for the record.'],
    ],
  },
})
