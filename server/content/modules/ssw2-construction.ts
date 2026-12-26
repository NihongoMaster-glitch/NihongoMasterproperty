import { jobModule } from './shared.ts'

export const ssw2Construction = jobModule(2, 'construction', {
  summary: 'Lead a team on site',
  mock: 'School practice format. The official pass mark is 75% in each part. Check the question count and time with JAC.',
  exam: [['The test', 'Knowledge (学科) and practical (実技), in Japanese, for your division: civil engineering, building, or lifelines and equipment. The published pass mark is 75% in each part, higher than the 65% for SSW 1. The level is that of a first-grade skills test.'], ['Work experience', 'SSW 2 is for people who lead other workers and manage the work, such as a foreman (班長). Ask staff and your company how to prove your experience.']],
  examQuestions: [
    ['Know your exam', '{建設|けんせつ}の{特定|とくてい}{技能|ぎのう}2{号|ごう}{評価|ひょうか}{試験|しけん}の{合格|ごうかく}{基準|きじゅん}として{公表|こうひょう}されているものはどれですか。', 'What is the published pass mark for SSW 2 construction?', [['{学科|がっか}・{実技|じつぎ}それぞれ75％', '75% in each part'], ['{学科|がっか}・{実技|じつぎ}それぞれ30％', '30% in each part'], ['{合計|ごうけい}50％', '50% in total'], ['{基準|きじゅん}はない', 'There is none']], 'SSW 1 is 65%.'],
  ],
  words: `
施工計画 / せこうけいかく / construction plan
工程表 / こうていひょう / work schedule
安全衛生 / あんぜんえいせい / safety and health
職長 / しょくちょう / foreman
作業主任者 / さぎょうしゅにんしゃ / operations chief
土留め / どどめ / earth retaining
支保工 / しほこう / shoring, support
出来形 / できがた / finished work dimensions
品質管理 / ひんしつかんり / quality control
打設 / だせつ / concrete placing
養生 / ようじょう / curing, protection
是正 / ぜせい / correction`,
  wordsBridge: ['{工程表|こうていひょう}から{分|わ}かることは{何|なん}ですか。', 'The order, start and end of each job, and who waits for whom.', '{明日|あす}の{段取|だんど}りを{確認|かくにん}しましょう。', 'Let’s check the arrangements for tomorrow.'],
  knowledge: {
    texts: [['Schedule, quality, cost, safety', 'A foreman balances all four. When the schedule slips, change people, order or method. Never save time by dropping safety or inspection.'], ['Concrete quality', 'Slump shows how soft fresh concrete is. Compressive strength is normally judged at 28 days. Do not add water on site: it lowers the strength.'], ['Excavation', 'Ordinary excavation 2 m deep or more needs an operations chief. Check the ground, water and earth retaining before work, after rain and after an earthquake.']],
    bridge: ['{現場|げんば}で{生|なま}コンに{水|みず}を{加|くわ}えてはいけない{理由|りゆう}は？', 'It lowers the strength and causes cracks.', 'この{作業|さぎょう}は、{足場|あしば}の{点検|てんけん}が{終|お}わってから{始|はじ}めます。', 'We start this after the scaffold inspection.'],
    questions: [
      ['Quality on site', '{現場|げんば}で{生|なま}コンに{水|みず}を{加|くわ}えると、どうなりますか。', 'What happens if water is added to ready-mixed concrete on site?', [['{強度|きょうど}が{下|さ}がる', 'The strength falls'], ['{強度|きょうど}が{上|あ}がる', 'The strength rises'], ['{固|かた}まらなくなるが{問題|もんだい}ない', 'It does not harden, but that is fine'], ['{色|いろ}だけ{変|か}わる', 'Only the color changes']], 'It also shrinks and cracks more.'],
      ['Quality on site', 'コンクリートの{圧縮|あっしゅく}{強度|きょうど}は、{一般|いっぱん}に{材|ざい}{齢|れい}{何日|なんにち}で{判断|はんだん}しますか。', 'At what age is concrete strength normally judged?', [['28{日|にち}', '28 days'], ['{1日|いちにち}', '1 day'], ['{3日|みっか}', '3 days'], ['365{日|にち}', '365 days']], 'A 7-day test gives an early indication.'],
      ['Quality on site', '{配筋|はいきん}{検査|けんさ}はいつ{行|おこな}いますか。', 'When is the rebar inspection done?', [['コンクリート{打設|だせつ}の{前|まえ}', 'Before the concrete is placed'], ['コンクリート{打設|だせつ}の{後|あと}', 'After it is placed'], ['{引|ひ}き{渡|わた}しの{後|あと}', 'After handover'], ['{検査|けんさ}は{必要|ひつよう}ない', 'It is not needed']], 'You cannot see the rebar afterwards. Keep photos too.'],
      ['Planning the work', '{工程|こうてい}が{3日|みっか}{遅|おく}れています。{職長|しょくちょう}の{対応|たいおう}として{最|もっと}も{適切|てきせつ}なものは？', 'Work is 3 days behind. What is the best action for the foreman?', [['{原因|げんいん}を{確認|かくにん}し、{人員|じんいん}や{作業|さぎょう}{順序|じゅんじょ}の{見直|みなお}しを{元請|もとうけ}と{相談|そうだん}する', 'Check the cause and discuss people and order with the main contractor'], ['{安全|あんぜん}{点検|てんけん}を{省|はぶ}く', 'Skip safety checks'], ['{検査|けんさ}を{省|はぶ}く', 'Skip inspection'], ['{遅|おく}れを{報告|ほうこく}しない', 'Do not report the delay']], 'Early information gives everyone more choices.'],
      ['Planning the work', '{深|ふか}さ2m{以上|いじょう}の{地山|じやま}の{掘削|くっさく}で{選任|せんにん}が{必要|ひつよう}なのは？', 'Who must be appointed for excavation 2 m deep or more?', [['{作業主任者|さぎょうしゅにんしゃ}', 'Operations chief'], ['{警察|けいさつ}{官|かん}', 'Police officer'], ['{受付|うけつけ}{係|かかり}', 'Receptionist'], ['{通訳|つうやく}', 'Interpreter']], 'They must have finished the skill training for that work.'],
      ['Planning the work', '{大雨|おおあめ}の{翌日|よくじつ}、{掘削|くっさく}{現場|げんば}で{最初|さいしょ}にすることは？', 'What comes first at an excavation site the day after heavy rain?', [['{土留|どど}めと{地山|じやま}の{状態|じょうたい}を{点検|てんけん}する', 'Inspect the earth retaining and the ground'], ['すぐに{作業|さぎょう}{員|いん}を{穴|あな}に{入|い}れる', 'Send workers into the hole at once'], ['{掘削|くっさく}を{深|ふか}くする', 'Dig deeper'], ['{支保工|しほこう}を{外|はず}す', 'Remove the supports']], 'Wet ground is heavier and weaker.'],
    ],
  },
  practice: {
    texts: [['KY as a leader', 'Do not only read the sheet. Ask each person: “What could hurt you today?” Pick one key danger, decide the action, and say it together.']],
    questions: [
      ['Decisions on site', '{作業|さぎょう}{員|いん}がフックをかけずに{高所|こうしょ}で{作業|さぎょう}しています。どうしますか。', 'A worker is working at height without the hook attached. What do you do?', [['すぐに{作業|さぎょう}を{止|と}め、{理由|りゆう}を{聞|き}いて{正|ただ}しく{使|つか}わせる', 'Stop the work at once, ask why and have it used correctly'], ['{終|お}わってから{注意|ちゅうい}する', 'Warn them after they finish'], ['{見|み}なかったことにする', 'Pretend you did not see'], ['{本人|ほんにん}に{任|まか}せる', 'Leave it to them']], 'Stop first, then teach. Check whether the anchor point is the real problem.'],
      ['Decisions on site', '{強風|きょうふう}でクレーン{作業|さぎょう}が{危険|きけん}と{思|おも}われます。どうしますか。', 'Strong wind makes the crane work seem dangerous. What do you do?', [['{作業|さぎょう}を{中止|ちゅうし}し、つり{荷|に}を{安全|あんぜん}に{下|お}ろす', 'Stop the work and lower the load safely'], ['{急|いそ}いで{終|お}わらせる', 'Finish quickly'], ['{荷|に}を{高|たか}くつったまま{待|ま}つ', 'Wait with the load high'], ['{合図|あいず}{者|しゃ}だけ{帰|かえ}す', 'Send only the signaller home']], 'A 10-minute average wind of 10 m/s or more is the usual limit.'],
      ['Decisions on site', '{1日|いちにち}に20m²{仕上|しあ}げる{人|ひと}が4{人|にん}います。400m²の{仕上|しあ}げに{何日|なんにち}かかりますか。', 'Four people each finish 20 m² a day. How many days for 400 m²?', [['{5日|いつか}', ''], ['{4日|よっか}', ''], ['{10日|とおか}', ''], ['{20日|はつか}', '']], '20 × 4 = 80 m² a day. 400 ÷ 80 = 5.'],
      ['Decisions on site', '{図面|ずめん}と{現場|げんば}の{寸法|すんぽう}が{合|あ}いません。どうしますか。', 'The drawing and the site dimension do not match. What do you do?', [['{作業|さぎょう}を{止|と}め、{施工管理者|せこうかんりしゃ}に{確認|かくにん}する', 'Stop and check with the site manager'], ['{現場|げんば}に{合|あ}わせて{勝手|かって}に{変|か}える', 'Change it yourself to fit'], ['{図面|ずめん}を{捨|す}てる', 'Throw away the drawing'], ['そのまま{進|すす}める', 'Go ahead']], 'Record the answer, with the date and the person’s name.'],
    ],
  },
  work: {
    texts: [],
    bridge: ['ほかの{会社|かいしゃ}の{作業|さぎょう}と{場所|ばしょ}が{重|かさ}なります。どうしますか。', 'Discuss time, area and dangers with the other foreman first.', '{午後|ごご}は{配管|はいかん}の{業者|ぎょうしゃ}が{入|はい}りますので、{午前|ごぜん}{中|ちゅう}に{終|お}わらせましょう。', 'The piping company comes in this afternoon, so let’s finish this morning.'],
    questions: [
      ['Leading with other companies', '{上|うえ}の{階|かい}で{別|べつ}の{会社|かいしゃ}が{溶接|ようせつ}をします。{下|した}で{作業|さぎょう}するチームの{職長|しょくちょう}は{何|なに}をしますか。', 'Another company will weld on the floor above. What does the foreman of the team below do?', [['{時間|じかん}と{区域|くいき}を{調整|ちょうせい}し、{火花|ひばな}の{対策|たいさく}を{確認|かくにん}する', 'Agree on time and area and check protection from sparks'], ['{何|なに}もしない', 'Nothing'], ['{相手|あいて}に{黙|だま}って{移動|いどう}する', 'Move without telling them'], ['{下|した}で{溶剤|ようざい}を{使|つか}う', 'Use solvent below']], 'Overlapping work causes many accidents.'],
      ['Leading with other companies', '{発注|はっちゅう}{者|しゃ}から{直接|ちょくせつ}、{図面|ずめん}にない{作業|さぎょう}を{頼|たの}まれました。どうしますか。', 'The client directly asks for work that is not on the drawing. What do you do?', [['{会社|かいしゃ}と{元請|もとうけ}に{報告|ほうこく}し、{指示|しじ}を{待|ま}つ', 'Report to your company and the main contractor, and wait for instructions'], ['その{場|ば}で{引|ひ}き{受|う}ける', 'Accept on the spot'], ['{無視|むし}する', 'Ignore it'], ['{料金|りょうきん}を{自分|じぶん}で{決|き}める', 'Set the price yourself']], 'Changes affect cost, safety and the contract.'],
    ],
  },
})
