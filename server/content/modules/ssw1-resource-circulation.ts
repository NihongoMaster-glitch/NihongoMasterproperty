import { jobModule } from './shared.ts'

export const ssw1ResourceCirculation = jobModule(1, 'resource-circulation', {
  summary: 'A new field for SSW 1',
  exam: [['A new field', 'Resource circulation is for work at waste treatment facilities: sorting, crushing and recycling. The environment ministry plans to start accepting workers around April 2027. Ask staff about test dates before you plan.'], ['What to study', 'Kinds of waste, sorting, crushing and pressing, recycling, fire prevention and safety with heavy machines.'], ['This module will change', 'The official study text for a new field can change quickly. Nexora Academy will update this module when the final test details are published.']],
  examQuestions: [
    ['Know your exam', '{資源|しげん}{循環|じゅんかん}の{仕事|しごと}はどれですか。', 'Which work belongs to resource circulation?', [['{廃棄物|はいきぶつ}を{選別|せんべつ}して、{資源|しげん}にする', 'Sort waste and turn it into resources'], ['ホテルで{受付|うけつけ}をする', 'Work at a hotel desk'], ['{米|こめ}を{作|つく}る', 'Grow rice'], ['{飛行|ひこう}{機|き}を{整備|せいび}する', 'Maintain aircraft']], 'Waste becomes raw material again.'],
  ],
  words: `
廃棄物 / はいきぶつ / waste
資源 / しげん / resources
選別 / せんべつ / sorting
破砕 / はさい / crushing
圧縮 / あっしゅく / pressing, compacting
再利用 / さいりよう / reuse
産業廃棄物 / さんぎょうはいきぶつ / industrial waste
一般廃棄物 / いっぱんはいきぶつ / general waste
金属 / きんぞく / metal
廃プラスチック / はいぷらすちっく / waste plastic
可燃 / かねん / burnable
不燃 / ふねん / non-burnable
電池 / でんち / battery
重機 / じゅうき / heavy machine
防じんマスク / ぼうじんますく / dust mask`,
  wordsBridge: ['「{破砕|はさい}」とはどんな{作業|さぎょう}ですか。', 'Breaking waste into small pieces.', '{電池|でんち}が{入|はい}っています。{取|と}り{出|だ}してください。', 'There is a battery inside. Please take it out.'],
  knowledge: {
    texts: [['3R in order', 'Reduce (減らす) comes first, then reuse (くり返し使う), then recycle (資源に戻す). Burning and landfill are the last choices.'], ['Two kinds of waste', 'Industrial waste (産業廃棄物) comes from business activity and is defined by law. General waste (一般廃棄物) is everything else, such as household rubbish. They follow different rules and permits.'], ['The manifest', 'A manifest (マニフェスト) is the slip that follows industrial waste from the producer to final disposal. It proves that nothing was dumped on the way.']],
    bridge: ['3Rで、いちばん{先|さき}に{考|かんが}えることは？', 'Reduce: make less waste.', 'マニフェストを{確認|かくにん}しました。', 'I have checked the manifest.'],
    questions: [
      ['Waste and rules', '3Rの{順番|じゅんばん}として{正|ただ}しいものは？', 'What is the right order of the 3Rs?', [['{減|へ}らす → くり{返|かえ}し{使|つか}う →{資源|しげん}に{戻|もど}す', 'Reduce, reuse, recycle'], ['{資源|しげん}に{戻|もど}す → {減|へ}らす → くり{返|かえ}し{使|つか}う', 'Recycle, reduce, reuse'], ['くり{返|かえ}し{使|つか}う →{資源|しげん}に{戻|もど}す → {減|へ}らす', 'Reuse, recycle, reduce'], ['{燃|も}やす → うめる → {減|へ}らす', 'Burn, bury, reduce']], 'The best waste is waste that was never made.'],
      ['Waste and rules', 'マニフェストの{目的|もくてき}は{何|なん}ですか。', 'What is a manifest for?', [['{廃棄物|はいきぶつ}が{正|ただ}しく{処理|しょり}されたか{確認|かくにん}する', 'To confirm waste was treated properly'], ['{給料|きゅうりょう}を{計算|けいさん}する', 'To calculate pay'], ['{天気|てんき}を{記録|きろく}する', 'To record the weather'], ['{商品|しょうひん}を{宣伝|せんでん}する', 'To advertise products']], 'It helps prevent illegal dumping.'],
      ['Waste and rules', '{家庭|かてい}から{出|で}るごみは、ふつうどれですか。', 'What is household rubbish usually called?', [['{一般廃棄物|いっぱんはいきぶつ}', 'General waste'], ['{産業廃棄物|さんぎょうはいきぶつ}', 'Industrial waste'], ['{商品|しょうひん}', 'Products'], ['{原|げん}{材料|ざいりょう}', 'Raw materials']], 'Cities and towns are responsible for it.'],
      ['Sorting', '{磁石|じしゃく}で{選別|せんべつ}できる{物|もの}はどれですか。', 'Which can be sorted with a magnet?', [['{鉄|てつ}', 'Iron'], ['アルミニウム', 'Aluminium'], ['ガラス', 'Glass'], ['プラスチック', 'Plastic']], 'Aluminium is separated by another method, for example eddy current.'],
      ['Sorting', '{選別|せんべつ}が{悪|わる}いと、どうなりますか。', 'What happens if sorting is poor?', [['{資源|しげん}として{使|つか}えなくなる', 'It cannot be used as a resource'], ['{値段|ねだん}が{上|あ}がる', 'The price goes up'], ['{量|りょう}が{減|へ}る', 'The amount goes down'], ['もっときれいになる', 'It gets cleaner']], 'One wrong item can spoil a whole load.'],
      ['Sorting', 'リチウムイオン{電池|でんち}が、{破砕|はさい}{機|き}に{入|はい}ると{何|なに}が{起|お}きますか。', 'What can happen if a lithium-ion battery enters a crusher?', [['{発火|はっか}や{爆発|ばくはつ}', 'Fire or explosion'], ['{水|みず}が{出|で}る', 'Water comes out'], ['{音|おと}が{消|き}える', 'The sound stops'], ['{何|なに}も{起|お}きない', 'Nothing']], 'This is a main cause of fires at treatment plants.'],
      ['Sorting', '{電池|でんち}が{入|はい}っている{物|もの}はどれですか。', 'Which of these contains a battery?', [['{電子|でんし}たばこやモバイルバッテリー', 'E-cigarettes and power banks'], ['ガラスのびん', 'Glass bottles'], ['{新聞|しんぶん}{紙|し}', 'Newspaper'], ['{木|き}の{板|いた}', 'Wooden boards']], 'Look for small electronics, toys and cordless tools.'],
    ],
  },
  practice: {
    texts: [['On the sorting line', 'Wear cut-resistant gloves, safety glasses, helmet, safety shoes and a dust mask. Needles, broken glass, gas cans and batteries can appear at any time. Know where the emergency stop cord is.']],
    questions: [
      ['Safety at the plant', '{選別|せんべつ}ラインで、スプレー{缶|かん}を{見|み}つけました。どうしますか。', 'You find a spray can on the sorting line. What do you do?', [['{取|と}り{出|だ}して、{決|き}められた{場所|ばしょ}に{置|お}く', 'Take it out and put it in the set place'], ['そのまま{破砕|はさい}{機|き}に{流|なが}す', 'Let it go into the crusher'], ['{穴|あな}を{手|て}であける', 'Make a hole by hand'], ['{火|ひ}に{入|い}れる', 'Put it in a fire']], 'Gas left inside can explode.'],
      ['Safety at the plant', '{破砕|はさい}{機|き}に{物|もの}がつまりました。はじめに{何|なに}をしますか。', 'The crusher is blocked. What do you do first?', [['{停止|ていし}して{電源|でんげん}を{切|き}り、{責任|せきにん}{者|しゃ}に{知|し}らせる', 'Stop it, cut the power and tell the person in charge'], ['{中|なか}に{入|はい}って{押|お}す', 'Climb in and push'], ['{棒|ぼう}で{動|うご}かしながら{取|と}る', 'Use a stick while it runs'], ['もっと{物|もの}を{入|い}れる', 'Put more in']], 'Lock the power so nobody can start it.'],
      ['Safety at the plant', '{油圧|ゆあつ}ショベルが{作業|さぎょう}しています。{近|ちか}くを{通|とお}りたいです。どうしますか。', 'An excavator is working and you want to pass. What do you do?', [['{運転|うんてん}{者|しゃ}に{合図|あいず}して、{止|と}まってから{通|とお}る', 'Signal the driver and pass after it stops'], ['{後|うし}ろを{走|はし}って{通|とお}る', 'Run behind it'], ['アームの{下|した}を{通|とお}る', 'Go under the arm'], ['だまって{通|とお}る', 'Pass without a word']], 'The driver cannot see behind or beside the machine.'],
      ['Safety at the plant', 'ごみの{山|やま}から{煙|けむり}が{出|で}ています。どうしますか。', 'Smoke is coming from a pile of waste. What do you do?', [['すぐ{大声|おおごえ}で{知|し}らせ、{手順|てじゅん}どおりに{動|うご}く', 'Shout at once and follow the procedure'], ['{様子|ようす}を{見|み}て{昼|ひる}まで{待|ま}つ', 'Wait and see until noon'], ['{上|うえ}に{物|もの}をのせる', 'Put things on top'], ['{一人|ひとり}で{中|なか}を{掘|ほ}る', 'Dig into it alone']], 'A fire can burn deep inside the pile.'],
    ],
  },
  work: {
    texts: [['Neighbours matter', 'Noise, smell, dust and dirty roads cause complaints. Cover loads, wash wheels, close doors and keep to the working hours.']],
    bridge: ['トラックの{荷物|にもつ}にシートをかける{理由|りゆう}は？', 'So waste and dust do not fall or fly.', '{分|わ}け{方|かた}が{分|わ}かりません。{教|おし}えてください。', 'I do not know how to sort this. Please show me.'],
    questions: [
      ['Rules and reporting', '{中身|なかみ}が{分|わ}からない{液体|えきたい}の{容器|ようき}がありました。どうしますか。', 'There is a container of unknown liquid. What do you do?', [['{開|あ}けないで、{離|はな}れて{責任|せきにん}{者|しゃ}に{知|し}らせる', 'Do not open it; step away and tell the person in charge'], ['においをかぐ', 'Smell it'], ['{下水|げすい}に{流|なが}す', 'Pour it down the drain'], ['ほかの{液体|えきたい}とまぜる', 'Mix it with another liquid']], 'It may be acid, fuel or something poisonous.'],
      ['Rules and reporting', 'ごみの{中|なか}に、{使|つか}えそうな{時計|とけい}がありました。どうしますか。', 'You find a watch in the waste that still works. What do you do?', [['{持|も}って{帰|かえ}らないで、{報告|ほうこく}する', 'Do not take it home; report it'], ['{自分|じぶん}の{物|もの}にする', 'Keep it'], ['{友|とも}だちに{売|う}る', 'Sell it to a friend'], ['かくす', 'Hide it']], 'Taking items is not allowed, even from waste.'],
      ['Rules and reporting', 'トラックの{重|おも}さは、{荷物|にもつ}があると9トン、ないと4トンです。{荷物|にもつ}は{何|なん}トンですか。', 'A truck weighs 9 tons loaded and 4 tons empty. How heavy is the load?', [['5トン', ''], ['13トン', ''], ['4トン', ''], ['9トン', '']], '9 − 4 = 5. Weighbridges work this way.'],
    ],
  },
})
