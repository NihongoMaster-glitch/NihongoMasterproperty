import { jobModule } from './shared.ts'

export const ssw1LinenSupply = jobModule(1, 'linen-supply', {
  summary: 'A new field for SSW 1',
  exam: [['A new field', 'Linen supply opened for SSW 1 residence applications on 1 June 2026. There is no SSW 2 in this field yet. You need the linen supply skills test and a Japanese test.'], ['The work', 'Receive used linen from hotels and hospitals, sort, wash, dry, finish, inspect, bundle and ship it.'], ['Check often', 'Test dates and rules for new fields change quickly. Ask staff or read the health ministry’s linen supply page before you book.']],
  examQuestions: [
    ['Know your exam', 'リネンサプライの{仕事|しごと}の{順番|じゅんばん}はどれですか。', 'What is the order of work in linen supply?', [['{仕分|しわ}け →{洗濯|せんたく} →{乾燥|かんそう} →{仕上|しあ}げ →{出荷|しゅっか}', 'Sort, wash, dry, finish, ship'], ['{出荷|しゅっか} →{洗濯|せんたく} →{仕分|しわ}け →{乾燥|かんそう}', 'Ship, wash, sort, dry'], ['{乾燥|かんそう} →{仕分|しわ}け →{出荷|しゅっか} →{洗濯|せんたく}', 'Dry, sort, ship, wash'], ['{仕上|しあ}げ →{出荷|しゅっか} →{洗濯|せんたく} →{乾燥|かんそう}', 'Finish, ship, wash, dry']], 'Used linen is sorted first, and clean linen goes out last.'],
  ],
  words: `
洗濯 / せんたく / washing
乾燥 / かんそう / drying
仕分け / しわけ / sorting
仕上げ / しあげ / finishing
検品 / けんぴん / inspecting goods
結束 / けっそく / bundling
出荷 / しゅっか / shipping
敷布 / しきふ / bed sheet
枕カバー / まくらかばー / pillowcase
寝具 / しんぐ / bedding
破れ / やぶれ / tear
しみ / しみ / stain
感染 / かんせん / infection
清潔 / せいけつ / clean, hygienic
枚数 / まいすう / number of sheets`,
  wordsBridge: ['「{検品|けんぴん}」とは{何|なに}をすることですか。', 'Checking goods for stains, tears and the right number.', 'シーツが10{枚|まい}{足|た}りません。', 'We are ten sheets short.'],
  knowledge: {
    texts: [['Clean and dirty never meet', 'Used linen and clean linen have separate areas, carts and routes. Wash your hands and change gloves or aprons when you move from the dirty side to the clean side.'], ['Hospital linen', 'Linen that may carry infection comes in marked bags. Do not open them by hand unless your workplace tells you to. It is disinfected as the rules require, for example with hot water at 80°C for 10 minutes or more.'], ['Finishing', 'Big flat items go through a roll ironer. Wrinkles, damp spots, stains and tears are found here and at inspection.']],
    bridge: ['{使|つか}った{布|ぬの}と{清潔|せいけつ}な{布|ぬの}はどう{置|お}きますか。', 'Always apart: separate places and separate carts.', 'これは{再|さい}{洗|あら}いに{回|まわ}してください。', 'Please send this to be washed again.'],
    questions: [
      ['Hygiene', '{使|つか}ったリネンと{洗|あら}ったリネンの{置|お}き{方|かた}で{正|ただ}しいものは？', 'Which is right for used and washed linen?', [['{場所|ばしょ}と{台車|だいしゃ}を{分|わ}ける', 'Separate places and carts'], ['{同|おな}じ{台車|だいしゃ}にのせる', 'Put them on the same cart'], ['{床|ゆか}に{重|かさ}ねる', 'Pile them on the floor'], ['{袋|ふくろ}に{一緒|いっしょ}に{入|い}れる', 'Put them in one bag']], 'Germs move from used linen to clean linen.'],
      ['Hygiene', '{感染|かんせん}の{表示|ひょうじ}がある{袋|ふくろ}が{来|き}ました。どうしますか。', 'A bag marked as infectious arrives. What do you do?', [['{決|き}められた{手順|てじゅん}で、{分|わ}けて{扱|あつか}う', 'Handle it separately by the set procedure'], ['すぐ{手|て}で{開|あ}ける', 'Open it by hand at once'], ['ふつうの{物|もの}とまぜる', 'Mix it with normal items'], ['{外|そと}に{捨|す}てる', 'Throw it away outside']], 'The mark tells you to protect yourself and others.'],
      ['Hygiene', '{熱水|ねっすい}で{消毒|しょうどく}するときの{条件|じょうけん}はどれですか。', 'Which condition disinfects with hot water?', [['80℃で10{分|ぷん}{以上|いじょう}', '80°C for 10 minutes or more'], ['30℃で10{分|ぷん}', '30°C for 10 minutes'], ['40℃で1{分|ぷん}', '40°C for 1 minute'], ['20℃で1{時間|じかん}', '20°C for 1 hour']], 'Both the heat and the time matter.'],
      ['Washing and finishing', '{洗濯|せんたく}の{前|まえ}に{仕分|しわ}けをする{理由|りゆう}は？', 'Why is linen sorted before washing?', [['{種類|しゅるい}や{汚|よご}れに{合|あ}う{洗|あら}い{方|かた}をするため', 'To wash each type and stain the right way'], ['{重|おも}くするため', 'To make it heavier'], ['{枚数|まいすう}を{減|へ}らすため', 'To reduce the number'], ['{色|いろ}をつけるため', 'To add color']], 'Towels, sheets and very dirty items need different programmes.'],
      ['Washing and finishing', '{洗濯|せんたく}{機|き}に{入|い}れすぎると、どうなりますか。', 'What happens if you overload a washer?', [['{汚|よご}れが{落|お}ちにくくなる', 'Dirt comes out less well'], ['よりきれいになる', 'It gets cleaner'], ['{水|みず}がいらなくなる', 'It needs no water'], ['{早|はや}く{乾|かわ}く', 'It dries faster']], 'Linen must be able to move in the water. Follow the set load.'],
      ['Washing and finishing', '{仕上|しあ}げたシーツがまだぬれています。どうしますか。', 'A finished sheet is still damp. What do you do?', [['もう{一|いち}{度|ど}{乾|かわ}かしてから{出|だ}す', 'Dry it again before it goes out'], ['そのまま{重|かさ}ねる', 'Stack it as it is'], ['{日付|ひづけ}を{変|か}える', 'Change the date'], ['{下|した}にかくす', 'Hide it at the bottom']], 'Damp linen smells and grows mould.'],
      ['Inspection', '{検品|けんぴん}で{破|やぶ}れを{見|み}つけました。どうしますか。', 'You find a tear at inspection. What do you do?', [['{分|わ}けて、{決|き}められた{場所|ばしょ}に{置|お}く', 'Separate it and put it in the set place'], ['きれいな{面|めん}を{上|うえ}にして{出|だ}す', 'Ship it with the good side up'], ['そのまま{出荷|しゅっか}する', 'Ship it'], ['{家|いえ}に{持|も}って{帰|かえ}る', 'Take it home']], 'It is mended or taken out of use.'],
    ],
  },
  practice: {
    texts: [['Machines that pull and burn', 'Roll ironers and folding machines can pull in a hand. Know where the emergency stop is before you start. Never reach in while the machine is moving.']],
    questions: [
      ['Machine safety', '{機械|きかい}にシーツがつまりました。はじめに{何|なに}をしますか。', 'A sheet is jammed in the machine. What do you do first?', [['{機械|きかい}を{止|と}める', 'Stop the machine'], ['{手|て}で{引|ひ}っ{張|ぱ}る', 'Pull it by hand'], ['{速|はや}くする', 'Speed it up'], ['{足|あし}で{押|お}す', 'Push it with your foot']], 'Stop, then follow the clearing procedure or call the person in charge.'],
      ['Machine safety', 'ポケットの{中|なか}から{何|なに}か{出|で}てくることがあります。どう{確認|かくにん}しますか。', 'Things are sometimes left in used linen. How do you check?', [['{手袋|てぶくろ}をして、{注意|ちゅうい}して{見|み}る', 'Wear gloves and look carefully'], ['{素手|すで}を{奥|おく}まで{入|い}れる', 'Push a bare hand deep inside'], ['{確認|かくにん}しない', 'Do not check'], ['かんで{確|たし}かめる', 'Bite it']], 'There may be needles, glass or pens.'],
      ['Machine safety', '{乾燥|かんそう}{機|き}のほこりを{毎日|まいにち}{取|と}る{理由|りゆう}は？', 'Why is lint removed from dryers every day?', [['{火事|かじ}を{防|ふせ}ぐため', 'To prevent fire'], ['{音|おと}を{大|おお}きくするため', 'To make it louder'], ['{重|おも}さを{増|ふ}やすため', 'To add weight'], ['{色|いろ}を{変|か}えるため', 'To change the color']], 'Dry lint burns easily.'],
      ['Machine safety', '{重|おも}い{台車|だいしゃ}を{動|うご}かします。{安全|あんぜん}な{方法|ほうほう}は？', 'You move a heavy cart. What is safe?', [['{前|まえ}を{見|み}て、{両手|りょうて}でゆっくり{押|お}す', 'Look ahead and push slowly with both hands'], ['{走|はし}って{押|お}す', 'Run and push'], ['{後|うし}ろ{向|む}きに{速|はや}く{引|ひ}く', 'Pull it backwards fast'], ['{荷物|にもつ}を{高|たか}く{積|つ}んで{前|まえ}を{見|み}ない', 'Stack it so high you cannot see']], 'A full cart is hard to stop. Slow down at corners.'],
    ],
  },
  work: {
    texts: [['The right number to the right customer', 'A hotel cannot make beds without its sheets. Count, bundle, label and check the delivery note before shipping.']],
    bridge: ['{出荷|しゅっか}の{前|まえ}に{何|なに}を{確認|かくにん}しますか。', 'The customer, the item and the number.', '{枚数|まいすう}を{確認|かくにん}しました。50{枚|まい}です。', 'I have checked the number. There are 50.'],
    questions: [
      ['Shipping and reporting', '10{枚|まい}で1{束|たば}です。120{枚|まい}は{何|なん}{束|たば}ですか。', 'One bundle is 10 sheets. How many bundles is 120 sheets?', [['12{束|たば}', ''], ['10{束|たば}', ''], ['20{束|たば}', ''], ['120{束|たば}', '']], '120 ÷ 10 = 12.'],
      ['Shipping and reporting', '{伝票|でんぴょう}は30{枚|まい}ですが、28{枚|まい}しかありません。どうしますか。', 'The slip says 30 but there are only 28. What do you do?', [['{出荷|しゅっか}の{前|まえ}に{報告|ほうこく}する', 'Report it before shipping'], ['そのまま{出|だ}す', 'Ship it'], ['{伝票|でんぴょう}を{捨|す}てる', 'Throw away the slip'], ['{別|べつ}の{客|きゃく}の{物|もの}を{入|い}れる', 'Put in another customer’s items']], 'A shortage found early can be fixed.'],
      ['Shipping and reporting', '{洗|あら}っても、しみが{取|と}れません。どうしますか。', 'A stain does not come out in the wash. What do you do?', [['しみ{抜|ぬ}きや{再|さい}{洗|あら}いに{回|まわ}す', 'Send it for stain removal or rewashing'], ['そのまま{出荷|しゅっか}する', 'Ship it'], ['はさみで{切|き}る', 'Cut it out'], ['{白|しろ}くぬる', 'Paint it white']], 'Tell the person in charge if it still stays.'],
    ],
  },
})
