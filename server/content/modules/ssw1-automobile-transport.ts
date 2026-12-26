import { jobModule } from './shared.ts'

export const ssw1AutomobileTransport = jobModule(1, 'automobile-transport', {
  summary: 'Drive trucks, taxis or buses',
  exam: [['Three divisions', 'Truck, taxi and bus. ClassNK (日本海事協会) gives the skills test, with knowledge and practical parts about operating the vehicle, loading or passenger service, and safety and health.'], ['Licence and Japanese', 'Truck: a Japanese ordinary-type driving licence for the vehicle, and JFT-Basic or JLPT N4 or higher. Taxi and bus: a second-class licence, new-driver training and, as a rule, JLPT N3 or higher. Rules differ by division, so check the current notice.'], ['To take the test', 'You need a valid driving licence, from Japan or another country, on the test day.']],
  examQuestions: [
    ['Know your exam', 'タクシーとバスの{運転|うんてん}に{必要|ひつよう}な{免許|めんきょ}はどれですか。', 'Which licence do you need to drive a taxi or bus?', [['{第|だい}{二|に}{種|しゅ}{運転|うんてん}{免許|めんきょ}', 'Second-class driving licence'], ['{原付|げんつき}{免許|めんきょ}', 'Moped licence'], ['{免許|めんきょ}はいらない', 'No licence'], ['{船|ふね}の{免許|めんきょ}', 'Boat licence']], 'A second-class licence lets you carry passengers for pay.'],
  ],
  words: `
運転 / うんてん / driving
免許 / めんきょ / licence
点呼 / てんこ / roll call before and after driving
日常点検 / にちじょうてんけん / daily inspection
荷物 / にもつ / load, package
積む / つむ / to load
降ろす / おろす / to unload
乗客 / じょうきゃく / passenger
休憩 / きゅうけい / rest, break
渋滞 / じゅうたい / traffic jam
事故 / じこ / accident
制限速度 / せいげんそくど / speed limit
車間距離 / しゃかんきょり / distance between vehicles
過積載 / かせきさい / overloading
運行記録 / うんこうきろく / driving record`,
  wordsBridge: ['「{点呼|てんこ}」で{確認|かくにん}することは{何|なん}ですか。', 'Health, alcohol, sleep and the day’s instructions.', '{体調|たいちょう}は{問題|もんだい}ありません。', 'I feel well today.'],
  knowledge: {
    texts: [['Before you drive', 'Do the daily inspection: brakes, tyres, lights, oil, water and mirrors. Then roll call (点呼): alcohol check, health and sleep, route, weather and instructions.'], ['Hours and breaks', 'Tired driving kills. As a basic rule for trucks, take 30 minutes or more of breaks for each 4 hours of continuous driving. A company also has limits on daily hours and rest.'], ['Japanese roads', 'Drive on the left. Without a sign, the limit on ordinary roads is 60 km/h, and from September 2026 it is 30 km/h on narrow local roads with no center line. Always stop fully at 止まれ.']],
    bridge: ['{連続|れんぞく}して4{時間|じかん}{運転|うんてん}しました。どうしますか。', 'Take breaks of 30 minutes or more in total.', '{渋滞|じゅうたい}で30{分|ぷん}ほど{遅|おく}れます。', 'I will be about 30 minutes late because of traffic.'],
    questions: [
      ['Rules of the road', '「{止|と}まれ」の{標識|ひょうしき}があります。{車|くるま}が{来|き}ていません。どうしますか。', 'There is a 止まれ sign and no cars are coming. What do you do?', [['{必|かなら}ず{一|いち}{度|ど}{止|と}まって、{安全|あんぜん}を{確認|かくにん}する', 'Always stop fully and check'], ['ゆっくり{通|とお}る', 'Go through slowly'], ['{速|はや}く{通|とお}る', 'Go through fast'], ['クラクションを{鳴|な}らして{通|とお}る', 'Sound the horn and go through']], 'Stop before the line even when the road looks empty.'],
      ['Rules of the road', '{横断|おうだん}{歩道|ほどう}を{渡|わた}ろうとしている{人|ひと}がいます。どうしますか。', 'A person is about to cross at a crossing. What do you do?', [['{止|と}まって、{先|さき}に{渡|わた}ってもらう', 'Stop and let them cross'], ['{先|さき}に{通|とお}る', 'Go first'], ['ライトで{急|いそ}がせる', 'Flash the lights to hurry them'], ['クラクションを{鳴|な}らす', 'Sound the horn']], 'Pedestrians have priority at a crossing.'],
      ['Rules of the road', '{雨|あめ}の{日|ひ}の{車間距離|しゃかんきょり}はどうしますか。', 'What about following distance on a rainy day?', [['{晴|は}れの{日|ひ}より{長|なが}くとる', 'Longer than on a dry day'], ['{短|みじか}くする', 'Shorter'], ['{晴|は}れの{日|ひ}と{同|おな}じ', 'The same as on a dry day'], ['{考|かんが}えなくていい', 'No need to think about it']], 'Wet roads make the stopping distance longer.'],
      ['Health and hours', '{点呼|てんこ}でアルコールが{少|すこ}し{出|で}ました。どうしますか。', 'The roll call shows a little alcohol. What happens?', [['{運転|うんてん}してはいけない', 'You must not drive'], ['{少|すこ}しなら{運転|うんてん}していい', 'A little is fine'], ['{水|みず}を{飲|の}んで{運転|うんてん}する', 'Drink water and drive'], ['{窓|まど}を{開|あ}けて{運転|うんてん}する', 'Drive with the window open']], 'Any reading means no driving that day until the manager allows it.'],
      ['Health and hours', '{運転中|うんてんちゅう}に{眠|ねむ}くなりました。どうしますか。', 'You become sleepy while driving. What do you do?', [['{安全|あんぜん}な{場所|ばしょ}に{止|と}まって{休|やす}み、{会社|かいしゃ}に{連絡|れんらく}する', 'Stop in a safe place, rest and contact the company'], ['がまんして{走|はし}る', 'Put up with it'], ['{速|はや}く{走|はし}って{早|はや}く{着|つ}く', 'Drive faster to arrive early'], ['{目|め}を{閉|と}じて{少|すこ}し{休|やす}みながら{走|はし}る', 'Close your eyes for a moment while driving']], 'Arriving late is better than not arriving.'],
      ['Loading and passengers', '{過積載|かせきさい}が{危険|きけん}な{理由|りゆう}は？', 'Why is overloading dangerous?', [['{止|と}まるまでの{距離|きょり}が{長|なが}くなり、{倒|たお}れやすくなる', 'It takes longer to stop and the truck tips easily'], ['{燃料|ねんりょう}が{減|へ}らない', 'It uses no fuel'], ['{車|くるま}が{速|はや}く{止|と}まる', 'The truck stops faster'], ['{荷物|にもつ}が{軽|かる}くなる', 'The load gets lighter']], 'It is also against the law.'],
      ['Loading and passengers', '{荷物|にもつ}はどのように{積|つ}みますか。', 'How do you load goods?', [['{重|おも}い{物|もの}を{下|した}に、{軽|かる}い{物|もの}を{上|うえ}に{積|つ}む', 'Heavy items at the bottom, light on top'], ['{重|おも}い{物|もの}を{上|うえ}に{積|つ}む', 'Heavy items on top'], ['{片方|かたほう}だけに{積|つ}む', 'All on one side'], ['{固定|こてい}しないで{積|つ}む', 'Without fixing them']], 'Keep the center of gravity low and in the middle, then fasten the load.'],
    ],
  },
  practice: {
    texts: [['If there is an accident', 'Stop. Help the injured and call 119. Prevent more accidents with a warning triangle and lights. Call the police (110), then the company. Never leave the place.']],
    questions: [
      ['Judgment on the road', '{事故|じこ}を{起|お}こしました。はじめに{何|なに}をしますか。', 'You have an accident. What do you do first?', [['{車|くるま}を{止|と}めて、けが{人|にん}を{助|たす}ける', 'Stop and help the injured'], ['{会社|かいしゃ}へ{帰|かえ}る', 'Go back to the company'], ['そのまま{走|はし}る', 'Keep driving'], ['{写真|しゃしん}をSNSに{出|だ}す', 'Post a photo online']], 'Leaving is a serious crime.'],
      ['Judgment on the road', 'トラックで{左|ひだり}に{曲|ま}がります。{特|とく}に{何|なに}に{注意|ちゅうい}しますか。', 'You turn left in a truck. What do you watch for most?', [['{左後|ひだりうし}ろの{自転|じてん}{車|しゃ}や{歩行|ほこう}{者|しゃ}', 'Bicycles and people at the left rear'], ['{空|そら}の{雲|くも}', 'Clouds in the sky'], ['{右|みぎ}の{店|みせ}', 'Shops on the right'], ['ラジオの{音|おと}', 'The radio']], 'The rear wheels cut inside, and the left rear is a blind spot.'],
      ['Judgment on the road', 'バスで、お{年寄|としよ}りがまだ{立|た}っています。どうしますか。', 'On a bus an elderly passenger is still standing. What do you do?', [['{座|すわ}るか{手|て}すりを{持|も}つまで{待|ま}って、{発車|はっしゃ}する', 'Wait until they sit or hold a rail, then start'], ['すぐ{発車|はっしゃ}する', 'Start at once'], ['{急|きゅう}ブレーキで{知|し}らせる', 'Warn them with a sudden brake'], ['{降|お}りてもらう', 'Make them get off']], 'Falls inside a bus are a common accident.'],
      ['Judgment on the road', '{荷台|にだい}で{作業|さぎょう}します。{落|お}ちないために{何|なに}をしますか。', 'You work on the load bed. How do you avoid a fall?', [['{保護|ほご}{帽|ぼう}をかぶり、{決|き}められた{昇|のぼ}り{降|お}りの{場所|ばしょ}を{使|つか}う', 'Wear a helmet and use the set steps'], ['{飛|と}び{降|お}りる', 'Jump down'], ['{走|はし}って{作業|さぎょう}する', 'Run while working'], ['サンダルで{作業|さぎょう}する', 'Work in sandals']], 'Many truck workers are hurt while loading, not driving.'],
    ],
  },
  work: {
    texts: [['The person receiving the package', 'Greet, say the company name, check the name, hand it over with both hands, and get a signature if needed. If nobody is home, follow the rule for a missed delivery.']],
    bridge: ['{荷物|にもつ}の{箱|はこ}がつぶれています。どうしますか。', 'Do not hide it. Report it to the company before delivery.', 'お{荷物|にもつ}をお{届|とど}けに{参|まい}りました。', 'I am here to deliver your package.'],
    questions: [
      ['Customers and reports', '{配達|はいたつ}{先|さき}に、だれもいません。どうしますか。', 'Nobody is home at the delivery address. What do you do?', [['{会社|かいしゃ}のルールどおりに、{不在|ふざい}{票|ひょう}を{入|い}れて{持|も}ち{帰|かえ}る', 'Follow the company rule: leave a notice and take it back'], ['{道|みち}に{置|お}いて{帰|かえ}る', 'Leave it on the road'], ['{隣|となり}の{庭|にわ}に{投|な}げる', 'Throw it in the neighbor’s garden'], ['{自分|じぶん}の{物|もの}にする', 'Keep it']], 'Drop-off is only for customers who agreed to it.'],
      ['Customers and reports', 'タクシーのお{客|きゃく}さまが、{行|い}き{先|さき}を{日本|にほん}{語|ご}で{早|はや}く{言|い}いました。{分|わ}かりません。どうしますか。', 'A taxi passenger says the destination quickly. You do not understand. What do you do?', [['もう{一|いち}{度|ど}{聞|き}いて、{住所|じゅうしょ}や{地図|ちず}で{確認|かくにん}する', 'Ask again and check the address or map'], ['{分|わ}かったふりをして{走|はし}る', 'Pretend to understand and drive'], ['お{客|きゃく}さまを{降|お}ろす', 'Make them get out'], ['{適当|てきとう}に{走|はし}る', 'Drive anywhere']], 'Confirm before you move off.'],
      ['Customers and reports', '{車|くるま}の{中|なか}にお{客|きゃく}さまの{電話|でんわ}がありました。どうしますか。', 'A passenger’s phone is left in the vehicle. What do you do?', [['{会社|かいしゃ}に{報告|ほうこく}して、{決|き}められた{方法|ほうほう}で{預|あず}かる', 'Report it and keep it by the set method'], ['{自分|じぶん}で{使|つか}う', 'Use it yourself'], ['{捨|す}てる', 'Throw it away'], ['{中|なか}の{写真|しゃしん}を{見|み}る', 'Look at the photos']], 'Record the time, place and route.'],
    ],
  },
})
