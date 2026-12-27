import { jobModule } from './shared.ts'

export const ssw2AutomobileRepair = jobModule(2, 'automobile-repair', {
  summary: 'Diagnose, inspect and lead a workshop',
  mock: 'School practice format. The official pass mark is 60% or more in each part. Check the question count and time with the provider.',
  exam: [['The test', 'Knowledge and practical parts, with 60% or more needed in each. The level is higher than SSW 1: fault diagnosis, specified maintenance and checking other people’s work.'], ['Work experience', 'The published guidelines ask for three years or more of work taking apart, checking and adjusting vehicles at a workshop certified by the regional transport bureau, by the day before the test.']],
  examQuestions: [
    ['Know your exam', '{自動|じどう}{車|しゃ}{整備|せいび}の2{号|ごう}の{受験|じゅけん}に{必要|ひつよう}な{実務|じつむ}{経験|けいけん}は？', 'How much work experience does SSW 2 automobile repair ask for?', [['{認証|にんしょう}を{受|う}けた{事業|じぎょう}{場|じょう}で3{年|ねん}{以上|いじょう}', '3 years or more at a certified workshop'], ['1{週間|しゅうかん}', '1 week'], ['{経験|けいけん}はいらない', 'None'], ['{運転|うんてん}{経験|けいけん}だけ', 'Only driving experience']], 'Ask your workshop for the certificate early.'],
  ],
  words: `
故障診断 / こしょうしんだん / fault diagnosis
特定整備 / とくていせいび / specified maintenance
外部診断機 / がいぶしんだんき / scan tool
電子制御装置 / でんしせいぎょそうち / electronic control unit
校正 / こうせい / calibration
圧縮圧力 / あっしゅくあつりょく / compression pressure
絶縁 / ぜつえん / insulation
高電圧 / こうでんあつ / high voltage
保安基準 / ほあんきじゅん / safety standards
完成検査 / かんせいけんさ / final inspection
点火 / てんか / ignition
偏摩耗 / へんまもう / uneven wear`,
  wordsBridge: ['「{特定整備|とくていせいび}」に{含|ふく}まれるものは？', 'Work on brakes, steering, engine and driver-assist cameras or radar, for example.', '{診断|しんだん}{機|き}でコードを{読|よ}み{取|と}りました。', 'I read the codes with the scan tool.'],
  knowledge: {
    texts: [['Diagnose, do not guess', 'Listen to the customer, reproduce the fault, read the codes, measure, then decide. A code shows a circuit or system, not always the broken part.'], ['Driver-assist systems', 'Cameras and radar need calibration (エーミング) after a windscreen, bumper or suspension job. If you skip it, automatic braking may act too late or at the wrong time.'], ['Hybrid and electric cars', 'Orange cables carry high voltage. Only people with the special training work on them: switch off, remove the service plug, wait the set time, check for zero volts, wear insulated gloves.']],
    bridge: ['オレンジ{色|いろ}の{配線|はいせん}は{何|なに}を{示|しめ}しますか。', 'High voltage. Do not touch without training and steps.', '{原因|げんいん}を{確認|かくにん}してから、{見積|みつ}もりをお{出|だ}しします。', 'I will give you an estimate after I find the cause.'],
    questions: [
      ['Diagnosis', '{診断|しんだん}コードが{出|で}ました。{次|つぎ}に{何|なに}をしますか。', 'A fault code appears. What do you do next?', [['{関係|かんけい}する{回路|かいろ}や{部品|ぶひん}を{測定|そくてい}して、{原因|げんいん}を{確|たし}かめる', 'Measure the related circuit and parts to confirm the cause'], ['すぐセンサーを{交換|こうかん}する', 'Replace the sensor at once'], ['コードを{消|け}して{渡|わた}す', 'Erase the code and hand it over'], ['{無視|むし}する', 'Ignore it']], 'A broken wire can give the same code as a broken sensor.'],
      ['Diagnosis', '1つのシリンダーだけ{圧縮圧力|あっしゅくあつりょく}が{低|ひく}く、オイルを{少|すこ}し{入|い}れると{上|あ}がりました。{考|かんが}えられる{原因|げんいん}は？', 'One cylinder has low compression, and it rises after adding a little oil. What is likely?', [['ピストンリングやシリンダーの{摩耗|まもう}', 'Worn piston rings or cylinder'], ['バッテリーの{劣化|れっか}', 'A weak battery'], ['{冷却|れいきゃく}{水|すい}の{不足|ふそく}', 'Low coolant'], ['タイヤの{空気|くうき}{圧|あつ}{不足|ふそく}', 'Low tyre pressure']], 'Oil seals the ring gap. If it does not rise, suspect valves or the head gasket.'],
      ['Diagnosis', 'タイヤの{両側|りょうがわ}だけが{減|へ}っています。{主|おも}な{原因|げんいん}は？', 'A tyre is worn only on both edges. What is the main cause?', [['{空気|くうき}{圧|あつ}が{低|ひく}い', 'Low pressure'], ['{空気|くうき}{圧|あつ}が{高|たか}い', 'High pressure'], ['ブレーキ{液|えき}が{多|おお}い', 'Too much brake fluid'], ['ライトの{故障|こしょう}', 'A faulty light']], 'Wear in the center means high pressure. One side means wheel alignment.'],
      ['Modern vehicles', 'フロントガラスを{交換|こうかん}しました。{前方|ぜんぽう}カメラがある{車|くるま}で{必要|ひつよう}な{作業|さぎょう}は？', 'You replaced the windscreen on a car with a front camera. What is needed?', [['カメラの{校正|こうせい}（エーミング）', 'Camera calibration (aiming)'], ['タイヤの{交換|こうかん}', 'New tyres'], ['{塗装|とそう}', 'Painting'], ['オイルの{交換|こうかん}', 'An oil change']], 'A camera a little off aim sees the wrong distance.'],
      ['Modern vehicles', '{高電圧|こうでんあつ}の{部品|ぶひん}を{外|はず}す{前|まえ}に{確認|かくにん}することは？', 'What do you confirm before removing a high-voltage part?', [['サービスプラグを{抜|ぬ}き、{時間|じかん}を{待|ま}ち、{電圧|でんあつ}が0Vであること', 'Service plug out, waiting time passed, and 0 volts'], ['ラジオが{消|き}えていること', 'That the radio is off'], ['{窓|まど}が{閉|し}まっていること', 'That the windows are closed'], ['{燃料|ねんりょう}が{満|まん}タンであること', 'That the tank is full']], 'Capacitors hold a charge after switch-off.'],
      ['Modern vehicles', '12Vの{回路|かいろ}に、{抵抗|ていこう}6Ωの{電球|でんきゅう}があります。{流|なが}れる{電流|でんりゅう}は？', 'A 6 Ω bulb is on a 12 V circuit. What is the current?', [['2A', ''], ['72A', ''], ['0.5A', ''], ['6A', '']], 'I = V ÷ R = 12 ÷ 6 = 2 A.'],
    ],
  },
  practice: {
    texts: [['Final inspection', 'The person who did the work should not be the only one who checks it. Test torque marks, leaks, brakes and lights, then a road test if the rules require it.']],
    questions: [
      ['Workshop decisions', '{部下|ぶか}が{整備|せいび}した{車|くるま}のブレーキを{確認|かくにん}したら、ボルトの{締|し}め{忘|わす}れがありました。どうしますか。', 'You check brakes a team member serviced and find a bolt not tightened. What do you do?', [['{直|なお}して{全体|ぜんたい}を{再|さい}{点検|てんけん}し、{原因|げんいん}と{再発|さいはつ}{防止|ぼうし}を{話|はな}し{合|あ}う', 'Correct it, check everything again and discuss cause and prevention'], ['だまって{締|し}めて{終|お}わる', 'Tighten it silently and finish'], ['お{客|きゃく}さまに{渡|わた}す', 'Give the car to the customer'], ['{部下|ぶか}を{帰|かえ}らせる', 'Send them home']], 'Look for the reason: interruptions, no checklist, no torque marks.'],
      ['Workshop decisions', 'お{客|きゃく}さまが「{車検|しゃけん}に{通|とお}らない{改造|かいぞう}」を{頼|たの}みました。どうしますか。', 'A customer asks for a modification that would fail inspection. What do you do?', [['{保安基準|ほあんきじゅん}に{合|あ}わないことを{説明|せつめい}して{断|ことわ}る', 'Explain that it breaks the safety standards and refuse'], ['{内緒|ないしょ}でする', 'Do it secretly'], ['{高|たか}い{料金|りょうきん}でする', 'Do it for a high price'], ['{記録|きろく}に{書|か}かずにする', 'Do it without a record']], 'Illegal modification can cost the workshop its certificate.'],
      ['Workshop decisions', '{必要|ひつよう}な{部品|ぶひん}が{明日|あす}しか{届|とど}きません。{車|くるま}は{今日|きょう}{渡|わた}す{約束|やくそく}です。どうしますか。', 'A needed part arrives only tomorrow, but the car is promised today. What do you do?', [['すぐお{客|きゃく}さまに{説明|せつめい}し、{新|あたら}しい{日時|にちじ}や{代車|だいしゃ}を{相談|そうだん}する', 'Explain at once and discuss a new time or a loan car'], ['{古|ふる}い{部品|ぶひん}のまま{渡|わた}す', 'Hand it over with the old part'], ['{夜|よる}まで{連絡|れんらく}しない', 'Do not call until night'], ['{違|ちが}う{部品|ぶひん}をつける', 'Fit a different part']], 'Never release a car that is not safe.'],
      ['Workshop decisions', '{作業|さぎょう}に1.5{時間|じかん}かかる{車|くるま}が6{台|だい}あります。3{人|にん}で{分|わ}けると、{何|なん}{時間|じかん}で{終|お}わりますか。', 'Six cars need 1.5 hours each. Three people share the work. How long does it take?', [['3{時間|じかん}', '3 hours'], ['9{時間|じかん}', '9 hours'], ['1.5{時間|じかん}', '1.5 hours'], ['6{時間|じかん}', '6 hours']], '6 × 1.5 = 9 hours. 9 ÷ 3 = 3.'],
    ],
  },
  work: {
    texts: [],
    bridge: ['お{客|きゃく}さまに{修理|しゅうり}の{理由|りゆう}をどう{説明|せつめい}しますか。', 'Show the part or a photo, say the risk in simple words, then the price.', 'ブレーキの{部品|ぶひん}が{基準|きじゅん}より{薄|うす}くなっています。', 'The brake part is thinner than the limit.'],
    questions: [
      ['Leading the workshop', '{新人|しんじん}に{初|はじ}めてのブレーキ{整備|せいび}を{任|まか}せます。どうしますか。', 'You give a new worker their first brake job. What do you do?', [['{手順|てじゅん}を{見|み}せ、そばで{確認|かくにん}し、{最後|さいご}に{自分|じぶん}も{検査|けんさ}する', 'Show the steps, watch, and inspect it yourself at the end'], ['{一人|ひとり}で{全部|ぜんぶ}させる', 'Leave them completely alone'], ['{口|くち}だけで{説明|せつめい}する', 'Only explain in words'], ['{検査|けんさ}を{省|はぶ}く', 'Skip inspection']], 'Brakes are a safety item, so check twice.'],
      ['Leading the workshop', '{整備|せいび}{記録|きろく}{簿|ぼ}に、していない{点検|てんけん}を「{済|す}み」と{書|か}くよう{頼|たの}まれました。どうしますか。', 'You are asked to mark a check as done that was not done. What do you do?', [['{断|ことわ}って、{点検|てんけん}をするか、{上|うえ}の{人|ひと}に{報告|ほうこく}する', 'Refuse, and do the check or report it'], ['{言|い}われたとおり{書|か}く', 'Write it as told'], ['{日付|ひづけ}だけ{変|か}える', 'Change only the date'], ['{名前|なまえ}を{書|か}かない', 'Leave out your name']], 'A false record is against the law and can kill.'],
    ],
  },
})
