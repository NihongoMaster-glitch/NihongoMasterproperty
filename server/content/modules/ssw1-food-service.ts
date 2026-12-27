import type { SkillsModule } from '../types.ts'
import { makeUnits, practiceNotice } from './shared.ts'

const id = 'ssw1-food-service'
export const ssw1FoodService: SkillsModule = {
  id, level: 1, category: 'food-service',
  mock: { questions: 20, minutes: 30, source: 'School practice format. The official question count and time are not confirmed here, so check the current notice.' },
  units: makeUnits(id, [
    { summary: 'What is tested and how to prepare', blocks: [
      { type: 'text', title: 'Two things to pass', body: 'For SSW 1 you need a skills test in food service and a Japanese test: JFT-Basic, or JLPT N4 or higher.' },
      { type: 'notice', title: 'New applications are paused.', body: 'The Immigration Services Agency stopped issuing certificates of eligibility for SSW 1 food service on applications received from 13 April 2026, because the field reached its limit. Most changes from another visa to SSW 1 food service are also refused. No restart date was announced when we checked on 26 December 2026. Ask staff before you book a test or pay a fee.' },
      { type: 'text', title: 'Three subjects', body: 'Study hygiene control (衛生管理), food and drink preparation (飲食物調理) and customer service (接客全般). Hygiene appears in all three, so learn it first.' },
      { type: 'text', title: 'Before you book', body: 'Confirm the test language, fee, date and place with the official provider. Passing a test does not by itself give a visa.' }, practiceNotice],
      questions: [['Know your exam', '{外食業|がいしょくぎょう}で{勉強|べんきょう}する{三|みっ}つの{科目|かもく}は？', 'Which three subjects do you study for food service?', [['{衛生管理|えいせいかんり}・{調理|ちょうり}・{接客|せっきゃく}', 'Hygiene, cooking and customer service'], ['{運転|うんてん}・{溶接|ようせつ}・{塗装|とそう}', 'Driving, welding and painting'], ['{農業|のうぎょう}・{漁業|ぎょぎょう}・{林業|りんぎょう}', 'Farming, fishing and forestry'], ['{歌|うた}・{絵|え}・{運動|うんどう}', 'Singing, art and sport']], 'Hygiene, preparation and service.']] },
    { summary: 'Kitchen, hygiene and service', words: `
手洗い / てあらい / hand washing
食中毒 / しょくちゅうどく / food poisoning
冷蔵庫 / れいぞうこ / refrigerator
冷凍庫 / れいとうこ / freezer
包丁 / ほうちょう / kitchen knife
まな板 / まないた / cutting board
加熱 / かねつ / heating
消毒 / しょうどく / disinfection
賞味期限 / しょうみきげん / best-before date
消費期限 / しょうひきげん / use-by date
異物 / いぶつ / foreign object
注文 / ちゅうもん / order
会計 / かいけい / payment, the bill
予約 / よやく / reservation
客席 / きゃくせき / customer seating`, blocks: [{ type: 'bridge', exam: { jp: '「{消費期限|しょうひきげん}」の{意味|いみ}はどれですか。', en: 'Use-by is about safety. Best-before is about taste and quality.' }, work: { jp: 'ご{注文|ちゅうもん}はお{決|き}まりですか。', en: 'Are you ready to order?' } }] },
    { summary: 'Food safety and cooking', blocks: [
      { type: 'text', title: 'Three rules against food poisoning', body: 'つけない: do not put germs on food, so wash hands and keep raw and ready food apart. 増やさない: do not let germs grow, so keep food cold. やっつける: kill germs, so heat food through and disinfect tools.' },
      { type: 'text', title: 'Temperatures to remember', body: 'Keep refrigerators at 10°C or lower and freezers at −15°C or lower. Heat food so the center reaches 75°C for at least one minute. For food with a norovirus risk, such as shellfish, use 85 to 90°C for at least 90 seconds.' },
      { type: 'text', title: 'Allergies', body: 'Never guess about an allergy. Check the ingredients with the person in charge, then answer. Even a small amount can be dangerous.' },
      { type: 'bridge', exam: { jp: '{中心|ちゅうしん}の{温度|おんど}は{何度|なんど}ですか。', en: 'What must the center temperature be? 75°C for one minute or more is the usual answer.' }, work: { jp: 'アレルギーはございますか。', en: 'Do you have any allergies?' } }],
      questions: [
        ['Food safety', '{食中毒|しょくちゅうどく}を{防|ふせ}ぐ{三|みっ}つの{原則|げんそく}はどれですか。', 'What are the three rules against food poisoning?', [['つけない・{増|ふ}やさない・やっつける', 'Do not add, do not grow, destroy'], ['{切|き}る・{焼|や}く・{煮|に}る', 'Cut, grill, boil'], ['{早|はや}い・{安|やす}い・うまい', 'Fast, cheap, tasty'], ['{見|み}る・{聞|き}く・{話|はな}す', 'Look, listen, speak']], 'Keep germs off, stop them growing, and kill them.'],
        ['Food safety', '{肉|にく}を{加熱|かねつ}します。{中心|ちゅうしん}は{何度|なんど}で{何分|なんぷん}ですか。', 'How hot must the center of meat be, and for how long?', [['75℃で1{分|ぷん}{以上|いじょう}', '75°C for 1 minute or more'], ['40℃で1{分|ぷん}', '40°C for 1 minute'], ['50℃で5{秒|びょう}', '50°C for 5 seconds'], ['30℃で10{分|ぷん}', '30°C for 10 minutes']], 'Check the thickest part with a thermometer.'],
        ['Food safety', '{冷蔵庫|れいぞうこ}の{温度|おんど}はどれが{正|ただ}しいですか。', 'What is the right refrigerator temperature?', [['10℃{以下|いか}', '10°C or lower'], ['20℃', '20°C'], ['25℃{以上|いじょう}', '25°C or higher'], ['35℃', '35°C']], 'Cold slows the growth of germs.'],
        ['Food safety', '{冷凍|れいとう}した{肉|にく}は、どう{解凍|かいとう}しますか。', 'How do you thaw frozen meat?', [['{冷蔵庫|れいぞうこ}で{解凍|かいとう}する', 'In the refrigerator'], ['{暑|あつ}い{部屋|へや}に{一日|いちにち}{置|お}く', 'Leave it in a hot room all day'], ['{床|ゆか}に{置|お}く', 'Put it on the floor'], ['{日|ひ}なたに{置|お}く', 'Leave it in the sun']], 'At room temperature the outside becomes warm and germs grow.'],
        ['Food safety', '{生|なま}の{肉|にく}と{野菜|やさい}を{切|き}ります。まな{板|いた}はどうしますか。', 'You cut raw meat and vegetables. What about the cutting board?', [['{別|べつ}のまな{板|いた}を{使|つか}う', 'Use separate boards'], ['{同|おな}じまな{板|いた}をそのまま{使|つか}う', 'Use the same board as it is'], ['{紙|かみ}でふくだけ', 'Only wipe it with paper'], ['まな{板|いた}を{使|つか}わない', 'Use no board']], 'Germs move from raw meat to food that is not cooked.'],
        ['Food safety', '「{消費期限|しょうひきげん}」が{過|す}ぎました。どうしますか。', 'The use-by date has passed. What do you do?', [['{使|つか}わない', 'Do not use it'], ['においがなければ{使|つか}う', 'Use it if it does not smell'], ['{安|やす}く{売|う}る', 'Sell it cheaply'], ['{日付|ひづけ}を{書|か}き{直|なお}す', 'Change the date']], 'Use-by is a safety limit.'],
        ['Allergies', 'お{客|きゃく}さまに「{卵|たまご}アレルギーです」と{言|い}われました。どうしますか。', 'A customer says they have an egg allergy. What do you do?', [['{担当者|たんとうしゃ}に{材料|ざいりょう}を{確認|かくにん}して{答|こた}える', 'Check the ingredients with the person in charge, then answer'], ['「たぶん{大丈夫|だいじょうぶ}です」と{言|い}う', 'Say “It is probably fine”'], ['{聞|き}こえないふりをする', 'Pretend not to hear'], ['{卵|たまご}を{少|すこ}しだけ{入|い}れる', 'Put in only a little egg']], 'A small amount can be dangerous. Never guess.'],
      ] },
    { summary: 'Choose the right action in the kitchen', blocks: [
      { type: 'text', title: 'Washing hands', body: 'Wash when you start work, after the toilet, after touching raw food or rubbish, and before you touch ready-to-eat food. Use soap, wash between fingers, nails and wrists, rinse, dry with a paper towel, then disinfect.' },
      { type: 'text', title: 'First in, first out', body: 'Use older stock first and put new stock behind it. This is 先入れ先出し.' },
      { type: 'bridge', exam: { jp: '{手|て}を{洗|あら}う{順番|じゅんばん}はどれですか。', en: 'Put the steps in order: soap, rinse, dry, disinfect.' }, work: { jp: '{手|て}を{切|き}りました。', en: 'I cut my hand. Stop touching food and tell someone at once.' } }],
      questions: [
        ['Hygiene and order', '{手洗|てあら}いの{順番|じゅんばん}はどれですか。', 'What is the order for washing hands?', [['せっけん → すすぐ → ふく → {消毒|しょうどく}', 'Soap, rinse, dry, disinfect'], ['{消毒|しょうどく} → せっけん → ふく → すすぐ', 'Disinfect, soap, dry, rinse'], ['ふく → せっけん → {消毒|しょうどく} → すすぐ', 'Dry, soap, disinfect, rinse'], ['すすぐ → ふく → {終|お}わり', 'Rinse, dry, finished']], 'Disinfect last, on dry hands.'],
        ['Hygiene and order', '{下痢|げり}があります。どうしますか。', 'You have diarrhea. What do you do?', [['{責任者|せきにんしゃ}に{言|い}って、{食|た}べ{物|もの}を{触|さわ}らない', 'Tell the manager and do not handle food'], ['だまって{料理|りょうり}する', 'Cook without saying anything'], ['{薬|くすり}を{飲|の}んで{料理|りょうり}する', 'Take medicine and cook'], ['マスクだけする', 'Only wear a mask']], 'You could pass norovirus or other germs to customers.'],
        ['Hygiene and order', '{指|ゆび}を{切|き}りました。どうしますか。', 'You cut your finger. What do you do?', [['{作業|さぎょう}をやめて{報告|ほうこく}し、{手当|てあ}てをする', 'Stop, report it and treat the cut'], ['そのまま{料理|りょうり}する', 'Keep cooking'], ['{水|みず}で{洗|あら}って{何|なに}も{言|い}わない', 'Rinse it and say nothing'], ['エプロンでふく', 'Wipe it on your apron']], 'Germs from a wound can cause food poisoning.'],
        ['Hygiene and order', '{新|あたら}しい{牛乳|ぎゅうにゅう}が{来|き}ました。どこに{置|お}きますか。', 'New milk has arrived. Where do you put it?', [['{古|ふる}い{牛乳|ぎゅうにゅう}の{後|うし}ろ', 'Behind the older milk'], ['{古|ふる}い{牛乳|ぎゅうにゅう}の{前|まえ}', 'In front of the older milk'], ['{床|ゆか}の{上|うえ}', 'On the floor'], ['レジの{横|よこ}', 'Next to the register']], 'Use older stock first.'],
        ['Safe work', '{油|あぶら}から{火|ひ}が{出|で}ました。してはいけないことは？', 'Oil has caught fire. What must you NOT do?', [['{水|みず}をかける', 'Pour water on it'], ['{周|まわ}りに{知|し}らせる', 'Tell people around you'], ['{火|ひ}を{止|と}める', 'Turn off the heat if it is safe'], ['{消火器|しょうかき}を{使|つか}う', 'Use a fire extinguisher']], 'Water makes burning oil spread violently.'],
        ['Safe work', '{床|ゆか}に{油|あぶら}がこぼれました。どうしますか。', 'Oil has spilled on the floor. What do you do?', [['すぐにふいて、{周|まわ}りに{知|し}らせる', 'Wipe it at once and warn others'], ['{後|あと}でふく', 'Wipe it later'], ['{水|みず}をかける', 'Pour water on it'], ['{上|うえ}を{走|はし}る', 'Run over it']], 'Slips are a common kitchen accident.'],
      ] },
    { summary: 'Serving customers and reporting', words: `
いらっしゃいませ / いらっしゃいませ / welcome (to a customer)
かしこまりました / かしこまりました / certainly (polite)
少々お待ちください / しょうしょうおまちください / please wait a moment
申し訳ございません / もうしわけございません / we are very sorry
ありがとうございました / ありがとうございました / thank you (when they leave)`, blocks: [
      { type: 'text', title: 'When something goes wrong', body: 'Apologize first, listen to the end, then tell the person in charge. Do not make excuses or promise money yourself.' },
      { type: 'bridge', exam: { jp: 'お{客|きゃく}さまが{怒|おこ}っています。はじめに{何|なに}をしますか。', en: 'A customer is angry. The first step is to apologize and listen.' }, work: { jp: '{申|もう}し{訳|わけ}ございません。{責任者|せきにんしゃ}を{呼|よ}んでまいります。', en: 'We are very sorry. I will get the manager.' } }],
      questions: [
        ['Customer service', 'お{客|きゃく}さまが{店|みせ}に{入|はい}りました。{何|なん}と{言|い}いますか。', 'A customer enters. What do you say?', [['いらっしゃいませ', 'Welcome'], ['ありがとうございました', 'Thank you (on leaving)'], ['いただきます', 'Said before eating'], ['おやすみなさい', 'Good night']], 'いらっしゃいませ greets customers.'],
        ['Customer service', '{料理|りょうり}に{髪|かみ}の{毛|け}が{入|はい}っていました。はじめに{何|なに}をしますか。', 'There is a hair in the food. What do you do first?', [['あやまって、{責任者|せきにんしゃ}に{伝|つた}える', 'Apologize and tell the manager'], ['{取|と}って「{大丈夫|だいじょうぶ}です」と{言|い}う', 'Take it out and say it is fine'], ['お{客|きゃく}さまの{髪|かみ}だと{言|い}う', 'Say it is the customer’s hair'], ['{何|なに}も{言|い}わない', 'Say nothing']], 'Apologize, then let the manager decide on a replacement.'],
        ['Customer service', '{注文|ちゅうもん}を{聞|き}きました。{次|つぎ}に{何|なに}をしますか。', 'You have taken an order. What do you do next?', [['{注文|ちゅうもん}をくり{返|かえ}して{確認|かくにん}する', 'Repeat the order to check it'], ['すぐに{会計|かいけい}をする', 'Take payment at once'], ['お{客|きゃく}さまに{作|つく}ってもらう', 'Ask the customer to make it'], ['{帰|かえ}る', 'Go home']], 'Repeating the order prevents mistakes.'],
        ['Customer service', '{車|くるま}いすのお{客|きゃく}さまが{来|き}ました。どうしますか。', 'A customer using a wheelchair arrives. What do you do?', [['{必要|ひつよう}な{手伝|てつだ}いがあるか{聞|き}く', 'Ask whether they need help'], ['だまって{車|くるま}いすを{押|お}す', 'Push the wheelchair without asking'], ['{入|はい}れないと{言|い}う', 'Say they cannot come in'], ['{見|み}ないふりをする', 'Pretend not to see']], 'Ask first, then help in the way they want.'],
        ['Customer service', '「{少々|しょうしょう}お{待|ま}ちください」の{意味|いみ}は？', 'What does 少々お待ちください mean?', [['Please wait a moment', ''], ['Please leave', ''], ['Please pay now', ''], ['Please sit outside', '']], 'It is the polite form of ちょっと待ってください.'],
        ['Reporting', '{皿|さら}を{割|わ}りました。どうしますか。', 'You broke a plate. What do you do?', [['{報告|ほうこく}して、かけらを{全部|ぜんぶ}{片付|かたづ}ける', 'Report it and clear every piece'], ['ごみ{箱|ばこ}にかくす', 'Hide it in the bin'], ['{大|おお}きいかけらだけ{拾|ひろ}う', 'Pick up only the big pieces'], ['{何|なに}も{言|い}わない', 'Say nothing']], 'A piece could get into food, so tell someone and check the area.'],
      ] },
  ]),
}
