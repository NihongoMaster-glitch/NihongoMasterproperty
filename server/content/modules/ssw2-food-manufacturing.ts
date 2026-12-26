import { jobModule } from './shared.ts'

export const ssw2FoodManufacturing = jobModule(2, 'food-manufacturing', {
  summary: 'Run a safe production line',
  exam: [['The test', 'OTAFF gives the test in Japanese. It covers hygiene, HACCP, quality, process and people management. The official questions are not published.'], ['Work experience', 'You need two years or more in this field, leading several workers and managing the process.'], ['A change is coming', 'From 1 April 2027 the field is planned to split into food and beverage manufacturing and seafood processing (水産加工業). Ask staff which one fits your job.']],
  examQuestions: [
    ['Know your exam', '{飲食料|いんしょくりょう}{品|ひん}{製造業|せいぞうぎょう}の2{号|ごう}に{必要|ひつよう}な{実務|じつむ}{経験|けいけん}は？', 'What work experience does SSW 2 food manufacturing need?', [['{複数|ふくすう}の{作業|さぎょう}{員|いん}を{指導|しどう}し、{工程|こうてい}を{管理|かんり}した{経験|けいけん}2{年|ねん}{以上|いじょう}', '2 years or more leading several workers and managing the process'], ['レストランで{食|た}べた{経験|けいけん}', 'Experience of eating in restaurants'], ['{運転|うんてん}の{経験|けいけん}10{年|ねん}', '10 years of driving'], ['{経験|けいけん}はいらない', 'None']], 'Your company certifies it, so ask early.'],
  ],
  words: `
重要管理点 / じゅうようかんりてん / critical control point
管理基準 / かんりきじゅん / critical limit
改善措置 / かいぜんそち / corrective action
検証 / けんしょう / verification
歩留まり / ぶどまり / yield
生産計画 / せいさんけいかく / production plan
回収 / かいしゅう / recall
賞味期限 / しょうみきげん / best-before date
製造番号 / せいぞうばんごう / lot number
微生物検査 / びせいぶつけんさ / microbiological test
洗浄 / せんじょう / washing
労働災害 / ろうどうさいがい / work accident`,
  wordsBridge: ['「{回収|かいしゅう}」とは{何|なん}ですか。', 'Taking a product back from shops and customers because of a problem.', '{管理基準|かんりきじゅん}を{外|はず}れました。ラインを{止|と}めます。', 'We are outside the limit. I am stopping the line.'],
  knowledge: {
    texts: [['The seven principles of HACCP', '1 hazard analysis, 2 decide the CCP, 3 set the limit, 4 monitor, 5 corrective action, 6 verify, 7 keep records.'], ['Yield', 'Yield = good product ÷ material used. If 200 kg of material gives 170 kg of product, the yield is 85%. A sudden drop is a sign of trouble.'], ['Clean then disinfect', 'Dirt protects germs. Remove leftovers, wash with detergent, rinse, disinfect, dry. Check with a swab test (ATP or culture).']],
    bridge: ['{加熱|かねつ}{温度|おんど}の{記録|きろく}が{抜|ぬ}けています。その{製品|せいひん}をどうしますか。', 'Hold it. Without proof it is safe, it cannot be shipped.', 'このロットは{出荷|しゅっか}を{止|と}めてください。', 'Please stop shipping this lot.'],
    questions: [
      ['HACCP management', 'HACCPの7{原則|げんそく}で、{最初|さいしょ}に{行|おこな}うことは？', 'What comes first in the seven principles of HACCP?', [['{危害|きがい}{要因|よういん}の{分析|ぶんせき}', 'Hazard analysis'], ['{記録|きろく}の{保管|ほかん}', 'Keeping records'], ['{製品|せいひん}の{回収|かいしゅう}', 'Recalling a product'], ['{広告|こうこく}', 'Advertising']], 'You cannot control a danger you have not found.'],
      ['HACCP management', '{加熱|かねつ}{工程|こうてい}で{温度|おんど}が{基準|きじゅん}より{低|ひく}くなりました。{正|ただ}しい{対応|たいおう}は？', 'The temperature falls below the limit at the heating step. What is right?', [['{該当|がいとう}{品|ひん}を{分|わ}けて{保留|ほりゅう}し、{原因|げんいん}を{直|なお}して{記録|きろく}する', 'Hold the affected product, fix the cause and record it'], ['そのまま{包装|ほうそう}する', 'Pack it as it is'], ['{記録|きろく}を{基準|きじゅん}{値|ち}に{書|か}き{直|なお}す', 'Rewrite the record to the limit'], ['{次|つぎ}の{日|ひ}に{確認|かくにん}する', 'Check the next day']], 'The set corrective action decides: reheat or discard.'],
      ['HACCP management', '「{検証|けんしょう}」の{例|れい}はどれですか。', 'Which one is an example of verification?', [['{温度|おんど}{計|けい}が{正|ただ}しいか{定期|ていき}{的|てき}に{確認|かくにん}する', 'Checking regularly that thermometers are right'], ['{毎日|まいにち}{同|おな}じ{服|ふく}を{着|き}る', 'Wearing the same clothes daily'], ['{商品|しょうひん}{名|めい}を{考|かんが}える', 'Thinking of a product name'], ['{休憩|きゅうけい}をとる', 'Taking a break']], 'Monitoring checks the process. Verification checks that the system works.'],
      ['Process and yield', '{原料|げんりょう}500kgから{製品|せいひん}425kgができました。{歩留|ぶど}まりは？', '500 kg of material gives 425 kg of product. What is the yield?', [['85％', ''], ['75％', ''], ['117％', ''], ['15％', '']], '425 ÷ 500 = 0.85.'],
      ['Process and yield', '{洗浄|せんじょう}と{消毒|しょうどく}の{順番|じゅんばん}として{正|ただ}しいものは？', 'What is the right order for cleaning?', [['{残|のこ}りを{取|と}る → {洗剤|せんざい}で{洗|あら}う → すすぐ → {消毒|しょうどく} → {乾燥|かんそう}', 'Remove leftovers, wash, rinse, disinfect, dry'], ['{消毒|しょうどく} → {洗剤|せんざい}で{洗|あら}う → {乾燥|かんそう} → すすぐ', 'Disinfect, wash, dry, rinse'], ['{乾燥|かんそう} → {消毒|しょうどく} → {残|のこ}りを{取|と}る → {洗|あら}う', 'Dry, disinfect, remove leftovers, wash'], ['すすぐ → {乾燥|かんそう} → {消毒|しょうどく}だけ', 'Rinse, dry, only disinfect']], 'Disinfectant does not work well on dirt.'],
      ['Process and yield', 'アレルゲンを{含|ふく}む{製品|せいひん}と{含|ふく}まない{製品|せいひん}を、{同|おな}じラインで{作|つく}ります。よい{順番|じゅんばん}は？', 'One line makes products with and without an allergen. What is a good order?', [['{含|ふく}まない{製品|せいひん}を{先|さき}に{作|つく}り、{最後|さいご}に{含|ふく}む{製品|せいひん}を{作|つく}る', 'Make the product without it first and the one with it last'], ['{含|ふく}む{製品|せいひん}を{先|さき}に{作|つく}り、{洗|あら}わずに{続|つづ}ける', 'Make the one with it first and continue without washing'], ['{交互|こうご}に{作|つく}る', 'Alternate them'], ['{混|ま}ぜて{作|つく}る', 'Mix them']], 'Then clean the whole line and check it.'],
    ],
  },
  practice: {
    texts: [['A recall', 'Stop shipping, decide the range by lot number, tell the company and the health center, inform customers, collect, find the cause. Hours matter.']],
    questions: [
      ['Line leader decisions', '{出荷|しゅっか}{後|ご}、{製品|せいひん}に{金属|きんぞく}{片|へん}が{見|み}つかりました。{最初|さいしょ}にすることは？', 'A metal piece is found in a product after shipping. What comes first?', [['{出荷|しゅっか}を{止|と}め、{責任|せきにん}{者|しゃ}に{報告|ほうこく}し、{対象|たいしょう}ロットを{特定|とくてい}する', 'Stop shipping, report and identify the affected lots'], ['1{個|こ}だけ{交換|こうかん}して{終|お}わる', 'Replace one item and finish'], ['{客|きゃく}に{黙|だま}っているよう{頼|たの}む', 'Ask the customer to keep quiet'], ['{金属|きんぞく}{探知|たんち}{機|き}を{売|う}る', 'Sell the metal detector']], 'Lot records show where the products went.'],
      ['Line leader decisions', '{作業|さぎょう}{員|いん}が{機械|きかい}の{安全|あんぜん}カバーを{外|はず}して{作業|さぎょう}していました。どうしますか。', 'A worker was running a machine with the guard off. What do you do?', [['すぐ{止|と}めてカバーを{戻|もど}し、{外|はず}した{理由|りゆう}を{調|しら}べて{改善|かいぜん}する', 'Stop, refit the guard, find out why it was removed and improve it'], ['{速|はや}いのでほめる', 'Praise them for speed'], ['{自分|じぶん}も{外|はず}す', 'Take yours off too'], ['{見|み}なかったことにする', 'Pretend you did not see']], 'Often the guard makes cleaning hard. Fix that problem.'],
      ['Line leader decisions', '{今日|きょう}の{計画|けいかく}は6000{個|こ}です。1{時間|じかん}に800{個|こ}{作|つく}れます。7{時間|じかん}では{何個|なんこ}{足|た}りませんか。', 'Today’s plan is 6,000. The line makes 800 an hour. How many short after 7 hours?', [['400{個|こ}', ''], ['5600{個|こ}', ''], ['200{個|こ}', ''], ['800{個|こ}', '']], '800 × 7 = 5,600. 6,000 − 5,600 = 400.'],
      ['Line leader decisions', '{手洗|てあら}いの{検査|けんさ}で、{菌|きん}が{多|おお}い{人|ひと}がいました。どうしますか。', 'A hand test shows many germs on one worker. What do you do?', [['{本人|ほんにん}を{責|せ}めず、{正|ただ}しい{洗|あら}い{方|かた}を{教|おし}えて{再|さい}{検査|けんさ}する', 'Teach the right way without blame and test again'], ['{名前|なまえ}をはり{出|だ}す', 'Post their name on the wall'], ['{検査|けんさ}をやめる', 'Stop testing'], ['{手袋|てぶくろ}だけ{渡|わた}す', 'Only hand over gloves']], 'Look at the sink, soap and time available too.'],
    ],
  },
  work: {
    texts: [],
    bridge: ['{外国|がいこく}{人|にん}の{作業|さぎょう}{員|いん}が{多|おお}いラインで、{衛生|えいせい}のルールをどう{伝|つた}えますか。', 'Pictures, their languages, a demonstration, then watch them do it.', '{分|わ}からないときは、{必|かなら}ず{聞|き}いてください。', 'If you do not understand, always ask.'],
    questions: [
      ['Leading the line', '{新|あたら}しい{製品|せいひん}に{変|か}わります。{作業|さぎょう}{員|いん}に{何|なに}を{伝|つた}えますか。', 'The line changes to a new product. What do you tell workers?', [['{材料|ざいりょう}、アレルゲン、{表示|ひょうじ}、{温度|おんど}の{変更|へんこう}{点|てん}', 'Changes in ingredients, allergens, labels and temperature'], ['{何|なに}も{変|か}わらないこと', 'That nothing changes'], ['{自分|じぶん}の{予定|よてい}', 'Your own plans'], ['{昔|むかし}の{製品|せいひん}の{話|はなし}', 'Stories of old products']], 'Wrong labels are one of the most common causes of recalls.'],
      ['Leading the line', '{作業|さぎょう}{員|いん}が「{少|すこ}し{下痢|げり}です」と{言|い}いました。どうしますか。', 'A worker says they have mild diarrhea. What do you do?', [['{食品|しょくひん}を{扱|あつか}う{作業|さぎょう}から{外|はず}し、{受診|じゅしん}をすすめる', 'Take them off food handling and advise them to see a doctor'], ['がまんして{働|はたら}いてもらう', 'Ask them to put up with it'], ['{手袋|てぶくろ}をすれば{続|つづ}けてよいと{言|い}う', 'Say they may continue with gloves'], ['{聞|き}かなかったことにする', 'Pretend you did not hear']], 'Thank them for telling you, or next time nobody will.'],
    ],
  },
})
