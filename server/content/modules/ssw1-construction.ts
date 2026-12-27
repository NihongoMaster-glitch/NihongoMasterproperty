import { jobModule } from './shared.ts'

export const ssw1Construction = jobModule(1, 'construction', {
  summary: 'Three divisions and the test',
  mock: 'School practice format. The official pass mark is 65% in each part. Check the question count and time with JAC.',
  exam: [['Choose your division', 'Construction has three divisions: civil engineering (土木), building (建築) and lifelines and equipment (ライフライン・設備). Take the test for the work you will do.'], ['The format', 'Two parts, knowledge (学科) and practical (実技), both on a computer. The published pass mark is 65% in each part. JAC, the construction skills organization, gives the current question count and time.'], ['This module', 'It covers safety, tools, drawings and basic work that all three divisions share. Read the JAC textbook for your own division as well.']],
  examQuestions: [
    ['Know your exam', '{建設|けんせつ}の{三|みっ}つの{業務|ぎょうむ}{区分|くぶん}はどれですか。', 'What are the three divisions in construction?', [['{土木|どぼく}・{建築|けんちく}・ライフライン・{設備|せつび}', 'Civil engineering, building, lifelines and equipment'], ['{農業|のうぎょう}・{漁業|ぎょぎょう}・{林業|りんぎょう}', 'Farming, fishing, forestry'], ['{接客|せっきゃく}・{調理|ちょうり}・{清掃|せいそう}', 'Service, cooking, cleaning'], ['{介護|かいご}・{宿泊|しゅくはく}・{航空|こうくう}', 'Care, hotels, aviation']], 'Your job must match the division you passed.'],
  ],
  words: `
足場 / あしば / scaffold
安全帯 / あんぜんたい / safety harness (older name)
墜落 / ついらく / fall from height
保護帽 / ほごぼう / safety helmet
型枠 / かたわく / formwork
鉄筋 / てっきん / reinforcing bar
生コン / なまこん / ready-mixed concrete
掘削 / くっさく / digging, excavation
配管 / はいかん / piping
図面 / ずめん / drawing
水平 / すいへい / level, horizontal
垂直 / すいちょく / vertical
朝礼 / ちょうれい / morning meeting
玉掛け / たまかけ / slinging a load for a crane
資材 / しざい / building materials`,
  wordsBridge: ['「{足場|あしば}」はどれですか。', 'A temporary structure that workers stand on.', '{今日|きょう}の{作業|さぎょう}を{確認|かくにん}します。', 'Let’s check today’s work.'],
  knowledge: {
    texts: [['Work at height', 'Falls are the most serious danger on a site. At 2 m or higher there must be a work floor, or you must use a fall-arrest harness (墜落制止用器具), with the hook fixed above your waist to something strong.'], ['Concrete work', 'Rebar carries pulling force and concrete carries pushing force. Concrete is placed in the formwork, compacted with a vibrator to remove air, then kept damp and protected while it hardens (養生).'], ['Reading a drawing', 'Lengths on Japanese building drawings are in millimetres unless another unit is written. On a scale of 1/100, 10 mm on paper is 1,000 mm (1 m) on site.']],
    bridge: ['{高|たか}さ2メートル{以上|いじょう}の{作業|さぎょう}で{必要|ひつよう}なものは？', 'A work floor, or a fall-arrest harness when a floor is not possible.', 'フックをかけましたか。', 'Have you attached your hook?'],
    questions: [
      ['Safety on site', '{高|たか}さ{何|なん}メートル{以上|いじょう}の{作業|さぎょう}で、{墜落|ついらく}を{防|ふせ}ぐ{対策|たいさく}が{必要|ひつよう}ですか。', 'From what height must you have protection against falls?', [['2メートル', '2 m'], ['5メートル', '5 m'], ['10メートル', '10 m'], ['20メートル', '20 m']], 'The rule for work at height starts at 2 m. People also die from lower falls.'],
      ['Safety on site', '{保護帽|ほごぼう}の{正|ただ}しいかぶり{方|かた}はどれですか。', 'What is the right way to wear a helmet?', [['まっすぐかぶり、あごひもをしっかりしめる', 'Straight, with the chin strap tight'], ['{後|うし}ろに{傾|かたむ}けてかぶる', 'Tilted back'], ['あごひもをしめない', 'Without fastening the strap'], ['タオルの{上|うえ}に{置|お}くだけ', 'Just resting on a towel']], 'A loose helmet comes off in a fall.'],
      ['Concrete and structure', '{鉄筋|てっきん}コンクリートの{鉄筋|てっきん}の{役割|やくわり}は{何|なん}ですか。', 'What does the rebar do in reinforced concrete?', [['{引|ひ}っ{張|ぱ}る{力|ちから}に{強|つよ}くする', 'Makes it strong against pulling'], ['{色|いろ}をつける', 'Adds color'], ['{軽|かる}くする', 'Makes it lighter'], ['{水|みず}を{通|とお}す', 'Lets water through']], 'Concrete is strong when pushed but weak when pulled.'],
      ['Concrete and structure', 'コンクリートを{流|なが}したあと、「{養生|ようじょう}」をする{理由|りゆう}は？', 'Why is concrete cured after it is placed?', [['{乾燥|かんそう}や{寒|さむ}さから{守|まも}り、しっかり{固|かた}めるため', 'To protect it from drying and cold so it hardens well'], ['{早|はや}く{運|はこ}ぶため', 'To carry it quickly'], ['{色|いろ}を{変|か}えるため', 'To change its color'], ['{型枠|かたわく}をよごすため', 'To dirty the formwork']], 'Concrete hardens by reacting with water, so it must not dry out too soon.'],
      ['Drawings and tools', '{縮尺|しゅくしゃく}1/100の{図面|ずめん}で10mmは、{実際|じっさい}に{何|なん}メートルですか。', 'On a 1/100 drawing, how long is 10 mm in reality?', [['1m', ''], ['10m', ''], ['0.1m', ''], ['100m', '']], '10 mm × 100 = 1,000 mm = 1 m.'],
      ['Drawings and tools', '{水平|すいへい}かどうかを{調|しら}べる{道具|どうぐ}はどれですか。', 'Which tool checks whether something is level?', [['{水準|すいじゅん}{器|き}', 'Spirit level'], ['ハンマー', 'Hammer'], ['スコップ', 'Shovel'], ['のこぎり', 'Saw']], 'The bubble in the middle shows that it is level.'],
      ['Drawings and tools', '{給水|きゅうすい}{管|かん}の{工事|こうじ}のあと、{水|みず}もれを{調|しら}べるために{何|なに}をしますか。', 'After water pipe work, what do you do to check for leaks?', [['{水圧|すいあつ}{試験|しけん}', 'A water pressure test'], ['{塗装|とそう}', 'Painting'], ['{掘削|くっさく}', 'Digging'], ['{朝礼|ちょうれい}', 'A morning meeting']], 'Test before the wall or ground is closed.'],
    ],
  },
  practice: {
    texts: [['Before you start', 'Check your clothes, helmet, shoes and harness. Check the tools. At the morning meeting, say today’s dangers and what you will do about them. This is KY activity (危険予知活動).'], ['Machines', 'Never enter the turning area of an excavator. Never stand under a hanging load. Some work, such as slinging loads for a crane, needs a licence or special training.']],
    questions: [
      ['Right action on site', 'クレーンでつった{荷物|にもつ}の{下|した}を{通|とお}ってもいいですか。', 'May you walk under a load hanging from a crane?', [['{絶対|ぜったい}に{通|とお}ってはいけない', 'No, never'], ['{急|いそ}げば{通|とお}っていい', 'Yes, if you hurry'], ['{一人|ひとり}なら{通|とお}っていい', 'Yes, if alone'], ['{軽|かる}い{荷物|にもつ}なら{通|とお}っていい', 'Yes, if it is light']], 'The load can fall or swing at any time.'],
      ['Right action on site', '{足場|あしば}の{手|て}すりが{外|はず}れています。どうしますか。', 'A scaffold handrail is missing. What do you do?', [['{使|つか}わないで、すぐ{責任|せきにん}{者|しゃ}に{知|し}らせる', 'Do not use it, and tell the person in charge at once'], ['{気|き}をつけて{使|つか}う', 'Use it carefully'], ['ひもを{結|むす}んで{使|つか}う', 'Tie a string and use it'], ['{何|なに}も{言|い}わずに{帰|かえ}る', 'Go home without a word']], 'Only a trained person may repair a scaffold.'],
      ['Right action on site', '{深|ふか}い{穴|あな}を{掘|ほ}っています。{土|つち}の{壁|かべ}にひびが{入|はい}りました。どうしますか。', 'You are digging a deep hole and the soil wall cracks. What do you do?', [['すぐに{穴|あな}から{出|で}て、{知|し}らせる', 'Get out at once and report it'], ['{急|いそ}いで{掘|ほ}り{終|お}わる', 'Finish digging quickly'], ['ひびに{水|みず}をかける', 'Pour water on the crack'], ['{壁|かべ}に{寄|よ}りかかる', 'Lean on the wall']], 'A crack can come just before the wall collapses.'],
      ['Right action on site', '{玉掛|たまか}けの{資格|しかく}がありません。{先輩|せんぱい}に「やって」と{言|い}われました。どうしますか。', 'You have no slinging licence, but a senior worker tells you to do it. What do you do?', [['「{資格|しかく}がないのでできません」と{言|い}う', 'Say “I am not qualified, so I cannot”'], ['だまってやる', 'Do it silently'], ['{見|み}よう{見|み}まねでやる', 'Copy others and try'], ['{後|あと}で{資格|しかく}を{取|と}ればいいと{思|おも}う', 'Think you can get the licence later']], 'Work that needs a licence is illegal and dangerous without it.'],
    ],
  },
  work: {
    texts: [['Signals and voices', 'Sites are noisy. Use hand signals, repeat instructions, and shout 「危ない！」 at once when there is danger. Nobody is angry about a warning.']],
    bridge: ['{朝礼|ちょうれい}で{何|なに}を{確認|かくにん}しますか。', 'The day’s work, dangers and people’s roles.', '{危|あぶ}ない！{止|と}まってください。', 'Watch out! Please stop.'],
    questions: [
      ['Working together', '{作業|さぎょう}が{終|お}わりました。{帰|かえ}る{前|まえ}に{何|なに}をしますか。', 'The work is finished. What do you do before you go home?', [['{片付|かたづ}けて、{終|お}わったことを{報告|ほうこく}する', 'Tidy up and report that you have finished'], ['{道具|どうぐ}をそのまま{置|お}く', 'Leave the tools'], ['だまって{帰|かえ}る', 'Leave silently'], ['{材料|ざいりょう}を{通路|つうろ}に{置|お}く', 'Leave materials in the passage']], 'A tidy site prevents trips and lost tools.'],
      ['Working together', '{夏|なつ}の{現場|げんば}で{頭|あたま}が{痛|いた}くて、{気分|きぶん}が{悪|わる}いです。どうしますか。', 'On a summer site you have a headache and feel ill. What do you do?', [['すぐ{伝|つた}えて、{涼|すず}しい{場所|ばしょ}で{水分|すいぶん}と{塩分|えんぶん}をとる', 'Tell someone at once, go somewhere cool, take water and salt'], ['がまんして{続|つづ}ける', 'Put up with it'], ['{一人|ひとり}で{車|くるま}で{帰|かえ}る', 'Drive home alone'], ['お{酒|さけ}を{飲|の}む', 'Drink alcohol']], 'These are signs of heatstroke. It can get worse in minutes.'],
      ['Working together', '「{墨出|すみだ}し」とは{何|なん}ですか。', 'What is 墨出し?', [['{工事|こうじ}の{基準|きじゅん}になる{線|せん}を{引|ひ}くこと', 'Marking the reference lines for the work'], ['ペンキで{壁|かべ}をぬること', 'Painting a wall'], ['ごみを{捨|す}てること', 'Throwing away rubbish'], ['お{茶|ちゃ}を{出|だ}すこと', 'Serving tea']], 'Every later step follows these lines, so do not erase them.'],
    ],
  },
})
