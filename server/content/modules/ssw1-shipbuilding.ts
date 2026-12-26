import { jobModule } from './shared.ts'

export const ssw1Shipbuilding = jobModule(1, 'shipbuilding', {
  summary: 'Build ships and their machinery',
  exam: [['The test', 'Shipbuilding and ship machinery has knowledge and practical tests by work division: shipbuilding, ship machinery, and ship electrical and electronic equipment. Welding is the best-known subject.'], ['Japanese', 'You also need JFT-Basic, or JLPT N4 or higher. ClassNK gives the skills tests, so check its current notice.']],
  examQuestions: [
    ['Know your exam', '{造船|ぞうせん}・{舶用|はくよう}{工業|こうぎょう}で{作|つく}る{物|もの}はどれですか。', 'What does this field make?', [['{船|ふね}と、{船|ふね}の{機械|きかい}', 'Ships and ship machinery'], ['パンとケーキ', 'Bread and cakes'], ['{木|き}の{家|いえ}', 'Wooden houses'], ['{飛行|ひこう}{機|き}の{切符|きっぷ}', 'Plane tickets']], '舶用 means “for ships”: engines, pumps, electrical panels.'],
  ],
  words: `
造船 / ぞうせん / shipbuilding
船体 / せんたい / hull
甲板 / かんぱん / deck
鋼板 / こうはん / steel plate
溶接 / ようせつ / welding
切断 / せつだん / cutting
塗装 / とそう / painting, coating
組立て / くみたて / assembly
仮付け / かりづけ / tack welding
母材 / ぼざい / base metal
換気 / かんき / ventilation
酸欠 / さんけつ / lack of oxygen
火花 / ひばな / sparks
足場 / あしば / scaffold
配管 / はいかん / piping`,
  wordsBridge: ['「{船体|せんたい}」はどれですか。', 'The body of the ship.', '{換気|かんき}をしてから{入|はい}ってください。', 'Please ventilate before you go in.'],
  knowledge: {
    texts: [['From plate to ship', 'Steel plates are cut and bent, welded into blocks, and the blocks are joined in the dock. Then come pipes, engines, wiring and painting.'], ['Good welds', 'Clean rust, oil and water from the joint. Set the right current. Common defects are blowholes (gas holes), undercut (a groove at the edge), cracks and lack of penetration.'], ['Coating', 'Paint protects steel from sea water. Remove rust and salt first. Do not paint when the steel is wet or the air is very damp.']],
    bridge: ['{溶接|ようせつ}の{前|まえ}に、{母材|ぼざい}をどうしますか。', 'Remove rust, oil, paint and water.', '{電流|でんりゅう}を{確認|かくにん}してください。', 'Please check the current.'],
    questions: [
      ['Welding', '{溶接|ようせつ}の{前|まえ}に、さびや{油|あぶら}を{取|と}る{理由|りゆう}は？', 'Why remove rust and oil before welding?', [['{溶接|ようせつ}の{欠陥|けっかん}を{防|ふせ}ぐため', 'To prevent weld defects'], ['{音|おと}を{小|ちい}さくするため', 'To reduce noise'], ['{船|ふね}を{軽|かる}くするため', 'To make the ship lighter'], ['{早|はや}く{冷|ひ}やすため', 'To cool it faster']], 'Oil, rust and water make gas, and gas makes holes.'],
      ['Welding', '{溶接|ようせつ}した{金属|きんぞく}の{中|なか}にガスの{穴|あな}があります。この{欠陥|けっかん}は？', 'There are gas holes inside the weld. Which defect is it?', [['ブローホール', 'Blowhole'], ['アンダーカット', 'Undercut'], ['{割|わ}れ', 'Crack'], ['ひずみ', 'Distortion']], 'Damp electrodes, dirt or wind on the shielding gas often cause it.'],
      ['Welding', '「{仮付|かりづ}け」の{目的|もくてき}は{何|なん}ですか。', 'What is tack welding for?', [['{本|ほん}{溶接|ようせつ}の{前|まえ}に{部材|ぶざい}の{位置|いち}を{決|き}める', 'To hold parts in position before the main weld'], ['{船|ふね}を{塗|ぬ}る', 'To paint the ship'], ['{鉄|てつ}を{切|き}る', 'To cut steel'], ['{溶接|ようせつ}を{外|はず}す', 'To remove a weld']], 'Short welds hold the shape. Bad tacks give a bad final weld.'],
      ['Welding', '{溶接|ようせつ}で{金属|きんぞく}が{曲|ま}がることを{何|なん}と{言|い}いますか。', 'What do we call bending of metal caused by welding?', [['ひずみ', 'Distortion'], ['さび', 'Rust'], ['めっき', 'Plating'], ['{換気|かんき}', 'Ventilation']], 'Heat expands metal and cooling shrinks it. Order and clamps reduce it.'],
      ['Building the ship', '{大|おお}きい{部分|ぶぶん}を{先|さき}に{作|つく}って、ドックでつなぐ{方法|ほうほう}は？', 'Large sections are made first and joined in the dock. What is this called?', [['ブロック{建造|けんぞう}', 'Block construction'], ['{手|て}{作業|さぎょう}', 'Handwork'], ['{養殖|ようしょく}', 'Fish farming'], ['{冷凍|れいとう}', 'Freezing']], 'Blocks make work faster and safer because more is done at ground level.'],
      ['Building the ship', '{塗装|とそう}の{前|まえ}に{必要|ひつよう}な{作業|さぎょう}は？', 'What is needed before painting?', [['さびと{汚|よご}れを{取|と}る', 'Remove rust and dirt'], ['{海|うみ}の{水|みず}をかける', 'Pour sea water on it'], ['{油|あぶら}をぬる', 'Apply oil'], ['{何|なに}もしない', 'Nothing']], 'Paint does not stick to rust, salt or oil.'],
      ['Building the ship', '{船|ふね}の{配管|はいかん}をつないだ{後|あと}、{何|なに}をしますか。', 'What do you do after joining ship pipes?', [['もれがないか{検査|けんさ}する', 'Test for leaks'], ['すぐ{出航|しゅっこう}する', 'Sail at once'], ['{配管|はいかん}を{曲|ま}げる', 'Bend the pipe'], ['{絵|え}をかく', 'Draw a picture']], 'Pressure tests find leaks before the ship floats.'],
    ],
  },
  practice: {
    texts: [['Closed spaces kill', 'Tanks and double bottoms can lack oxygen. Below 18% oxygen is dangerous. Measure, ventilate, and keep a person outside to watch. Never rush in to rescue someone without breathing equipment.']],
    questions: [
      ['Safety in the yard', 'タンクに{入|はい}る{前|まえ}に、{何|なに}をしますか。', 'What do you do before you enter a tank?', [['{酸素|さんそ}の{濃度|のうど}を{測|はか}り、{換気|かんき}する', 'Measure the oxygen and ventilate'], ['{一人|ひとり}ですぐ{入|はい}る', 'Go in alone at once'], ['{火|ひ}をつけて{確|たし}かめる', 'Light a flame to check'], ['{息|いき}を{止|と}めて{入|はい}る', 'Hold your breath and go in']], 'You cannot see or smell a lack of oxygen.'],
      ['Safety in the yard', '{空気|くうき}{中|ちゅう}の{酸素|さんそ}が{何|なん}％より{少|すく}ないと{危険|きけん}ですか。', 'Below what oxygen level is the air dangerous?', [['18％', ''], ['5％', ''], ['30％', ''], ['50％', '']], 'Normal air has about 21%.'],
      ['Safety in the yard', '{溶接|ようせつ}をする{場所|ばしょ}の{近|ちか}くにペンキの{缶|かん}があります。どうしますか。', 'There are paint cans near the welding place. What do you do?', [['{作業|さぎょう}の{前|まえ}に{安全|あんぜん}な{場所|ばしょ}へ{移|うつ}す', 'Move them to a safe place before work'], ['そのまま{溶接|ようせつ}する', 'Weld anyway'], ['{布|ぬの}をかける', 'Cover them with a cloth'], ['ふたを{開|あ}ける', 'Open them']], 'Sparks fly several metres, and paint vapor burns.'],
      ['Safety in the yard', 'タンクの{中|なか}で{同僚|どうりょう}が{倒|たお}れています。はじめに{何|なに}をしますか。', 'A coworker has collapsed inside a tank. What do you do first?', [['{入|はい}らないで、{助|たす}けを{呼|よ}ぶ', 'Do not go in; call for help'], ['すぐ{助|たす}けに{入|はい}る', 'Go in at once to help'], ['{休憩|きゅうけい}する', 'Take a break'], ['{写真|しゃしん}をとる', 'Take a photo']], 'Many rescuers have died this way. Wait for people with breathing equipment.'],
    ],
  },
  work: {
    texts: [['Big team, loud place', 'Cranes, grinders and many companies work together. Use signals, wear ear protection, and check who is above and below you.']],
    bridge: ['{上|うえ}と{下|した}で{同時|どうじ}に{作業|さぎょう}するとき、{何|なに}に{注意|ちゅうい}しますか。', 'Falling tools and sparks. Agree on times and areas.', '{今|いま}から{溶接|ようせつ}を{始|はじ}めます。', 'I am starting to weld now.'],
    questions: [
      ['Teamwork in the yard', '{溶接|ようせつ}が{終|お}わりました。{火事|かじ}を{防|ふせ}ぐために{何|なに}をしますか。', 'The welding is finished. What do you do to prevent a fire?', [['{火|ひ}が{残|のこ}っていないか、しばらく{見|み}る', 'Watch for a while to check nothing is burning'], ['すぐ{帰|かえ}る', 'Go home at once'], ['{新聞|しんぶん}{紙|し}を{置|お}く', 'Put down newspaper'], ['{電気|でんき}を{消|け}すだけ', 'Only turn off the lights']], 'Hidden sparks can start a fire later.'],
      ['Teamwork in the yard', '{高|たか}い{所|ところ}で{使|つか}う{工具|こうぐ}はどうしますか。', 'What do you do with tools used at height?', [['{落|お}ちないようにひもをつける', 'Tie them so they cannot fall'], ['{足場|あしば}の{端|はし}に{置|お}く', 'Put them at the edge of the scaffold'], ['{下|した}に{投|な}げる', 'Throw them down'], ['{口|くち}にくわえる', 'Hold them in your mouth']], 'A falling spanner can kill.'],
      ['Teamwork in the yard', 'クレーンの{合図|あいず}が{見|み}えません。どうしますか。', 'You cannot see the crane signal. What do you do?', [['{作業|さぎょう}を{止|と}めて、{確認|かくにん}する', 'Stop and check'], ['たぶん{大丈夫|だいじょうぶ}だと{思|おも}う', 'Think it is probably fine'], ['{荷物|にもつ}の{下|した}に{行|い}く', 'Go under the load'], ['{走|はし}る', 'Run']], 'Everybody stops when a signal is not clear.'],
    ],
  },
})
