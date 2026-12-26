import { jobModule } from './shared.ts'

export const ssw2Shipbuilding = jobModule(2, 'shipbuilding', {
  summary: 'Lead skilled work in the yard',
  exam: [['The test', 'SSW 2 shipbuilding and ship machinery has knowledge and practical tests by division: shipbuilding, ship machinery, or ship electrical and electronic equipment. It is in Japanese and at supervisor level.'], ['Work experience', 'You need experience of leading several workers. ClassNK publishes the current guidelines, so check the experience and documents it asks for.']],
  examQuestions: [
    ['Know your exam', '2{号|ごう}の{試験|しけん}で{確認|かくにん}される{力|ちから}はどれですか。', 'What does the SSW 2 test check?', [['{高|たか}い{技能|ぎのう}と、{複数|ふくすう}の{作業|さぎょう}{員|いん}を{指導|しどう}する{力|ちから}', 'High skill and the ability to lead several workers'], ['{泳|およ}ぐ{力|ちから}', 'Swimming'], ['{船|ふね}を{操縦|そうじゅう}する{力|ちから}だけ', 'Only steering a ship'], ['{絵|え}をかく{力|ちから}', 'Drawing']], 'You must do the work and lead it.'],
  ],
  words: `
溶接欠陥 / ようせつけっかん / weld defect
溶込み不良 / とけこみふりょう / lack of penetration
予熱 / よねつ / preheating
入熱 / にゅうねつ / heat input
開先 / かいさき / groove (joint preparation)
非破壊検査 / ひはかいけんさ / non-destructive testing
船級 / せんきゅう / ship classification
歪み取り / ひずみとり / removing distortion
工程管理 / こうていかんり / process control
閉所 / へいしょ / confined space
検査記録 / けんさきろく / inspection record
進水 / しんすい / launching`,
  wordsBridge: ['「{非破壊検査|ひはかいけんさ}」とは{何|なん}ですか。', 'Checking the inside or surface without breaking the part.', '{検査|けんさ}の{結果|けっか}を{記録|きろく}に{残|のこ}してください。', 'Please keep the inspection result on record.'],
  knowledge: {
    texts: [['Finding weld defects', 'Surface cracks: penetrant (浸透探傷) or magnetic particle (磁粉探傷) testing. Inside defects: ultrasonic (超音波探傷) or radiographic (放射線透過) testing. Magnetic testing works only on magnetic metals such as steel.'], ['Heat and cracks', 'Thick or high-strength steel cools fast and can crack. Preheat, use dry low-hydrogen electrodes and follow the welding procedure (WPS).'], ['Controlling distortion', 'Balance the welding order from the center outwards, use small welds and restraint, and leave allowance. Straightening later costs time and can weaken the steel.']],
    bridge: ['{低|てい}{水素|すいそ}{系|けい}{溶接|ようせつ}{棒|ぼう}を{使|つか}う{前|まえ}に、{何|なに}をしますか。', 'Dry it as specified, because moisture brings hydrogen and cracks.', '{溶接|ようせつ}の{順番|じゅんばん}を{変|か}えましょう。', 'Let’s change the welding order.'],
    questions: [
      ['Welding control', '{溶接|ようせつ}{部|ぶ}の{内部|ないぶ}の{欠陥|けっかん}を{調|しら}べるのに{適|てき}した{検査|けんさ}はどれですか。', 'Which test finds defects inside a weld?', [['{超|ちょう}{音波|おんぱ}{探傷|たんしょう}{検査|けんさ}', 'Ultrasonic testing'], ['{目視|もくし}{検査|けんさ}だけ', 'Visual inspection only'], ['{寸法|すんぽう}{検査|けんさ}', 'Dimension check'], ['{塗膜|とまく}{厚|あつ}の{測定|そくてい}', 'Paint thickness measurement']], 'Radiographic testing also shows inside defects.'],
      ['Welding control', '{厚|あつ}い{高|こう}{張力|ちょうりょく}{鋼|こう}を{溶接|ようせつ}する{前|まえ}に、{予熱|よねつ}する{目的|もくてき}は？', 'Why preheat thick high-tensile steel before welding?', [['{冷|ひ}える{速|はや}さをゆるめ、{割|わ}れを{防|ふせ}ぐため', 'To slow cooling and prevent cracks'], ['{色|いろ}を{変|か}えるため', 'To change its color'], ['{重|おも}さを{減|へ}らすため', 'To reduce weight'], ['さびを{増|ふ}やすため', 'To increase rust']], 'Slow cooling also lets hydrogen escape.'],
      ['Welding control', 'アンダーカットの{主|おも}な{原因|げんいん}はどれですか。', 'What is a main cause of undercut?', [['{電流|でんりゅう}が{高|たか}すぎる、または{速度|そくど}が{速|はや}すぎる', 'Current too high or travel too fast'], ['{予熱|よねつ}をした', 'Preheating'], ['{部材|ぶざい}がきれい', 'Clean parts'], ['{棒|ぼう}が{乾|かわ}いている', 'Dry electrodes']], 'Reduce current or speed and correct the angle.'],
      ['Building control', '{溶接|ようせつ}のひずみを{小|ちい}さくする{方法|ほうほう}として{適切|てきせつ}なものは？', 'Which reduces welding distortion?', [['{中央|ちゅうおう}から{外側|そとがわ}へ、{左右|さゆう}{対称|たいしょう}に{溶接|ようせつ}する', 'Weld from the center outwards, symmetrically'], ['{片側|かたがわ}だけ{一|いち}{度|ど}に{全部|ぜんぶ}{溶接|ようせつ}する', 'Weld all of one side at once'], ['できるだけ{大|おお}きく{溶接|ようせつ}する', 'Make the weld as large as possible'], ['{拘束|こうそく}をすべて{外|はず}す', 'Remove all restraint']], 'Balanced heat gives balanced shrinkage.'],
      ['Building control', '{塗装|とそう}{前|まえ}の{鋼板|こうはん}に{塩分|えんぶん}が{残|のこ}っていると、どうなりますか。', 'What happens if salt remains on steel before painting?', [['{塗膜|とまく}の{下|した}でさびやふくれが{起|お}きる', 'Rust and blisters form under the paint'], ['{塗料|とりょう}が{早|はや}く{乾|かわ}く', 'The paint dries faster'], ['{鋼板|こうはん}が{強|つよ}くなる', 'The steel gets stronger'], ['{問題|もんだい}はない', 'No problem']], 'Wash with fresh water and measure the salt.'],
      ['Building control', '{重要|じゅうよう}な{溶接|ようせつ}で、{溶接|ようせつ}{者|しゃ}について{確認|かくにん}することは？', 'What do you check about the welder for an important weld?', [['その{溶接|ようせつ}に{合|あ}う{資格|しかく}を{持|も}っていること', 'That they hold the right qualification for that weld'], ['{身長|しんちょう}', 'Their height'], ['{出身|しゅっしん}{地|ち}', 'Where they come from'], ['{好|す}きな{食|た}べ{物|もの}', 'Their favorite food']], 'The class society may ask for the record.'],
    ],
  },
  practice: {
    texts: [['Confined space as a leader', 'You decide whether anyone goes in. Oxygen 18% or more, hydrogen sulfide 10 ppm or less, ventilation running, a watch person outside, rescue equipment ready. If one is missing, nobody enters.']],
    questions: [
      ['Decisions in the yard', '{閉所|へいしょ}での{作業|さぎょう}{中|ちゅう}、{換気|かんき}が{止|と}まりました。どうしますか。', 'Ventilation stops during work in a confined space. What do you do?', [['{全員|ぜんいん}をすぐ{外|そと}に{出|だ}し、{測定|そくてい}し{直|なお}すまで{入|い}れない', 'Get everyone out at once and allow no entry until it is measured again'], ['10{分|ぷん}だけ{続|つづ}ける', 'Continue for 10 minutes'], ['{入口|いりぐち}で{様子|ようす}を{見|み}る', 'Watch from the entrance'], ['{作業|さぎょう}を{急|いそ}がせる', 'Hurry the work']], 'Shielding gas and fumes push out oxygen quickly.'],
      ['Decisions in the yard', '{検査|けんさ}で{溶接|ようせつ}の{割|わ}れが{見|み}つかりました。{適切|てきせつ}な{対応|たいおう}は？', 'Inspection finds a crack in a weld. What is right?', [['{割|わ}れを{完全|かんぜん}に{取|と}り{除|のぞ}き、{原因|げんいん}を{調|しら}べて{溶接|ようせつ}し{直|なお}し、{再|さい}{検査|けんさ}する', 'Remove it completely, find the cause, weld again and inspect again'], ['{上|うえ}から{溶接|ようせつ}して{隠|かく}す', 'Weld over it'], ['{塗装|とそう}して{隠|かく}す', 'Paint over it'], ['{記録|きろく}だけ{直|なお}す', 'Only change the record']], 'A crack left inside will grow.'],
      ['Decisions in the yard', '{溶接|ようせつ}と{塗装|とそう}の{作業|さぎょう}が、{同|おな}じ{区画|くかく}で{予定|よてい}されています。どうしますか。', 'Welding and painting are planned in the same block. What do you do?', [['{時間|じかん}か{場所|ばしょ}を{分|わ}け、ガスの{濃度|のうど}を{確認|かくにん}する', 'Separate time or place and check the gas level'], ['{同時|どうじ}に{進|すす}める', 'Do both at once'], ['{換気|かんき}を{止|と}める', 'Stop the ventilation'], ['{塗装|とそう}を{急|いそ}ぐ', 'Hurry the painting']], 'Solvent vapor and sparks cause explosions.'],
      ['Decisions in the yard', '{1人|ひとり}が{1日|いちにち}に12m{溶接|ようせつ}します。5{人|にん}で240m{溶接|ようせつ}するには{何日|なんにち}かかりますか。', 'One person welds 12 m a day. How many days for 5 people to weld 240 m?', [['{4日|よっか}', ''], ['{5日|いつか}', ''], ['{20日|はつか}', ''], ['{2日|ふつか}', '']], '12 × 5 = 60 m a day. 240 ÷ 60 = 4.'],
    ],
  },
  work: {
    texts: [],
    bridge: ['{検査|けんさ}{員|いん}に{何|なに}を{見|み}せますか。', 'The drawing, welding record, welder qualifications and test results.', '{溶接|ようせつ}{記録|きろく}と{資格|しかく}{証|しょう}を{準備|じゅんび}しました。', 'I have the welding records and certificates ready.'],
    questions: [
      ['Leading in the yard', '{若|わか}い{作業|さぎょう}{員|いん}の{溶接|ようせつ}に{欠陥|けっかん}が{多|おお}いです。どうしますか。', 'A young worker’s welds have many defects. What do you do?', [['{条件|じょうけん}と{姿勢|しせい}を{一緒|いっしょ}に{確認|かくにん}し、{練習|れんしゅう}して{再|さい}{確認|かくにん}する', 'Check settings and position together, practise and check again'], ['みんなの{前|まえ}でしかる', 'Scold them in front of everyone'], ['{仕事|しごと}を{与|あた}えない', 'Give them no work'], ['{欠陥|けっかん}を{自分|じぶん}で{隠|かく}す', 'Hide the defects yourself']], 'Current, angle, speed and arc length are the first things to look at.'],
      ['Leading in the yard', '{船主|せんしゅ}の{立会|たちあい}{検査|けんさ}の{前|まえ}に、{班|はん}{長|ちょう}がすることは？', 'What does a team leader do before the owner’s inspection?', [['{自主|じしゅ}{検査|けんさ}を{済|す}ませ、{記録|きろく}をそろえる', 'Finish your own inspection and prepare the records'], ['{当日|とうじつ}まで{何|なに}もしない', 'Do nothing until the day'], ['{悪|わる}い{所|ところ}をかくす', 'Hide bad points'], ['{検査|けんさ}を{断|ことわ}る', 'Refuse the inspection']], 'Finding it yourself first is part of quality.'],
    ],
  },
})
