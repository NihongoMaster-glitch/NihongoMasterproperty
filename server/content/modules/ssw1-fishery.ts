import { jobModule } from './shared.ts'

export const ssw1Fishery = jobModule(1, 'fishery', {
  summary: 'Fishing boats and fish farms',
  mock: 'School practice format. The published pass mark is 65% of the total for fishery and 74% for aquaculture. Check the question count and time with the provider.',
  exam: [['Two divisions', 'Fishery (漁業) and aquaculture (養殖業). Each has its own test with written and practical parts. Choose the one that matches your job.'], ['Pass marks', 'The published pass mark is 65% of the total for fishery and 74% for aquaculture. Check the current notice, because these can change.'], ['Japanese', 'You also need JFT-Basic, or JLPT N4 or higher.']],
  examQuestions: [
    ['Know your exam', '{漁業|ぎょぎょう}{分野|ぶんや}の{二|ふた}つの{業務|ぎょうむ}{区分|くぶん}はどれですか。', 'What are the two divisions in this field?', [['{漁業|ぎょぎょう}と{養殖業|ようしょくぎょう}', 'Fishery and aquaculture'], ['{農業|のうぎょう}と{林業|りんぎょう}', 'Farming and forestry'], ['{調理|ちょうり}と{接客|せっきゃく}', 'Cooking and service'], ['{造船|ぞうせん}と{溶接|ようせつ}', 'Shipbuilding and welding']], 'Fishery catches wild fish. Aquaculture raises them.'],
  ],
  words: `
漁船 / ぎょせん / fishing boat
網 / あみ / net
釣り / つり / line fishing
養殖 / ようしょく / aquaculture
餌 / えさ / bait, feed
稚魚 / ちぎょ / young fish
貝 / かい / shellfish
海藻 / かいそう / seaweed
水揚げ / みずあげ / landing the catch
選別 / せんべつ / sorting
救命胴衣 / きゅうめいどうい / life jacket
錨 / いかり / anchor
赤潮 / あかしお / red tide
漁獲量 / ぎょかくりょう / amount of fish caught
鮮度 / せんど / freshness`,
  wordsBridge: ['「{水揚|みずあ}げ」とはどんな{作業|さぎょう}ですか。', 'Bringing the catch from the boat to land.', '{網|あみ}を{上|あ}げます。{離|はな}れてください。', 'We are pulling in the net. Stand clear.'],
  knowledge: {
    texts: [['Ways to fish', 'Trawl (底びき網) pulls a net along the sea floor. Purse seine (まき網) surrounds a school of fish. Gill nets (刺し網) catch fish as they swim into it. Set nets (定置網) stay in one place. Longline (はえ縄) uses many hooks on one line.'], ['Fish farming', 'Watch the water temperature, oxygen and feed every day. Too many fish or too much feed lowers the oxygen and dirties the water. Remove dead fish at once to stop disease.'], ['Keep it fresh', 'Cool the fish quickly with ice, keep it out of the sun, handle it gently and work fast. Clean the deck, boxes and hands.']],
    bridge: ['{魚|さかな}の{鮮度|せんど}を{保|たも}つ{方法|ほうほう}はどれですか。', 'Cool it quickly with ice and handle it gently.', '{水温|すいおん}を{記録|きろく}してください。', 'Please record the water temperature.'],
    questions: [
      ['Fishing methods', '{魚|さかな}の{群|む}れを{大|おお}きい{網|あみ}で{囲|かこ}んでとる{漁法|ぎょほう}は？', 'Which method surrounds a school of fish with a large net?', [['まき{網|あみ}', 'Purse seine'], ['はえ{縄|なわ}', 'Longline'], ['{一本釣|いっぽんづ}り', 'Pole-and-line'], ['{刺|さ}し{網|あみ}', 'Gill net']], 'It is used for sardine, mackerel and tuna.'],
      ['Fishing methods', '{同|おな}じ{場所|ばしょ}に{網|あみ}を{置|お}いて、{魚|さかな}が{入|はい}るのを{待|ま}つ{漁法|ぎょほう}は？', 'Which method leaves a net in one place and waits for fish to enter?', [['{定置|ていち}{網|あみ}', 'Set net'], ['{底|そこ}びき{網|あみ}', 'Trawl'], ['まき{網|あみ}', 'Purse seine'], ['{一本釣|いっぽんづ}り', 'Pole-and-line']], '定置 means fixed in place.'],
      ['Fishing methods', '{小|ちい}さすぎる{魚|さかな}を{海|うみ}に{返|かえ}す{理由|りゆう}は？', 'Why are fish that are too small returned to the sea?', [['{魚|さかな}を{減|へ}らさないため', 'To keep enough fish in the sea'], ['{重|おも}いため', 'Because they are heavy'], ['{色|いろ}が{悪|わる}いため', 'Because the color is bad'], ['{名前|なまえ}が{分|わ}からないため', 'Because the name is unknown']], 'Size limits, closed seasons and catch limits protect fish stocks.'],
      ['Fish farming', '{餌|えさ}をやりすぎると、どうなりますか。', 'What happens if you give too much feed?', [['{残|のこ}った{餌|えさ}で{水|みず}が{汚|よご}れる', 'Leftover feed dirties the water'], ['{水|みず}がきれいになる', 'The water gets cleaner'], ['{魚|さかな}が{減|へ}らない', 'No fish ever die'], ['{酸素|さんそ}が{増|ふ}える', 'Oxygen increases']], 'It also costs money and can cause disease.'],
      ['Fish farming', '{魚|さかな}が{水面|すいめん}で{口|くち}をぱくぱくしています。{考|かんが}えられる{原因|げんいん}は？', 'Fish are gasping at the surface. What is a likely cause?', [['{水|みず}の{中|なか}の{酸素|さんそ}が{足|た}りない', 'Not enough oxygen in the water'], ['{餌|えさ}が{多|おお}くてうれしい', 'They are happy with the feed'], ['{眠|ねむ}い', 'They are sleepy'], ['{水|みず}が{深|ふか}すぎる', 'The water is too deep']], 'Stop feeding, add oxygen and report it at once.'],
      ['Fish farming', '{死|し}んだ{魚|さかな}を{見|み}つけました。どうしますか。', 'You find dead fish. What do you do?', [['すぐ{取|と}り{出|だ}して、{数|すう}を{記録|きろく}し{報告|ほうこく}する', 'Remove them, record the number and report it'], ['そのままにする', 'Leave them'], ['{餌|えさ}にする', 'Use them as feed'], ['{隣|となり}の{海|うみ}に{捨|す}てる', 'Throw them into the sea nearby']], 'Dead fish spread disease.'],
      ['Freshness', 'とった{魚|さかな}を、はじめにどうしますか。', 'What do you do first with fish you have caught?', [['{氷|こおり}などで{早|はや}く{冷|ひ}やす', 'Cool them quickly with ice'], ['{日|ひ}なたに{置|お}く', 'Leave them in the sun'], ['{真水|まみず}に{一日|いちにち}つける', 'Soak them in fresh water all day'], ['{踏|ふ}んで{平|たい}らにする', 'Flatten them by stepping on them']], 'The price depends on freshness.'],
    ],
  },
  practice: {
    texts: [['Life at sea', 'Always wear a life jacket on deck. Never stand inside a loop of rope or between a rope and the winch. Tell someone where you are, and never work alone on deck at night.']],
    questions: [
      ['Safety at sea', '{甲板|かんぱん}で{作業|さぎょう}するとき、{必|かなら}ず{着|き}る{物|もの}は？', 'What must you always wear when you work on deck?', [['{救命胴衣|きゅうめいどうい}', 'Life jacket'], ['{浴衣|ゆかた}', 'Yukata'], ['{革靴|かわぐつ}', 'Leather shoes'], ['{重|おも}いコート', 'A heavy coat']], 'Most people who fall in without one do not survive.'],
      ['Safety at sea', '{人|ひと}が{海|うみ}に{落|お}ちました。はじめに{何|なに}をしますか。', 'A person falls into the sea. What do you do first?', [['{大声|おおごえ}で{知|し}らせ、{浮|う}き{輪|わ}を{投|な}げ、{目|め}を{離|はな}さない', 'Shout, throw a life ring and keep your eyes on them'], ['すぐ{自分|じぶん}も{飛|と}び{込|こ}む', 'Jump in yourself'], ['{漁|りょう}を{続|つづ}ける', 'Continue fishing'], ['{港|みなと}に{帰|かえ}ってから{言|い}う', 'Tell someone after returning to port']], 'A person is lost from sight in seconds.'],
      ['Safety at sea', '{甲板|かんぱん}のロープが{輪|わ}になっています。どうしますか。', 'A rope on the deck lies in a loop. What do you do?', [['{輪|わ}の{中|なか}に{足|あし}を{入|い}れない', 'Do not put your foot inside the loop'], ['{中|なか}に{立|た}つ', 'Stand inside it'], ['{足|あし}に{巻|ま}く', 'Wrap it around your leg'], ['{走|はし}って{飛|と}びこえる', 'Run and jump over it']], 'When the rope runs out it can pull you into the sea.'],
      ['Safety at sea', '{網|あみ}を{巻|ま}く{機械|きかい}に{手袋|てぶくろ}がはさまりそうです。どうしますか。', 'A glove is about to be caught in the net hauler. What do you do?', [['すぐ{機械|きかい}を{止|と}めてもらう', 'Have the machine stopped at once'], ['{引|ひ}っ{張|ぱ}り{続|つづ}ける', 'Keep pulling'], ['もう{片方|かたほう}の{手|て}で{押|お}す', 'Push with the other hand'], ['だまっている', 'Stay silent']], 'Know where the stop switch is before you start.'],
    ],
  },
  work: {
    texts: [['Weather and work times', 'The sea decides the working hours. Work may begin at 2 a.m. or stop because of wind. Rest well, tell the captain if you feel ill, and never drink before work.']],
    bridge: ['{波|なみ}が{高|たか}くなりました。だれが{作業|さぎょう}をやめると{決|き}めますか。', 'The captain. Follow at once.', '{今日|きょう}は{風|かぜ}が{強|つよ}いので、{出港|しゅっこう}しません。', 'The wind is strong today, so we will not leave port.'],
    questions: [
      ['On the boat', '{船長|せんちょう}の{指示|しじ}が、{風|かぜ}で{聞|き}こえませんでした。どうしますか。', 'The wind was loud and you did not hear the captain’s order. What do you do?', [['もう{一|いち}{度|ど}{聞|き}いて、くり{返|かえ}して{確認|かくにん}する', 'Ask again and repeat it'], ['{分|わ}かったふりをする', 'Pretend you understood'], ['{好|す}きな{作業|さぎょう}をする', 'Do whatever you like'], ['{寝|ね}る', 'Sleep']], 'Repeating an order is normal on a boat.'],
      ['On the boat', '{大|おお}きさで{魚|さかな}を{分|わ}ける{作業|さぎょう}は、どれですか。', 'Which word means dividing fish by size?', [['{選別|せんべつ}', 'Sorting'], ['{出港|しゅっこう}', 'Leaving port'], ['{給油|きゅうゆ}', 'Refuelling'], ['{点灯|てんとう}', 'Turning on a light']], 'Buyers pay by size and quality.'],
      ['On the boat', '{使|つか}えなくなった{網|あみ}は、どうしますか。', 'What do you do with a net that can no longer be used?', [['{陸|りく}に{持|も}ち{帰|かえ}って、{決|き}められた{方法|ほうほう}で{捨|す}てる', 'Bring it to land and dispose of it by the rules'], ['{海|うみ}に{捨|す}てる', 'Throw it into the sea'], ['{海|うみ}で{燃|も}やす', 'Burn it at sea'], ['{砂|すな}にうめる', 'Bury it in the sand']], 'Lost nets keep killing fish for years.'],
    ],
  },
})
