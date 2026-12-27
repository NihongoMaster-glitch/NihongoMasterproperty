import { jobModule } from './shared.ts'

export const ssw1Aviation = jobModule(1, 'aviation', {
  summary: 'Ground handling and aircraft maintenance',
  exam: [['Two divisions', 'Airport ground handling (空港グランドハンドリング) and aircraft maintenance (航空機整備). Each has its own test, with knowledge and practical parts. The Japan Aeronautic Association of Engineers (日本航空技術協会) gives them.'], ['This module', 'It covers ground handling first, with the safety rules and maintenance basics both divisions need. For aircraft maintenance, also read the official study text.']],
  examQuestions: [
    ['Know your exam', '{航空|こうくう}の{二|ふた}つの{業務|ぎょうむ}{区分|くぶん}はどれですか。', 'What are the two divisions in aviation?', [['{空港|くうこう}グランドハンドリングと{航空機|こうくうき}{整備|せいび}', 'Ground handling and aircraft maintenance'], ['{操縦|そうじゅう}と{管制|かんせい}', 'Flying and air traffic control'], ['{接客|せっきゃく}と{調理|ちょうり}', 'Service and cooking'], ['{販売|はんばい}と{広報|こうほう}', 'Sales and PR']], 'Choose the test for the work you will do.'],
  ],
  words: `
空港 / くうこう / airport
航空機 / こうくうき / aircraft
手荷物 / てにもつ / baggage
貨物 / かもつ / cargo
搭載 / とうさい / loading onto an aircraft
牽引 / けんいん / towing
誘導 / ゆうどう / guiding, marshalling
車輪止め / しゃりんどめ / wheel chocks
危険物 / きけんぶつ / dangerous goods
保安 / ほあん / security
機体 / きたい / airframe
燃料 / ねんりょう / fuel
出発 / しゅっぱつ / departure
到着 / とうちゃく / arrival
除雪 / じょせつ / snow removal`,
  wordsBridge: ['「{搭載|とうさい}」とはどんな{作業|さぎょう}ですか。', 'Loading baggage and cargo onto an aircraft.', '{車輪止|しゃりんど}めを{確認|かくにん}しました。', 'The chocks are checked.'],
  knowledge: {
    texts: [['Around the aircraft', 'The ramp (駐機場) has jets, propellers, fuel and many vehicles. Never enter the danger area in front of or behind a running engine. Wait until the engines stop, the red anti-collision light is off and the chocks are in.'], ['FOD', 'FOD means objects that can damage an aircraft: a screw, a stone, a piece of plastic. An engine can suck them in. If you see one, pick it up and report it.'], ['Balance', 'Baggage and cargo are loaded by the loading plan. The wrong place changes the center of gravity and makes flight dangerous.']],
    bridge: ['{航空機|こうくうき}に{近|ちか}づいてよいのはいつですか。', 'After the engines stop, the light is off and the chocks are in.', '{滑走|かっそう}{路|ろ}の{近|ちか}くにごみが{落|お}ちています。', 'There is an object near the runway.'],
    questions: [
      ['Ramp safety', '{到着|とうちゃく}した{航空機|こうくうき}に{近|ちか}づいてもよいのは、いつですか。', 'When may you approach an aircraft that has arrived?', [['エンジンが{止|と}まり、{車輪止|しゃりんど}めをした{後|あと}', 'After the engines stop and the chocks are in'], ['エンジンが{動|うご}いているとき', 'While the engines run'], ['まだ{動|うご}いているとき', 'While it is still moving'], ['いつでもいい', 'Any time']], 'A running engine can suck a person in.'],
      ['Ramp safety', '{駐機|ちゅうき}{場|じょう}でねじを{見|み}つけました。どうしますか。', 'You find a screw on the ramp. What do you do?', [['{拾|ひろ}って、{報告|ほうこく}する', 'Pick it up and report it'], ['けって{遠|とお}くへやる', 'Kick it away'], ['そのままにする', 'Leave it'], ['エンジンの{前|まえ}に{置|お}く', 'Put it in front of an engine']], 'It may have come from an aircraft, and it can damage one.'],
      ['Ramp safety', '{車|くるま}で{航空機|こうくうき}に{近|ちか}づくとき、{正|ただ}しい{運転|うんてん}は？', 'How do you drive toward an aircraft?', [['{決|き}められた{道|みち}をゆっくり{走|はし}り、{手前|てまえ}で{止|と}まって{確認|かくにん}する', 'Drive slowly on the set route, stop before it and check'], ['{近道|ちかみち}をして{急|いそ}ぐ', 'Take a short cut fast'], ['{翼|つばさ}の{下|した}を{速|はや}く{通|とお}る', 'Go fast under the wing'], ['{携帯|けいたい}{電話|でんわ}を{見|み}ながら{走|はし}る', 'Look at your phone while driving']], 'Brake-check stops prevent contact with the aircraft.'],
      ['Loading', '{荷物|にもつ}を{決|き}められた{場所|ばしょ}にのせる{理由|りゆう}は？', 'Why is baggage loaded in the planned place?', [['{航空機|こうくうき}の{重心|じゅうしん}を{正|ただ}しくするため', 'To keep the aircraft’s center of gravity right'], ['{荷物|にもつ}をきれいに{見|み}せるため', 'To make it look nice'], ['{早|はや}く{寝|ね}るため', 'To sleep early'], ['{荷物|にもつ}を{軽|かる}くするため', 'To make it lighter']], 'Weight in the wrong place affects take-off and control.'],
      ['Loading', 'リチウム{電池|でんち}は、なぜ{注意|ちゅうい}が{必要|ひつよう}ですか。', 'Why do lithium batteries need care?', [['{火|ひ}が{出|で}ることがあるから', 'They can catch fire'], ['においがいいから', 'They smell nice'], ['{重|おも}すぎるから', 'They are too heavy'], ['{水|みず}になるから', 'They turn into water']], 'Never load a damaged battery. Follow the dangerous goods rules.'],
      ['Maintenance basics', '{整備|せいび}で{使|つか}った{工具|こうぐ}の{数|かず}を、{作業|さぎょう}の{後|あと}で{数|かぞ}える{理由|りゆう}は？', 'Why do you count tools after maintenance?', [['{機体|きたい}の{中|なか}に{置|お}き{忘|わす}れないため', 'So none is left inside the aircraft'], ['{工具|こうぐ}を{売|う}るため', 'To sell them'], ['{運動|うんどう}するため', 'For exercise'], ['{色|いろ}を{調|しら}べるため', 'To check the color']], 'One forgotten tool can jam the controls.'],
      ['Maintenance basics', '{航空機|こうくうき}の{部品|ぶひん}のねじは、どう{締|し}めますか。', 'How are screws and bolts on aircraft parts tightened?', [['マニュアルの{決|き}められた{強|つよ}さで{締|し}める', 'To the torque in the manual'], ['できるだけ{強|つよ}く{締|し}める', 'As hard as possible'], ['{手|て}で{軽|かる}く{締|し}めるだけ', 'Only lightly by hand'], ['{好|す}きな{強|つよ}さで{締|し}める', 'As you like']], 'Too loose and too tight are both dangerous.'],
    ],
  },
  practice: {
    texts: [['Protect yourself', 'Wear a high-visibility vest, ear protection, safety shoes and gloves. Lift bags with your knees, not your back. In thunder, stop and follow the evacuation order.']],
    questions: [
      ['Practical judgment on the ramp', '{機体|きたい}に{車|くるま}が{軽|かる}く{当|あ}たりました。{傷|きず}は{見|み}えません。どうしますか。', 'A vehicle touched the aircraft lightly. You see no damage. What do you do?', [['すぐに{報告|ほうこく}する', 'Report it at once'], ['{傷|きず}がないので{言|い}わない', 'Say nothing, as there is no damage'], ['{後|あと}で{考|かんが}える', 'Think about it later'], ['ペンでぬる', 'Color it with a pen']], 'Damage may be hidden inside. The aircraft must be checked before it flies.'],
      ['Practical judgment on the ramp', '{重|おも}い{荷物|にもつ}を{持|も}ち{上|あ}げます。{正|ただ}しい{姿勢|しせい}は？', 'You lift a heavy bag. What is the right posture?', [['ひざを{曲|ま}げ、{荷物|にもつ}を{体|からだ}に{近|ちか}づける', 'Bend your knees and keep it close to the body'], ['ひざを{伸|の}ばし、{腰|こし}だけ{曲|ま}げる', 'Keep legs straight and bend the back'], ['{片手|かたて}で{遠|とお}くから{引|ひ}く', 'Pull it from far away with one hand'], ['{体|からだ}をひねりながら{上|あ}げる', 'Twist while lifting']], 'Back injury is common in baggage work.'],
      ['Practical judgment on the ramp', '{誘導|ゆうどう}{員|いん}が{両腕|りょううで}を{頭|あたま}の{上|うえ}で{交差|こうさ}させました。{意味|いみ}は？', 'The marshaller crosses both arms above the head. What does it mean?', [['{止|と}まれ', 'Stop'], ['{進|すす}め', 'Go forward'], ['{右|みぎ}に{曲|ま}がれ', 'Turn right'], ['エンジンをかけろ', 'Start the engine']], 'Crossed arms mean stop.'],
      ['Practical judgment on the ramp', '{燃料|ねんりょう}が{地面|じめん}にこぼれています。どうしますか。', 'Fuel has spilled on the ground. What do you do?', [['{近|ちか}づかず、{火|ひ}の{元|もと}を{避|さ}けて、すぐ{知|し}らせる', 'Keep away, avoid any spark, and report at once'], ['{火|ひ}で{乾|かわ}かす', 'Dry it with a flame'], ['{車|くるま}で{上|うえ}を{走|はし}る', 'Drive over it'], ['{写真|しゃしん}をとって{帰|かえ}る', 'Take a photo and leave']], 'Vapor can catch fire from a small spark.'],
    ],
  },
  work: {
    texts: [['Security', 'Wear your ID card where people can see it. Do not let anyone follow you through a security door. Do not post photos of work areas.']],
    bridge: ['{知|し}らない{人|ひと}が{制限|せいげん}{区域|くいき}にいます。どうしますか。', 'Report it at once.', '{到着|とうちゃく}は10{分|ぷん}{遅|おく}れる{予定|よてい}です。', 'Arrival is expected to be 10 minutes late.'],
    questions: [
      ['Security and teamwork', '{持|も}ち{主|ぬし}が{分|わ}からないかばんがあります。どうしますか。', 'There is a bag with no owner. What do you do?', [['{触|さわ}らないで、すぐ{報告|ほうこく}する', 'Do not touch it, and report it at once'], ['{開|あ}けて{中|なか}を{見|み}る', 'Open it and look'], ['{持|も}って{帰|かえ}る', 'Take it home'], ['けって{動|うご}かす', 'Kick it aside']], 'Unknown items may be dangerous.'],
      ['Security and teamwork', '{自分|じぶん}のIDカードを{同僚|どうりょう}に{貸|か}してもいいですか。', 'May you lend your ID card to a coworker?', [['{貸|か}してはいけない', 'No, never'], ['5{分|ふん}ならいい', 'Yes, for 5 minutes'], ['{友|とも}だちならいい', 'Yes, to a friend'], ['{上司|じょうし}がいなければいい', 'Yes, if the boss is away']], 'The card shows who may enter.'],
      ['Security and teamwork', '{出発|しゅっぱつ}の{時間|じかん}が{近|ちか}いですが、{荷物|にもつ}の{確認|かくにん}が{終|お}わっていません。どうしますか。', 'Departure is near, but the baggage check is not finished. What do you do?', [['{省|はぶ}かないで、{遅|おく}れることを{報告|ほうこく}する', 'Do not skip it; report the delay'], ['{確認|かくにん}しないで{終|お}わる', 'Finish without checking'], ['{書類|しょるい}だけ{書|か}く', 'Only fill in the paper'], ['だまっている', 'Stay silent']], 'Safety comes before time.'],
    ],
  },
})
