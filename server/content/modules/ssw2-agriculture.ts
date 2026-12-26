import { jobModule } from './shared.ts'

export const ssw2Agriculture = jobModule(2, 'agriculture', {
  summary: 'Manage crops or livestock and lead workers',
  exam: [['The test', 'Choose crop farming (耕種農業) or livestock farming (畜産農業). SSW 2 tests deeper knowledge and the ability to manage the work, in Japanese. Check the official text for your division.'], ['Work experience', 'You need practical experience at a farm, such as leading workers and managing the process. Ask staff to confirm the current rule.']],
  examQuestions: [
    ['Know your exam', '{農業|のうぎょう}の2{号|ごう}の{二|ふた}つの{区分|くぶん}はどれですか。', 'What are the two divisions of SSW 2 agriculture?', [['{耕種|こうしゅ}{農業|のうぎょう}{全般|ぜんぱん}と{畜産|ちくさん}{農業|のうぎょう}{全般|ぜんぱん}', 'Crop farming and livestock farming'], ['{漁業|ぎょぎょう}と{養殖業|ようしょくぎょう}', 'Fishery and aquaculture'], ['{林業|りんぎょう}と{木材|もくざい}{産業|さんぎょう}', 'Forestry and wood products'], ['{販売|はんばい}と{運転|うんてん}', 'Sales and driving']], 'Take the test that matches your farm.'],
  ],
  words: `
栽培管理 / さいばいかんり / crop management
土壌診断 / どじょうしんだん / soil diagnosis
酸度 / さんど / acidity
連作障害 / れんさくしょうがい / damage from repeated cropping
防除 / ぼうじょ / pest and disease control
希釈倍率 / きしゃくばいりつ / dilution rate
収穫適期 / しゅうかくてっき / best harvest time
飼養管理 / しようかんり / livestock management
防疫 / ぼうえき / disease prevention
繁殖 / はんしょく / breeding
堆肥 / たいひ / compost
作業日誌 / さぎょうにっし / work diary`,
  wordsBridge: ['「{連作障害|れんさくしょうがい}」とは{何|なん}ですか。', 'Growth gets worse when the same crop is grown on the same land again and again.', 'この{畑|はたけ}は、{去年|きょねん}{何|なに}を{作|つく}りましたか。', 'What did you grow in this field last year?'],
  knowledge: {
    texts: [['Soil', 'Nitrogen (N) grows leaves, phosphorus (P) helps flowers and fruit, potassium (K) helps roots and stems. Most vegetables like pH 6.0 to 6.5. Lime raises the pH of acid soil. Test first, then fertilize.'], ['Pesticide records', 'Read the label every time: crop, dilution, number of uses, days before harvest. Record date, field, product, dilution, amount and name. Change the type of product to avoid resistance.'], ['Livestock health', 'Check feed, water, dung, breathing and movement every day. Stop disease at the gate: change boots and clothes, disinfect vehicles, and allow no unnecessary visitors.']],
    bridge: ['{農薬|のうやく}のラベルで{必|かなら}ず{確認|かくにん}することは？', 'Crop, dilution, number of uses and days before harvest.', '{散布|さんぷ}した{日|ひ}と{量|りょう}を、{日誌|にっし}に{書|か}いてください。', 'Please write the date and amount sprayed in the diary.'],
    questions: [
      ['Soil and crops', '{土|つち}のpHが5.0でした。{多|おお}くの{野菜|やさい}を{育|そだ}てるために{何|なに}をしますか。', 'The soil pH is 5.0. What do you do for most vegetables?', [['{石灰|せっかい}を{入|い}れて、{酸度|さんど}を{調整|ちょうせい}する', 'Add lime to adjust the acidity'], ['{酢|す}をまく', 'Spread vinegar'], ['{何|なに}もしない', 'Nothing'], ['{塩|しお}をまく', 'Spread salt']], 'Blueberries are an exception: they like acid soil.'],
      ['Soil and crops', '{葉|は}ばかり{茂|しげ}って、{実|じつ}がつきません。{考|かんが}えられる{原因|げんいん}は？', 'A plant has many leaves but no fruit. What is a likely cause?', [['{窒素|ちっそ}が{多|おお}すぎる', 'Too much nitrogen'], ['{窒素|ちっそ}が{足|た}りない', 'Too little nitrogen'], ['{日光|にっこう}が{多|おお}い', 'A lot of sun'], ['{種|しゅ}が{大|おお}きい', 'Large seeds']], 'This is called つるぼけ in tomatoes, melons and sweet potatoes.'],
      ['Soil and crops', '{連作障害|れんさくしょうがい}を{防|ふせ}ぐ{方法|ほうほう}はどれですか。', 'How do you prevent damage from repeated cropping?', [['{違|ちが}う{科|か}の{作物|さくもつ}を{順番|じゅんばん}に{作|つく}る', 'Rotate crops from different families'], ['{同|おな}じ{作物|さくもつ}を{続|つづ}ける', 'Keep growing the same crop'], ['{水|みず}を{止|と}める', 'Stop watering'], ['{土|つち}を{固|かた}める', 'Harden the soil']], 'Grafted plants and soil disinfection also help.'],
      ['Pesticides', '1000{倍|ばい}に{薄|うす}めた{農薬|のうやく}を100リットル{作|つく}ります。{原液|げんえき}は{何|なん}ミリリットルですか。', 'You make 100 litres of spray at 1,000 times dilution. How much concentrate?', [['100ml', ''], ['10ml', ''], ['1000ml', ''], ['1ml', '']], '100 L = 100,000 ml. 100,000 ÷ 1,000 = 100 ml.'],
      ['Pesticides', 'ラベルに「{収穫|しゅうかく}{7日|なのか}{前|まえ}まで」とあります。{収穫|しゅうかく}は{5日|いつか}{後|ご}です。{使|つか}えますか。', 'The label says “up to 7 days before harvest”. Harvest is in 5 days. May you use it?', [['{使|つか}えない', 'No'], ['{使|つか}える', 'Yes'], ['{薄|うす}めれば{使|つか}える', 'Yes, if you dilute it more'], ['{夜|よる}なら{使|つか}える', 'Yes, at night']], 'Breaking the label is against the law, and the crop cannot be sold.'],
      ['Livestock', '{子牛|こうし}が{生|う}まれました。{早|はや}く{飲|の}ませるものは？', 'A calf is born. What must it drink soon?', [['{初乳|しょにゅう}', 'Colostrum (the first milk)'], ['{冷|つめ}たい{水|みず}だけ', 'Only cold water'], ['お{茶|ちゃ}', 'Tea'], ['{油|あぶら}', 'Oil']], 'It carries antibodies. Give it within the first hours.'],
    ],
  },
  practice: {
    texts: [['GAP', 'Good Agricultural Practice (農業生産工程管理) means checking food safety, environment and worker safety at each step, keeping records and improving. More buyers ask for it.']],
    questions: [
      ['Farm decisions', '{牛|うし}が3{頭|とう}、{同|おな}じ{日|ひ}に{高|たか}い{熱|ねつ}を{出|だ}し、{口|くち}に{水|みず}ぶくれがあります。どうしますか。', 'Three cows have high fever and blisters in the mouth on the same day. What do you do?', [['{動|うご}かさず、すぐ{獣|じゅう}{医師|いし}や{家畜|かちく}{保健|ほけん}{衛生|えいせい}{所|しょ}に{連絡|れんらく}する', 'Do not move them; contact the vet or livestock hygiene center at once'], ['{市場|しじょう}に{売|う}る', 'Sell them at market'], ['{数|すう}{日|じつ}{待|ま}つ', 'Wait some days'], ['{別|べつ}の{農場|のうじょう}に{移|うつ}す', 'Move them to another farm']], 'It may be foot-and-mouth disease, which must be reported.'],
      ['Farm decisions', '{気温|きおん}35℃の{日|ひ}の{作業|さぎょう}{計画|けいかく}で、{適切|てきせつ}なものは？', 'Which work plan is right for a day of 35°C?', [['{早朝|そうちょう}と{夕方|ゆうがた}に{作業|さぎょう}し、{休憩|きゅうけい}と{水分|すいぶん}・{塩分|えんぶん}を{決|き}めておく', 'Work early and late, and set breaks, water and salt'], ['{昼|ひる}に{集中|しゅうちゅう}して{作業|さぎょう}する', 'Work hard at midday'], ['{一人|ひとり}ずつ{離|はな}れて{作業|さぎょう}させる', 'Have people work alone and apart'], ['{休憩|きゅうけい}をなくす', 'Remove breaks']], 'Have pairs check on each other.'],
      ['Farm decisions', 'トラクターの{作業|さぎょう}{機|き}を{点検|てんけん}する{前|まえ}に、することは？', 'What do you do before checking a tractor implement?', [['エンジンを{止|と}め、{作業|さぎょう}{機|き}を{下|お}ろす', 'Stop the engine and lower the implement'], ['エンジンをかけたまま{下|した}に{入|はい}る', 'Go under with the engine on'], ['{回転|かいてん}を{上|あ}げる', 'Raise the revs'], ['{座席|ざせき}に{子|こ}どもを{乗|の}せる', 'Put a child on the seat']], 'Rollovers and entanglement are leading causes of farm deaths. Use the ROPS frame and seat belt.'],
      ['Farm decisions', '{1人|ひとり}が1{時間|じかん}に15kg{収穫|しゅうかく}します。6{人|にん}で360kg{収穫|しゅうかく}するには{何|なん}{時間|じかん}かかりますか。', 'One person harvests 15 kg an hour. How long do 6 people need for 360 kg?', [['4{時間|じかん}', '4 hours'], ['6{時間|じかん}', '6 hours'], ['24{時間|じかん}', '24 hours'], ['2{時間|じかん}', '2 hours']], '15 × 6 = 90 kg an hour. 360 ÷ 90 = 4.'],
    ],
  },
  work: {
    texts: [],
    bridge: ['{収穫|しゅうかく}の{基準|きじゅん}をどう{伝|つた}えますか。', 'Show a good and a bad example side by side.', 'この{大|おお}きさ、この{色|いろ}になったら{収穫|しゅうかく}してください。', 'Harvest when it is this size and this color.'],
    questions: [
      ['Leading farm workers', '{収穫|しゅうかく}した{野菜|やさい}の{大|おお}きさが、{人|ひと}によってばらばらです。どうしますか。', 'Each person harvests vegetables of a different size. What do you do?', [['{見本|みほん}と{基準|きじゅん}を{見|み}せ、{途中|とちゅう}で{確認|かくにん}する', 'Show a sample and the standard, and check during the work'], ['{後|あと}で{全部|ぜんぶ}{捨|す}てる', 'Throw it all away later'], ['{一番|いちばん}{早|はや}い{人|ひと}だけほめる', 'Praise only the fastest'], ['{何|なに}も{言|い}わない', 'Say nothing']], 'A photo card in the field helps everyone.'],
      ['Leading farm workers', '{作業日誌|さぎょうにっし}を{毎日|まいにち}{書|か}く{目的|もくてき}は？', 'Why keep a work diary every day?', [['{来年|らいねん}の{計画|けいかく}と、{問題|もんだい}の{原因|げんいん}{調査|ちょうさ}に{使|つか}うため', 'To plan next year and to find the cause of problems'], ['{紙|かみ}を{使|つか}うため', 'To use paper'], ['{時間|じかん}を{過|す}ごすため', 'To pass time'], ['ほかの{農場|のうじょう}に{売|う}るため', 'To sell it to other farms']], 'Buyers may also ask to see the records.'],
    ],
  },
})
