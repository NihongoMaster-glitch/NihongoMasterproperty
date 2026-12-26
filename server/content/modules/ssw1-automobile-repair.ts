import { jobModule } from './shared.ts'

export const ssw1AutomobileRepair = jobModule(1, 'automobile-repair', {
  summary: 'Inspect, service and repair cars',
  mock: 'School practice format. The official pass mark is 60% or more in each part. Check the question count and time with the provider.',
  exam: [['The test', 'Two parts, knowledge (学科) and practical (実技). You must pass both. The published pass mark is 60% or more in each.'], ['What it measures', 'That you can understand a work instruction and do daily checks (日常点検整備), periodic checks (定期点検整備) and specified maintenance (特定整備) by yourself.'], ['Japanese', 'You also need JFT-Basic, or JLPT N4 or higher.']],
  examQuestions: [
    ['Know your exam', '{自動|じどう}{車|しゃ}{整備|せいび}の{試験|しけん}について、{正|ただ}しいものはどれですか。', 'Which is right about the automobile repair test?', [['{学科|がっか}と{実技|じつぎ}の{両方|りょうほう}に{合格|ごうかく}する', 'You must pass both knowledge and practical parts'], ['{学科|がっか}だけでいい', 'Only the knowledge part'], ['{実技|じつぎ}だけでいい', 'Only the practical part'], ['{運転|うんてん}の{試験|しけん}だけ', 'Only a driving test']], 'The pass mark is 60% or more in each part.'],
  ],
  words: `
点検 / てんけん / inspection, check
整備 / せいび / maintenance
分解 / ぶんかい / taking apart
交換 / こうかん / replacement
締め付け / しめつけ / tightening
制動装置 / せいどうそうち / braking system
冷却水 / れいきゃくすい / coolant
空気圧 / くうきあつ / air pressure
摩耗 / まもう / wear
漏れ / もれ / leak
電圧 / でんあつ / voltage
排気ガス / はいきがす / exhaust gas
車検 / しゃけん / vehicle inspection
工具 / こうぐ / tool
走行距離 / そうこうきょり / distance driven, mileage`,
  wordsBridge: ['「{摩耗|まもう}」の{意味|いみ}はどれですか。', 'A part becomes thin or smooth through use.', 'オイルが{漏|も}れています。', 'Oil is leaking.'],
  knowledge: {
    texts: [['How an engine works', 'A four-stroke petrol engine repeats four steps: intake (吸入), compression (圧縮), combustion (燃焼), exhaust (排気). The crankshaft turns twice for one full cycle.'], ['Checks that save lives', 'Brake pad thickness, brake fluid level and leaks, tyre tread (1.6 mm or more for ordinary cars), tyre pressure, lights and steering play.'], ['Batteries', 'A car battery is about 12 V. When you remove it, disconnect the negative (−) side first. When you fit it, connect the negative side last. This prevents a short circuit.']],
    bridge: ['バッテリーを{外|はず}すとき、どちらの{端子|たんし}から{外|はず}しますか。', 'The negative side first.', 'ブレーキパッドがすり{減|へ}っています。', 'The brake pads are worn.'],
    questions: [
      ['Engine and power', '4サイクルエンジンの{順番|じゅんばん}として{正|ただ}しいものは？', 'What is the order of a four-stroke engine?', [['{吸入|きゅうにゅう} → {圧縮|あっしゅく} → {燃焼|ねんしょう} → {排気|はいき}', 'Intake, compression, combustion, exhaust'], ['{圧縮|あっしゅく} → {吸入|きゅうにゅう} → {排気|はいき} → {燃焼|ねんしょう}', 'Compression, intake, exhaust, combustion'], ['{排気|はいき} → {燃焼|ねんしょう} → {圧縮|あっしゅく} → {吸入|きゅうにゅう}', 'Exhaust, combustion, compression, intake'], ['{燃焼|ねんしょう} → {吸入|きゅうにゅう} → {圧縮|あっしゅく} → {排気|はいき}', 'Combustion, intake, compression, exhaust']], 'Air comes in, is pressed, burns, and leaves.'],
      ['Engine and power', '{冷却水|れいきゃくすい}の{役割|やくわり}は{何|なん}ですか。', 'What does the coolant do?', [['エンジンの{熱|ねつ}を{取|と}る', 'Takes heat away from the engine'], ['タイヤを{冷|ひ}やす', 'Cools the tyres'], ['ガラスを{洗|あら}う', 'Washes the glass'], ['{燃料|ねんりょう}になる', 'Works as fuel']], 'Without coolant the engine overheats.'],
      ['Engine and power', 'エンジンオイルの{役割|やくわり}ではないものはどれですか。', 'Which is NOT a job of engine oil?', [['{電気|でんき}を{作|つく}る', 'Making electricity'], ['すべりをよくする', 'Reducing friction'], ['{冷|ひ}やす', 'Cooling'], ['さびを{防|ふせ}ぐ', 'Preventing rust']], 'The alternator makes electricity.'],
      ['Brakes and tyres', '{普通|ふつう}の{車|くるま}のタイヤの{溝|みぞ}は、{何|なん}mm{以上|いじょう}{必要|ひつよう}ですか。', 'How deep must the tread be on an ordinary car tyre?', [['1.6mm', ''], ['0.2mm', ''], ['0.5mm', ''], ['1.0mm', '']], 'At 1.6 mm the slip sign appears and the tyre must be replaced.'],
      ['Brakes and tyres', 'ブレーキペダルを{踏|ふ}むと、ふわふわします。{考|かんが}えられる{原因|げんいん}は？', 'The brake pedal feels spongy. What is a likely cause?', [['ブレーキ{液|えき}に{空気|くうき}が{入|はい}っている', 'Air in the brake fluid'], ['ガソリンが{多|おお}い', 'Too much petrol'], ['{窓|まど}が{開|あ}いている', 'A window is open'], ['ライトが{明|あか}るい', 'The lights are bright']], 'Air can be compressed, so the force does not reach the brakes. Bleed the air out.'],
      ['Electrical', 'バッテリーを{外|はず}すとき、はじめに{外|はず}すのはどちらですか。', 'Which side do you disconnect first when removing a battery?', [['マイナス（−）{側|がわ}', 'The negative side'], ['プラス（＋）{側|がわ}', 'The positive side'], ['{両方|りょうほう}いっしょに', 'Both together'], ['どちらでもいい', 'Either']], 'A tool touching the body on the plus side would cause a short circuit.'],
      ['Electrical', 'ヒューズが{切|き}れました。どうしますか。', 'A fuse has blown. What do you do?', [['{原因|げんいん}を{調|しら}べて、{同|おな}じ{容量|ようりょう}のヒューズに{替|か}える', 'Find the cause and fit a fuse of the same rating'], ['もっと{大|おお}きい{容量|ようりょう}に{替|か}える', 'Fit a bigger rating'], ['{針金|はりがね}でつなぐ', 'Join it with wire'], ['そのまま{使|つか}う', 'Use it as it is']], 'A bigger fuse or wire can start a fire.'],
    ],
  },
  practice: {
    texts: [['Lifting a car', 'Set the lift arms at the car maker’s jacking points. Lift a little, shake the car to check it is stable, then go up. With a floor jack, always use safety stands before you go under.'], ['Tightening', 'Use a torque wrench for the final tightening and follow the service manual. Tighten wheel nuts in a diagonal order, a little at a time.']],
    questions: [
      ['Safe workshop', 'ジャッキだけで{上|あ}げた{車|くるま}の{下|した}に{入|はい}ってもいいですか。', 'May you go under a car held up only by a jack?', [['いけない。リジッドラックを{使|つか}う', 'No. Use safety stands'], ['{短|みじか}い{時間|じかん}ならいい', 'Yes, for a short time'], ['{二人|ふたり}ならいい', 'Yes, if there are two of you'], ['{軽|かる}い{車|くるま}ならいい', 'Yes, if the car is light']], 'A jack can slip or lose pressure.'],
      ['Safe workshop', 'ホイールナットの{締|し}め{方|かた}で{正|ただ}しいものは？', 'Which is the right way to tighten wheel nuts?', [['{対角|たいかく}{線|せん}の{順番|じゅんばん}に、{少|すこ}しずつ{締|し}める', 'In a diagonal order, a little at a time'], ['となりの{順|じゅん}に{一回|いっかい}で{締|し}める', 'Next to each other, fully in one go'], ['{一|ひと}つだけ{強|つよ}く{締|し}める', 'Tighten only one'], ['{油|あぶら}をたくさんぬって{締|し}める', 'Cover them with oil']], 'This seats the wheel evenly. Finish with a torque wrench.'],
      ['Safe workshop', 'エンジンをかけたまま、{閉|し}めた{工場|こうじょう}で{作業|さぎょう}します。{何|なに}が{危険|きけん}ですか。', 'You work in a closed workshop with the engine running. What is the danger?', [['{一酸化炭素|いっさんかたんそ}{中毒|ちゅうどく}', 'Carbon monoxide poisoning'], ['{日焼|ひや}け', 'Sunburn'], ['{食|しょく}{中毒|ちゅうどく}', 'Food poisoning'], ['{花粉|かふん}{症|しょう}', 'Hay fever']], 'You cannot smell carbon monoxide. Open the doors or use the exhaust hose.'],
      ['Safe workshop', 'エンジンが{熱|あつ}いとき、ラジエーターキャップを{開|あ}けてもいいですか。', 'May you open the radiator cap when the engine is hot?', [['いけない。{冷|ひ}えるまで{待|ま}つ', 'No. Wait until it cools'], ['すぐ{開|あ}ける', 'Open it at once'], ['{水|みず}をかけて{開|あ}ける', 'Pour water on it and open it'], ['{顔|かお}を{近|ちか}づけて{開|あ}ける', 'Open it with your face close']], 'Boiling coolant sprays out under pressure.'],
    ],
  },
  work: {
    texts: [['Records', 'Everything you check, replace or adjust goes in the maintenance record (点検整備記録簿). Write the part, the measurement and the date.']],
    bridge: ['{交換|こうかん}した{部品|ぶひん}をどこに{書|か}きますか。', 'In the maintenance record.', 'ほかにも{悪|わる}い{所|ところ}が{見|み}つかりました。', 'I found another problem.'],
    questions: [
      ['Reports and customers', '{整備中|せいびちゅう}に、{頼|たの}まれていない{不|ふ}{具合|ぐあい}を{見|み}つけました。どうしますか。', 'During service you find a fault nobody asked about. What do you do?', [['{責任|せきにん}{者|しゃ}に{報告|ほうこく}して、お{客|きゃく}さまに{確認|かくにん}してもらう', 'Report it so the customer can be asked'], ['だまって{直|なお}してお{金|かね}をもらう', 'Fix it silently and charge for it'], ['{何|なに}も{言|い}わない', 'Say nothing'], ['お{客|きゃく}さまを{怒|おこ}る', 'Scold the customer']], 'The customer decides about extra work.'],
      ['Reports and customers', 'お{客|きゃく}さまの{車|くるま}に{乗|の}る{前|まえ}に、{何|なに}をしますか。', 'What do you do before getting into a customer’s car?', [['{手|て}をきれいにして、シートカバーをつける', 'Clean your hands and fit seat covers'], ['{飲|の}み{物|もの}をこぼす', 'Spill a drink'], ['{音楽|おんがく}を{変|か}える', 'Change the music'], ['{荷物|にもつ}を{捨|す}てる', 'Throw away the luggage']], 'Oil marks on a seat lose a customer.'],
      ['Reports and customers', '{使|つか}ったオイルはどうしますか。', 'What do you do with used oil?', [['{決|き}められた{入|い}れ{物|もの}に{集|あつ}める', 'Collect it in the set container'], ['{川|かわ}に{流|なが}す', 'Pour it in the river'], ['{庭|にわ}にまく', 'Pour it on the garden'], ['{下水|げすい}に{流|なが}す', 'Pour it down the drain']], 'Used oil must be handled as the waste rules say.'],
    ],
  },
})
