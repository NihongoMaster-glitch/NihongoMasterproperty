import { jobModule } from './shared.ts'

export const ssw1Forestry = jobModule(1, 'forestry', {
  summary: 'Plant, tend and harvest forests',
  exam: [['The test', 'Knowledge (学科) and practical (実技) parts, in Japanese, normally on the same day in the same place. The Forestry Agency published new guidelines dated 19 November 2026, so read the newest version.'], ['What to study', 'Growing and caring for trees, felling, moving logs, machines, and above all safety.'], ['Japanese', 'You also need JFT-Basic, or JLPT N4 or higher.']],
  examQuestions: [
    ['Know your exam', '{林業|りんぎょう}の{仕事|しごと}の{順番|じゅんばん}として{正|ただ}しいものはどれですか。', 'Which is the right order of forestry work?', [['{植|う}える → {下草|したくさ}を{刈|か}る →{間伐|かんばつ}する → {主伐|しゅばつ}する', 'Plant, cut weeds, thin, final harvest'], ['{主伐|しゅばつ}する →{間伐|かんばつ}する → {植|う}える → {下草|したくさ}を{刈|か}る', 'Final harvest, thin, plant, cut weeds'], ['{間伐|かんばつ}する → {植|う}える → {主伐|しゅばつ}する → {下草|したくさ}を{刈|か}る', 'Thin, plant, harvest, cut weeds'], ['{下草|したくさ}を{刈|か}る → {主伐|しゅばつ}する → {植|う}える →{間伐|かんばつ}する', 'Cut weeds, harvest, plant, thin']], 'It can take 50 years or more from planting to harvest.'],
  ],
  words: `
森林 / しんりん / forest
苗木 / なえぎ / young tree for planting
植え付け / うえつけ / planting
下刈り / したがり / cutting weeds around young trees
枝打ち / えだうち / pruning branches
間伐 / かんばつ / thinning
伐倒 / ばっとう / felling
受け口 / うけぐち / notch cut on the falling side
追い口 / おいぐち / back cut
丸太 / まるた / log
斜面 / しゃめん / slope
刈払機 / かりばらいき / brush cutter
防護服 / ぼうごふく / protective clothing
退避 / たいひ / moving to a safe place
落石 / らくせき / falling rocks`,
  wordsBridge: ['「{間伐|かんばつ}」とは{何|なん}ですか。', 'Cutting some trees so the others get light and grow.', '{倒|たお}します！{離|はな}れてください。', 'I am felling! Stay away.'],
  knowledge: {
    texts: [['Why we thin', 'When trees are too close they stay thin and weak, light does not reach the ground, and soil washes away. Thinning gives the remaining trees light and makes a strong forest.'], ['Felling a tree', 'First cut the notch (受け口) on the side where the tree will fall, about a quarter or more of the diameter. Then make the back cut (追い口) from the other side, a little higher. Leave a hinge (つる) between them. The hinge guides the fall, so never cut it through.'], ['Safe distance', 'Nobody else may be within twice the height of the tree. Decide your escape path before you cut: diagonally back, away from the falling direction.']],
    bridge: ['{受|う}け{口|ぐち}はどちら{側|がわ}に{作|つく}りますか。', 'On the side where the tree will fall.', '{退避|たいひ}{場所|ばしょ}を{決|き}めましたか。', 'Have you decided your safe place?'],
    questions: [
      ['Growing a forest', '{間伐|かんばつ}をする{目的|もくてき}はどれですか。', 'What is thinning for?', [['{残|のこ}る{木|き}に{光|ひかり}を{入|い}れて、{太|ふと}く{育|そだ}てる', 'To give light to the remaining trees so they grow thick'], ['{森|もり}を{全部|ぜんぶ}なくす', 'To remove the whole forest'], ['{動物|どうぶつ}を{集|あつ}める', 'To gather animals'], ['{道|みち}を{暗|くら}くする', 'To make the path dark']], 'It also protects the soil.'],
      ['Growing a forest', '{植|う}えたばかりの{苗木|なえぎ}のまわりで{行|おこな}う「{下刈|したが}り」の{目的|もくてき}は？', 'Why do you cut weeds around newly planted trees?', [['{草|くさ}に{負|ま}けないで、{光|ひかり}が{当|あ}たるようにする', 'So weeds do not block the light'], ['{苗木|なえぎ}を{短|みじか}くする', 'To shorten the young trees'], ['{土|つち}を{固|かた}くする', 'To harden the soil'], ['{花|はな}を{売|う}る', 'To sell flowers']], 'It is done in summer for several years after planting.'],
      ['Growing a forest', '{枝打|えだう}ちをすると、どんな{木材|もくざい}になりますか。', 'What timber do you get from pruned trees?', [['{節|ふし}の{少|すく}ない{木材|もくざい}', 'Timber with few knots'], ['{曲|ま}がった{木材|もくざい}', 'Bent timber'], ['{穴|あな}の{多|おお}い{木材|もくざい}', 'Timber with many holes'], ['{色|いろ}のない{木材|もくざい}', 'Timber with no color']], 'Knots are where branches grew.'],
      ['Felling', '{受|う}け{口|ぐち}は、{木|き}のどちら{側|がわ}に{作|つく}りますか。', 'On which side do you cut the notch?', [['{倒|たお}す{方向|ほうこう}の{側|がわ}', 'The side toward which it will fall'], ['{倒|たお}す{方向|ほうこう}の{反対|はんたい}{側|がわ}', 'The opposite side'], ['どちらでもいい', 'Either side'], ['{木|き}の{上|うえ}の{方|ほう}', 'High up the tree']], 'The notch decides the direction.'],
      ['Felling', '{木|き}を{切|き}るとき、「つる」を{残|のこ}す{理由|りゆう}は？', 'Why do you leave a hinge when felling?', [['{倒|たお}れる{方向|ほうこう}を{安定|あんてい}させるため', 'To keep the falling direction steady'], ['{木|き}を{長|なが}くするため', 'To make the tree longer'], ['{音|おと}を{消|け}すため', 'To remove noise'], ['{枝|えだ}をふやすため', 'To add branches']], 'If you cut it through, the tree can fall anywhere.'],
      ['Felling', '{高|たか}さ20mの{木|き}を{倒|たお}します。ほかの{人|ひと}は{何|なん}m{以上|いじょう}{離|はな}れますか。', 'You fell a 20 m tree. How far away must others be?', [['40m', ''], ['5m', ''], ['10m', ''], ['20m', '']], 'At least twice the height of the tree.'],
      ['Felling', '{倒|たお}した{木|き}が、ほかの{木|き}に{引|ひ}っかかりました（かかり{木|ぎ}）。してはいけないことは？', 'A felled tree is caught on another. What must you NOT do?', [['かかっている{木|き}の{下|した}に{入|はい}る', 'Go under the caught tree'], ['{人|ひと}を{近|ちか}づけない', 'Keep people away'], ['{責任|せきにん}{者|しゃ}に{知|し}らせる', 'Tell the person in charge'], ['{専用|せんよう}の{道具|どうぐ}を{使|つか}う', 'Use the right tool']], 'Many deaths happen this way. Do not cut the supporting tree either.'],
    ],
  },
  practice: {
    texts: [['Protective equipment', 'Helmet with visor and ear protection, chainsaw protective trousers, boots, gloves, and a whistle or radio. A chainsaw can stop deadly cuts only if the trousers are really made for it.']],
    questions: [
      ['Safety on the mountain', 'チェーンソーを{使|つか}うとき、{足|あし}に{必要|ひつよう}な{物|もの}は？', 'What do you need on your legs when using a chainsaw?', [['{切創|せっそう}{防止|ぼうし}{用|よう}の{防護|ぼうご}ズボン', 'Cut-resistant protective trousers'], ['{半|はん}ズボン', 'Shorts'], ['{普通|ふつう}のズボン', 'Ordinary trousers'], ['{雨|あま}がっぱだけ', 'Only a raincoat']], 'The law requires it for chainsaw felling work.'],
      ['Safety on the mountain', 'チェーンソーがはね{返|かえ}る「キックバック」は、どこが{当|あ}たると{起|お}きますか。', 'Which part of the chainsaw causes kickback when it touches wood?', [['{刃|は}の{先|さき}の{上|うえ}の{部分|ぶぶん}', 'The upper part of the bar tip'], ['{持|も}つところ', 'The handle'], ['{燃料|ねんりょう}のふた', 'The fuel cap'], ['ひも', 'The starter cord']], 'Hold with both hands and never cut above your shoulder.'],
      ['Safety on the mountain', '{斜面|しゃめん}で{作業|さぎょう}します。{人|ひと}の{並|なら}び{方|かた}で{正|ただ}しいものは？', 'You work on a slope. Which position is right?', [['{上|うえ}と{下|した}に{重|かさ}ならないように{作業|さぎょう}する', 'Do not work above and below each other'], ['{真下|ました}で{作業|さぎょう}する', 'Work directly below someone'], ['{全員|ぜんいん}が{一|いち}{列|れつ}に{縦|たて}に{並|なら}ぶ', 'All in one line up and down'], ['{下|した}で{休|やす}む', 'Rest below']], 'Logs, stones and tools roll down.'],
      ['Safety on the mountain', 'はちに{刺|さ}されて、{息|いき}が{苦|くる}しいです。どうしますか。', 'You are stung by a wasp and it is hard to breathe. What do you do?', [['すぐ{知|し}らせて、{救急|きゅうきゅう}{車|しゃ}を{呼|よ}んでもらう', 'Tell someone at once and have an ambulance called'], ['{作業|さぎょう}を{続|つづ}ける', 'Continue working'], ['{一人|ひとり}で{山|やま}を{下|お}りる', 'Go down the mountain alone'], ['{寝|ね}て{待|ま}つ', 'Sleep and wait']], 'It may be anaphylaxis. Minutes matter.'],
    ],
  },
  work: {
    texts: [['Staying in contact', 'Mountains have weak phone signals. Agree on whistle or radio signals, the meeting place, and the time you will check on each other. Never work alone.']],
    bridge: ['{山|やま}で{作業|さぎょう}するとき、{連絡|れんらく}{方法|ほうほう}をいつ{決|き}めますか。', 'Before work starts.', '{雨|あめ}が{強|つよ}くなったので、{作業|さぎょう}をやめます。', 'The rain is heavier, so we will stop work.'],
    questions: [
      ['Working as a team', '{強|つよ}い{風|かぜ}がふいてきました。{伐倒|ばっとう}の{作業|さぎょう}はどうしますか。', 'A strong wind starts. What about felling work?', [['{中止|ちゅうし}して、{安全|あんぜん}な{場所|ばしょ}へ{行|い}く', 'Stop and go to a safe place'], ['{急|いそ}いで{切|き}る', 'Cut quickly'], ['{一人|ひとり}だけ{残|のこ}る', 'Leave one person there'], ['{大|おお}きい{木|き}から{切|き}る', 'Cut the biggest tree first']], 'Wind changes the falling direction.'],
      ['Working as a team', '{刈払機|かりばらいき}を{使|つか}っている{人|ひと}に{近|ちか}づくとき、どうしますか。', 'How do you approach a person using a brush cutter?', [['{前|まえ}から{合図|あいず}をして、{止|と}まってから{近|ちか}づく', 'Signal from the front and approach after it stops'], ['{後|うし}ろから{肩|かた}をたたく', 'Tap their shoulder from behind'], ['だまって{横|よこ}に{立|た}つ', 'Stand beside them silently'], ['{走|はし}って{近|ちか}づく', 'Run up to them']], 'Stay at least 15 m away while the blade turns.'],
      ['Working as a team', '{山|やま}でくまのあとを{見|み}つけました。どうしますか。', 'You find signs of a bear. What do you do?', [['{引|ひ}き{返|かえ}して、{全員|ぜんいん}に{知|し}らせる', 'Turn back and tell everyone'], ['{追|お}いかける', 'Follow it'], ['{食|た}べ{物|もの}を{置|お}く', 'Leave food'], ['{一人|ひとり}で{調|しら}べる', 'Investigate alone']], 'Carry a bell and never leave food outside.'],
    ],
  },
})
