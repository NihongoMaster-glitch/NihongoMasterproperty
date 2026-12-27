import type { SkillsModule } from '../types.ts'
import { makeUnits, practiceNotice } from './shared.ts'

const id = 'ssw1-agriculture'
export const ssw1Agriculture: SkillsModule = {
  id, level: 1, category: 'agriculture',
  mock: { questions: 20, minutes: 30, source: 'School practice format. The official question count and time are not confirmed here, so check the current notice.' },
  units: makeUnits(id, [
    { summary: 'What is tested and how to prepare', blocks: [
      { type: 'text', title: 'Two things to pass', body: 'For SSW 1 you need a skills test in agriculture and a Japanese test: JFT-Basic, or JLPT N4 or higher.' },
      { type: 'text', title: 'What the skills test looks at', body: 'Expect basic knowledge of the work, safety and hygiene, and practical judgment. Practical questions often use a picture and ask you to choose the correct item, step or action. Crop farming and livestock farming are separate tests. This module covers crop farming.' },
      { type: 'text', title: 'Before you book', body: 'Confirm the test name, language, fee, date and place with the official provider. Passing a test does not by itself give a visa.' }, practiceNotice],
      questions: [
        ['Know your exam', '{特定技能|とくていぎのう}１{号|ごう}の{農業|のうぎょう}で{必要|ひつよう}な{試験|しけん}は？', 'Which tests do you need for SSW 1 agriculture?', [['{技能|ぎのう}の{試験|しけん}と{日本語|にほんご}の{試験|しけん}', 'A skills test and a Japanese test'], ['{日本語|にほんご}の{試験|しけん}だけ', 'A Japanese test only'], ['{運転|うんてん}の{試験|しけん}だけ', 'A driving test only'], ['{試験|しけん}はない', 'No test']], 'Both the skill and the language are checked.'],
      ] },
    { summary: 'Crops, tools and soil', words: `
野菜 / やさい / vegetables
畑 / はたけ / field
田んぼ / たんぼ / rice paddy
種 / たね / seed
苗 / なえ / seedling
土 / つち / soil
肥料 / ひりょう / fertilizer
農薬 / のうやく / agricultural chemicals
雑草 / ざっそう / weeds
収穫 / しゅうかく / harvest
水やり / みずやり / watering
温室 / おんしつ / greenhouse
害虫 / がいちゅう / pest insect
くわ / くわ / hoe
かま / かま / sickle`, blocks: [
      { type: 'bridge', exam: { jp: '{種|たね}をまく{道具|どうぐ}は、どれですか。', en: 'Which tool is used to sow seeds? Learn each tool with its action, not only its name.' }, work: { jp: '{肥料|ひりょう}はどこですか。', en: 'Where is the fertilizer?' } }] },
    { summary: 'Soil, water, fertilizer and pests', blocks: [
      { type: 'text', title: 'Soil', body: 'Good soil holds water and air, and lets extra water drain. pH shows how acid or alkaline soil is: below 7 is acid, above 7 is alkaline. Lime raises the pH of acid soil. Most vegetables grow well in slightly acid soil.' },
      { type: 'text', title: 'Fertilizer', body: 'The three main nutrients are nitrogen (窒素), phosphorus (リン酸) and potassium (カリ). Nitrogen helps leaves and stems, phosphorus helps flowers, fruit and roots, and potassium helps roots and makes plants strong. Too much fertilizer can damage roots.' },
      { type: 'text', title: 'Pests, disease and weeds', body: 'Remove sick plants early, keep the field clean, and change crops between seasons. Growing the same crop family in the same place again and again can cause poor growth. This is called 連作障害.' },
      { type: 'bridge', exam: { jp: '{葉|は}や{茎|くき}を{育|そだ}てる{肥料|ひりょう}の{成分|せいぶん}は？', en: 'Which nutrient grows leaves and stems? Link each nutrient to one part of the plant.' }, work: { jp: '{葉|は}が{黄色|きいろ}くなっています。', en: 'The leaves are turning yellow. Report changes you see; do not guess the cause.' } }],
      questions: [
        ['Fertilizer', '{葉|は}や{茎|くき}をよく{育|そだ}てる{成分|せいぶん}はどれですか。', 'Which nutrient mainly helps leaves and stems grow?', [['{窒素|ちっそ}', 'Nitrogen'], ['リン{酸|さん}', 'Phosphorus'], ['カリ', 'Potassium'], ['{塩|しお}', 'Salt']], 'Nitrogen supports leaves and stems.'],
        ['Fertilizer', '{花|はな}や{実|み}のために{大切|たいせつ}な{成分|せいぶん}はどれですか。', 'Which nutrient is important for flowers and fruit?', [['リン{酸|さん}', 'Phosphorus'], ['{窒素|ちっそ}', 'Nitrogen'], ['{鉄|てつ}', 'Iron'], ['{砂|すな}', 'Sand']], 'Phosphorus supports flowers, fruit and roots.'],
        ['Fertilizer', '{肥料|ひりょう}をたくさん{入|い}れすぎると、どうなりますか。', 'What can happen if you use too much fertilizer?', [['{根|ね}が{傷|いた}むことがある', 'The roots can be damaged'], ['いつもよく{育|そだ}つ', 'Plants always grow better'], ['{水|みず}がいらなくなる', 'Plants no longer need water'], ['{虫|むし}がいなくなる', 'Insects disappear']], 'Use the amount on the plan. Too much can burn the roots.'],
        ['Soil', '{酸性|さんせい}の{土|つち}に{石灰|せっかい}を{入|い}れると、pHはどうなりますか。', 'What happens to the pH when you add lime to acid soil?', [['{上|あ}がる', 'It goes up'], ['{下|さ}がる', 'It goes down'], ['{変|か}わらない', 'It does not change'], ['ゼロになる', 'It becomes zero']], 'Lime makes acid soil less acid, so the pH rises.'],
        ['Soil', '{水|みず}はけがよい{土|つち}は、どんな{土|つち}ですか。', 'What is soil with good drainage?', [['{余分|よぶん}な{水|みず}が{流|なが}れる{土|つち}', 'Soil that lets extra water drain away'], ['いつも{水|みず}がたまる{土|つち}', 'Soil where water always collects'], ['とてもかたい{土|つち}', 'Very hard soil'], ['{水|みず}が{入|はい}らない{土|つち}', 'Soil that water cannot enter']], 'Roots need air as well as water.'],
        ['Pests and weeds', '{同|おな}じ{場所|ばしょ}で{同|おな}じ{作物|さくもつ}を{続|つづ}けて{作|つく}ると、どうなりますか。', 'What can happen if you grow the same crop in the same place again and again?', [['{育|そだ}ちが{悪|わる}くなることがある', 'Growth can become poor'], ['かならず{大|おお}きくなる', 'Plants always get bigger'], ['{土|つち}がなくなる', 'The soil disappears'], ['{雑草|ざっそう}が{生|は}えない', 'Weeds do not grow']], 'This is 連作障害. Changing crops helps prevent it.'],
        ['Pests and weeds', '{雑草|ざっそう}を{取|と}る{理由|りゆう}は{何|なん}ですか。', 'Why do we remove weeds?', [['{作物|さくもつ}の{水|みず}や{栄養|えいよう}を{取|と}るから', 'They take water and nutrients from the crop'], ['{色|いろ}がきれいだから', 'Because their color is pretty'], ['{土|つち}を{重|おも}くするから', 'Because they make soil heavy'], ['{雨|あめ}を{止|と}めるから', 'Because they stop rain']], 'Weeds also block light and can shelter pests.'],
      ] },
    { summary: 'Choose the safe action, order and amount', blocks: [
      { type: 'text', title: 'Read the picture first', body: 'Look for the danger, the label and the person’s clothes before you read the answers. Remove answers that hide a problem or let the danger continue.' },
      { type: 'text', title: 'Diluting a chemical', body: 'If the label says 1,000 times, divide the water by 1,000. For 10 L of water (10,000 mL) you need 10 mL. Follow the label and your leader; never guess an amount.' },
      { type: 'bridge', exam: { jp: '{水|みず}10Lに{薬|くすり}を{何|なん}mL{入|い}れますか。（1000{倍|ばい}）', en: 'Change litres to millilitres first: 10,000 ÷ 1,000 = 10 mL.' }, work: { jp: '{量|りょう}を{一緒|いっしょ}に{確認|かくにん}してください。', en: 'Please check the amount with me.' } }],
      questions: [
        ['Safe work', '{道具|どうぐ}がこわれています。どうしますか。', 'A tool is damaged. What do you do?', [['{使|つか}うのをやめて、リーダーに{知|し}らせる', 'Stop using it and tell the leader'], ['そのまま{使|つか}う', 'Keep using it'], ['だまって{捨|す}てる', 'Throw it away without telling anyone'], ['{自分|じぶん}で{直|なお}して{使|つか}う', 'Repair it yourself and use it']], 'A damaged tool can hurt someone. Stop, then report it.'],
        ['Safe work', '{初|はじ}めて{使|つか}う{機械|きかい}です。はじめに{何|なに}をしますか。', 'You are using a machine for the first time. What do you do first?', [['{使|つか}い{方|かた}と{安全|あんぜん}の{説明|せつめい}を{聞|き}く', 'Listen to how to use it safely'], ['すぐに{動|うご}かす', 'Start it at once'], ['{安全|あんぜん}カバーを{外|はず}す', 'Remove the safety cover'], ['{友達|ともだち}と{競争|きょうそう}する', 'Race with a friend']], 'Do not operate equipment without training.'],
        ['Safe work', '{機械|きかい}に{草|くさ}がつまりました。どうしますか。', 'Grass is stuck in the machine. What do you do?', [['エンジンを{止|と}めてから{取|と}る', 'Stop the engine, then remove it'], ['{動|うご}いたまま{手|て}で{取|と}る', 'Remove it by hand while it runs'], ['{足|あし}で{押|お}す', 'Push it with your foot'], ['もっと{速|はや}く{動|うご}かす', 'Run it faster']], 'Always stop the engine and wait until the blade stops.'],
        ['Farm chemicals', '{農薬|のうやく}をまくとき、{必要|ひつよう}なものはどれですか。', 'What do you need when spraying farm chemicals?', [['マスク、{手袋|てぶくろ}、めがね', 'Mask, gloves and goggles'], ['{半袖|はんそで}とサンダル', 'Short sleeves and sandals'], ['イヤホン', 'Earphones'], ['{何|なに}もいらない', 'Nothing']], 'Protect your eyes, mouth, nose and skin, as the label says.'],
        ['Farm chemicals', '{農薬|のうやく}をまくのに{良|よ}い{天気|てんき}はどれですか。', 'Which weather is suitable for spraying?', [['{風|かぜ}が{弱|よわ}い{日|ひ}', 'A day with little wind'], ['{風|かぜ}が{強|つよ}い{日|ひ}', 'A very windy day'], ['{大雨|おおあめ}の{日|ひ}', 'A day of heavy rain'], ['{台風|たいふう}の{日|ひ}', 'A typhoon day']], 'Wind carries the spray to people and other fields.'],
        ['Farm chemicals', '1000{倍|ばい}にうすめます。{水|みず}10Lに{薬|くすり}は{何|なん}mLですか。', 'You dilute 1,000 times. How many mL for 10 L of water?', [['10 mL', ''], ['1 mL', ''], ['100 mL', ''], ['1000 mL', '']], '10 L is 10,000 mL. 10,000 ÷ 1,000 = 10 mL.'],
        ['Farm chemicals', '{農薬|のうやく}はどこに{置|お}きますか。', 'Where do you keep farm chemicals?', [['かぎのかかる{保管庫|ほかんこ}', 'In a locked storage cabinet'], ['{台所|だいどころ}', 'In the kitchen'], ['{飲|の}み{物|もの}の{箱|はこ}の{中|なか}', 'In a drinks box'], ['{道|みち}の{上|うえ}', 'On the road']], 'Lock them away, in their own labelled bottles, away from food.'],
        ['Order of work', '{野菜|やさい}を{作|つく}る{順番|じゅんばん}はどれですか。', 'What is the order for growing vegetables?', [['{土作|つちづく}り → {種|たね}まき → {水|みず}やり → {収穫|しゅうかく}', 'Prepare soil, sow, water, harvest'], ['{収穫|しゅうかく} → {種|たね}まき → {土作|つちづく}り → {水|みず}やり', 'Harvest, sow, prepare soil, water'], ['{水|みず}やり → {収穫|しゅうかく} → {種|たね}まき → {土作|つちづく}り', 'Water, harvest, sow, prepare soil'], ['{種|たね}まき → {収穫|しゅうかく} → {土作|つちづく}り → {水|みず}やり', 'Sow, harvest, prepare soil, water']], 'Soil is prepared before sowing.'],
      ] },
    { summary: 'Reporting, heat, and daily phrases', words: `
おつかれさまです / おつかれさまです / a greeting between coworkers
熱中症 / ねっちゅうしょう / heat illness
日陰 / ひかげ / shade
軽トラック / けいトラック / small truck
出荷 / しゅっか / shipping the harvest`, blocks: [
      { type: 'text', title: 'Working in heat', body: 'Drink water and take salt before you feel thirsty, rest in the shade, and wear a hat. Feeling dizzy, sick or having a headache can be heat illness. Stop, move to a cool place and tell someone.' },
      { type: 'bridge', exam: { jp: '{作業中|さぎょうちゅう}に{頭|あたま}が{痛|いた}くなりました。どうしますか。', en: 'You get a headache while working. Choose rest in a cool place and telling someone.' }, work: { jp: '{気分|きぶん}が{悪|わる}いので、{休|やす}んでもいいですか。', en: 'I feel unwell. May I rest?' } }],
      questions: [
        ['Heat and health', '{暑|あつ}い{日|ひ}の{作業|さぎょう}で{大切|たいせつ}なことはどれですか。', 'What is important when working on a hot day?', [['{水分|すいぶん}を{取|と}って、{休|やす}む', 'Drink and rest'], ['{水|みず}を{飲|の}まない', 'Do not drink'], ['{休|やす}まないで{早|はや}く{終|お}わる', 'Finish fast with no rest'], ['{帽子|ぼうし}を{脱|ぬ}ぐ', 'Take off your hat']], 'Drink and rest before you feel ill.'],
        ['Heat and health', '{一緒|いっしょ}に{働|はたら}く{人|ひと}が{倒|たお}れました。はじめに{何|なに}をしますか。', 'A coworker has collapsed. What do you do first?', [['{安全|あんぜん}を{確認|かくにん}して、{人|ひと}を{呼|よ}ぶ', 'Check it is safe and call for help'], ['{写真|しゃしん}をとる', 'Take a photo'], ['{作業|さぎょう}を{続|つづ}ける', 'Keep working'], ['{一人|ひとり}で{家|いえ}に{帰|かえ}る', 'Go home alone']], 'Call people around you, and 119 for an ambulance in Japan.'],
        ['Reporting', '{数|かず}をまちがえました。どうしますか。', 'You counted wrongly. What do you do?', [['すぐに{報告|ほうこく}する', 'Report it at once'], ['{何|なに}も{言|い}わない', 'Say nothing'], ['ほかの{人|ひと}のせいにする', 'Blame another person'], ['{来週|らいしゅう}{言|い}う', 'Say it next week']], 'An early report is easier to fix.'],
        ['Reporting', '{指示|しじ}がわかりません。どうしますか。', 'You do not understand an instruction. What do you do?', [['もう{一度|いちど}{聞|き}く', 'Ask again'], ['わかったと{言|い}う', 'Say you understood'], ['{自分|じぶん}で{考|かんが}えてやる', 'Do it your own way'], ['{休|やす}む', 'Take a break']], 'Ask before you start. Guessing causes accidents and waste.'],
        ['Hygiene and order', '{仕事|しごと}が{終|お}わりました。{道具|どうぐ}はどうしますか。', 'Work is finished. What do you do with the tools?', [['きれいにして、{決|き}まった{場所|ばしょ}に{戻|もど}す', 'Clean them and return them to their place'], ['{畑|はたけ}に{置|お}いておく', 'Leave them in the field'], ['{道|みち}に{置|お}く', 'Leave them on the road'], ['{土|つち}がついたまま{箱|はこ}に{入|い}れる', 'Put them in a box still dirty']], 'Clean, ordered tools last longer and are safer.'],
        ['Hygiene and order', '{収穫|しゅうかく}した{野菜|やさい}を{触|さわ}る{前|まえ}に、{何|なに}をしますか。', 'What do you do before touching harvested vegetables?', [['{手|て}を{洗|あら}う', 'Wash your hands'], ['{農薬|のうやく}を{触|さわ}る', 'Touch farm chemicals'], ['{土|つち}を{触|さわ}る', 'Touch soil'], ['{何|なに}もしない', 'Nothing']], 'People eat this food, so your hands must be clean.'],
      ] },
  ]),
}
