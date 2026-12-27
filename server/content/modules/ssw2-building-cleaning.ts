import { jobModule } from './shared.ts'

export const ssw2BuildingCleaning = jobModule(2, 'building-cleaning', {
  summary: 'Plan, teach and check the work',
  exam: [['The test', 'SSW 2 building cleaning tests planning, quality checks and leading people as well as cleaning. It is in Japanese. Read the health ministry guidelines for the current parts and pass mark.'], ['Work experience', 'You need experience of leading other workers and managing a building’s cleaning. Ask staff to confirm what counts and how to prove it.']],
  examQuestions: [
    ['Know your exam', 'ビルクリーニングの2{号|ごう}で、1{号|ごう}よりも{求|もと}められるものは？', 'What does SSW 2 building cleaning ask for beyond SSW 1?', [['{作業計画|さぎょうけいかく}と、ほかの{作業|さぎょう}{者|しゃ}の{指導|しどう}', 'Work planning and teaching others'], ['{車|くるま}の{運転|うんてん}', 'Driving'], ['{建物|たてもの}の{設計|せっけい}', 'Designing buildings'], ['{料理|りょうり}', 'Cooking']], 'SSW 2 is for site leaders.'],
  ],
  words: `
作業計画 / さぎょうけいかく / work plan
仕様書 / しようしょ / specification
日常清掃 / にちじょうせいそう / daily cleaning
定期清掃 / ていきせいそう / periodic cleaning
剥離 / はくり / stripping (old wax)
洗浄 / せんじょう / washing
品質点検 / ひんしつてんけん / quality inspection
希釈 / きしゃく / dilution
建材 / けんざい / building material
苦情 / くじょう / complaint
資機材 / しきざい / equipment and materials
衛生管理 / えいせいかんり / hygiene control`,
  wordsBridge: ['「{定期清掃|ていきせいそう}」とは{何|なん}ですか。', 'Cleaning done weekly, monthly or yearly, such as washing and waxing floors.', '{仕様書|しようしょ}のとおりに{進|すす}めてください。', 'Please follow the specification.'],
  knowledge: {
    texts: [['Planning a building', 'Start from the specification: which area, what work, how often, how clean. Divide by traffic. An entrance gets dirty faster than a meeting room, so it needs more time.'], ['Checking quality', 'Compare the result with the agreed standard by eye, by touch and, if needed, by meter. Check soon after the work. Record, correct, and look for the reason.'], ['Stripping and waxing', 'Clear and protect the area, apply stripper, scrub, remove the dirty liquid, rinse, dry fully, then apply thin coats of floor finish. A thick coat dries badly and powders.']],
    bridge: ['ワックスを{一|いち}{度|ど}に{厚|あつ}くぬると、どうなりますか。', 'It dries badly, turns cloudy and powders.', '{仕上|しあ}がりを{一緒|いっしょ}に{確認|かくにん}しましょう。', 'Let’s check the finish together.'],
    questions: [
      ['Planning', '{作業計画|さぎょうけいかく}を{作|つく}るとき、{最初|さいしょ}に{確認|かくにん}するものは？', 'What do you check first when you make a work plan?', [['{仕様書|しようしょ}と{現場|げんば}の{状況|じょうきょう}', 'The specification and the state of the site'], ['{作業|さぎょう}{員|いん}の{好|す}きな{色|いろ}', 'The workers’ favorite color'], ['{隣|となり}のビルの{高|たか}さ', 'The height of the next building'], ['{来年|らいねん}の{天気|てんき}', 'Next year’s weather']], 'The specification is the promise to the customer.'],
      ['Planning', '{玄関|げんかん}と{会議|かいぎ}{室|しつ}では、{玄関|げんかん}の{清掃|せいそう}{回数|かいすう}を{多|おお}くします。{理由|りゆう}は？', 'Why is the entrance cleaned more often than a meeting room?', [['{人|ひと}の{出入|でい}りが{多|おお}く、{汚|よご}れやすいから', 'More people pass, so it gets dirty faster'], ['{広|ひろ}く{見|み}せたいから', 'To make it look bigger'], ['{会議|かいぎ}{室|しつ}は{掃除|そうじ}しなくていいから', 'Meeting rooms need no cleaning'], ['{近|ちか}いから', 'Because it is near']], 'Put the hours where the dirt is.'],
      ['Planning', '{洗剤|せんざい}を20{倍|ばい}に{薄|うす}めて、{全部|ぜんぶ}で10リットル{作|つく}ります。{原液|げんえき}は{何|なん}リットルですか。', 'You dilute detergent 20 times to make 10 litres in total. How much concentrate?', [['0.5リットル', '0.5 litres'], ['2リットル', '2 litres'], ['0.2リットル', '0.2 litres'], ['1リットル', '1 litre']], '10 ÷ 20 = 0.5 L, and 9.5 L of water.'],
      ['Floor work and materials', '{剥離|はくり}{作業|さぎょう}のあと、すすぎが{足|た}りないと、どうなりますか。', 'What happens if rinsing after stripping is not enough?', [['{新|あたら}しいワックスがつきにくくなる', 'The new finish does not stick well'], ['つやが{長|なが}く{続|つづ}く', 'The shine lasts longer'], ['{床|ゆか}が{強|つよ}くなる', 'The floor gets stronger'], ['{何|なに}も{変|か}わらない', 'Nothing changes']], 'Leftover alkali spoils the new coat. Check with pH paper.'],
      ['Floor work and materials', '{新|あたら}しい{洗剤|せんざい}を{使|つか}う{前|まえ}に、することは？', 'What do you do before using a new detergent?', [['ラベルとSDSを{読|よ}み、{目立|めだ}たない{所|ところ}で{試|ため}す', 'Read the label and SDS, and test in a hidden spot'], ['すぐ{全体|ぜんたい}に{使|つか}う', 'Use it everywhere at once'], ['ほかの{洗剤|せんざい}と{混|ま}ぜる', 'Mix it with another'], ['においだけ{確認|かくにん}する', 'Only check the smell']], 'SDS is the safety data sheet: dangers, protection and first aid.'],
      ['Floor work and materials', '{病院|びょういん}の{清掃|せいそう}で、{区域|くいき}を{分|わ}ける{理由|りゆう}は？', 'Why are hospital areas divided into zones for cleaning?', [['{感染|かんせん}を{広|ひろ}げないため', 'To stop infection spreading'], ['{作業|さぎょう}を{長|なが}くするため', 'To make work longer'], ['{色|いろ}をそろえるため', 'To match colors'], ['{人|ひと}を{増|ふ}やすため', 'To add people']], 'Go from cleaner zones to dirtier ones, with tools for each zone.'],
    ],
  },
  practice: {
    texts: [['A complaint is information', 'Listen, apologize for the trouble, go and look, correct it, report back to the customer, then fix the cause: the plan, the tool or the training.']],
    questions: [
      ['Decisions for site leaders', 'お{客|きゃく}さまから「トイレが{汚|きたな}い」と{苦情|くじょう}がありました。{最初|さいしょ}にすることは？', 'A customer complains the toilet is dirty. What comes first?', [['おわびし、{現場|げんば}をすぐ{確認|かくにん}する', 'Apologize and check the place at once'], ['{作業|さぎょう}{員|いん}の{名前|なまえ}を{伝|つた}えて{責|せ}める', 'Give the worker’s name and blame them'], ['{明日|あす}{見|み}る', 'Look tomorrow'], ['{苦情|くじょう}を{記録|きろく}しない', 'Do not record it']], 'Then correct it, report back and prevent it.'],
      ['Decisions for site leaders', '{点検|てんけん}で、{同|おな}じ{場所|ばしょ}の{拭|ふ}き{残|のこ}しが{続|つづ}いています。どうしますか。', 'Inspections keep finding the same missed area. What do you do?', [['{手順|てじゅん}や{時間|じかん}、{道具|どうぐ}を{見直|みなお}し、もう{一|いち}{度|ど}{教|おし}える', 'Review the steps, time and tools, and teach again'], ['{点検|てんけん}をやめる', 'Stop inspecting'], ['{自分|じぶん}だけで{毎日|まいにち}{拭|ふ}く', 'Wipe it yourself every day'], ['{何|なに}も{言|い}わない', 'Say nothing']], 'A repeated miss usually has a cause in the method.'],
      ['Decisions for site leaders', '{1人|ひとり}が1{時間|じかん}に100m²{清掃|せいそう}できます。600m²を2{時間|じかん}で{終|お}えるには、{何人|なんにん}{必要|ひつよう}ですか。', 'One person cleans 100 m² an hour. How many people for 600 m² in 2 hours?', [['3{人|にん}', ''], ['{2人|ふたり}', ''], ['6{人|にん}', ''], ['12{人|にん}', '']], '100 × 2 = 200 m² each. 600 ÷ 200 = 3.'],
      ['Decisions for site leaders', '{新人|しんじん}が{高|たか}い{脚立|きゃたつ}の{一番|いちばん}{上|うえ}に{立|た}っています。どうしますか。', 'A new worker stands on the very top of a stepladder. What do you do?', [['すぐ{下|お}りてもらい、{正|ただ}しい{使|つか}い{方|かた}を{教|おし}える', 'Have them come down at once and teach the right way'], ['{早|はや}く{終|お}わるよう{言|い}う', 'Tell them to finish quickly'], ['{下|した}から{押|お}さえて{続|つづ}けさせる', 'Hold it and let them continue'], ['{写真|しゃしん}をとる', 'Take a photo']], 'Never stand on the top step. Use a taller ladder or a pole tool.'],
    ],
  },
  work: {
    texts: [],
    bridge: ['{作業|さぎょう}{員|いん}が{急|きゅう}に{休|やす}みました。どうしますか。', 'Set priorities, move people and tell the customer about any change.', '{今日|きょう}は{人数|にんずう}が{少|すく}ないので、{玄関|げんかん}とトイレを{先|さき}にします。', 'We are short of people today, so entrance and toilets come first.'],
    questions: [
      ['Leading the crew', '{作業|さぎょう}{員|いん}が{2人|ふたり}{休|やす}みました。{何|なに}を{優先|ゆうせん}しますか。', 'Two workers are absent. What has priority?', [['トイレや{玄関|げんかん}など、{衛生|えいせい}と{安全|あんぜん}に{関|かか}わる{場所|ばしょ}', 'Places that affect hygiene and safety, such as toilets and entrances'], ['{使|つか}っていない{倉庫|そうこ}', 'An unused storeroom'], ['{一番|いちばん}{楽|らく}な{場所|ばしょ}', 'The easiest place'], ['{自分|じぶん}の{机|つくえ}', 'Your own desk']], 'Tell the customer which work will move to another day.'],
      ['Leading the crew', '{言葉|ことば}があまり{分|わ}からない{新人|しんじん}に、{作業|さぎょう}を{教|おし}える{良|よ}い{方法|ほうほう}は？', 'How do you teach a new worker who knows little Japanese?', [['{写真|しゃしん}や{実演|じつえん}を{使|つか}い、{本人|ほんにん}にやってもらって{確認|かくにん}する', 'Use photos and a demonstration, then let them do it and check'], ['{早口|はやくち}で{一|いち}{度|ど}だけ{説明|せつめい}する', 'Explain once, fast'], ['{難|むずか}しい{資料|しりょう}を{渡|わた}す', 'Hand over a difficult document'], ['{何|なに}も{教|おし}えない', 'Teach nothing']], 'Ask them to show you, not only to say “I understand”.'],
    ],
  },
})
