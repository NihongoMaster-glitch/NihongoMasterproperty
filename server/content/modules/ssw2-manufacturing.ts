import type { SkillsModule } from '../types.ts'
import type { RawQuestion } from '../build.ts'
import { MANUFACTURING_QUESTIONS as M } from './manufacturing-questions.ts'
import { makeUnits, practiceNotice } from './shared.ts'

const byTopic = (...topics: string[]) => M.filter((q) => topics.includes(q[0]))

const knowledge: RawQuestion[] = [
  ['Measurement and inspection', '図面に「50 ±0.1」とあります。合格する寸法はどれですか。', 'A drawing says 50 ±0.1. Which size passes?', [['49.95', ''], ['50.15', ''], ['49.85', ''], ['50.20', '']], 'The range is 49.9 to 50.1, so 49.95 passes.'],
  ['Measurement and inspection', '測定器の校正をする理由は何ですか。', 'Why is a measuring tool calibrated?', [['測定値が正しいことを確かめるため', 'To confirm that its readings are right'], ['測定器を軽くするため', 'To make it lighter'], ['製品の色を変えるため', 'To change the product color'], ['検査をなくすため', 'To remove inspection']], 'Calibration compares the tool with a known standard.'],
  ['Quality and defects', '不良の原因を調べるとき、「なぜ」をくり返す目的は？', 'Why do you repeat “why” when you look for the cause of a defect?', [['根本の原因を見つけるため', 'To find the root cause'], ['作業者を責めるため', 'To blame the worker'], ['報告書を長くするため', 'To make the report longer'], ['時間を使うため', 'To use up time']], 'The first answer is often only a symptom. Keep asking until you reach something you can fix.'],
  ['Quality and defects', '不良が最も多い項目を見つけるのに適した図はどれですか。', 'Which chart shows the most frequent defect type?', [['パレート図', 'Pareto chart'], ['円グラフのない表', 'A table with no chart'], ['地図', 'A map'], ['組織図', 'An organization chart']], 'A Pareto chart ranks defect types from most to least.'],
  ['Process control', '生産計画より遅れています。リーダーが最初にすることは？', 'Production is behind plan. What does the leader do first?', [['遅れの原因と影響を確認する', 'Check the cause and effect of the delay'], ['検査を省く', 'Skip inspection'], ['遅れを隠す', 'Hide the delay'], ['全員を帰す', 'Send everyone home']], 'Know the facts, then change people, order or timing without dropping safety or quality.'],
  ['Order and 5S', '5Sの「整理」はどれですか。', 'Which one is 整理 in 5S?', [['必要な物と不要な物を分け、不要な物を捨てる', 'Separate what is needed and remove what is not'], ['使いやすい場所に置く', 'Put things where they are easy to use'], ['きれいに掃除する', 'Clean'], ['決まりを守る', 'Keep the rules']], '整理 is sorting. Putting things in place is 整頓.'],
]
const practical: RawQuestion[] = [
  ['Process control', '1個の加工に3分かかります。2時間で何個できますか。（休憩なし）', 'One part takes 3 minutes. How many can be made in 2 hours, with no break?', [['40個', ''], ['30個', ''], ['60個', ''], ['20個', '']], '2 hours is 120 minutes. 120 ÷ 3 = 40.'],
  ['Quality and defects', '500個のうち10個が不良でした。不良率は何％ですか。', '10 of 500 parts were defective. What is the defect rate?', [['2％', ''], ['5％', ''], ['0.2％', ''], ['20％', '']], '10 ÷ 500 = 0.02, which is 2%.'],
  ['Safe work', '機械の修理をする前に、最初にすることは？', 'What do you do first before a machine is repaired?', [['電源を切り、「修理中」の札をかける', 'Turn off the power and hang an “under repair” sign'], ['手袋だけして始める', 'Put on gloves and start'], ['動かしたまま中を見る', 'Look inside while it runs'], ['部品を外して捨てる', 'Remove parts and throw them away']], 'Lock or tag the power so nobody can start the machine.'],
  ['Training others', '新人に作業を教える順番として適切なものは？', 'What is a good order for teaching a new worker?', [['説明する → やって見せる → やらせる → 確認する', 'Explain, show, let them do it, check'], ['やらせる → しかる → 説明する', 'Let them do it, scold, explain'], ['説明書を渡して終わる', 'Hand over a manual and finish'], ['確認する → 帰る', 'Check, then go home']], 'Showing and checking matter as much as explaining.'],
  ['Safety leadership', '作業を変更するとき、リーダーは何をしますか。', 'What does a leader do when the work changes?', [['新しい危険を確認し、全員に伝える', 'Check for new dangers and tell everyone'], ['変更を伝えない', 'Do not mention the change'], ['一人だけに伝える', 'Tell only one person'], ['事故の後で考える', 'Think about it after an accident']], 'Changes in people, tools or materials bring new risks.'],
  ['Records and traceability', '出荷後に不良が見つかりました。ロット番号は何に役立ちますか。', 'A defect is found after shipping. How does the lot number help?', [['影響のある製品の範囲を特定できる', 'It shows which products are affected'], ['製品の値段が上がる', 'It raises the price'], ['不良がなくなる', 'It removes the defect'], ['検査がいらなくなる', 'It makes inspection unnecessary']], 'Traceability limits a problem to the right products.'],
]

