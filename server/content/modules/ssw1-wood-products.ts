import { jobModule } from './shared.ts'

export const ssw1WoodProducts = jobModule(1, 'wood-products', {
  summary: 'Sawmills, plywood and laminated timber',
  exam: [['The test', 'Knowledge and practical parts. The Japan Federation of Wood-Industry Associations (全国木材組合連合会) runs the SSW 1 test.'], ['What to study', 'Kinds of wood, sawing, drying, gluing, plywood and laminated timber, machines and safety.'], ['Japanese', 'You also need JFT-Basic, or JLPT N4 or higher.']],
  examQuestions: [
    ['Know your exam', '{木材|もくざい}{産業|さんぎょう}の{仕事|しごと}はどれですか。', 'Which work belongs to the wood products field?', [['{丸太|まるた}から{板|いた}や{合板|ごうはん}を{作|つく}る', 'Making boards and plywood from logs'], ['{山|やま}で{木|き}を{植|う}える', 'Planting trees on a mountain'], ['{魚|さかな}を{育|そだ}てる', 'Raising fish'], ['{車|くるま}を{運転|うんてん}する', 'Driving a car']], 'Planting and felling belong to forestry.'],
  ],
  words: `
木材 / もくざい / timber
製材 / せいざい / sawing logs into timber
丸太 / まるた / log
合板 / ごうはん / plywood
集成材 / しゅうせいざい / glued laminated timber
乾燥 / かんそう / drying
含水率 / がんすいりつ / moisture content
木目 / もくめ / wood grain
節 / ふし / knot
接着剤 / せっちゃくざい / glue
帯のこ盤 / おびのこばん / band saw
丸のこ盤 / まるのこばん / circular saw
木くず / きくず / wood waste
粉じん / ふんじん / dust
針葉樹 / しんようじゅ / conifer`,
  wordsBridge: ['「{含水率|がんすいりつ}」とは{何|なん}ですか。', 'How much water there is in the wood.', 'この{板|いた}は{割|わ}れています。', 'This board is split.'],
  knowledge: {
    texts: [['From log to board', 'Remove the bark, saw the log, dry it, plane it, grade it and ship it. Wood shrinks when it dries, so it is sawn a little larger.'], ['Why we dry wood', 'Wet wood bends, splits and grows mould later. Dry wood is stronger and lighter. Structural timber is often dried to 20% moisture or less, and laminated timber boards to about 15% or less.'], ['Plywood and laminated timber', 'Plywood (合板) glues thin sheets with the grain crossing at 90°. Laminated timber (集成材) glues boards with the grain in the same direction to make strong, long beams.']],
    bridge: ['{合板|ごうはん}は、{木目|もくめ}をどのように{重|かさ}ねますか。', 'Each layer crosses the next at 90°.', '{含水率|がんすいりつ}を{測|はか}ってください。', 'Please measure the moisture content.'],
    questions: [
      ['Knowing wood', 'すぎとひのきは、どの{種類|しゅるい}の{木|き}ですか。', 'What kind of trees are sugi and hinoki?', [['{針葉樹|しんようじゅ}', 'Conifers'], ['{広葉|こうよう}{樹|じゅ}', 'Broadleaf trees'], ['{竹|たけ}', 'Bamboo'], ['{草|くさ}', 'Grass']], 'They are straight and easy to work, so they are used in houses.'],
      ['Knowing wood', '{木材|もくざい}の「{節|ふし}」は{何|なん}のあとですか。', 'What is a knot in timber?', [['{枝|えだ}があったところ', 'Where a branch was'], ['{虫|むし}の{家|いえ}', 'An insect’s nest'], ['{水|みず}のあと', 'A water mark'], ['{釘|くぎ}のあと', 'A nail mark']], 'Big knots make a board weaker.'],
      ['Drying', '{木材|もくざい}を{乾燥|かんそう}させる{理由|りゆう}はどれですか。', 'Why is timber dried?', [['{曲|ま}がりや{割|わ}れ、かびを{防|ふせ}ぐため', 'To prevent bending, splitting and mould'], ['{重|おも}くするため', 'To make it heavier'], ['やわらかくするため', 'To make it softer'], ['{長|なが}くするため', 'To make it longer']], 'Drying before use means it moves less in the building.'],
      ['Drying', '{木材|もくざい}を{積|つ}んで{乾燥|かんそう}させるとき、{間|ま}に{細|ほそ}い{木|き}を{入|い}れます。なぜですか。', 'You put thin sticks between boards when stacking them to dry. Why?', [['{風|かぜ}を{通|とお}すため', 'To let air through'], ['{高|たか}く{見|み}せるため', 'To look taller'], ['{数|かぞ}えないため', 'To avoid counting'], ['{色|いろ}をつけるため', 'To add color']], 'The sticks are called 桟木. Keep them in a straight line, one above the other.'],
      ['Plywood and gluing', '{合板|ごうはん}が{曲|ま}がりにくい{理由|りゆう}はどれですか。', 'Why does plywood resist bending and shrinking?', [['{木目|もくめ}を90{度|ど}ずつ{変|か}えて{重|かさ}ねているから', 'The grain of each layer crosses at 90°'], ['{一|いち}{枚|まい}の{厚|あつ}い{板|いた}だから', 'It is one thick board'], ['{鉄|てつ}が{入|はい}っているから', 'It has steel inside'], ['{水|みず}が{多|おお}いから', 'It has a lot of water']], 'Each layer holds the next one still.'],
      ['Plywood and gluing', '{接着|せっちゃく}がうまくいかない{原因|げんいん}はどれですか。', 'What can cause bad gluing?', [['{板|いた}の{表面|ひょうめん}にほこりや{水|みず}がある', 'Dust or water on the surface'], ['{圧力|あつりょく}を{決|き}められたとおりにかける', 'Pressing as set'], ['{接着剤|せっちゃくざい}を{均等|きんとう}にぬる', 'Spreading glue evenly'], ['{時間|じかん}を{守|まも}る', 'Keeping to the time']], 'Surface, amount, pressure, temperature and time all matter.'],
      ['Plywood and gluing', '{長|なが}くて{強|つよ}いはりを{作|つく}るのに{合|あ}うのはどれですか。', 'Which suits long, strong beams?', [['{集成材|しゅうせいざい}', 'Glued laminated timber'], ['{紙|かみ}', 'Paper'], ['{木|き}くず', 'Wood waste'], ['{樹皮|じゅひ}', 'Bark']], 'Weak parts are removed and boards are joined and glued.'],
    ],
  },
  practice: {
    texts: [['Saws', 'Saw blades do not know a hand from wood. Use the guard and a push stick. Never wear cotton gloves at a turning blade. Stand to the side, not behind the board, because it can be thrown back.']],
    questions: [
      ['Safe work in the mill', '{丸|まる}のこ{盤|ばん}で{小|ちい}さい{板|いた}を{切|き}ります。{最後|さいご}に{何|なに}を{使|つか}って{押|お}しますか。', 'You cut a small board on a circular saw. What do you push with at the end?', [['{押|お}し{棒|ぼう}', 'A push stick'], ['{指|ゆび}', 'Your fingers'], ['{足|あし}', 'Your foot'], ['ひざ', 'Your knee']], 'It keeps your hand away from the blade.'],
      ['Safe work in the mill', 'のこ{盤|ばん}の{安全|あんぜん}カバーがじゃまです。どうしますか。', 'The saw guard is in the way. What do you do?', [['{外|はず}さないで、{責任|せきにん}{者|しゃ}に{相談|そうだん}する', 'Do not remove it; ask the person in charge'], ['{外|はず}して{作業|さぎょう}する', 'Remove it and work'], ['{手|て}で{持|も}ち{上|あ}げる', 'Hold it up by hand'], ['テープで{開|あ}けておく', 'Tape it open']], 'A missing guard is one of the main causes of lost fingers.'],
      ['Safe work in the mill', '{木|き}の{粉|ふん}じんがたくさんあります。{危険|きけん}は{何|なん}ですか。', 'There is a lot of wood dust. What are the dangers?', [['{火事|かじ}や{爆発|ばくはつ}と、{体|からだ}への{害|がい}', 'Fire, explosion and harm to health'], ['{寒|さむ}くなること', 'It gets cold'], ['{水|みず}が{増|ふ}えること', 'Water increases'], ['{危険|きけん}はない', 'No danger']], 'Use dust collection, clean often and wear a dust mask.'],
      ['Safe work in the mill', '{積|つ}んだ{丸太|まるた}の{近|ちか}くで、{何|なに}に{注意|ちゅうい}しますか。', 'What do you watch for near stacked logs?', [['{丸太|まるた}が{転|ころ}がること', 'Logs rolling'], ['{丸太|まるた}の{色|いろ}', 'The color of the logs'], ['{丸太|まるた}のにおい', 'The smell of the logs'], ['{丸太|まるた}の{名前|なまえ}', 'The name of the logs']], 'Never climb on a stack. Check the stops first.'],
    ],
  },
  work: {
    texts: [['Grade and size', 'Labels show the size in mm: thickness × width × length. 105 × 105 × 3000 is a common post, 105 mm square and 3 m long.']],
    bridge: ['105 × 105 × 3000は{何|なん}の{大|おお}きさですか。', 'A post 105 mm square and 3 m long.', 'フォークリフトが{通|とお}ります。', 'A forklift is coming through.'],
    questions: [
      ['Sizes and reporting', '{長|なが}さ3000mmは{何|なん}mですか。', 'How many metres is 3,000 mm?', [['3m', ''], ['30m', ''], ['0.3m', ''], ['300m', '']], '1,000 mm is 1 m.'],
      ['Sizes and reporting', '1{束|たば}に{板|いた}が20{枚|まい}あります。15{束|たば}で{何枚|なんまい}ですか。', 'One bundle has 20 boards. How many in 15 bundles?', [['300{枚|まい}', ''], ['35{枚|まい}', ''], ['200{枚|まい}', ''], ['150{枚|まい}', '']], '20 × 15 = 300.'],
      ['Sizes and reporting', '{丸太|まるた}の{中|なか}に{釘|くぎ}がありました。どうしますか。', 'You find a nail in a log. What do you do?', [['{機械|きかい}を{止|と}めて、{報告|ほうこく}する', 'Stop the machine and report it'], ['そのまま{切|き}る', 'Cut it anyway'], ['{速|はや}く{切|き}る', 'Cut it faster'], ['だまって{次|つぎ}の{人|ひと}に{回|まわ}す', 'Pass it on without a word']], 'A nail can break the blade and throw pieces.'],
    ],
  },
})
