import { jobModule } from './shared.ts'

export const ssw1BuildingCleaning = jobModule(1, 'building-cleaning', {
  summary: 'Cleaning inside buildings',
  exam: [['The test', 'The skills test for building cleaning checks judgment from pictures and photos (判断試験) and real cleaning work (作業試験). The health ministry publishes past papers, so practise with them.'], ['What to study', 'Kinds of dirt, floor materials, detergents, tools and the right order of work, in offices, shops, hotels and hospitals.']],
  examQuestions: [
    ['Know your exam', 'ビルクリーニングの{仕事|しごと}はどれですか。', 'Which work is building cleaning?', [['{建物|たてもの}の{中|なか}の{清掃|せいそう}', 'Cleaning inside buildings'], ['{車|くるま}の{修理|しゅうり}', 'Repairing cars'], ['{野菜|やさい}の{収穫|しゅうかく}', 'Harvesting vegetables'], ['{魚|さかな}の{養殖|ようしょく}', 'Fish farming']], 'The field covers cleaning the inside of buildings used by many people.'],
  ],
  words: `
清掃 / せいそう / cleaning
洗剤 / せんざい / detergent
床 / ゆか / floor
汚れ / よごれ / dirt, stain
拭く / ふく / to wipe
掃く / はく / to sweep
ほうき / ほうき / broom
雑巾 / ぞうきん / cleaning cloth
中性 / ちゅうせい / neutral
酸性 / さんせい / acidic
アルカリ性 / あるかりせい / alkaline
素材 / そざい / material
便器 / べんき / toilet bowl
客室 / きゃくしつ / guest room
備品 / びひん / supplies and fittings`,
  wordsBridge: ['「{中性|ちゅうせい}{洗剤|せんざい}」はどんな{洗剤|せんざい}ですか。', 'A neutral detergent. It is gentle on most materials.', '{清掃中|せいそうちゅう}です。{足元|あしもと}にご{注意|ちゅうい}ください。', 'Cleaning in progress. Please watch your step.'],
  knowledge: {
    texts: [['Detergents', 'Neutral: everyday dirt, safe for most materials. Acidic: urine scale and water scale in toilets. Alkaline: oil and old wax. Test first in a place nobody sees, then rinse well.'], ['The order of work', 'Clean from top to bottom, from the back of the room to the door, and from clean places to dirty places. Sweep before you wipe with water.'], ['Colors stop germs moving', 'Many workplaces use one cloth color for toilets, another for wash basins and another for desks. Never use a toilet cloth anywhere else.']],
    bridge: ['{便器|べんき}の{尿石|にょうせき}に{使|つか}う{洗剤|せんざい}はどれですか。', 'Acidic detergent removes urine scale.', 'この{洗剤|せんざい}を{使|つか}ってもいいですか。', 'May I use this detergent?'],
    questions: [
      ['Detergents', '{混|ま}ぜると{危険|きけん}なものはどれですか。', 'Which must never be mixed?', [['{塩素|えんそ}{系|けい}{漂白|ひょうはく}{剤|ざい}と{酸性|さんせい}{洗剤|せんざい}', 'Chlorine bleach and acidic detergent'], ['{水|みず}と{中性|ちゅうせい}{洗剤|せんざい}', 'Water and neutral detergent'], ['{水|みず}とお{湯|ゆ}', 'Cold and hot water'], ['{中性|ちゅうせい}{洗剤|せんざい}とスポンジ', 'Neutral detergent and a sponge']], 'They make poisonous chlorine gas.'],
      ['Detergents', '{油|あぶら}{汚|よご}れに{合|あ}う{洗剤|せんざい}はどれですか。', 'Which detergent suits oily dirt?', [['アルカリ{性|せい}{洗剤|せんざい}', 'Alkaline detergent'], ['{酸性|さんせい}{洗剤|せんざい}', 'Acidic detergent'], ['{水|みず}だけ', 'Only water'], ['ワックス', 'Wax']], 'Alkaline detergent breaks down oil.'],
      ['Detergents', '{大理|だいり}{石|せき}に{使|つか}ってはいけない{洗剤|せんざい}はどれですか。', 'Which detergent must you not use on marble?', [['{酸性|さんせい}{洗剤|せんざい}', 'Acidic detergent'], ['{中性|ちゅうせい}{洗剤|せんざい}', 'Neutral detergent'], ['{水|みず}', 'Water'], ['{水|みず}でうすめた{中性|ちゅうせい}{洗剤|せんざい}', 'Diluted neutral detergent']], 'Acid dissolves marble and leaves it dull.'],
      ['Order of cleaning', '{部屋|へや}の{清掃|せいそう}の{順番|じゅんばん}として{正|ただ}しいものはどれですか。', 'Which order is right for cleaning a room?', [['{高|たか}い{所|ところ}から{低|ひく}い{所|ところ}へ', 'From high to low'], ['{低|ひく}い{所|ところ}から{高|たか}い{所|ところ}へ', 'From low to high'], ['{入口|いりぐち}から{奥|おく}へ{拭|ふ}く', 'Wipe from the door to the back'], ['{床|ゆか}を{拭|ふ}いてから{棚|たな}のほこりを{取|と}る', 'Wipe the floor, then dust the shelves']], 'Dust falls down, so the floor comes last.'],
      ['Order of cleaning', '{床|ゆか}をモップで{拭|ふ}く{前|まえ}に、{何|なに}をしますか。', 'What do you do before mopping a floor?', [['ごみやほこりを{取|と}る', 'Remove rubbish and dust'], ['ワックスをぬる', 'Apply wax'], ['{水|みず}をたくさんまく', 'Pour a lot of water'], ['{何|なに}もしない', 'Nothing']], 'Wet dust turns to mud and sticks.'],
      ['Materials and tools', 'カーペットのほこりを{取|と}る{道具|どうぐ}はどれですか。', 'Which tool takes dust out of a carpet?', [['{真空|しんくう}{掃除|そうじ}{機|き}', 'Vacuum cleaner'], ['ぬれたモップ', 'Wet mop'], ['スクイジー', 'Squeegee'], ['{金|かね}だわし', 'Steel wool']], 'Dust sits deep in the pile, so you need suction.'],
      ['Materials and tools', 'トイレ{用|よう}の{雑巾|ぞうきん}の{使|つか}い{方|かた}で{正|ただ}しいものは？', 'Which is right for toilet cloths?', [['{色|いろ}を{分|わ}けて、トイレだけで{使|つか}う', 'Use a separate color, only in toilets'], ['{洗面|せんめん}{台|だい}にも{使|つか}う', 'Use it on basins too'], ['{机|つくえ}にも{使|つか}う', 'Use it on desks too'], ['{洗|あら}わないで{使|つか}い{続|つづ}ける', 'Keep using it unwashed']], 'This stops germs spreading.'],
    ],
  },
  practice: {
    texts: [['Keep people safe', 'Put out a warning sign before the floor is wet. Keep cords along the wall. Do half of a corridor at a time so people can pass.']],
    questions: [
      ['Safe cleaning', '{床|ゆか}がぬれています。{何|なに}を{置|お}きますか。', 'The floor is wet. What do you put out?', [['{清掃中|せいそうちゅう}の{表示|ひょうじ}{板|ばん}', 'A cleaning sign'], ['いす', 'A chair'], ['ごみ{袋|ぶくろ}', 'A rubbish bag'], ['{何|なに}も{置|お}かない', 'Nothing']], 'People slip easily on a wet floor.'],
      ['Safe cleaning', '{原液|げんえき}の{洗剤|せんざい}が{目|め}に{入|はい}りました。はじめに{何|なに}をしますか。', 'Undiluted detergent got into your eye. What do you do first?', [['すぐに{水|みず}で{長|なが}く{洗|あら}い、{医者|いしゃ}に{行|い}く', 'Rinse with water for a long time at once, then see a doctor'], ['{目|め}をこする', 'Rub the eye'], ['{目薬|めぐすり}だけさす', 'Only use eye drops'], ['{作業|さぎょう}が{終|お}わるまで{待|ま}つ', 'Wait until the work is done']], 'Rinse for at least 15 minutes. Tell someone too.'],
      ['Safe cleaning', 'おう{吐|と}{物|ぶつ}を{片付|かたづ}けます。{正|ただ}しい{方法|ほうほう}は？', 'You clean up vomit. What is right?', [['{手袋|てぶくろ}とマスクをして、{消毒|しょうどく}する', 'Wear gloves and a mask, and disinfect'], ['{素手|すで}で{拭|ふ}く', 'Wipe with bare hands'], ['{掃除|そうじ}{機|き}で{吸|す}う', 'Vacuum it up'], ['かわくまで{待|ま}つ', 'Wait until it dries']], 'It may carry norovirus, which spreads through the air when dry.'],
      ['Safe cleaning', 'ごみ{箱|ばこ}から{注射|ちゅうしゃ}{針|はり}が{出|で}てきました。どうしますか。', 'You find a needle in a bin. What do you do?', [['{素手|すで}で{触|さわ}らず、{責任|せきにん}{者|しゃ}に{知|し}らせる', 'Do not touch it with bare hands, and tell the person in charge'], ['{手|て}で{拾|ひろ}って{捨|す}てる', 'Pick it up and throw it away'], ['ごみ{袋|ぶくろ}を{手|て}で{押|お}す', 'Press the bag down by hand'], ['そのままにして{帰|かえ}る', 'Leave it and go home']], 'A needle can pass on disease.'],
    ],
  },
  work: {
    texts: [['In someone else’s building', 'You work where other people live and work. Greet them, do not read papers on desks, do not move things without asking, and hand in anything you find.']],
    bridge: ['{机|つくえ}の{上|うえ}の{書類|しょるい}はどうしますか。', 'Do not read, move or throw it away without asking.', '{失礼|しつれい}します。{清掃|せいそう}に{入|はい}ってもよろしいですか。', 'Excuse me. May I come in to clean?'],
    questions: [
      ['Manners and reporting', '{清掃中|せいそうちゅう}に{財布|さいふ}を{見|み}つけました。どうしますか。', 'You find a wallet while cleaning. What do you do?', [['すぐ{責任|せきにん}{者|しゃ}に{届|とど}ける', 'Hand it to the person in charge at once'], ['ポケットに{入|い}れる', 'Put it in your pocket'], ['ごみ{箱|ばこ}に{捨|す}てる', 'Throw it away'], ['{中|なか}のお{金|かね}を{数|かぞ}えて{置|お}いておく', 'Count the money and leave it']], 'Say where and when you found it.'],
      ['Manners and reporting', '{机|つくえ}の{上|うえ}に{紙|かみ}があります。ごみかどうか{分|わ}かりません。どうしますか。', 'There is a paper on a desk. You cannot tell if it is rubbish. What do you do?', [['{捨|す}てないで{確認|かくにん}する', 'Do not throw it away; ask'], ['{捨|す}てる', 'Throw it away'], ['{持|も}って{帰|かえ}る', 'Take it home'], ['{読|よ}んで{決|き}める', 'Read it and decide']], 'Usually only what is in the bin is rubbish.'],
      ['Manners and reporting', '{清掃中|せいそうちゅう}に、いすがこわれているのを{見|み}つけました。どうしますか。', 'While cleaning you find a broken chair. What do you do?', [['{使|つか}えないようにして、{報告|ほうこく}する', 'Keep it from being used and report it'], ['そのままにする', 'Leave it'], ['{自分|じぶん}でくぎを{打|う}つ', 'Nail it yourself'], ['{別|べつ}の{部屋|へや}に{置|お}く', 'Put it in another room']], 'Someone could be hurt. Cleaners often notice problems first.'],
    ],
  },
})
