import { jobModule } from './shared.ts'

export const ssw2FoodService = jobModule(2, 'food-service', {
  summary: 'Manage a restaurant shift',
  exam: [['The test', 'OTAFF gives the test in Japanese. It covers hygiene control, food and drink preparation, customer service, and running a restaurant (店舗運営).'], ['Work experience and Japanese', 'You need experience of leading staff and helping to run a restaurant, and Japanese at JLPT N3 or higher. Ask staff to confirm the current rule.']],
  examQuestions: [
    ['Know your exam', '{外食|がいしょく}{業|ぎょう}の2{号|ごう}で、1{号|ごう}の{内容|ないよう}に{加|くわ}えて{勉強|べんきょう}するものは？', 'What do you study for SSW 2 food service on top of SSW 1?', [['{店舗運営|てんぽうんえい}', 'Running a restaurant'], ['{溶接|ようせつ}', 'Welding'], ['{造船|ぞうせん}', 'Shipbuilding'], ['{運転|うんてん}', 'Driving']], 'Costs, shifts, training and legal rules are included.'],
  ],
  words: `
店舗運営 / てんぽうんえい / restaurant operation
原価率 / げんかりつ / food cost ratio
売上高 / うりあげだか / sales amount
人件費 / じんけんひ / labor cost
発注 / はっちゅう / ordering supplies
在庫管理 / ざいこかんり / stock control
衛生管理計画 / えいせいかんりけいかく / hygiene control plan
保健所 / ほけんじょ / public health center
客単価 / きゃくたんか / average spend per customer
回転率 / かいてんりつ / table turnover
労働時間 / ろうどうじかん / working hours
防火管理者 / ぼうかかんりしゃ / fire prevention manager`,
  wordsBridge: ['「{原価率|げんかりつ}」とは{何|なん}ですか。', 'Ingredient cost ÷ selling price.', '{明日|あす}の{予約|よやく}に{合|あ}わせて{発注|はっちゅう}します。', 'I will order to match tomorrow’s bookings.'],
  knowledge: {
    texts: [['Simple numbers', 'Food cost ratio = ingredient cost ÷ price. A ¥1,000 dish with ¥300 of ingredients is 30%. Sales = customers × average spend. Food and labor together are the biggest costs.'], ['The hygiene plan', 'Restaurants must make a hygiene plan based on HACCP, follow it and keep records: fridge temperatures, heating, staff health, cleaning.'], ['Cooling food', 'Cooked food must pass 60°C to 20°C fast: down to about 20°C within 30 minutes, or 10°C within 60 minutes. Use small, shallow containers. Curry and stew left in a big pot can grow Clostridium perfringens (ウエルシュ菌).']],
    bridge: ['1000{円|えん}の{料理|りょうり}で、{材料|ざいりょう}{費|ひ}が350{円|えん}です。{原価率|げんかりつ}は？', '350 ÷ 1,000 = 35%.', '{冷蔵|れいぞう}{庫|こ}の{温度|おんど}を{記録|きろく}しましたか。', 'Have you recorded the refrigerator temperature?'],
    questions: [
      ['Hygiene management', '{大|おお}きいなべのカレーを、{翌日|よくじつ}まで{安全|あんぜん}に{保存|ほぞん}する{方法|ほうほう}は？', 'How do you keep a big pot of curry safe until the next day?', [['{小|ちい}さい{容器|ようき}に{分|わ}けて{急|いそ}いで{冷|ひ}やし、{冷蔵|れいぞう}する', 'Divide into small containers, cool fast and refrigerate'], ['なべのまま{室温|しつおん}に{置|お}く', 'Leave the pot at room temperature'], ['ふたをして{暖|あたた}かい{所|ところ}に{置|お}く', 'Cover it and keep it warm'], ['{弱火|よわび}で{一晩|ひとばん}おく', 'Leave it on low heat without checking']], 'Some germs survive boiling and grow while it cools slowly.'],
      ['Hygiene management', '{衛生管理計画|えいせいかんりけいかく}の{記録|きろく}は、いつ{書|か}きますか。', 'When do you write hygiene records?', [['{確認|かくにん}したその{時|とき}', 'At the time you check'], ['{月末|げつまつ}にまとめて', 'All together at the end of the month'], ['{検査|けんさ}の{前日|ぜんじつ}に', 'The day before an inspection'], ['{忘|わす}れたら{想像|そうぞう}で', 'From imagination if you forget']], 'Records written later prove nothing.'],
      ['Hygiene management', '{保健所|ほけんじょ}から、{食|しょく}{中毒|ちゅうどく}の{疑|うたが}いで{連絡|れんらく}がありました。どうしますか。', 'The health center calls about suspected food poisoning. What do you do?', [['{調査|ちょうさ}に{協力|きょうりょく}し、{記録|きろく}と{食材|しょくざい}を{保存|ほぞん}する', 'Cooperate and keep records and ingredients'], ['{食材|しょくざい}を{全部|ぜんぶ}{捨|す}てる', 'Throw away all ingredients'], ['{記録|きろく}を{作|つく}り{直|なお}す', 'Rewrite the records'], ['{電話|でんわ}に{出|で}ない', 'Do not answer']], 'Hiding facts makes the penalty and the harm worse.'],
      ['Running the restaurant', '{売価|ばいか}1200{円|えん}、{材料|ざいりょう}{費|ひ}360{円|えん}の{料理|りょうり}の{原価率|げんかりつ}は？', 'A dish sells for ¥1,200 with ¥360 of ingredients. What is the food cost ratio?', [['30％', ''], ['36％', ''], ['25％', ''], ['70％', '']], '360 ÷ 1,200 = 0.30.'],
      ['Running the restaurant', '{客数|きゃくすう}80{人|にん}、{客単価|きゃくたんか}1500{円|えん}の{日|ひ}の{売上|うりあげ}は？', '80 customers spend ¥1,500 each on average. What are the sales?', [['12{万|まん}{円|えん}', '¥120,000'], ['8{万|まん}{円|えん}', '¥80,000'], ['15{万|まん}{円|えん}', '¥150,000'], ['1{万|まん}2{千|せん}{円|えん}', '¥12,000']], '80 × 1,500 = 120,000.'],
      ['Running the restaurant', '{発注|はっちゅう}{量|りょう}を{決|き}めるとき、{見|み}るものは？', 'What do you look at to decide an order quantity?', [['{在庫|ざいこ}、{予約|よやく}、{曜日|ようび}や{天気|てんき}による{売|う}れ{方|かた}', 'Stock, bookings, and sales by weekday and weather'], ['{気分|きぶん}', 'Your mood'], ['{店|みせ}の{色|いろ}', 'The color of the restaurant'], ['{前|まえ}の{店長|てんちょう}の{名前|なまえ}', 'The former manager’s name']], 'Too much is waste. Too little loses sales.'],
    ],
  },
  practice: {
    texts: [['Law at the counter', 'Never sell alcohol to anyone under 20. Check age when you are not sure. Do not serve alcohol to someone who will drive.']],
    questions: [
      ['Shift manager decisions', '{車|くるま}で{来|き}たお{客|きゃく}さまが、お{酒|さけ}を{注文|ちゅうもん}しました。どうしますか。', 'A customer who came by car orders alcohol. What do you do?', [['{運転|うんてん}する{人|ひと}には{出|だ}せないと{説明|せつめい}し、ほかの{飲|の}み{物|もの}をすすめる', 'Explain you cannot serve a driver and offer another drink'], ['{一杯|いっぱい}だけ{出|だ}す', 'Serve only one glass'], ['{何|なに}も{聞|き}かずに{出|だ}す', 'Serve without asking'], ['{弱|よわ}いお{酒|さけ}を{出|だ}す', 'Serve a weak one']], 'The restaurant can also be punished.'],
      ['Shift manager decisions', 'お{客|きゃく}さまが{料理|りょうり}を{食|た}べて、{息|いき}が{苦|くる}しくなり、{体|からだ}に{赤|あか}い{発疹|はっしん}が{出|で}ました。どうしますか。', 'After eating, a customer has trouble breathing and a red rash. What do you do?', [['すぐ119{番|ばん}に{電話|でんわ}し、アレルギーの{可能|かのう}{性|せい}と{食|た}べた{物|もの}を{伝|つた}える', 'Call 119 at once and tell them about possible allergy and the food'], ['{水|みず}を{飲|の}んで{待|ま}ってもらう', 'Give water and wait'], ['{家|いえ}に{帰|かえ}ってもらう', 'Ask them to go home'], ['{会計|かいけい}を{先|さき}にする', 'Take payment first']], 'It may be anaphylaxis. Ask if they carry an adrenaline injector.'],
      ['Shift manager decisions', '{1人|ひとり}1{時間|じかん}1200{円|えん}で、4{人|にん}が5{時間|じかん}{働|はたら}きました。{人件費|じんけんひ}は？', 'Four people work 5 hours at ¥1,200 an hour. What is the labor cost?', [['24000{円|えん}', '¥24,000'], ['6000{円|えん}', '¥6,000'], ['20000{円|えん}', '¥20,000'], ['4800{円|えん}', '¥4,800']], '1,200 × 4 × 5 = 24,000. Overtime and late-night work cost more.'],
      ['Shift manager decisions', '{厨房|ちゅうぼう}の{換気|かんき}{扇|せん}の{油汚|あぶらよご}れを{放|はな}っておくと、どうなりますか。', 'What happens if grease in the kitchen hood is left?', [['{火事|かじ}の{原因|げんいん}になる', 'It can cause a fire'], ['{料理|りょうり}がおいしくなる', 'Food tastes better'], ['{電気|でんき}{代|だい}が{下|さ}がる', 'Electricity costs less'], ['{何|なに}も{起|お}きない', 'Nothing']], 'Put hood and filter cleaning in the weekly plan.'],
    ],
  },
  work: {
    texts: [],
    bridge: ['スタッフがすぐ{辞|や}めてしまいます。{何|なに}から{見直|みなお}しますか。', 'Training, shifts, breaks and how people are spoken to.', '{今日|きょう}の{目標|もくひょう}は「{笑顔|えがお}でごあいさつ」です。', 'Today’s goal is “greet with a smile”.'],
    questions: [
      ['Leading staff', 'アルバイトが6{時間|じかん}を{超|こ}えて{働|はたら}きます。{法律|ほうりつ}で{必要|ひつよう}な{休憩|きゅうけい}は、{少|すく}なくとも{何分|なんぷん}ですか。', 'A part-timer works more than 6 hours. What is the minimum legal break?', [['45{分|ふん}', '45 minutes'], ['10{分|ぷん}', '10 minutes'], ['5{分|ふん}', '5 minutes'], ['{休憩|きゅうけい}はいらない', 'No break']], 'More than 8 hours needs at least 60 minutes.'],
      ['Leading staff', 'スタッフ{同士|どうし}が、{忙|いそが}しい{時間|じかん}に{言|い}い{争|あらそ}っています。どうしますか。', 'Staff argue during the busy time. What do you do?', [['まず{仕事|しごと}を{分|わ}けて{落|お}ち{着|つ}かせ、{後|あと}で{両方|りょうほう}の{話|はなし}を{聞|き}く', 'First give separate tasks to calm things, then listen to both later'], ['{片方|かたほう}だけをしかる', 'Scold only one'], ['お{客|きゃく}さまに{聞|き}いてもらう', 'Let customers decide'], ['そのままにする', 'Leave it']], 'Hear both sides before you judge.'],
    ],
  },
})
