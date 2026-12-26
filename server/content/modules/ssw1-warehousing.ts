import { jobModule } from './shared.ts'

export const ssw1Warehousing = jobModule(1, 'warehousing', {
  summary: 'A new field for SSW 1',
  exam: [['A new field', 'Logistics warehousing is a new SSW 1 field. ClassNK (日本海事協会) gives the test. The questions are in Japanese, with readings after the kanji.'], ['The format', 'The guidelines are dated 26 October 2026. The paper test for groups takes 80 minutes, and companies apply for it. A computer test at test centers was planned to start around December 2026, so check whether bookings are open.'], ['The work', 'Receiving, inspection, storage, picking, packing, sorting and shipping, with safe use of carts, conveyors and forklifts.']],
  examQuestions: [
    ['Know your exam', '{物流|ぶつりゅう}{倉庫|そうこ}の{仕事|しごと}の{順番|じゅんばん}はどれですか。', 'What is the order of warehouse work?', [['{入荷|にゅうか} →{保管|ほかん} → ピッキング →{出荷|しゅっか}', 'Receive, store, pick, ship'], ['{出荷|しゅっか} →{入荷|にゅうか} →{保管|ほかん} → ピッキング', 'Ship, receive, store, pick'], ['ピッキング →{入荷|にゅうか} →{出荷|しゅっか} →{保管|ほかん}', 'Pick, receive, ship, store'], ['{保管|ほかん} →{出荷|しゅっか} →{入荷|にゅうか} → ピッキング', 'Store, ship, receive, pick']], 'Goods come in, are kept, are picked for an order, and go out.'],
  ],
  words: `
倉庫 / そうこ / warehouse
入荷 / にゅうか / receiving goods
出荷 / しゅっか / shipping goods
検品 / けんぴん / inspecting goods
保管 / ほかん / storage
在庫 / ざいこ / stock
棚 / たな / shelf
棚卸し / たなおろし / stocktaking
梱包 / こんぽう / packing
伝票 / でんぴょう / slip, delivery note
台車 / だいしゃ / hand cart
数量 / すうりょう / quantity
荷崩れ / にくずれ / collapse of a load
通路 / つうろ / aisle, passage
送り状 / おくりじょう / shipping label`,
  wordsBridge: ['「{在庫|ざいこ}」の{意味|いみ}はどれですか。', 'Goods that are in the warehouse now.', '{数量|すうりょう}が{伝票|でんぴょう}と{合|あ}いません。', 'The quantity does not match the slip.'],
  knowledge: {
    texts: [['Right item, right number, right place', 'Check the item code, the number and the condition against the slip. Similar boxes cause most mistakes, so read the code, not the picture.'], ['First in, first out', '先入れ先出し: ship older stock first. This matters most for food and medicine with dates.'], ['Marks on boxes', 'この面を上 this side up, 割れ物 fragile, 水ぬれ注意 keep dry, 積み重ね制限 stacking limit. Follow them even when you are in a hurry.']],
    bridge: ['「{割|わ}れ{物|もの}」と{書|か}いた{箱|はこ}はどう{扱|あつか}いますか。', 'Carefully, with nothing heavy on top.', '{棚|たな}の{番号|ばんごう}を{教|おし}えてください。', 'Please tell me the shelf number.'],
    questions: [
      ['Checking goods', '{入荷|にゅうか}のとき、はじめに{何|なに}を{確認|かくにん}しますか。', 'What do you check first when goods arrive?', [['{伝票|でんぴょう}と、{品名|ひんめい}・{数量|すうりょう}・{状態|じょうたい}', 'The slip against the item, quantity and condition'], ['{箱|はこ}の{色|いろ}だけ', 'Only the color of the box'], ['{運転|うんてん}{手|しゅ}の{年齢|ねんれい}', 'The driver’s age'], ['{天気|てんき}', 'The weather']], 'A mistake here moves through the whole warehouse.'],
      ['Checking goods', '{箱|はこ}がぬれて、つぶれています。どうしますか。', 'A box is wet and crushed. What do you do?', [['{分|わ}けて{置|お}き、{写真|しゃしん}をとって{報告|ほうこく}する', 'Set it apart, take a photo and report it'], ['{奥|おく}にかくす', 'Hide it at the back'], ['そのまま{出荷|しゅっか}する', 'Ship it'], ['テープでかくす', 'Cover it with tape']], 'A record shows when the damage happened.'],
      ['Storage', '{先入|さきい}れ{先出|さきだ}しで、{先|さき}に{出|だ}すのはどれですか。', 'With first in, first out, which goes out first?', [['{先|さき}に{入|はい}った{古|ふる}い{物|もの}', 'The older stock that came in first'], ['{今日|きょう}{入|はい}った{新|あたら}しい{物|もの}', 'New stock from today'], ['{大|おお}きい{物|もの}', 'Big items'], ['{近|ちか}い{物|もの}', 'The nearest items']], 'Old stock would otherwise pass its date.'],
      ['Storage', '{重|おも}い{荷物|にもつ}は{棚|たな}のどこに{置|お}きますか。', 'Where on the shelf do heavy goods go?', [['{下|した}の{段|だん}', 'The lower level'], ['{一番|いちばん}{上|うえ}の{段|だん}', 'The top level'], ['{通路|つうろ}の{真|ま}ん{中|なか}', 'The middle of the aisle'], ['{非常|ひじょう}{口|くち}の{前|まえ}', 'In front of the emergency exit']], 'It keeps the shelf stable and is easier to lift.'],
      ['Storage', '{棚卸|たなおろ}しの{目的|もくてき}は{何|なん}ですか。', 'What is stocktaking for?', [['{実際|じっさい}の{数|かず}とデータの{数|かず}が{合|あ}うか{確認|かくにん}する', 'To check that the real number matches the data'], ['{棚|たな}を{捨|す}てる', 'To throw away shelves'], ['{棚|たな}の{色|いろ}をぬる', 'To paint the shelves'], ['{荷物|にもつ}を{全部|ぜんぶ}{出荷|しゅっか}する', 'To ship everything']], 'Find the reason for any difference.'],
      ['Packing', '{箱|はこ}の{中|なか}にすき{間|ま}があります。どうしますか。', 'There is empty space in the box. What do you do?', [['{緩衝|かんしょう}{材|ざい}を{入|い}れて、{動|うご}かないようにする', 'Add cushioning so nothing moves'], ['そのまま{閉|し}める', 'Close it as it is'], ['{水|みず}を{入|い}れる', 'Fill it with water'], ['{箱|はこ}をふる', 'Shake the box']], 'Goods that move will break.'],
      ['Packing', 'パレットに{箱|はこ}を{積|つ}みます。{荷崩|にくず}れを{防|ふせ}ぐ{方法|ほうほう}は？', 'You stack boxes on a pallet. How do you prevent a collapse?', [['{段|だん}ごとに{向|む}きを{変|か}えて{積|つ}み、フィルムで{巻|ま}く', 'Change the direction of each layer and wrap it with film'], ['{高|たか}く{一|いち}{列|れつ}に{積|つ}む', 'Stack one tall column'], ['{端|はし}からはみ{出|だ}して{積|つ}む', 'Let boxes stick out'], ['{重|おも}い{物|もの}を{上|うえ}にする', 'Put heavy ones on top']], 'Interlocked layers hold each other.'],
    ],
  },
  practice: {
    texts: [['People and forklifts', 'Only trained people may drive a forklift. Everyone else keeps to the walking lane, stops at corners, looks and makes eye contact. Never stand under raised forks.']],
    questions: [
      ['Safe warehouse work', 'フォークリフトを{運転|うんてん}できるのはだれですか。', 'Who may drive a forklift?', [['{必要|ひつよう}な{講習|こうしゅう}を{受|う}けた{人|ひと}', 'A person who has completed the required training'], ['だれでも', 'Anyone'], ['{背|せ}が{高|たか}い{人|ひと}', 'Tall people'], ['{車|くるま}が{好|す}きな{人|ひと}', 'People who like cars']], 'For lifts of 1 ton or more this is a skill training course by law.'],
      ['Safe warehouse work', 'フォークリフトが{荷物|にもつ}を{上|あ}げています。{下|した}を{通|とお}りますか。', 'A forklift is lifting a load. Do you walk under it?', [['{通|とお}らない', 'No'], ['{急|いそ}いで{通|とお}る', 'Yes, quickly'], ['かがんで{通|とお}る', 'Yes, bending down'], ['{二人|ふたり}で{通|とお}る', 'Yes, with another person']], 'The load or forks can come down.'],
      ['Safe warehouse work', '{非常|ひじょう}{口|くち}の{前|まえ}に{荷物|にもつ}があります。どうしますか。', 'There are goods in front of the emergency exit. What do you do?', [['すぐ{動|うご}かしてもらう', 'Have them moved at once'], ['もっと{置|お}く', 'Put more there'], ['{夜|よる}まで{待|ま}つ', 'Wait until night'], ['{写真|しゃしん}だけとる', 'Only take a photo']], 'In a fire people must get out at once.'],
      ['Safe warehouse work', 'ベルトコンベヤーに{荷物|にもつ}がはさまりました。どうしますか。', 'A package is caught in a conveyor. What do you do?', [['{非常|ひじょう}{停止|ていし}を{押|お}して、{責任|せきにん}{者|しゃ}を{呼|よ}ぶ', 'Press the emergency stop and call the person in charge'], ['{動|うご}いたまま{手|て}で{取|と}る', 'Pull it out while it moves'], ['{足|あし}でける', 'Kick it'], ['{上|うえ}に{乗|の}る', 'Climb on it']], 'Moving belts pull in hands, sleeves and hair.'],
    ],
  },
  work: {
    texts: [['Good handover', 'Say what is done, what is left and what is strange. For example: 「A棚は終わりました。B棚の2箱が足りません。」']],
    bridge: ['{作業|さぎょう}が{終|お}わらないまま{交代|こうたい}します。{何|なに}を{伝|つた}えますか。', 'What is finished, what is left and any problem.', 'あと10{箱|はこ}{残|のこ}っています。', 'There are 10 boxes left.'],
    questions: [
      ['Counting and reporting', '1{箱|はこ}に24{個|こ}{入|はい}っています。5{箱|はこ}で{何個|なんこ}ですか。', 'One box holds 24 items. How many in 5 boxes?', [['120{個|こ}', ''], ['100{個|こ}', ''], ['29{個|こ}', ''], ['240{個|こ}', '']], '24 × 5 = 120.'],
      ['Counting and reporting', '{違|ちが}う{商品|しょうひん}を{出荷|しゅっか}してしまいました。どうしますか。', 'You have shipped the wrong product. What do you do?', [['{気|き}づいたらすぐ{報告|ほうこく}する', 'Report it as soon as you notice'], ['お{客|きゃく}さまの{連絡|れんらく}を{待|ま}つ', 'Wait for the customer to call'], ['だまっている', 'Stay silent'], ['{伝票|でんぴょう}を{書|か}き{直|なお}してかくす', 'Rewrite the slip to hide it']], 'A fast report may stop the truck in time.'],
      ['Counting and reporting', '{冷凍|れいとう}の{荷物|にもつ}が{届|とど}きました。どうしますか。', 'Frozen goods arrive. What do you do?', [['すぐ{冷凍|れいとう}{庫|こ}に{入|い}れる', 'Put them in the freezer at once'], ['{休憩|きゅうけい}の{後|あと}で{入|い}れる', 'Do it after your break'], ['{日|ひ}なたに{置|お}く', 'Leave them in the sun'], ['{箱|はこ}を{全部|ぜんぶ}{開|あ}ける', 'Open every box']], 'Check the temperature too, and record it.'],
    ],
  },
})