const id = 'ssw2-manufacturing'
export const ssw2Manufacturing: SkillsModule = {
  id, level: 2, category: 'manufacturing',
  mock: { questions: 30, minutes: 80, source: 'Same question count and time as the Prometric listing: 30 questions in 80 minutes, passing mark over 60%. Check the current notice before you book.' },
  units: makeUnits(id, [
    { summary: 'Format, categories and work experience', blocks: [
      { type: 'text', title: 'The format', body: 'The test is taken on a computer, in Japanese. The Prometric listing gives 30 questions, 80 minutes and a passing mark of over 60%.' },
      { type: 'text', title: 'Choose your category', body: 'M60-J11J is machining and metal processing. M60-J12J is electric and electronic device assembly. M60-J13J is metal surface treatment. This module covers what all three share; use the official specification for the details of yours.' },
      { type: 'text', title: 'Work experience', body: 'The listing asks for at least three years of manufacturing work at a company in Japan by the day before the exam, sent in advance, and an eligibility confirmation number.' },
      { type: 'text', title: 'A coming change', body: 'A Japanese requirement at B1 level is planned for SSW 2 from 1 April 2027. Ask staff for the current rule.' }, practiceNotice],
      questions: [['Know your exam', 'M60-J11Jの試験区分はどれですか。', 'Which category is M60-J11J?', [['機械加工・金属加工', 'Machining and metal processing'], ['電気電子機器組立て', 'Electric and electronic device assembly'], ['金属表面処理', 'Metal surface treatment'], ['溶接だけ', 'Welding only']], 'J11J is machining, J12J is assembly and J13J is surface treatment.']] },
    { summary: 'Drawings, records and quality words', words: `
寸法 / すんぽう / dimension
公差 / こうさ / tolerance
図面 / ずめん / technical drawing
作業手順 / さぎょうてじゅん / work procedure
作業指示書 / さぎょうしじしょ / work instruction
検査 / けんさ / inspection
測定 / そくてい / measurement
設備 / せつび / equipment
異常 / いじょう / abnormality
不良 / ふりょう / defect
原因調査 / げんいんちょうさ / cause investigation
是正措置 / ぜせいそち / corrective action
予防保全 / よぼうほぜん / preventive maintenance
合格品 / ごうかくひん / accepted product
作業記録 / さぎょうきろく / work record
危険予知 / きけんよち / hazard prediction
溶接欠陥 / ようせつけっかん / welding defect
非破壊検査 / ひはかいけんさ / non-destructive testing`, blocks: [{ type: 'bridge', exam: { jp: '公差の範囲内にある寸法はどれですか。', en: 'Which dimension is within tolerance? Work out the lowest and highest allowed size first.' }, work: { jp: '寸法を確認してください。', en: 'Please check the dimensions.' } }] },
    { summary: 'Quality, measurement and process control', blocks: [
      { type: 'text', title: 'Reading a tolerance', body: '50 ±0.1 means any size from 49.9 to 50.1 passes. Always write what you measured. Never round a result so that it passes.' },
      { type: 'text', title: 'When a defect appears', body: 'Stop it spreading, separate and label the affected parts, record the facts, find the cause, fix it, then check that the fix worked.' },
      { type: 'text', title: '5S', body: '整理 sort, 整頓 set in order, 清掃 clean, 清潔 keep it clean, しつけ keep the habit.' },
      { type: 'bridge', exam: { jp: '同じ不良がくり返し発生しています。最善の対応は？', en: 'The best answer records facts, contains the problem and looks for the cause.' }, work: { jp: 'このロットを止めて、原因を調べましょう。', en: 'Let’s hold this lot and look for the cause.' } }],
      questions: [...byTopic('Quality and defects', 'Measurement and inspection', 'Process control', 'Order and 5S'), ...knowledge] },
    { summary: 'Decide, calculate and prevent', blocks: [
      { type: 'text', title: 'Three calculations to know', body: 'Output: working minutes ÷ minutes per part. Defect rate: defects ÷ total × 100. Yield: good parts ÷ total × 100.' },
      { type: 'text', title: 'Choosing the leader’s answer', body: 'SSW 2 questions ask what a leader does. Prefer answers that check facts, protect people, inform the team and prevent a repeat. Avoid answers that blame, hide or skip.' }],
      questions: [...byTopic('Safe work', 'Records and traceability'), ...practical] },
    { summary: 'Lead a team, teach and hand over', blocks: [
      { type: 'text', title: 'Handing over a shift', body: 'Give the status, anything abnormal, and what still needs doing. Say it and write it.' },
      { type: 'bridge', exam: { jp: '新しいメンバーが作業手順を理解していません。最善の対応は？', en: 'Show the approved procedure, then check understanding by watching them do it.' }, work: { jp: 'まず私がやります。よく見てください。次に一緒にやりましょう。', en: 'I will do it first. Watch closely. Then let’s do it together.' } }],
      questions: byTopic('Safety leadership', 'Training others', 'Team coordination') },
  ]),
}
