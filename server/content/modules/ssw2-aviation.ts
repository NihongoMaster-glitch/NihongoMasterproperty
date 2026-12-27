import { jobModule } from './shared.ts'

export const ssw2Aviation = jobModule(2, 'aviation', {
  summary: 'Lead ground handling or maintenance work',
  exam: [['The test', 'The aviation guidelines cover SSW 1 and SSW 2, for ground handling and for aircraft maintenance. The Japan Aeronautic Association of Engineers (日本航空技術協会) gives them. SSW 2 is at the level of a person who leads the work.'], ['Work experience', 'You need experience at work, and the kind differs by division. Ask staff and your company to check the current guidelines.']],
  examQuestions: [
    ['Know your exam', '{空港|くうこう}グランドハンドリングの2{号|ごう}で{求|もと}められる{役割|やくわり}は？', 'What role does SSW 2 ground handling ask for?', [['{作業|さぎょう}を{指導|しどう}し、{工程|こうてい}を{管理|かんり}する', 'Leading the work and managing the process'], ['{飛行|ひこう}{機|き}を{操縦|そうじゅう}する', 'Flying the plane'], ['{切符|きっぷ}を{印刷|いんさつ}するだけ', 'Only printing tickets'], ['{空港|くうこう}を{設計|せっけい}する', 'Designing the airport']], 'The leader is responsible for people, time and safety.'],
  ],
  words: `
工程管理 / こうていかんり / process control
定時性 / ていじせい / punctuality
安全報告 / あんぜんほうこく / safety report
防除氷 / ぼうじょひょう / de-icing and anti-icing
重量配分 / じゅうりょうはいぶん / weight distribution
地上支援機材 / ちじょうしえんきざい / ground support equipment
整備記録 / せいびきろく / maintenance record
耐空性 / たいくうせい / airworthiness
締付トルク / しめつけとるく / tightening torque
人的要因 / じんてきよういん / human factors
指揮者 / しきしゃ / person in charge of the operation
引継ぎ / ひきつぎ / handover`,
  wordsBridge: ['「{耐空性|たいくうせい}」とは{何|なん}ですか。', 'The aircraft meets the safety standard to fly.', '{出発|しゅっぱつ}10{分|ぷん}{前|まえ}です。{残|のこ}りの{作業|さぎょう}を{確認|かくにん}します。', 'Ten minutes to departure. Let’s check what is left.'],
  knowledge: {
    texts: [['Turnaround', 'Arrival, chocks, unloading, refuelling, cleaning, loading, final check and push-back overlap in a short time. The leader watches the critical path: the job that decides the departure time.'], ['Human factors', 'Mistakes grow with tiredness, hurry, noise, interruptions and assumptions. Use checklists, read back what you hear, and hand over in writing as well as in words.'], ['Report without blame', 'A small contact with an aircraft, a missing tool or a wrong load is reported at once. A team that fears punishment hides errors, and hidden errors cause accidents.']],
    bridge: ['{作業|さぎょう}が{中断|ちゅうだん}されました。{再開|さいかい}するとき、どうしますか。', 'Go back some steps on the checklist and check again.', '{復唱|ふくしょう}をお{願|ねが}いします。', 'Please repeat that back.'],
    questions: [
      ['Process and safety management', 'チェックリストの{途中|とちゅう}で{呼|よ}ばれました。{戻|もど}ったとき、どうしますか。', 'You are called away in the middle of a checklist. What do you do when you return?', [['{中断|ちゅうだん}した{所|ところ}より{前|まえ}に{戻|もど}って、{確認|かくにん}し{直|なお}す', 'Go back before the point of interruption and check again'], ['{次|つぎ}の{項目|こうもく}から{始|はじ}める', 'Start from the next item'], ['{全部|ぜんぶ}{終|お}わったことにする', 'Mark everything as done'], ['ほかの{人|ひと}の{記憶|きおく}に{頼|たよ}る', 'Rely on someone’s memory']], 'Interruptions are a classic cause of missed steps.'],
      ['Process and safety management', 'ミスを{報告|ほうこく}した{人|ひと}への{対応|たいおう}で、{最|もっと}も{良|よ}いものは？', 'What is the best response to someone who reports a mistake?', [['{報告|ほうこく}に{感謝|かんしゃ}し、{原因|げんいん}と{対策|たいさく}を{考|かんが}える', 'Thank them and think about cause and prevention'], ['{皆|みな}の{前|まえ}でしかる', 'Scold them in front of others'], ['{報告|ほうこく}を{消|け}す', 'Delete the report'], ['{次|つぎ}から{言|い}わないように{言|い}う', 'Tell them not to report again']], 'Reports are how a team learns before an accident.'],
      ['Process and safety management', '{定時|ていじ}の{出発|しゅっぱつ}と{安全|あんぜん}{確認|かくにん}が{両立|りょうりつ}しません。どうしますか。', 'On-time departure and a safety check conflict. What do you do?', [['{安全|あんぜん}{確認|かくにん}を{行|おこな}い、{遅|おく}れを{早|はや}く{連絡|れんらく}する', 'Do the check and give early notice of the delay'], ['{確認|かくにん}を{省|はぶ}く', 'Skip the check'], ['{記録|きろく}だけ{書|か}く', 'Only fill in the record'], ['だれかに{任|まか}せて{離|はな}れる', 'Leave it to someone and go']], 'Punctuality never outranks safety.'],
      ['Technical knowledge', '{冬|ふゆ}、{翼|つばさ}に{氷|こおり}がついています。{離陸|りりく}{前|まえ}に{必要|ひつよう}なことは？', 'In winter there is ice on the wing. What is needed before take-off?', [['{防除氷|ぼうじょひょう}{作業|さぎょう}で{完全|かんぜん}に{取|と}り{除|のぞ}く', 'Remove it completely by de-icing'], ['そのまま{離陸|りりく}する', 'Take off as it is'], ['{速|はや}く{走|はし}って{落|お}とす', 'Taxi fast to shake it off'], ['{窓|まど}だけふく', 'Wipe only the windows']], 'Even thin ice reduces lift. The fluid also has a time limit.'],
      ['Technical knowledge', '{貨物|かもつ}の{搭載|とうさい}{位置|いち}を{計画|けいかく}と{変|か}えたい{場合|ばあい}、どうしますか。', 'You want to change a cargo position from the plan. What do you do?', [['{担当|たんとう}{部署|ぶしょ}に{連絡|れんらく}し、{重心|じゅうしん}の{再|さい}{計算|けいさん}と{承認|しょうにん}を{受|う}ける', 'Contact the responsible section for a new balance calculation and approval'], ['{現場|げんば}で{自由|じゆう}に{変|か}える', 'Change it freely on site'], ['{飛|と}んだ{後|あと}で{連絡|れんらく}する', 'Tell them after take-off'], ['{機長|きちょう}に{言|い}わない', 'Do not tell the captain']], 'The captain needs the right figures for take-off.'],
      ['Technical knowledge', '{整備|せいび}マニュアルと、{先輩|せんぱい}のやり{方|かた}が{違|ちが}います。どちらに{従|したが}いますか。', 'The maintenance manual and a senior’s way differ. Which do you follow?', [['{最新|さいしん}のマニュアル', 'The latest manual'], ['{先輩|せんぱい}のやり{方|かた}', 'The senior’s way'], ['{早|はや}いほう', 'The faster one'], ['{簡単|かんたん}なほう', 'The easier one']], 'Raise the difference, because the manual may also need correction.'],
    ],
  },
  practice: {
    texts: [['A leader’s three questions', 'Is everyone safe? Is the aircraft safe? What is the time limit? Always in that order.']],
    questions: [
      ['Decisions on the ramp', '{雷|かみなり}が{近|ちか}づいています。リーダーの{対応|たいおう}は？', 'Lightning is approaching. What does the leader do?', [['{基準|きじゅん}に{従|したが}い{屋外|おくがい}{作業|さぎょう}を{中止|ちゅうし}し、{全員|ぜんいん}を{避難|ひなん}させる', 'Stop outdoor work by the rule and evacuate everyone'], ['{給油|きゅうゆ}を{急|いそ}がせる', 'Hurry the refuelling'], ['{半分|はんぶん}の{人|ひと}だけ{残|のこ}す', 'Leave half the people'], ['{機体|きたい}の{下|した}で{待|ま}たせる', 'Have them wait under the aircraft']], 'The airport gives lightning warnings. Follow them without discussion.'],
      ['Decisions on the ramp', '{工具|こうぐ}を{数|かぞ}えたら、{1本|いっぽん}{足|た}りません。どうしますか。', 'A tool count is one short. What do you do?', [['{機体|きたい}を{出|だ}さず、{見|み}つかるまで{捜索|そうさく}し{報告|ほうこく}する', 'Do not release the aircraft; search and report until it is found'], ['{新|あたら}しい{工具|こうぐ}を{足|た}す', 'Add a new tool'], ['{次|つぎ}の{日|ひ}に{探|さが}す', 'Look the next day'], ['{記録|きろく}の{数|かず}を{直|なお}す', 'Change the number in the record']], 'It may be inside the aircraft.'],
      ['Decisions on the ramp', '{部下|ぶか}が{疲|つか}れていて、{返事|へんじ}が{遅|おそ}いです。どうしますか。', 'A team member is tired and slow to answer. What do you do?', [['{危険|きけん}な{作業|さぎょう}から{外|はず}し、{休|やす}ませて{交代|こうたい}を{手配|てはい}する', 'Take them off dangerous work, let them rest and arrange a replacement'], ['{大声|おおごえ}で{起|お}こして{続|つづ}けさせる', 'Shout and let them continue'], ['{運転|うんてん}を{任|まか}せる', 'Give them the driving'], ['{気|き}づかないふりをする', 'Pretend not to notice']], 'Tiredness slows reactions like alcohol does.'],
      ['Decisions on the ramp', '{荷物|にもつ}は180{個|こ}です。{2人|ふたり}で1{分|ぷん}に12{個|こ}のせます。{何分|なんぷん}かかりますか。', 'There are 180 bags. Two people load 12 a minute together. How long does it take?', [['15{分|ふん}', '15 minutes'], ['30{分|ぷん}', '30 minutes'], ['12{分|ふん}', '12 minutes'], ['7.5{分|ふん}', '7.5 minutes']], '180 ÷ 12 = 15.'],
    ],
  },
  work: {
    texts: [],
    bridge: ['{次|つぎ}の{班|はん}に{何|なに}を{引|ひ}き{継|つ}ぎますか。', 'What is done, what is not done, open defects, and who was told.', '{左側|ひだりがわ}の{点検|てんけん}は{完了|かんりょう}、{右側|みぎがわ}は{未|み}{完了|かんりょう}です。', 'The left side check is complete. The right side is not.'],
    questions: [
      ['Leading the crew', '{引継|ひきつ}ぎの{方法|ほうほう}として{最|もっと}も{確実|かくじつ}なものは？', 'Which handover is the most reliable?', [['{書面|しょめん}と{口頭|こうとう}で{伝|つた}え、{相手|あいて}に{復唱|ふくしょう}してもらう', 'In writing and in words, with a read-back'], ['{休憩|きゅうけい}{室|しつ}で{軽|かる}く{話|はな}す', 'A quick chat in the break room'], ['{後|あと}で{電話|でんわ}すると{言|い}う', 'Saying you will call later'], ['{何|なに}も{問題|もんだい}がないと{言|い}う', 'Saying there is no problem']], 'The next team must know exactly where the work stopped.'],
      ['Leading the crew', '{新人|しんじん}が{車|くるま}で{航空|こうくう}{機|き}に{近|ちか}づく{速度|そくど}が{速|はや}すぎます。どうしますか。', 'A new worker drives too fast toward an aircraft. What do you do?', [['すぐ{止|と}めて、{規則|きそく}と{理由|りゆう}を{説明|せつめい}し、もう{一|いち}{度|ど}{練習|れんしゅう}させる', 'Stop them, explain the rule and reason, and have them practise again'], ['ぶつかるまで{待|ま}つ', 'Wait until they hit it'], ['{笑|わら}って{見|み}ている', 'Laugh and watch'], ['{次|つぎ}の{週|しゅう}に{言|い}う', 'Tell them next week']], 'Correct dangerous habits on the spot.'],
    ],
  },
})
