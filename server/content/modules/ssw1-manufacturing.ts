import { jobModule } from './shared.ts'

export const ssw1Manufacturing = jobModule(1, 'manufacturing', {
  summary: 'Make products in a factory',
  exam: [['The test', 'SSW 1 manufacturing has knowledge and practical parts, by work category. Machining and metal processing, electric and electronic assembly, and metal surface treatment are the best known. More categories have been added, so choose yours with staff.'], ['Japanese', 'You also need JFT-Basic, or JLPT N4 or higher.']],
  examQuestions: [
    ['Know your exam', '{試験|しけん}を{受|う}ける{前|まえ}に、{何|なに}を{確認|かくにん}しますか。', 'What do you check before you take the test?', [['{自分|じぶん}の{仕事|しごと}に{合|あ}う{業務|ぎょうむ}{区分|くぶん}', 'The category that matches your job'], ['{工場|こうじょう}の{色|いろ}', 'The color of the factory'], ['{会社|かいしゃ}の{昼|ひる}ごはん', 'The company lunch'], ['{社長|しゃちょう}の{年齢|ねんれい}', 'The president’s age']], 'The test category must match the work you will do.'],
  ],
  words: `
工場 / こうじょう / factory
部品 / ぶひん / part
組立て / くみたて / assembly
加工 / かこう / processing
旋盤 / せんばん / lathe
溶接 / ようせつ / welding
めっき / めっき / plating
寸法 / すんぽう / dimension
測る / はかる / to measure
不良品 / ふりょうひん / defective product
検査 / けんさ / inspection
停止 / ていし / stop
材料 / ざいりょう / material
手順書 / てじゅんしょ / work procedure sheet
保護具 / ほごぐ / protective equipment`,
  wordsBridge: ['「{不良品|ふりょうひん}」とは{何|なん}ですか。', 'A product that does not meet the standard.', 'この{部品|ぶひん}はここに{置|お}いてください。', 'Please put this part here.'],
  knowledge: {
    texts: [['Measuring', 'A steel rule reads to about 0.5 or 1 mm. A caliper (ノギス) reads to 0.05 or 0.01 mm. A micrometer (マイクロメータ) reads to 0.01 mm or finer. Wipe the part and check zero first.'], ['5S', '整理 throw away what is not needed. 整頓 give everything a place. 清掃 clean. 清潔 keep it clean. しつけ make it a habit.'], ['Three basic processes', 'Cutting removes metal, for example with a lathe or a drill. Welding joins metal with heat. Plating covers metal with a thin layer to stop rust.']],
    bridge: ['ノギスは{何|なに}をする{道具|どうぐ}ですか。', 'It measures length, thickness and diameter.', '{寸法|すんぽう}を{測|はか}ってください。', 'Please measure the size.'],
    questions: [
      ['Measuring', '0.01mmまで{測|はか}れる{道具|どうぐ}はどれですか。', 'Which tool measures to 0.01 mm?', [['マイクロメータ', 'Micrometer'], ['{巻尺|まきじゃく}', 'Tape measure'], ['はかり', 'Scale for weight'], ['{温度|おんど}{計|けい}', 'Thermometer']], 'A tape measure is for long, rough lengths.'],
      ['Measuring', '{図面|ずめん}に「20 ±0.2」とあります。{合格|ごうかく}はどれですか。', 'A drawing says 20 ±0.2. Which one passes?', [['20.1', ''], ['20.3', ''], ['19.7', ''], ['20.5', '']], 'The range is 19.8 to 20.2.'],
      ['Order and 5S', '「{整頓|せいとん}」はどれですか。', 'Which one is 整頓?', [['{物|もの}を{決|き}めた{場所|ばしょ}に{置|お}く', 'Put things in their set place'], ['{物|もの}を{全部|ぜんぶ}{捨|す}てる', 'Throw everything away'], ['{床|ゆか}をみがく', 'Polish the floor'], ['{早|はや}く{帰|かえ}る', 'Go home early']], 'Anyone should find a tool at once.'],
      ['Making things', '{旋盤|せんばん}はどうやって{加工|かこう}しますか。', 'How does a lathe work?', [['{材料|ざいりょう}を{回|まわ}して、{刃物|はもの}でけずる', 'The material turns and a tool cuts it'], ['{材料|ざいりょう}を{水|みず}で{洗|あら}う', 'It washes the material'], ['{材料|ざいりょう}を{冷|ひ}やす', 'It cools the material'], ['{材料|ざいりょう}に{色|いろ}をぬる', 'It paints the material']], 'It makes round parts such as shafts.'],
      ['Making things', 'めっきをする{目的|もくてき}はどれですか。', 'What is plating for?', [['さびを{防|ふせ}ぐ', 'To stop rust'], ['{重|おも}さを{半分|はんぶん}にする', 'To halve the weight'], ['{音|おと}を{出|だ}す', 'To make a sound'], ['においをつける', 'To add a smell']], 'It also improves the look or the electrical contact.'],
      ['Making things', '{電子|でんし}{部品|ぶひん}を{静|せい}{電気|でんき}から{守|まも}る{方法|ほうほう}は？', 'How do you protect electronic parts from static?', [['{静|せい}{電気|でんき}を{逃|に}がすリストバンドをつける', 'Wear an anti-static wrist strap'], ['{毛糸|けいと}の{手袋|てぶくろ}をする', 'Wear woollen gloves'], ['{部品|ぶひん}をこする', 'Rub the parts'], ['{部屋|へや}をとても{乾燥|かんそう}させる', 'Make the room very dry']], 'Static can break a part without any visible mark.'],
      ['Quality', '{不良品|ふりょうひん}を{見|み}つけました。どうしますか。', 'You find a defective part. What do you do?', [['{分|わ}けて{置|お}き、{報告|ほうこく}する', 'Separate it and report it'], ['{良|よ}い{物|もの}とまぜる', 'Mix it with good ones'], ['かくす', 'Hide it'], ['だまって{直|なお}して{出|だ}す', 'Fix it silently and send it on']], 'A defect that moves on costs much more later.'],
    ],
  },
  practice: {
    texts: [['Machines do not forgive', 'No gloves near a rotating drill or lathe: they get caught. Tuck in sleeves. Wear eye protection for cutting and grinding. Stop the machine before you clean, measure or adjust it.']],
    questions: [
      ['Safe work with machines', 'ボール{盤|ばん}で{穴|あな}をあけます。してはいけないことは？', 'You drill a hole with a drill press. What must you NOT do?', [['{手袋|てぶくろ}をして{作業|さぎょう}する', 'Work with gloves on'], ['{保護|ほご}めがねをかける', 'Wear safety glasses'], ['{材料|ざいりょう}を{固定|こてい}する', 'Clamp the material'], ['そでを{留|と}める', 'Fasten your sleeves']], 'A glove caught by the drill pulls in your hand.'],
      ['Safe work with machines', '{機械|きかい}から{変|へん}な{音|おと}がします。どうしますか。', 'A machine makes a strange sound. What do you do?', [['{止|と}めて、{責任|せきにん}{者|しゃ}を{呼|よ}ぶ', 'Stop it and call the person in charge'], ['{音楽|おんがく}を{大|おお}きくする', 'Turn up the music'], ['{速|はや}くする', 'Speed it up'], ['{終|お}わるまで{待|ま}つ', 'Wait until the end']], '止める・呼ぶ・待つ: stop, call, wait.'],
      ['Safe work with machines', 'アーク{溶接|ようせつ}で{必要|ひつよう}な{物|もの}はどれですか。', 'What do you need for arc welding?', [['{遮光|しゃこう}{面|めん}と{革|かわ}{手袋|てぶくろ}', 'A welding shield and leather gloves'], ['サンダル', 'Sandals'], ['{半|はん}そでの{服|ふく}', 'A short-sleeved shirt'], ['{紙|かみ}のマスクだけ', 'Only a paper mask']], 'The light burns eyes and skin, and fumes need the right mask and ventilation.'],
      ['Safe work with machines', '{切|き}りくずを{取|と}る{正|ただ}しい{方法|ほうほう}は？', 'What is the right way to remove metal chips?', [['{機械|きかい}を{止|と}めて、ブラシで{取|と}る', 'Stop the machine and use a brush'], ['{素手|すで}で{取|と}る', 'Use bare hands'], ['{動|うご}かしたまま{取|と}る', 'Do it while running'], ['{口|くち}でふく', 'Blow with your mouth']], 'Chips are sharp and hot.'],
    ],
  },
  work: {
    texts: [['Reading a procedure sheet', 'Look for the order, the numbers and the warnings: 必ず (always), 禁止 (forbidden), 注意 (caution). If the sheet and the work are different, ask.']],
    bridge: ['{手順書|てじゅんしょ}と{違|ちが}うやり{方|かた}を{見|み}ました。どうしますか。', 'Follow the sheet and ask the leader.', '{手順書|てじゅんしょ}のとおりに{作業|さぎょう}します。', 'I will work as the procedure sheet says.'],
    questions: [
      ['Reading instructions', '「{使用|しよう}{禁止|きんし}」の{意味|いみ}はどれですか。', 'What does 使用禁止 mean?', [['{使|つか}ってはいけない', 'Do not use'], ['{使|つか}ってもいい', 'You may use it'], ['{必|かなら}ず{使|つか}う', 'Always use it'], ['{新|あたら}しい{物|もの}', 'A new item']], '禁止 always means you must not.'],
      ['Reading instructions', '1{時間|じかん}に30{個|こ}{作|つく}ります。4{時間|じかん}で{何個|なんこ}ですか。', 'You make 30 an hour. How many in 4 hours?', [['120{個|こ}', ''], ['90{個|こ}', ''], ['34{個|こ}', ''], ['300{個|こ}', '']], '30 × 4 = 120.'],
      ['Reading instructions', '{次|つぎ}のシフトの{人|ひと}に{何|なに}を{伝|つた}えますか。', 'What do you tell the next shift?', [['{機械|きかい}の{様子|ようす}と{残|のこ}っている{作業|さぎょう}', 'The machine’s condition and unfinished work'], ['{好|す}きな{食|た}べ{物|もの}', 'Your favorite food'], ['{何|なに}も{伝|つた}えない', 'Nothing'], ['{昨日|きのう}のテレビ', 'Last night’s TV']], 'A good handover prevents accidents and mistakes.'],
    ],
  },
})
