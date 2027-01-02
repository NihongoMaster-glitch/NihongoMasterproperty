// Kanji rows: char / meaning / on / kun / strokes / word=reading=meaning;...
type List = [id: string, title: string, rows: string]

export const N1_KANJI: List[] = [
  ['government', 'Government and politics', `
統 / govern, unite / トウ / す（べる） / 12 / 統一=とういつ=unification
閣 / cabinet / カク / － / 14 / 内閣=ないかく=cabinet
派 / group, faction / ハ / － / 9 / 派閥=はばつ=faction
策 / plan, policy / サク / － / 12 / 政策=せいさく=policy
憲 / constitution / ケン / － / 16 / 憲法=けんぽう=constitution
条 / article, clause / ジョウ / － / 7 / 条件=じょうけん=condition
票 / vote, slip / ヒョウ / － / 11 / 投票=とうひょう=voting
盟 / alliance / メイ / － / 13 / 同盟=どうめい=alliance
郡 / county / グン / － / 10 / 郡部=ぐんぶ=rural districts
司 / administer / シ / － / 5 / 司会=しかい=hosting an event
僚 / colleague, official / リョウ / － / 14 / 官僚=かんりょう=bureaucrat
邦 / country / ホウ / － / 7 / 連邦=れんぽう=federation`],
  ['law-1', 'Law and courts 1', `
裁 / judge, cut / サイ / － / 12 / 裁判=さいばん=trial
証 / proof / ショウ / － / 12 / 証拠=しょうこ=evidence
拠 / basis / キョ、コ / － / 8 / 根拠=こんきょ=grounds, basis
訴 / sue, appeal / ソ / うった（える） / 12 / 訴える=うったえる=to sue, to appeal
訟 / lawsuit / ショウ / － / 11 / 訴訟=そしょう=lawsuit
刑 / punishment / ケイ / － / 6 / 刑罰=けいばつ=criminal punishment
罰 / penalty / バツ / ばっ（する） / 14 / 罰する=ばっする=to punish
弁 / speech / ベン / － / 5 / 弁護=べんご=defense in court
護 / protect / ゴ / － / 20 / 保護=ほご=protection
審 / judge, examine / シン / － / 15 / 審査=しんさ=examination, screening
廷 / court / テイ / － / 7 / 法廷=ほうてい=courtroom
是 / right / ゼ / － / 9 / 是非=ぜひ=by all means, right or wrong`],
  ['law-2', 'Law and courts 2', `
棄 / abandon / キ / － / 13 / 廃棄=はいき=disposal
却 / reject / キャク / － / 7 / 却下=きゃっか=rejection of a request
執 / carry out / シツ、シュウ / と（る） / 11 / 執行=しっこう=carrying out, enforcement
監 / supervise / カン / － / 15 / 監督=かんとく=supervisor, director
獄 / prison / ゴク / － / 14 / 地獄=じごく=hell
囚 / prisoner / シュウ / － / 5 / 囚人=しゅうじん=prisoner
犠 / sacrifice / ギ / － / 17 / 犠牲=ぎせい=sacrifice, victim
牲 / sacrifice / セイ / － / 9 / 犠牲者=ぎせいしゃ=victim
偽 / false / ギ / いつわ（る）、にせ / 11 / 偽物=にせもの=fake
詐 / deceive / サ / － / 12 / 詐欺=さぎ=fraud
欺 / deceive / ギ / あざむ（く） / 12 / 欺く=あざむく=to deceive
賠 / compensate / バイ / － / 15 / 賠償=ばいしょう=compensation`],
  ['crime', 'Crime and police', `
逮 / seize / タイ / － / 11 / 逮捕=たいほ=arrest
奪 / take by force / ダツ / うば（う） / 14 / 奪う=うばう=to take by force
脅 / threaten / キョウ / おど（す）、おびや（かす） / 10 / 脅す=おどす=to threaten
殴 / hit / オウ / なぐ（る） / 8 / 殴る=なぐる=to hit, to punch
賊 / robber / ゾク / － / 13 / 海賊=かいぞく=pirate
拘 / hold, detain / コウ / － / 8 / 拘束=こうそく=holding someone, restraint
偵 / spy / テイ / － / 11 / 探偵=たんてい=private detective
虐 / cruel / ギャク / － / 9 / 虐待=ぎゃくたい=abuse
誘 / invite, lure / ユウ / さそ（う） / 14 / 誘拐=ゆうかい=kidnapping
拐 / kidnap / カイ / － / 8 / 誘拐犯=ゆうかいはん=kidnapper
潜 / hide, dive / セン / ひそ（む）、もぐ（る） / 15 / 潜む=ひそむ=to lie hidden`],
  ['war', 'War and conflict', `
闘 / fight / トウ / － / 18 / 戦闘=せんとう=battle
撃 / attack / ゲキ / う（つ） / 15 / 攻撃=こうげき=attack
攻 / attack / コウ / せ（める） / 7 / 攻める=せめる=to attack
敵 / enemy / テキ / － / 15 / 敵=てき=enemy
隊 / team, troop / タイ / － / 12 / 部隊=ぶたい=military unit
射 / shoot / シャ / い（る） / 10 / 注射=ちゅうしゃ=injection
砲 / cannon / ホウ / － / 10 / 大砲=たいほう=cannon
弾 / bullet, play / ダン / ひ（く）、たま / 12 / 弾=たま=bullet
銃 / gun / ジュウ / － / 14 / 銃=じゅう=gun
艦 / warship / カン / － / 21 / 軍艦=ぐんかん=warship
侵 / invade / シン / おか（す） / 9 / 侵入=しんにゅう=breaking in, invasion
征 / conquer / セイ / － / 8 / 征服=せいふく=conquest
撤 / withdraw / テツ / － / 15 / 撤退=てったい=withdrawal`],
  ['old-weapons', 'Old times and weapons', `
矢 / arrow / シ / や / 5 / 矢印=やじるし=arrow mark
刀 / sword / トウ / かたな / 2 / 刀=かたな=sword
弓 / bow / キュウ / ゆみ / 3 / 弓=ゆみ=bow
剣 / sword / ケン / － / 10 / 真剣=しんけん=serious
盾 / shield / ジュン / たて / 9 / 矛盾=むじゅん=contradiction
矛 / spear / ム / ほこ / 5 / 矛先=ほこさき=target of an attack
士 / samurai, expert / シ / － / 3 / 弁護士=べんごし=lawyer
陣 / camp, position / ジン / － / 10 / 陣地=じんち=position, camp
塁 / base / ルイ / － / 12 / 一塁=いちるい=first base
帥 / commander / スイ / － / 9 / 元帥=げんすい=field marshal
騎 / ride / キ / － / 18 / 騎士=きし=knight
忠 / loyal / チュウ / － / 8 / 忠告=ちゅうこく=advice, warning`],
  ['economy-1', 'Economy 1', `
価 / price, value / カ / － / 8 / 価値=かち=value
株 / stock, stump / シュ / かぶ / 10 / 株式会社=かぶしきがいしゃ=stock company
益 / benefit / エキ / － / 10 / 利益=りえき=profit
銭 / coin / セン / － / 14 / 金銭=きんせん=money
賃 / rent, wages / チン / － / 13 / 賃金=ちんぎん=wages
納 / pay, supply / ノウ / おさ（める） / 10 / 納税=のうぜい=paying tax
債 / debt / サイ / － / 13 / 負債=ふさい=debt
賄 / bribe, supply / ワイ / まかな（う） / 13 / 賄う=まかなう=to cover the cost
購 / buy / コウ / － / 17 / 購入=こうにゅう=purchase
需 / demand / ジュ / － / 14 / 需要=じゅよう=demand
充 / fill / ジュウ / あ（てる） / 6 / 充実=じゅうじつ=fullness, being rich in content
貢 / contribute / コウ、ク / みつ（ぐ） / 10 / 貢献=こうけん=contribution
献 / offer / ケン、コン / － / 13 / 献立=こんだて=menu`],
  ['economy-2', 'Economy 2', `
稼 / earn / カ / かせ（ぐ） / 15 / 稼働=かどう=operation of a machine
融 / melt, finance / ユウ / － / 16 / 金融=きんゆう=finance
租 / tax / ソ / － / 10 / 租税=そぜい=taxes
控 / hold back / コウ / ひか（える） / 11 / 控除=こうじょ=deduction
償 / make up for / ショウ / つぐな（う） / 17 / 弁償=べんしょう=paying for damage
剰 / surplus / ジョウ / － / 11 / 過剰=かじょう=excess
契 / pledge / ケイ / － / 9 / 契約書=けいやくしょ=written contract
託 / entrust / タク / － / 10 / 委託=いたく=entrusting work to others
請 / request / セイ / う（ける） / 15 / 請求=せいきゅう=billing, demand
廉 / cheap, honest / レン / － / 13 / 廉価=れんか=low price
企 / plan / キ / くわだ（てる） / 6 / 企業=きぎょう=company
枠 / frame, limit / － / わく / 8 / 枠=わく=frame, limit
据 / set in place / キョ / す（える） / 11 / 据え置く=すえおく=to leave as it is`],
  ['work-1', 'Work and training', `
就 / take up a job / シュウ / つ（く） / 12 / 就任=しゅうにん=taking office
修 / master, repair / シュウ / おさ（める） / 10 / 研修=けんしゅう=training
授 / give, teach / ジュ / さず（ける） / 11 / 教授=きょうじゅ=professor
級 / rank, class / キュウ / － / 9 / 上級=じょうきゅう=advanced level
班 / squad / ハン / － / 10 / 班長=はんちょう=team leader
励 / encourage / レイ / はげ（む） / 7 / 奨励=しょうれい=encouragement
奨 / encourage / ショウ / － / 13 / 推奨=すいしょう=recommendation
慎 / careful / シン / つつし（む） / 13 / 慎む=つつしむ=to be careful, to refrain
怠 / lazy / タイ / おこた（る）、なま（ける） / 9 / 怠る=おこたる=to neglect
勘 / intuition / カン / － / 11 / 勘違い=かんちがい=misunderstanding
督 / supervise / トク / － / 13 / 督促=とくそく=reminder to pay
促 / urge / ソク / うなが（す） / 9 / 促進=そくしん=promotion of an activity
酬 / reward / シュウ / － / 13 / 報酬=ほうしゅう=pay, reward
俸 / salary / ホウ / － / 10 / 年俸=ねんぽう=yearly salary`],
  ['work-2', 'Office and documents', `
欄 / column / ラン / － / 20 / 空欄=くうらん=blank space
覧 / look at / ラン / － / 17 / 閲覧=えつらん=viewing documents
閲 / inspect / エツ / － / 15 / 検閲=けんえつ=censorship
帳 / notebook / チョウ / － / 11 / 手帳=てちょう=pocket diary
簿 / register / ボ / － / 19 / 名簿=めいぼ=list of names
項 / item / コウ / － / 12 / 項目=こうもく=item
載 / publish, load / サイ / の（せる） / 13 / 掲載=けいさい=publishing in a paper
掲 / put up / ケイ / かか（げる） / 11 / 掲示板=けいじばん=notice board
添 / attach / テン / そ（える） / 11 / 添える=そえる=to attach
提 / present, carry / テイ / さ（げる） / 12 / 提出=ていしゅつ=handing in
該 / said, relevant / ガイ / － / 13 / 該当=がいとう=falling under, matching
致 / do (humble) / チ / いた（す） / 10 / 一致=いっち=agreement, match
旨 / purport / シ / むね / 6 / 趣旨=しゅし=aim, main point`],
  ['factory-1', 'Factory and materials', `
製 / make / セイ / － / 14 / 製造業=せいぞうぎょう=manufacturing industry
鋼 / steel / コウ / － / 16 / 鋼鉄=こうてつ=steel
鋳 / cast metal / チュウ / － / 15 / 鋳物=いもの=casting
錬 / refine / レン / － / 16 / 精錬=せいれん=refining metal
鍛 / forge, train / タン / きた（える） / 17 / 鍛える=きたえる=to train, to strengthen
錠 / lock, tablet / ジョウ / － / 16 / 錠剤=じょうざい=tablet
鎖 / chain / サ / くさり / 18 / 鎖=くさり=chain
栓 / plug, stopper / セン / － / 10 / 栓=せん=plug, stopper
釣 / fish with a hook / チョウ / つ（る） / 11 / 釣り=つり=fishing
鈴 / bell / リン / すず / 13 / 鈴=すず=bell
鉛 / lead / エン / なまり / 13 / 鉛=なまり=lead
磁 / magnet / ジ / － / 14 / 磁石=じしゃく=magnet`],
  ['factory-2', 'Machines and technique', `
操 / operate / ソウ / あやつ（る） / 16 / 操作=そうさ=operation of a machine
検 / inspect / ケン / － / 12 / 検査=けんさ=inspection
器 / container, tool / キ / － / 15 / 器具=きぐ=tool, apparatus
徴 / sign, collect / チョウ / － / 14 / 特徴=とくちょう=feature
繊 / fine, fiber / セン / － / 17 / 繊維=せんい=fiber
維 / fiber, keep / イ / － / 14 / 維持=いじ=maintenance
析 / analyze / セキ / － / 8 / 分析=ぶんせき=analysis
搭 / board, load / トウ / － / 12 / 搭載=とうさい=being equipped with
軸 / axis / ジク / － / 12 / 軸=じく=axis, shaft
縮 / shrink / シュク / ちぢ（む） / 17 / 短縮=たんしゅく=shortening
縦 / vertical / ジュウ / たて / 16 / 縦=たて=length, vertical
斜 / slanting / シャ / なな（め） / 11 / 斜め=ななめ=diagonal`],
  ['construction', 'Construction', `
基 / base / キ / もと / 11 / 基盤=きばん=foundation
盤 / board, plate / バン / － / 15 / 地盤=じばん=ground, base
礎 / foundation stone / ソ / いしずえ / 18 / 礎=いしずえ=foundation stone
杉 / cedar / － / すぎ / 7 / 杉=すぎ=Japanese cedar
壁 / wall / ヘキ / かべ / 16 / 壁紙=かべがみ=wallpaper
塀 / fence, wall / ヘイ / － / 12 / 塀=へい=fence, wall
扉 / door / ヒ / とびら / 12 / 扉=とびら=door
窯 / kiln / ヨウ / かま / 15 / 窯=かま=kiln
棟 / building, ridge / トウ / むね / 12 / 病棟=びょうとう=hospital ward
舗 / shop, pave / ホ / － / 15 / 舗装=ほそう=paving
架 / hang across / カ / か（ける） / 9 / 架ける=かける=to build a bridge
排 / push out / ハイ / － / 11 / 排水=はいすい=drainage
溝 / ditch / コウ / みぞ / 13 / 溝=みぞ=ditch, gap`],
  ['buildings', 'Halls and houses', `
宮 / palace, shrine / キュウ / みや / 10 / 宮殿=きゅうでん=palace
舎 / building / シャ / － / 8 / 校舎=こうしゃ=school building
倉 / storehouse / ソウ / くら / 10 / 倉=くら=storehouse
邸 / mansion / テイ / － / 8 / 邸宅=ていたく=mansion
楼 / tower / ロウ / － / 13 / 楼閣=ろうかく=tall building, palace
廊 / corridor / ロウ / － / 12 / 画廊=がろう=art gallery
荘 / villa, solemn / ソウ / － / 9 / 別荘=べっそう=holiday house
寮 / dormitory / リョウ / － / 15 / 寮=りょう=dormitory
亭 / inn, restaurant / テイ / － / 9 / 料亭=りょうてい=Japanese restaurant
房 / room, bunch / ボウ / ふさ / 8 / 冷房=れいぼう=air conditioning
棚 / shelf / － / たな / 12 / 本棚=ほんだな=bookshelf
炉 / furnace / ロ / － / 8 / 暖炉=だんろ=fireplace
壇 / platform / ダン / － / 16 / 花壇=かだん=flower bed`],
  ['health-1', 'Body parts', `
眼 / eye / ガン / まなこ / 11 / 眼科=がんか=eye clinic
舌 / tongue / ゼツ / した / 6 / 舌=した=tongue
唇 / lip / シン / くちびる / 10 / 唇=くちびる=lip
瞳 / pupil of the eye / ドウ / ひとみ / 17 / 瞳=ひとみ=pupil of the eye
眉 / eyebrow / ビ、ミ / まゆ / 9 / 眉=まゆ=eyebrow
肺 / lung / ハイ / － / 9 / 肺=はい=lung
腸 / intestine / チョウ / － / 13 / 腸=ちょう=intestine
肝 / liver / カン / － / 7 / 肝臓=かんぞう=liver
胆 / courage, gall / タン / － / 9 / 大胆=だいたん=bold
筋 / muscle, line / キン / すじ / 12 / 筋=すじ=line, tendon
胴 / torso / ドウ / － / 10 / 胴=どう=torso
脚 / leg / キャク / あし / 11 / 脚本=きゃくほん=script`],
  ['health-2', 'Body and shape', `
胞 / cell / ホウ / － / 9 / 細胞=さいぼう=cell
髄 / marrow / ズイ / － / 19 / 骨髄=こつずい=bone marrow
肢 / limb / シ / － / 8 / 選択肢=せんたくし=choices
姿 / figure, form / シ / すがた / 9 / 姿=すがた=figure, appearance
裸 / naked / ラ / はだか / 13 / 裸=はだか=naked
肪 / fat / ボウ / － / 8 / 脂肪分=しぼうぶん=fat content
顕 / clear, appear / ケン / － / 18 / 顕微鏡=けんびきょう=microscope
微 / tiny / ビ / － / 13 / 微笑=びしょう=smile
脈 / pulse, vein / ミャク / － / 10 / 脈=みゃく=pulse
胎 / womb / タイ / － / 9 / 胎児=たいじ=unborn baby
尿 / urine / ニョウ / － / 7 / 尿=にょう=urine
肥 / fertile, fat / ヒ / こ（える） / 8 / 肥料=ひりょう=fertilizer
繕 / mend / ゼン / つくろ（う） / 18 / 修繕=しゅうぜん=repair`],
  ['illness-1', 'Illness 1', `
症 / symptom / ショウ / － / 10 / 症状=しょうじょう=symptom
疾 / illness, swift / シツ / － / 10 / 疾患=しっかん=disease
疫 / epidemic / エキ / － / 9 / 免疫=めんえき=immunity
癖 / habit / ヘキ / くせ / 18 / 癖=くせ=habit
痴 / foolish / チ / － / 13 / 愚痴=ぐち=complaint, grumbling
癒 / heal / ユ / い（やす） / 18 / 癒やす=いやす=to heal, to comfort
菌 / germ / キン / － / 11 / 細菌=さいきん=bacteria
炎 / flame, inflammation / エン / － / 8 / 炎症=えんしょう=inflammation
傷 / wound / ショウ / きず / 13 / 傷=きず=wound
衰 / decline / スイ / おとろ（える） / 10 / 衰える=おとろえる=to grow weak
診 / examine a patient / シン / み（る） / 12 / 診断=しんだん=diagnosis
剤 / medicine / ザイ / － / 10 / 洗剤=せんざい=detergent
酔 / get drunk / スイ / よ（う） / 11 / 酔う=よう=to get drunk`],
  ['illness-2', 'Illness 2', `
看 / watch over / カン / － / 9 / 看護=かんご=nursing
健 / healthy / ケン / すこ（やか） / 11 / 健康=けんこう=health
康 / peaceful, healthy / コウ / － / 11 / 健康診断=けんこうしんだん=health check
障 / obstacle / ショウ / さわ（る） / 14 / 障害=しょうがい=obstacle, disability
盲 / blind / モウ / － / 8 / 盲導犬=もうどうけん=guide dog
聴 / listen / チョウ / き（く） / 17 / 聴力=ちょうりょく=hearing
嘱 / entrust / ショク / － / 15 / 嘱託=しょくたく=part-time contract work
妊 / pregnant / ニン / － / 7 / 妊娠=にんしん=pregnancy
娠 / pregnant / シン / － / 10 / 妊娠中=にんしんちゅう=during pregnancy
酵 / ferment / コウ / － / 14 / 酵素=こうそ=enzyme
素 / element, plain / ソ、ス / － / 10 / 素材=そざい=material
酸 / acid, sour / サン / － / 14 / 酸素=さんそ=oxygen`],
  ['emergency', 'Emergency and rescue', `
救 / save / キュウ / すく（う） / 11 / 救急=きゅうきゅう=emergency medical care
災 / disaster / サイ / － / 7 / 災害=さいがい=disaster
援 / help / エン / － / 12 / 応援=おうえん=support, cheering
避 / avoid / ヒ / さ（ける） / 16 / 避難=ひなん=evacuation
緊 / tense / キン / － / 15 / 緊急=きんきゅう=emergency
迫 / press / ハク / せま（る） / 8 / 迫る=せまる=to approach, to press
既 / already / キ / すで（に） / 10 / 既に=すでに=already
壊 / break / カイ / こわ（す） / 16 / 破壊=はかい=destruction
崩 / collapse / ホウ / くず（す） / 11 / 崩壊=ほうかい=collapse
噴 / spout / フン / ふ（く） / 15 / 噴火=ふんか=volcanic eruption
沢 / marsh, plenty / タク / さわ / 7 / 沢山=たくさん=a lot
洪 / flood / コウ / － / 9 / 洪水=こうずい=flood
堤 / bank / テイ / つつみ / 12 / 堤防=ていぼう=river bank, levee`],
  ['weather', 'Weather and light', `
暑 / hot / ショ / あつ（い） / 12 / 猛暑=もうしょ=fierce heat
猛 / fierce / モウ / － / 11 / 猛烈=もうれつ=fierce, violent
暖 / warm / ダン / あたた（かい） / 13 / 温暖=おんだん=warm, mild
霧 / fog / ム / きり / 19 / 霧=きり=fog
露 / dew, reveal / ロ / つゆ / 21 / 暴露=ばくろ=exposure of a secret
霜 / frost / ソウ / しも / 17 / 霜=しも=frost
虹 / rainbow / － / にじ / 9 / 虹=にじ=rainbow
雷 / thunder / ライ / かみなり / 13 / 雷雨=らいう=thunderstorm
嵐 / storm / － / あらし / 12 / 嵐=あらし=storm
暁 / dawn / ギョウ / あかつき / 12 / 暁=あかつき=dawn
宵 / early evening / ショウ / よい / 10 / 宵=よい=early evening
陰 / shade / イン / かげ / 11 / 日陰=ひかげ=shade`],
  ['seasons', 'Calendar and time', `
昭 / bright / ショウ / － / 9 / 昭和=しょうわ=Showa era
暦 / calendar / レキ / こよみ / 14 / 暦=こよみ=calendar
旬 / ten-day period / ジュン、シュン / － / 6 / 上旬=じょうじゅん=first ten days of a month
紀 / era, record / キ / － / 9 / 世紀=せいき=century
往 / go / オウ / － / 8 / 往復=おうふく=round trip
瞬 / moment / シュン / またた（く） / 18 / 瞬間=しゅんかん=moment
暫 / for a while / ザン / － / 15 / 暫定=ざんてい=temporary
恒 / constant / コウ / － / 9 / 恒例=こうれい=usual custom
頻 / frequent / ヒン / － / 17 / 頻繁=ひんぱん=frequent
繁 / flourish / ハン / － / 16 / 繁盛=はんじょう=doing good business
徐 / slowly / ジョ / － / 10 / 徐行=じょこう=driving slowly
還 / return / カン / － / 16 / 返還=へんかん=giving back`],
  ['land', 'Land and roads', `
街 / town / ガイ / まち / 12 / 街角=まちかど=street corner
径 / path / ケイ / － / 8 / 直径=ちょっけい=diameter
郷 / home town / キョウ、ゴウ / － / 11 / 故郷=こきょう=home town
故 / past, reason / コ / ゆえ / 9 / 故人=こじん=the deceased
峠 / mountain pass / － / とうげ / 9 / 峠=とうげ=mountain pass
丘 / hill / キュウ / おか / 5 / 丘=おか=hill
陵 / hill, tomb / リョウ / － / 11 / 丘陵=きゅうりょう=hills
峡 / gorge / キョウ / － / 9 / 海峡=かいきょう=strait
峰 / peak / ホウ / みね / 10 / 峰=みね=mountain peak
岳 / high mountain / ガク / － / 8 / 山岳=さんがく=mountains
崎 / cape / － / さき / 11 / 長崎=ながさき=Nagasaki
岬 / cape / － / みさき / 8 / 岬=みさき=cape`],
  ['water-1', 'Sea and water 1', `
潮 / tide / チョウ / しお / 15 / 潮=しお=tide
沖 / open sea / チュウ / おき / 7 / 沖=おき=open sea
浜 / beach / ヒン / はま / 10 / 浜辺=はまべ=beach
浦 / bay / － / うら / 10 / 津々浦々=つつうらうら=all over the country
津 / harbor / シン / つ / 9 / 津波=つなみ=tsunami
瀬 / shallows / － / せ / 19 / 瀬戸際=せとぎわ=critical moment
滝 / waterfall / － / たき / 13 / 滝=たき=waterfall
沼 / swamp / ショウ / ぬま / 8 / 沼=ぬま=swamp
渓 / valley stream / ケイ / － / 11 / 渓谷=けいこく=valley, gorge
渦 / whirlpool / カ / うず / 12 / 渦=うず=whirlpool
洞 / cave / ドウ / － / 9 / 洞窟=どうくつ=cave
穴 / hole / ケツ / あな / 5 / 穴=あな=hole`],
  ['water-2', 'Sea and water 2', `
源 / source / ゲン / みなもと / 13 / 起源=きげん=origin
沿 / along / エン / そ（う） / 8 / 沿線=えんせん=along a railway line
漂 / drift / ヒョウ / ただよ（う） / 14 / 漂う=ただよう=to drift
漏 / leak / ロウ / も（れる） / 14 / 漏れる=もれる=to leak
浸 / soak / シン / ひた（す） / 10 / 浸水=しんすい=flooding of a house
浄 / clean / ジョウ / － / 9 / 浄化=じょうか=purification
滑 / slide / カツ / すべ（る） / 13 / 滑る=すべる=to slip
渋 / bitter, hesitate / ジュウ / しぶ（い） / 11 / 渋滞=じゅうたい=traffic jam
滞 / stay, be delayed / タイ / とどこお（る） / 13 / 滞在=たいざい=stay
澄 / clear / チョウ / す（む） / 15 / 澄む=すむ=to become clear
濁 / muddy / ダク / にご（る） / 16 / 濁る=にごる=to become muddy
潤 / moisten / ジュン / うるお（う） / 15 / 潤う=うるおう=to be moistened
潟 / lagoon / － / かた / 15 / 干潟=ひがた=tidal flat`],
  ['water-3', 'Ships and harbors', `
帆 / sail / ハン / ほ / 6 / 帆=ほ=sail
舶 / large ship / ハク / － / 11 / 船舶=せんぱく=ships
艇 / boat / テイ / － / 13 / 競艇=きょうてい=motorboat racing
没 / sink, die / ボツ / － / 7 / 沈没=ちんぼつ=sinking of a ship
渇 / thirst / カツ / かわ（く） / 11 / 渇く=かわく=to be thirsty
岐 / fork / キ / － / 7 / 岐路=きろ=crossroads
賓 / guest / ヒン / － / 15 / 来賓=らいひん=guest of honor
桟 / pier / サン / － / 10 / 桟橋=さんばし=pier
礁 / reef / ショウ / － / 17 / 暗礁=あんしょう=hidden reef
滅 / be destroyed / メツ / ほろ（びる） / 13 / 絶滅=ぜつめつ=extinction`],
  ['animals-1', 'Animals 1', `
羊 / sheep / ヨウ / ひつじ / 6 / 羊=ひつじ=sheep
豚 / pig / トン / ぶた / 11 / 豚肉=ぶたにく=pork
熊 / bear / － / くま / 14 / 熊=くま=bear
鹿 / deer / － / しか / 11 / 鹿=しか=deer
猿 / monkey / エン / さる / 13 / 猿=さる=monkey
虎 / tiger / コ / とら / 8 / 虎=とら=tiger
竜 / dragon / リュウ / たつ / 10 / 恐竜=きょうりゅう=dinosaur
蛇 / snake / ジャ、ダ / へび / 11 / 蛇=へび=snake
亀 / turtle / キ / かめ / 11 / 亀=かめ=turtle
鯨 / whale / ゲイ / くじら / 19 / 鯨=くじら=whale
鶴 / crane / － / つる / 21 / 鶴=つる=crane
鶏 / chicken / ケイ / とり / 19 / 鶏肉=とりにく=chicken meat
駒 / horse, game piece / ク / こま / 15 / 駒=こま=game piece`],
  ['animals-2', 'Animals 2', `
蛍 / firefly / ケイ / ほたる / 11 / 蛍光灯=けいこうとう=fluorescent light
蚊 / mosquito / － / か / 10 / 蚊=か=mosquito
蚕 / silkworm / サン / かいこ / 10 / 蚕=かいこ=silkworm
獣 / beast / ジュウ / けもの / 16 / 獣医=じゅうい=veterinarian
雌 / female animal / シ / めす / 14 / 雌=めす=female animal
雄 / male animal, hero / ユウ / おす / 12 / 英雄=えいゆう=hero
飼 / keep an animal / シ / か（う） / 13 / 飼う=かう=to keep a pet
牧 / pasture / ボク / まき / 8 / 牧場=ぼくじょう=ranch
餓 / starve / ガ / － / 15 / 餓死=がし=dying of hunger
飢 / hunger / キ / う（える） / 10 / 飢える=うえる=to starve
狩 / hunt / シュ / か（る） / 9 / 狩り=かり=hunting
猟 / hunting / リョウ / － / 11 / 猟師=りょうし=hunter
縄 / rope / ジョウ / なわ / 15 / 縄=なわ=rope`],
  ['plants-1', 'Trees and flowers', `
桜 / cherry tree / オウ / さくら / 10 / 桜=さくら=cherry blossom
梅 / plum tree / バイ / うめ / 10 / 梅=うめ=plum
桃 / peach / トウ / もも / 10 / 桃=もも=peach
梨 / pear / － / なし / 11 / 梨=なし=pear
菊 / chrysanthemum / キク / － / 11 / 菊=きく=chrysanthemum
柳 / willow / リュウ / やなぎ / 9 / 柳=やなぎ=willow
桑 / mulberry / ソウ / くわ / 10 / 桑=くわ=mulberry
藤 / wisteria / トウ / ふじ / 18 / 藤=ふじ=wisteria
芽 / bud, sprout / ガ / め / 8 / 芽=め=bud, sprout
茎 / stem / ケイ / くき / 8 / 茎=くき=stem
穂 / ear of grain / スイ / ほ / 15 / 稲穂=いなほ=ear of rice
樹 / tree / ジュ / － / 16 / 樹木=じゅもく=trees`],
  ['plants-2', 'Growing plants', `
芝 / lawn / － / しば / 6 / 芝生=しばふ=lawn
苗 / seedling / ビョウ / なえ / 8 / 苗=なえ=seedling
栽 / plant / サイ / － / 10 / 栽培=さいばい=growing of plants
培 / cultivate / バイ / つちか（う） / 11 / 培う=つちかう=to cultivate, to foster
穫 / harvest / カク / － / 18 / 収穫=しゅうかく=harvest
稲 / rice plant / トウ / いね / 14 / 稲=いね=rice plant
麻 / hemp, numb / マ / － / 11 / 麻酔=ますい=anesthesia
漆 / lacquer / シツ / うるし / 14 / 漆=うるし=lacquer
藻 / water plant / ソウ / － / 19 / 海藻=かいそう=seaweed
畝 / ridge in a field / － / うね / 10 / 畝=うね=ridge in a field
耗 / wear out / モウ / － / 10 / 消耗=しょうもう=using up, wear
刈 / cut, mow / － / か（る） / 4 / 刈る=かる=to mow, to reap
茂 / grow thick / モ / しげ（る） / 8 / 茂る=しげる=to grow thick
殖 / increase / ショク / ふ（える） / 12 / 繁殖=はんしょく=breeding`],
  ['food-1', 'Food and taste', `
糖 / sugar / トウ / － / 16 / 砂糖=さとう=sugar
酢 / vinegar / サク / す / 12 / 酢=す=vinegar
糧 / food supplies / リョウ / かて / 18 / 食糧=しょくりょう=food supplies
芋 / potato / － / いも / 6 / 芋=いも=potato
豆 / bean / トウ / まめ / 7 / 豆=まめ=bean
腐 / rot / フ / くさ（る） / 14 / 豆腐=とうふ=tofu
汁 / juice, soup / ジュウ / しる / 5 / 汁=しる=soup, juice
粘 / sticky / ネン / ねば（る） / 11 / 粘る=ねばる=to be sticky, to persevere
漬 / pickle / － / つ（ける） / 14 / 漬物=つけもの=pickles
酪 / dairy / ラク / － / 13 / 酪農=らくのう=dairy farming
醸 / brew / ジョウ / － / 20 / 醸造=じょうぞう=brewing
飽 / be tired of / ホウ / あ（きる） / 13 / 飽きる=あきる=to get tired of`],
  ['food-2', 'Cooking and drinking', `
炊 / cook rice / スイ / た（く） / 8 / 炊く=たく=to cook rice
煮 / boil, simmer / シャ / に（る） / 12 / 煮る=にる=to simmer
揚 / raise, fry / ヨウ / あ（げる） / 12 / 揚げる=あげる=to deep-fry
滋 / nourishing / ジ / － / 12 / 滋養=じよう=nourishment
鉢 / bowl, pot / ハチ / － / 13 / 植木鉢=うえきばち=flower pot
酌 / pour, consider / シャク / く（む） / 10 / 晩酌=ばんしゃく=evening drink at home
酷 / cruel / コク / － / 14 / 残酷=ざんこく=cruel
撮 / take a picture / サツ / と（る） / 15 / 撮影=さつえい=photo shooting
摂 / take in / セツ / － / 13 / 摂取=せっしゅ=taking in food
享 / enjoy, receive / キョウ / － / 8 / 享受=きょうじゅ=enjoying a benefit
遂 / carry out / スイ / と（げる） / 12 / 遂げる=とげる=to accomplish
釈 / explain, release / シャク / － / 11 / 解釈=かいしゃく=interpretation
催 / hold an event / サイ / もよお（す） / 13 / 開催=かいさい=holding of an event
宴 / banquet / エン / － / 10 / 宴会=えんかい=banquet`],
  ['clothes', 'Clothes and cloth', `
縫 / sew / ホウ / ぬ（う） / 16 / 縫う=ぬう=to sew
織 / weave / ショク / おり / 18 / 織物=おりもの=textile
紡 / spin thread / ボウ / つむ（ぐ） / 10 / 紡績=ぼうせき=spinning of thread
絹 / silk / ケン / きぬ / 13 / 絹=きぬ=silk
錦 / brocade / キン / にしき / 16 / 錦=にしき=brocade
襟 / collar / キン / えり / 18 / 襟=えり=collar
繭 / cocoon / ケン / まゆ / 18 / 繭=まゆ=cocoon
裂 / split / レツ / さ（ける） / 12 / 裂ける=さける=to split
履 / wear on the feet / リ / は（く） / 15 / 履歴=りれき=personal history
褐 / brown / カツ / － / 13 / 褐色=かっしょく=brown
紺 / navy blue / コン / － / 11 / 紺色=こんいろ=navy blue
紫 / purple / シ / むらさき / 12 / 紫=むらさき=purple
藍 / indigo / ラン / あい / 18 / 藍色=あいいろ=indigo blue
染 / dye / セン / そ（める） / 9 / 染める=そめる=to dye
飾 / decorate / ショク / かざ（る） / 13 / 飾る=かざる=to decorate`],
  ['home', 'Things at home', `
傘 / umbrella / サン / かさ / 12 / 傘=かさ=umbrella
扇 / fan / セン / おうぎ / 10 / 扇風機=せんぷうき=electric fan
鏡 / mirror / キョウ / かがみ / 19 / 鏡=かがみ=mirror
鐘 / bell / ショウ / かね / 20 / 鐘=かね=bell
笛 / flute / テキ / ふえ / 11 / 笛=ふえ=flute
琴 / Japanese harp / キン / こと / 12 / 琴=こと=Japanese harp
鼓 / drum / コ / つづみ / 13 / 太鼓=たいこ=drum
弦 / string / ゲン / つる / 8 / 弦=げん=string of an instrument
鎌 / sickle / － / かま / 18 / 鎌=かま=sickle
棋 / Japanese chess / キ / － / 12 / 将棋=しょうぎ=Japanese chess
碁 / game of go / ゴ / － / 13 / 囲碁=いご=game of go
井 / well / セイ、ショウ / い / 4 / 井戸=いど=well
垣 / hedge, fence / － / かき / 9 / 垣根=かきね=hedge, fence`],
  ['buildings-2', 'Rooms and buildings', `
幕 / curtain / マク / － / 13 / 字幕=じまく=subtitles
塾 / private school / ジュク / － / 14 / 塾=じゅく=cram school
堀 / moat / － / ほり / 11 / 堀=ほり=moat
墓 / grave / ボ / はか / 13 / 墓=はか=grave
碑 / stone monument / ヒ / － / 14 / 記念碑=きねんひ=monument
墳 / tomb / フン / － / 15 / 古墳=こふん=old burial mound
宰 / manage / サイ / － / 10 / 主宰=しゅさい=leading a group
廃 / abandon / ハイ / すた（れる） / 12 / 廃止=はいし=abolition
坪 / unit of area / － / つぼ / 8 / 坪=つぼ=unit of land area
尺 / measure / シャク / － / 4 / 尺度=しゃくど=standard, measure
寸 / small measure / スン / － / 3 / 寸法=すんぽう=measurements
宜 / suitable / ギ / よろ（しい） / 8 / 便宜=べんぎ=convenience
藩 / feudal domain / ハン / － / 18 / 藩=はん=feudal domain
屯 / station troops / トン / － / 4 / 駐屯=ちゅうとん=stationing of troops`],
  ['feelings-1', 'Feelings 1', `
怪 / strange / カイ / あや（しい） / 8 / 怪しい=あやしい=suspicious
嫌 / dislike / ケン、ゲン / きら（う） / 13 / 機嫌=きげん=mood
慰 / comfort / イ / なぐさ（める） / 15 / 慰める=なぐさめる=to comfort
悔 / regret / カイ / くや（しい） / 9 / 悔しい=くやしい=vexed, sorry to have lost
恨 / grudge / コン / うら（む） / 9 / 恨む=うらむ=to bear a grudge
惜 / regret, spare / セキ / お（しい） / 11 / 惜しい=おしい=regrettable, so close
愁 / sorrow / シュウ / － / 13 / 哀愁=あいしゅう=sadness
哀 / sorrow / アイ / あわ（れ） / 9 / 哀れ=あわれ=pity
憤 / anger / フン / いきどお（る） / 15 / 憤る=いきどおる=to be angry
慨 / sigh, regret / ガイ / － / 13 / 感慨=かんがい=deep emotion
憾 / regret / カン / － / 16 / 遺憾=いかん=regrettable
悼 / mourn / トウ / － / 11 / 追悼=ついとう=mourning
懐 / bosom, miss / カイ / なつ（かしい） / 16 / 懐かしい=なつかしい=dear, missed`],
  ['feelings-2', 'Feelings 2', `
慕 / yearn for / ボ / した（う） / 14 / 慕う=したう=to look up to with love
憧 / long for / ショウ / あこが（れる） / 15 / 憧れる=あこがれる=to admire, to long for
悦 / joy / エツ / － / 10 / 喜悦=きえつ=joy
愉 / pleasant / ユ / － / 12 / 愉快=ゆかい=pleasant, fun
歓 / joy / カン / － / 15 / 歓迎=かんげい=welcome
嘆 / sigh, lament / タン / なげ（く） / 13 / 嘆く=なげく=to lament
驚 / surprised / キョウ / おどろ（く） / 22 / 驚く=おどろく=to be surprised
惑 / confused / ワク / まど（う） / 12 / 迷惑=めいわく=trouble, nuisance
懸 / suspend, risk / ケン / か（ける） / 20 / 一生懸命=いっしょうけんめい=with all one's might
憩 / rest / ケイ / いこ（い） / 16 / 憩い=いこい=rest, relaxation
慈 / mercy / ジ / いつく（しむ） / 13 / 慈善=じぜん=charity
忍 / endure / ニン / しの（ぶ） / 7 / 忍耐=にんたい=patience
激 / intense / ゲキ / はげ（しい） / 16 / 激しい=はげしい=intense, violent
泣 / cry / キュウ / な（く） / 8 / 泣く=なく=to cry`],
  ['character-1', 'Character 1', `
頑 / stubborn / ガン / － / 13 / 頑張る=がんばる=to do one's best
謙 / modest / ケン / － / 17 / 謙虚=けんきょ=modest
虚 / empty / キョ / － / 11 / 空虚=くうきょ=emptiness
潔 / clean, pure / ケツ / いさぎよ（い） / 15 / 清潔=せいけつ=clean
誠 / sincere / セイ / まこと / 13 / 誠実=せいじつ=sincere
徳 / virtue / トク / － / 14 / 道徳=どうとく=morals
善 / good / ゼン / よ（い） / 12 / 改善=かいぜん=improvement
義 / justice, meaning / ギ / － / 13 / 義務=ぎむ=duty
仁 / kindness / ジン / － / 4 / 仁義=じんぎ=humanity and justice
敏 / quick, alert / ビン / － / 10 / 敏感=びんかん=sensitive
稚 / young / チ / － / 13 / 幼稚=ようち=childish
愚 / foolish / グ / おろ（か） / 13 / 愚か=おろか=foolish
劣 / inferior / レツ / おと（る） / 6 / 劣る=おとる=to be inferior`],
  ['character-2', 'Character 2', `
慢 / lazy, boast / マン / － / 14 / 自慢=じまん=boasting
惰 / lazy / ダ / － / 12 / 惰性=だせい=force of habit
朗 / cheerful / ロウ / ほが（らか） / 10 / 朗らか=ほがらか=cheerful
穏 / calm / オン / おだ（やか） / 16 / 穏やか=おだやか=calm
寛 / generous / カン / － / 13 / 寛大=かんだい=generous
厳 / strict / ゲン / きび（しい） / 17 / 厳しい=きびしい=strict
粛 / quiet, solemn / シュク / － / 11 / 自粛=じしゅく=self-restraint
剛 / strong, hard / ゴウ / － / 10 / 剛健=ごうけん=strong and healthy
倹 / thrifty / ケン / － / 10 / 倹約=けんやく=thrift
拙 / unskillful / セツ / － / 8 / 稚拙=ちせつ=childish, unskilled
敢 / dare, brave / カン / － / 12 / 勇敢=ゆうかん=brave
凡 / ordinary / ボン / － / 3 / 平凡=へいぼん=ordinary
庸 / ordinary / ヨウ / － / 11 / 中庸=ちゅうよう=middle way
俊 / talented / シュン / － / 9 / 俊敏=しゅんびん=quick and sharp`],
  ['praise', 'Praise and beauty', `
華 / splendid, flower / カ / はな / 10 / 華やか=はなやか=gorgeous
豪 / splendid, great / ゴウ / － / 14 / 豪華=ごうか=luxurious
妙 / strange, skillful / ミョウ / － / 7 / 微妙=びみょう=subtle, doubtful
魅 / charm / ミ / － / 15 / 魅力=みりょく=charm
鮮 / fresh, vivid / セン / － / 17 / 新鮮=しんせん=fresh
雅 / elegant / ガ / － / 13 / 優雅=ゆうが=elegant
粋 / pure, stylish / スイ / いき / 10 / 純粋=じゅんすい=pure
秀 / excellent / シュウ / ひい（でる） / 7 / 優秀=ゆうしゅう=excellent
傑 / outstanding / ケツ / － / 13 / 傑作=けっさく=masterpiece
佳 / good, fine / カ / － / 8 / 佳作=かさく=good work
奇 / strange / キ / － / 8 / 奇妙=きみょう=strange
爽 / refreshing / ソウ / さわ（やか） / 11 / 爽やか=さわやか=refreshing
艶 / gloss / エン / つや / 19 / 艶=つや=gloss, shine
貴 / precious / キ / とうと（い） / 12 / 貴重=きちょう=precious
尚 / still, respect / ショウ / － / 8 / 高尚=こうしょう=noble, refined
誉 / honor / ヨ / ほま（れ） / 13 / 名誉=めいよ=honor`],
  ['feelings-3', 'Beautiful, sad and bad', `
麗 / beautiful, graceful / レイ / うるわ（しい） / 19 / 華麗=かれい=splendid, graceful
淑 / gentle and refined / シュク / － / 11 / 淑女=しゅくじょ=lady
憂 / worry / ユウ / うれ（い） / 15 / 憂い=うれい=sorrow, worry
卑 / lowly, mean / ヒ / － / 9 / 卑劣=ひれつ=mean, cowardly
侮 / look down on / ブ / － / 8 / 侮辱=ぶじょく=insult
辱 / disgrace / ジョク / はずかし（める） / 10 / 屈辱=くつじょく=humiliation
妄 / reckless, false / モウ / － / 6 / 妄想=もうそう=wild fancy
邪 / wicked / ジャ / － / 8 / 邪魔=じゃま=hindrance, being in the way
凶 / bad luck, evil / キョウ / － / 4 / 凶悪=きょうあく=brutal, evil
狂 / mad / キョウ / くる（う） / 7 / 狂う=くるう=to go mad, to go wrong
孤 / alone / コ / － / 9 / 孤独=こどく=loneliness
寂 / lonely / ジャク / さび（しい） / 11 / 寂しい=さびしい=lonely
寡 / few, widow / カ / － / 14 / 寡黙=かもく=quiet, of few words`],
  ['speech-1', 'Speaking 1', `
評 / comment, judge / ヒョウ / － / 12 / 評価=ひょうか=evaluation
批 / criticize / ヒ / － / 7 / 批判=ひはん=criticism
討 / attack, discuss / トウ / う（つ） / 10 / 検討=けんとう=consideration
諾 / consent / ダク / － / 15 / 承諾=しょうだく=consent
唱 / chant / ショウ / とな（える） / 11 / 合唱=がっしょう=chorus
喚 / call out / カン / － / 12 / 喚起=かんき=arousing attention
陳 / state, display / チン / － / 11 / 陳列=ちんれつ=display of goods
諮 / consult / シ / はか（る） / 16 / 諮る=はかる=to ask for advice
諭 / admonish / ユ / － / 16 / 教諭=きょうゆ=licensed teacher
誓 / vow / セイ / ちか（う） / 14 / 誓う=ちかう=to vow
謝 / apologize, thank / シャ / あやま（る） / 17 / 感謝=かんしゃ=thanks
詳 / detailed / ショウ / くわ（しい） / 13 / 詳しい=くわしい=detailed
黙 / silent / モク / だま（る） / 15 / 黙る=だまる=to be silent`],
  ['speech-2', 'Speaking 2', `
誇 / be proud / コ / ほこ（る） / 13 / 誇り=ほこり=pride
称 / name, praise / ショウ / － / 10 / 名称=めいしょう=name
謡 / song / ヨウ / うた（う） / 16 / 童謡=どうよう=children's song
唄 / song / － / うた / 10 / 子守唄=こもりうた=lullaby
詠 / recite, compose / エイ / よ（む） / 12 / 詠む=よむ=to compose a poem
吟 / recite, examine / ギン / － / 7 / 吟味=ぎんみ=close examination
謁 / audience with a ruler / エツ / － / 15 / 謁見=えっけん=audience with a ruler
謹 / respectful / キン / つつし（む） / 17 / 謹んで=つつしんで=respectfully
啓 / open, state / ケイ / － / 11 / 拝啓=はいけい=Dear Sir or Madam
宣 / announce / セン / － / 9 / 宣伝=せんでん=advertising
韻 / rhyme / イン / － / 19 / 韻=いん=rhyme
呈 / present / テイ / － / 7 / 贈呈=ぞうてい=presentation of a gift
但 / however / － / ただ（し） / 7 / 但し=ただし=however, but`],
  ['books-1', 'Reading and writing 1', `
詩 / poem / シ / － / 13 / 詩=し=poem
句 / phrase / ク / － / 5 / 文句=もんく=complaint, phrase
俳 / haiku, actor / ハイ / － / 10 / 俳句=はいく=haiku
典 / code, standard work / テン / － / 8 / 辞典=じてん=dictionary
訳 / translate, reason / ヤク / わけ / 11 / 翻訳=ほんやく=translation
翻 / translate, turn over / ホン / ひるがえ（す） / 18 / 翻す=ひるがえす=to change one's mind
序 / order, preface / ジョ / － / 7 / 順序=じゅんじょ=order
叙 / describe / ジョ / － / 9 / 叙述=じょじゅつ=description
稿 / draft / コウ / － / 15 / 原稿=げんこう=manuscript
箇 / counter for places / カ / － / 14 / 箇所=かしょ=place, spot
括 / bundle / カツ / － / 9 / 一括=いっかつ=all together, in one lump
弧 / arc / コ / － / 9 / 括弧=かっこ=brackets
訂 / correct / テイ / － / 9 / 訂正=ていせい=correction
摘 / pick, point out / テキ / つ（む） / 14 / 指摘=してき=pointing out`],
  ['books-2', 'Reading and writing 2', `
墨 / ink / ボク / すみ / 14 / 墨=すみ=ink
彫 / carve / チョウ / ほ（る） / 11 / 彫刻=ちょうこく=sculpture
銘 / inscription / メイ / － / 14 / 銘柄=めいがら=brand
譜 / musical score / フ / － / 19 / 楽譜=がくふ=sheet music
抄 / extract / ショウ / － / 7 / 抄本=しょうほん=extract of a document
謄 / copy / トウ / － / 17 / 謄本=とうほん=certified copy
緯 / latitude / イ / － / 16 / 緯度=いど=latitude
紋 / crest, pattern / モン / － / 10 / 指紋=しもん=fingerprint
索 / search / サク / － / 10 / 検索=けんさく=search
揮 / wield, direct / キ / － / 12 / 発揮=はっき=showing one's ability
描 / draw / ビョウ / えが（く） / 11 / 描く=えがく=to draw, to describe
某 / a certain / ボウ / － / 9 / 某所=ぼうしょ=a certain place
粗 / rough / ソ / あら（い） / 11 / 粗末=そまつ=poor, crude`],
  ['family-1', 'Family and marriage', `
媒 / go-between / バイ / － / 12 / 媒体=ばいたい=medium
姻 / marriage / イン / － / 9 / 婚姻=こんいん=marriage
嫁 / bride / カ / よめ / 13 / 嫁=よめ=bride, daughter-in-law
婿 / son-in-law / セイ / むこ / 12 / 婿=むこ=son-in-law
姫 / princess / － / ひめ / 10 / 姫=ひめ=princess
妃 / wife of a prince / ヒ / － / 6 / 王妃=おうひ=queen
后 / empress / コウ、ゴ / － / 6 / 皇后=こうごう=empress
婆 / old woman / バ / － / 11 / 老婆=ろうば=old woman
翁 / old man / オウ / － / 10 / 老翁=ろうおう=old man
嬢 / young lady / ジョウ / － / 16 / お嬢さん=おじょうさん=young lady, your daughter
郎 / son / ロウ / － / 9 / 新郎=しんろう=bridegroom
嗣 / heir / シ / － / 13 / 嗣子=しし=heir
嫡 / legitimate heir / チャク / － / 14 / 嫡子=ちゃくし=legitimate child`],
  ['family-2', 'Family and childhood', `
伯 / older sibling of a parent / ハク / － / 7 / 伯父=おじ=uncle
叔 / younger sibling of a parent / シュク / － / 8 / 叔母=おば=aunt
誕 / be born / タン / － / 15 / 誕生=たんじょう=birth
系 / system, lineage / ケイ / － / 7 / 体系=たいけい=system
氏 / family name, Mr. / シ / うじ / 4 / 氏名=しめい=full name
己 / self / コ / おのれ / 3 / 自己=じこ=self
我 / I, self / ガ / われ / 7 / 我慢=がまん=patience
僕 / I, servant / ボク / － / 14 / 僕=ぼく=I (used by men)
俗 / common, customs / ゾク / － / 9 / 風俗=ふうぞく=customs
縁 / relation, edge / エン / ふち / 15 / 縁=えん=relation, fate
庶 / common people / ショ / － / 11 / 庶民=しょみん=common people
儒 / Confucian / ジュ / － / 16 / 儒教=じゅきょう=Confucianism
孔 / hole, Confucius / コウ / － / 4 / 気孔=きこう=pore`],
  ['court', 'Kings and nobles', `
皇 / emperor / コウ / － / 9 / 天皇=てんのう=emperor
帝 / emperor / テイ / － / 9 / 帝国=ていこく=empire
朕 / I (used by an emperor) / チン / － / 10 / 朕=ちん=I, used by an emperor
勅 / imperial order / チョク / － / 9 / 勅語=ちょくご=imperial speech
詔 / imperial edict / ショウ / みことのり / 12 / 詔=みことのり=imperial edict
侯 / marquis / コウ / － / 9 / 諸侯=しょこう=feudal lords
爵 / noble rank / シャク / － / 17 / 伯爵=はくしゃく=count, earl
侍 / samurai, attend / ジ / さむらい / 8 / 侍=さむらい=samurai
冠 / crown / カン / かんむり / 9 / 冠=かんむり=crown
賜 / grant / シ / たまわ（る） / 15 / 賜る=たまわる=to receive from a superior
奴 / servant, fellow / ド / － / 5 / 奴隷=どれい=slave
隷 / servant / レイ / － / 16 / 隷属=れいぞく=being under control
奉 / offer, serve / ホウ / － / 8 / 奉仕=ほうし=service
覇 / supremacy / ハ / － / 19 / 制覇=せいは=conquest, winning a title
威 / authority / イ / － / 9 / 権威=けんい=authority`],
  ['religion-1', 'Belief and ceremony 1', `
僧 / monk / ソウ / － / 13 / 僧=そう=monk
禅 / Zen / ゼン / － / 13 / 座禅=ざぜん=Zen sitting
尼 / nun / ニ / あま / 5 / 尼=あま=nun
聖 / holy / セイ / － / 13 / 神聖=しんせい=holy
仙 / hermit / セン / － / 5 / 仙人=せんにん=mountain hermit
鬼 / demon / キ / おに / 10 / 鬼=おに=demon
魔 / evil spirit / マ / － / 21 / 悪魔=あくま=devil
魂 / soul / コン / たましい / 14 / 魂=たましい=soul
霊 / spirit / レイ / － / 15 / 幽霊=ゆうれい=ghost
幽 / faint, deep / ユウ / － / 9 / 幽閉=ゆうへい=confinement
塚 / mound / チョウ / つか / 12 / 貝塚=かいづか=shell mound
棺 / coffin / カン / － / 12 / 棺=かん=coffin
葬 / burial / ソウ / ほうむ（る） / 12 / 葬式=そうしき=funeral
喪 / mourning, loss / ソウ / も / 12 / 喪失=そうしつ=loss`],
  ['religion-2', 'Belief and ceremony 2', `
吉 / good luck / キチ、キツ / － / 6 / 不吉=ふきつ=unlucky
祥 / good omen / ショウ / － / 10 / 発祥=はっしょう=origin
祉 / welfare / シ / － / 8 / 福祉=ふくし=welfare
慶 / celebrate / ケイ / － / 15 / 慶弔=けいちょう=celebrations and condolences
弔 / mourn / チョウ / とむら（う） / 4 / 弔う=とむらう=to mourn
賀 / congratulate / ガ / － / 12 / 祝賀=しゅくが=celebration
儀 / ceremony / ギ / － / 15 / 儀式=ぎしき=ceremony
宗 / religion, sect / シュウ / － / 8 / 宗教=しゅうきょう=religion
奮 / rouse / フン / ふる（う） / 16 / 興奮=こうふん=excitement
斎 / purify, study room / サイ / － / 11 / 書斎=しょさい=study room
忌 / avoid, mourn / キ / い（む） / 7 / 忌まわしい=いまわしい=disgusting, unlucky
禍 / disaster / カ / － / 13 / 災禍=さいか=disaster
崇 / worship / スウ / － / 11 / 崇拝=すうはい=worship
仰 / look up, respect / ギョウ / あお（ぐ） / 6 / 仰ぐ=あおぐ=to look up at
悟 / realize / ゴ / さと（る） / 10 / 悟る=さとる=to realize`],
  ['death', 'Life and death', `
逝 / pass away / セイ / い（く） / 10 / 逝去=せいきょ=passing away
殉 / die for a cause / ジュン / － / 10 / 殉職=じゅんしょく=dying on duty
殻 / shell / カク / から / 11 / 貝殻=かいがら=seashell
朽 / decay / キュウ / く（ちる） / 6 / 朽ちる=くちる=to rot
堕 / fall / ダ / － / 12 / 堕落=だらく=moral fall
墜 / fall, crash / ツイ / － / 15 / 墜落=ついらく=crash of a plane
遺 / leave behind / イ / － / 15 / 遺産=いさん=inheritance
又 / again / － / また / 2 / 又=また=again
丁 / block, polite / テイ / － / 2 / 丁寧=ていねい=polite
寧 / peaceful, rather / ネイ / － / 14 / 安寧=あんねい=public peace
畔 / shore of a lake / ハン / － / 10 / 湖畔=こはん=lakeside
坑 / pit, mine / コウ / － / 7 / 炭坑=たんこう=coal mine
泡 / bubble / ホウ / あわ / 8 / 泡=あわ=bubble`],
  ['move-1', 'Actions with the hand 1', `
抗 / resist / コウ / － / 7 / 抵抗=ていこう=resistance
抵 / resist, touch / テイ / － / 8 / 大抵=たいてい=mostly
択 / choose / タク / － / 7 / 選択=せんたく=choice
抑 / hold down / ヨク / おさ（える） / 7 / 抑える=おさえる=to hold down, to control
扱 / handle / － / あつか（う） / 6 / 扱う=あつかう=to handle
拒 / refuse / キョ / こば（む） / 8 / 拒否=きょひ=refusal
拓 / open up land / タク / － / 8 / 開拓=かいたく=opening up new land
拡 / widen / カク / － / 8 / 拡大=かくだい=enlargement
揺 / shake / ヨウ / ゆ（れる） / 12 / 揺れる=ゆれる=to shake
握 / grip / アク / にぎ（る） / 12 / 握る=にぎる=to grip
挑 / challenge / チョウ / いど（む） / 9 / 挑戦=ちょうせん=challenge
推 / guess, push / スイ / お（す） / 11 / 推薦=すいせん=recommendation
薦 / recommend / セン / すす（める） / 16 / 薦める=すすめる=to recommend
掌 / palm / ショウ / － / 12 / 掌握=しょうあく=taking control`],
  ['move-2', 'Actions with the hand 2', `
挿 / insert / ソウ / さ（す） / 10 / 挿入=そうにゅう=insertion
措 / set aside, arrange / ソ / － / 11 / 措置=そち=measure, step
携 / carry / ケイ / たずさ（わる） / 13 / 携帯=けいたい=carrying with you
摩 / rub / マ / － / 15 / 摩擦=まさつ=friction
擦 / rub / サツ / す（る） / 17 / 擦る=こする=to rub
撲 / hit / ボク / － / 15 / 相撲=すもう=sumo wrestling
把 / grasp / ハ / － / 7 / 把握=はあく=grasp, understanding
搬 / carry / ハン / － / 13 / 運搬=うんぱん=transportation
抽 / pull out / チュウ / － / 8 / 抽選=ちゅうせん=lottery, drawing lots
披 / open, show / ヒ / － / 8 / 披露=ひろう=showing, announcement
搾 / squeeze / サク / しぼ（る） / 13 / 搾る=しぼる=to squeeze
拷 / torture / ゴウ / － / 9 / 拷問=ごうもん=torture
抹 / rub out, powder / マツ / － / 8 / 抹茶=まっちゃ=powdered green tea
扶 / help, support / フ / － / 7 / 扶養=ふよう=supporting a family
擬 / imitate / ギ / － / 17 / 模擬=もぎ=mock, practice`],
  ['move-3', 'Actions with the hand 3', `
拍 / beat, clap / ハク / － / 8 / 拍手=はくしゅ=clapping of hands
拳 / fist / ケン / こぶし / 10 / 拳=こぶし=fist
挙 / raise, list / キョ / あ（げる） / 10 / 選挙=せんきょ=election
奏 / play music / ソウ / かな（でる） / 9 / 演奏=えんそう=musical performance
繰 / repeat, wind / － / く（る） / 19 / 繰り返す=くりかえす=to repeat
絞 / wring, strangle / コウ / しぼ（る） / 12 / 絞る=しぼる=to wring out
縛 / tie / バク / しば（る） / 16 / 縛る=しばる=to tie
削 / shave, cut down / サク / けず（る） / 9 / 削除=さくじょ=deletion
剖 / dissect / ボウ / － / 10 / 解剖=かいぼう=dissection
砕 / break into pieces / サイ / くだ（く） / 9 / 砕く=くだく=to break into pieces
尽 / use up, exhaust / ジン / つ（くす） / 6 / 尽くす=つくす=to do one's best for
施 / carry out, give / シ、セ / ほどこ（す） / 9 / 実施=じっし=carrying out
振 / shake, wave / シン / ふ（る） / 10 / 振る=ふる=to wave, to shake
堪 / endure / カン / こら（える）、た（える） / 12 / 堪える=こらえる=to bear, to hold back
窃 / steal / セツ / － / 9 / 窃盗=せっとう=theft`],
  ['move-4', 'Moving 1', `
跳 / jump / チョウ / は（ねる）、と（ぶ） / 13 / 跳ぶ=とぶ=to jump
躍 / leap / ヤク / おど（る） / 21 / 活躍=かつやく=playing an active part
踏 / step on / トウ / ふ（む） / 15 / 踏む=ふむ=to step on
践 / put into practice / セン / － / 13 / 実践=じっせん=practice, action
距 / distance / キョ / － / 12 / 距離=きょり=distance
離 / separate / リ / はな（れる） / 19 / 離れる=はなれる=to separate, to be apart
駆 / drive, run / ク / か（ける） / 14 / 駆ける=かける=to run
騰 / rise in price / トウ / － / 20 / 高騰=こうとう=sudden rise in price
騒 / noisy / ソウ / さわ（ぐ） / 18 / 騒ぐ=さわぐ=to make noise
駄 / useless / ダ、タ / － / 14 / 無駄=むだ=waste
奔 / run / ホン / － / 8 / 奔走=ほんそう=running about to get things done
赴 / go to a new post / フ / おもむ（く） / 9 / 赴任=ふにん=going to a new post
趣 / taste, interest / シュ / おもむき / 15 / 趣味=しゅみ=hobby
升 / unit of volume / ショウ / ます / 4 / 一升=いっしょう=about 1.8 liters`],
  ['move-5', 'Moving 2', `
迅 / fast / ジン / － / 6 / 迅速=じんそく=quick
巡 / go around / ジュン / めぐ（る） / 6 / 巡る=めぐる=to go around
遍 / everywhere / ヘン / － / 12 / 普遍=ふへん=universal
遭 / meet by accident / ソウ / あ（う） / 14 / 遭難=そうなん=disaster, accident
遇 / meet, treat / グウ / － / 12 / 待遇=たいぐう=treatment, pay
遷 / move, change / セン / － / 15 / 変遷=へんせん=changes over time
遣 / send, use / ケン / つか（わす） / 13 / 派遣=はけん=sending workers
逐 / one by one, chase / チク / － / 10 / 逐一=ちくいち=one by one
透 / transparent / トウ / す（ける） / 10 / 透明=とうめい=transparent
遮 / block / シャ / さえぎ（る） / 14 / 遮る=さえぎる=to block, to interrupt
随 / follow / ズイ / － / 12 / 随時=ずいじ=at any time
従 / follow, obey / ジュウ / したが（う） / 10 / 従う=したがう=to follow, to obey
逓 / in order, relay / テイ / － / 10 / 逓増=ていぞう=gradual increase
迭 / replace / テツ / － / 8 / 更迭=こうてつ=change of a person in a post`],
  ['think-1', 'Thinking and plans 1', `
慮 / consider / リョ / － / 15 / 考慮=こうりょ=consideration
顧 / look back / コ / かえり（みる） / 21 / 顧客=こきゃく=customer
志 / will, aim / シ / こころざし / 7 / 志望=しぼう=wish, choice of school or job
憶 / remember / オク / － / 16 / 記憶=きおく=memory
視 / look, regard / シ / － / 11 / 視野=しや=field of view
範 / example, range / ハン / － / 15 / 範囲=はんい=range
概 / outline / ガイ / － / 14 / 概要=がいよう=outline
較 / compare / カク / － / 13 / 比較=ひかく=comparison
率 / rate, lead / リツ、ソツ / ひき（いる） / 11 / 効率=こうりつ=efficiency
標 / mark, target / ヒョウ / － / 15 / 目標=もくひょう=goal
謀 / plot, plan / ボウ / はか（る） / 16 / 陰謀=いんぼう=plot, conspiracy
哲 / wisdom / テツ / － / 10 / 哲学=てつがく=philosophy`],
  ['think-2', 'Thinking and plans 2', `
模 / model, pattern / モ、ボ / － / 14 / 規模=きぼ=scale, size
創 / create / ソウ / つく（る） / 12 / 創造=そうぞう=creation
為 / do, for the sake of / イ / － / 9 / 行為=こうい=act, deed
及 / reach, extend / キュウ / およ（ぶ） / 3 / 及ぶ=およぶ=to reach, to amount to
応 / respond / オウ / こた（える） / 7 / 応募=おうぼ=application for a job
核 / core, nucleus / カク / － / 10 / 核心=かくしん=core of a matter
枢 / center, pivot / スウ / － / 8 / 中枢=ちゅうすう=center, heart
幹 / trunk, main part / カン / みき / 13 / 新幹線=しんかんせん=bullet train
綱 / rope, main points / コウ / つな / 14 / 綱=つな=rope
軌 / track / キ / － / 9 / 軌道=きどう=track, orbit
即 / at once / ソク / － / 7 / 即座=そくざ=at once, on the spot
唆 / hint / サ / そそのか（す） / 10 / 示唆=しさ=hint, suggestion`],
  ['condition-1', 'States 1', `
態 / state, attitude / タイ / － / 14 / 状態=じょうたい=state, condition
環 / ring / カン / － / 17 / 環境=かんきょう=environment
異 / different / イ / こと / 11 / 異常=いじょう=abnormal
殊 / special / シュ / こと / 10 / 特殊=とくしゅ=special
仮 / temporary / カ / かり / 6 / 仮に=かりに=supposing that
偏 / lean, one-sided / ヘン / かたよ（る） / 11 / 偏る=かたよる=to be one-sided
緩 / loose, slow / カン / ゆる（やか） / 15 / 緩やか=ゆるやか=gentle, loose
狭 / narrow / キョウ / せま（い） / 9 / 狭い=せまい=narrow
堅 / firm / ケン / かた（い） / 12 / 堅実=けんじつ=steady, reliable
盛 / flourish, pile up / セイ、ジョウ / も（る） / 11 / 盛大=せいだい=grand
乏 / scarce / ボウ / とぼ（しい） / 4 / 乏しい=とぼしい=scarce, poor
裕 / rich, room to spare / ユウ / － / 12 / 余裕=よゆう=room to spare`],
  ['condition-2', 'States 2', `
暇 / free time / カ / ひま / 13 / 暇=ひま=free time
閑 / quiet, idle / カン / － / 12 / 閑静=かんせい=quiet
悠 / calm, long / ユウ / － / 11 / 悠々=ゆうゆう=calm, at ease
淡 / pale, light / タン / あわ（い） / 11 / 淡い=あわい=pale, faint
甚 / extremely / ジン / はなは（だ）、はなは（だしい） / 9 / 甚だしい=はなはだしい=extreme
烈 / violent / レツ / － / 10 / 強烈=きょうれつ=strong, intense
惨 / miserable / サン / みじ（め） / 11 / 悲惨=ひさん=miserable
醜 / ugly / シュウ / みにく（い） / 17 / 醜い=みにくい=ugly
冗 / too much / ジョウ / － / 4 / 冗談=じょうだん=joke
濫 / overflow, misuse / ラン / － / 18 / 氾濫=はんらん=flooding
煩 / troublesome / ハン / わずら（わしい） / 13 / 煩わしい=わずらわしい=troublesome
疎 / sparse, distant / ソ / うと（い） / 12 / 疎遠=そえん=out of touch`],
  ['time-1', 'Time and change', `
継 / continue, inherit / ケイ / つ（ぐ） / 13 / 継続=けいぞく=continuation
循 / go around / ジュン / － / 12 / 循環=じゅんかん=circulation
漸 / gradually / ゼン / ようや（く） / 14 / 漸く=ようやく=at last
旦 / dawn, morning / タン、ダン / － / 5 / 一旦=いったん=once, for a moment
累 / pile up / ルイ / － / 11 / 累計=るいけい=total so far
至 / reach, lead to / シ / いた（る） / 6 / 至る=いたる=to reach, to lead to
展 / spread out, display / テン / － / 10 / 発展=はってん=development
隆 / prosper / リュウ / － / 11 / 隆盛=りゅうせい=prosperity
興 / interest, rise / キョウ、コウ / おこ（る） / 16 / 興味=きょうみ=interest
膨 / swell / ボウ / ふく（らむ） / 16 / 膨らむ=ふくらむ=to swell
熟 / ripe, mature / ジュク / う（れる） / 15 / 成熟=せいじゅく=maturity
猶 / delay / ユウ、ユ / － / 12 / 猶予=ゆうよ=extension of time`],
  ['problem-1', 'Problems and mistakes', `
紛 / mixed up / フン / まぎ（れる） / 10 / 紛失=ふんしつ=loss of an item
糾 / twist, examine / キュウ / － / 9 / 紛糾=ふんきゅう=complication of a discussion
錯 / mixed, mistaken / サク / － / 16 / 錯覚=さっかく=illusion
弊 / harm, our (humble) / ヘイ / － / 15 / 弊害=へいがい=harmful effect
妨 / disturb / ボウ / さまた（げる） / 7 / 妨げる=さまたげる=to disturb
阻 / obstruct / ソ / はば（む） / 8 / 阻止=そし=stopping, prevention
窮 / reach the end, suffer / キュウ / きわ（める） / 15 / 窮屈=きゅうくつ=cramped
屈 / bend, give in / クツ / － / 8 / 退屈=たいくつ=boring
陥 / fall into / カン / おちい（る） / 10 / 欠陥=けっかん=defect
厄 / misfortune / ヤク / － / 4 / 厄介=やっかい=troublesome
焦 / burn, be impatient / ショウ / あせ（る） / 12 / 焦る=あせる=to be in a hurry, to panic
冒 / dare, affect / ボウ / おか（す） / 9 / 冒険=ぼうけん=adventure`],
  ['rules-1', 'Rules and punishment', `
遵 / obey / ジュン / － / 15 / 遵守=じゅんしゅ=obeying the rules
戒 / warn / カイ / いまし（める） / 7 / 警戒=けいかい=caution, watch
懲 / punish / チョウ / こ（りる） / 18 / 懲戒=ちょうかい=disciplinary action
赦 / forgive / シャ / － / 11 / 恩赦=おんしゃ=pardon
免 / excuse, exempt / メン / まぬか（れる） / 8 / 免許=めんきょ=license
罷 / quit / ヒ / － / 15 / 罷免=ひめん=dismissal
劾 / accuse / ガイ / － / 8 / 弾劾=だんがい=impeachment
斥 / reject / セキ / － / 5 / 排斥=はいせき=exclusion
匿 / hide / トク / － / 10 / 匿名=とくめい=anonymous
隠 / hide / イン / かく（す） / 14 / 隠す=かくす=to hide
虜 / captive / リョ / － / 13 / 捕虜=ほりょ=prisoner of war
伏 / lie face down, hide / フク / ふ（せる） / 6 / 降伏=こうふく=surrender`],
  ['force', 'Force and defense', `
衛 / guard / エイ / － / 16 / 衛生=えいせい=hygiene
襲 / attack / シュウ / おそ（う） / 22 / 襲う=おそう=to attack
獲 / catch, obtain / カク / え（る） / 16 / 獲得=かくとく=obtaining, winning
衝 / collide / ショウ / － / 15 / 衝突=しょうとつ=collision
鎮 / calm, suppress / チン / しず（める） / 18 / 鎮圧=ちんあつ=suppression
伐 / cut down / バツ / － / 6 / 伐採=ばっさい=cutting down trees
克 / overcome / コク / － / 7 / 克服=こくふく=overcoming
嚇 / threaten / カク / － / 17 / 威嚇=いかく=threat
蛮 / barbarian / バン / － / 12 / 野蛮=やばん=savage
喝 / scold, shout / カツ / － / 11 / 恐喝=きょうかつ=blackmail
勲 / merit, honor / クン / － / 15 / 勲章=くんしょう=medal, decoration
尉 / lower officer / イ / － / 11 / 大尉=たいい=captain in the army`],
  ['relation-1', 'People and relations 1', `
輩 / fellow, colleague / ハイ / － / 15 / 先輩=せんぱい=senior
伴 / go with / ハン / ともな（う） / 7 / 伴う=ともなう=to go with, to involve
隣 / next to / リン / となり / 16 / 隣=となり=next door, next to
陪 / attend / バイ / － / 11 / 陪審=ばいしん=jury
衆 / crowd / シュウ / － / 12 / 大衆=たいしゅう=the public
紳 / gentleman / シン / － / 11 / 紳士=しんし=gentleman
吏 / government official / リ / － / 6 / 官吏=かんり=government official
曹 / companion, sergeant / ソウ / － / 11 / 法曹=ほうそう=legal profession
匠 / craftsman / ショウ / － / 6 / 巨匠=きょしょう=great master
准 / semi-, approve / ジュン / － / 10 / 准教授=じゅんきょうじゅ=associate professor
佐 / assist / サ / － / 7 / 補佐=ほさ=assistant
陛 / steps of a throne / ヘイ / － / 10 / 陛下=へいか=Your Majesty`],
  ['relation-2', 'People and relations 2', `
睦 / friendly / ボク / － / 13 / 親睦=しんぼく=friendship
恩 / kindness, debt of thanks / オン / － / 10 / 恩=おん=kindness received, debt of thanks
恵 / blessing / ケイ、エ / めぐ（む） / 10 / 知恵=ちえ=wisdom
譲 / give way, hand over / ジョウ / ゆず（る） / 20 / 譲る=ゆずる=to give way, to hand over
褒 / praise / ホウ / ほ（める） / 15 / 褒める=ほめる=to praise
勧 / recommend / カン / すす（める） / 13 / 勧誘=かんゆう=invitation to join
渉 / cross over, deal with / ショウ / － / 11 / 交渉=こうしょう=negotiation
妥 / settle peacefully / ダ / － / 7 / 妥協=だきょう=compromise
篤 / sincere, serious / トク / － / 16 / 危篤=きとく=critical condition
恭 / respectful / キョウ / うやうや（しい） / 10 / 恭しい=うやうやしい=respectful
懇 / friendly, earnest / コン / ねんご（ろ） / 17 / 懇談=こんだん=friendly talk
附 / attach / フ / － / 8 / 附属=ふぞく=attached to
属 / belong / ゾク / － / 12 / 所属=しょぞく=belonging to a group`],
  ['company', 'Groups and offices', `
閥 / clique / バツ / － / 14 / 財閥=ざいばつ=business group
圏 / area, zone / ケン / － / 12 / 首都圏=しゅとけん=capital area
轄 / control / カツ / － / 17 / 管轄=かんかつ=jurisdiction
併 / combine / ヘイ / あわ（せる） / 8 / 合併=がっぺい=merger
兼 / do two things at once / ケン / か（ねる） / 10 / 兼ねる=かねる=to serve both as
款 / article of a contract / カン / － / 12 / 定款=ていかん=articles of a company
賦 / installment, tax / フ / － / 15 / 月賦=げっぷ=monthly installments
頒 / distribute / ハン / － / 13 / 頒布=はんぷ=distribution
卸 / wholesale / － / おろし / 9 / 卸売=おろしうり=wholesale
幣 / money / ヘイ / － / 15 / 貨幣=かへい=currency
蓄 / save, store / チク / たくわ（える） / 13 / 貯蓄=ちょちく=savings
俵 / straw bag / ヒョウ / － / 10 / 土俵=どひょう=sumo ring`],
  ['hands', 'More actions 1', `
締 / tie, tighten / テイ / し（める） / 15 / 締め切り=しめきり=deadline
結 / tie, conclude / ケツ / むす（ぶ） / 12 / 結論=けつろん=conclusion
整 / put in order / セイ / ととの（える） / 16 / 整理=せいり=putting in order
保 / keep / ホ / たも（つ） / 9 / 保存=ほぞん=saving, preservation
養 / bring up, feed / ヨウ / やしな（う） / 15 / 養う=やしなう=to support, to bring up
敷 / spread, lay / フ / し（く） / 15 / 敷く=しく=to spread out, to lay
覆 / cover, overturn / フク / おお（う） / 18 / 覆う=おおう=to cover
擁 / embrace, protect / ヨウ / － / 16 / 擁護=ようご=defense, support
隔 / separate / カク / へだ（てる） / 13 / 間隔=かんかく=interval
貫 / go through / カン / つらぬ（く） / 11 / 一貫=いっかん=consistency
徹 / go through to the end / テツ / － / 15 / 徹夜=てつや=staying up all night
脱 / take off, escape / ダツ / ぬ（ぐ） / 11 / 脱ぐ=ぬぐ=to take off
矯 / correct / キョウ / た（める） / 17 / 矯正=きょうせい=correction`],
  ['body-1', 'Body and senses', `
睡 / sleep / スイ / － / 13 / 睡眠=すいみん=sleep
眺 / look at a view / チョウ / なが（める） / 11 / 眺める=ながめる=to look at, to gaze at
尾 / tail / ビ / お / 7 / 尾=お=tail
臭 / smell / シュウ / くさ（い） / 9 / 臭い=くさい=bad-smelling
吐 / throw up, breathe out / ト / は（く） / 6 / 吐く=はく=to throw up, to breathe out
椎 / spine / ツイ / － / 12 / 脊椎=せきつい=spine
膜 / thin skin, film / マク / － / 14 / 膜=まく=membrane, film
痘 / smallpox / トウ / － / 12 / 天然痘=てんねんとう=smallpox
痢 / diarrhea / リ / － / 12 / 下痢=げり=diarrhea
泌 / flow out / ヒツ、ヒ / － / 8 / 分泌=ぶんぴつ=secretion
耐 / endure / タイ / た（える） / 9 / 耐える=たえる=to endure
窒 / block up / チツ / － / 11 / 窒息=ちっそく=suffocation`],
  ['nature', 'Nature and sky', `
宙 / air, space / チュウ / － / 8 / 宇宙=うちゅう=space, universe
巣 / nest / ソウ / す / 11 / 巣=す=nest
翼 / wing / ヨク / つばさ / 17 / 翼=つばさ=wing
垂 / hang down / スイ / た（れる） / 8 / 垂れる=たれる=to hang down, to drip
湧 / spring up / ユウ / わ（く） / 12 / 湧く=わく=to spring up
浪 / wave, waste / ロウ / － / 10 / 浪費=ろうひ=waste of money
江 / inlet, large river / コウ / え / 6 / 入り江=いりえ=inlet
沙 / sand / サ / － / 7 / 沙漠=さばく=desert
漠 / desert, vague / バク / － / 13 / 砂漠=さばく=desert
旋 / turn around / セン / － / 11 / 旋回=せんかい=turning, circling
凝 / harden, concentrate / ギョウ / こ（る） / 16 / 凝る=こる=to be absorbed in, to get stiff
涯 / edge, limit / ガイ / － / 11 / 生涯=しょうがい=lifetime
輝 / shine / キ / かがや（く） / 15 / 輝く=かがやく=to shine`],
  ['earth', 'Soil and materials', `
壌 / soil / ジョウ / － / 16 / 土壌=どじょう=soil
墾 / reclaim land / コン / － / 16 / 開墾=かいこん=clearing of land
塊 / lump / カイ / かたまり / 13 / 塊=かたまり=lump
晶 / crystal / ショウ / － / 12 / 結晶=けっしょう=crystal
珠 / pearl / シュ / － / 10 / 真珠=しんじゅ=pearl
瑠 / lapis lazuli / ル / － / 14 / 瑠璃色=るりいろ=deep blue
璃 / glassy, lapis lazuli / リ / － / 15 / 瑠璃=るり=lapis lazuli
硫 / sulfur / リュウ / － / 12 / 硫黄=いおう=sulfur
硝 / saltpeter / ショウ / － / 12 / 硝酸=しょうさん=nitric acid
冶 / melt metal / ヤ / － / 7 / 冶金=やきん=metallurgy
陶 / pottery / トウ / － / 11 / 陶器=とうき=pottery
塑 / model in clay / ソ / － / 13 / 彫塑=ちょうそ=carving and modeling
薪 / firewood / シン / たきぎ / 16 / 薪=たきぎ=firewood
槽 / tank / ソウ / － / 15 / 水槽=すいそう=water tank`],
  ['things', 'Everyday things', `
網 / net / モウ / あみ / 14 / 網=あみ=net
旗 / flag / キ / はた / 14 / 旗=はた=flag
卓 / table, outstanding / タク / － / 8 / 食卓=しょくたく=dining table
盆 / tray / ボン / － / 9 / 盆=ぼん=tray
刃 / blade / ジン / は / 3 / 刃=は=blade
柄 / pattern, character / ヘイ / がら、え / 9 / 人柄=ひとがら=personality
端 / edge / タン / はし / 14 / 端=はし=edge, end
汽 / steam / キ / － / 7 / 汽車=きしゃ=steam train
節 / season, joint / セツ / ふし / 13 / 節約=せつやく=saving money
穀 / grain / コク / － / 14 / 穀物=こくもつ=grain
昆 / insect, together / コン / － / 8 / 昆虫=こんちゅう=insect
松 / pine / ショウ / まつ / 8 / 松=まつ=pine tree
呉 / give, kimono cloth / ゴ / － / 7 / 呉服=ごふく=kimono cloth`],
  ['culture-1', 'Arts and performance', `
伎 / skill, performance / キ / － / 6 / 歌舞伎=かぶき=kabuki theater
戯 / play / ギ / － / 15 / 戯曲=ぎきょく=drama, play
娯 / enjoyment / ゴ / － / 10 / 娯楽=ごらく=entertainment
漫 / idle, comic / マン / － / 14 / 漫画=まんが=comic
幻 / illusion / ゲン / まぼろし / 4 / 幻=まぼろし=illusion, vision
彩 / color / サイ / いろど（る） / 11 / 色彩=しきさい=color
影 / shadow / エイ / かげ / 15 / 影=かげ=shadow
響 / echo, sound / キョウ / ひび（く） / 20 / 影響=えいきょう=influence
雰 / atmosphere / フン / － / 12 / 雰囲気=ふんいき=atmosphere, mood
張 / stretch, insist / チョウ / は（る） / 11 / 主張=しゅちょう=claim, opinion
倣 / imitate / ホウ / なら（う） / 10 / 模倣=もほう=imitation
肖 / resemble / ショウ / － / 7 / 肖像=しょうぞう=portrait
采 / dice, appearance / サイ / － / 8 / 喝采=かっさい=cheers, applause`],
  ['culture-2', 'Learning and quality', `
博 / wide knowledge / ハク / － / 12 / 博物館=はくぶつかん=museum
鑑 / judge, model / カン / － / 23 / 鑑賞=かんしょう=appreciation of art
彰 / honor publicly / ショウ / － / 14 / 表彰=ひょうしょう=public praise, award
功 / merit, success / コウ / － / 5 / 成功=せいこう=success
巧 / skillful / コウ / たく（み） / 5 / 巧み=たくみ=skillful
壮 / grand, strong / ソウ / － / 6 / 壮大=そうだい=grand
芳 / fragrant / ホウ / かんば（しい） / 7 / 芳しい=かんばしい=fragrant, good
薫 / fragrance / クン / かお（る） / 16 / 薫る=かおる=to be fragrant
倫 / ethics / リン / － / 10 / 倫理=りんり=ethics
秩 / order / チツ / － / 10 / 秩序=ちつじょ=order
貞 / faithful / テイ / － / 9 / 貞淑=ていしゅく=faithful and modest
朴 / simple / ボク / － / 6 / 素朴=そぼく=simple, plain
瞭 / clear / リョウ / － / 17 / 明瞭=めいりょう=clear`],
  ['mind-2', 'Secrets, questions and hopes', `
秘 / secret / ヒ / ひ（める） / 10 / 秘書=ひしょ=secretary
密 / secret, dense / ミツ / － / 11 / 秘密=ひみつ=secret
尋 / ask, look for / ジン / たず（ねる） / 12 / 尋ねる=たずねる=to ask
衷 / inner heart / チュウ / － / 10 / 折衷=せっちゅう=blending, compromise
独 / alone / ドク / ひと（り） / 9 / 独立=どくりつ=independence
唯 / only / ユイ / － / 11 / 唯一=ゆいいつ=the only
逸 / escape, go off / イツ / － / 11 / 逸脱=いつだつ=going off the right path
旺 / vigorous / オウ / － / 8 / 旺盛=おうせい=vigorous, healthy
泰 / peaceful / タイ / － / 10 / 安泰=あんたい=peace, safety
斉 / all together / セイ / － / 8 / 一斉=いっせい=all at once
臨 / face, attend / リン / のぞ（む） / 18 / 臨時=りんじ=temporary, special
傍 / side / ボウ / かたわ（ら） / 12 / 傍ら=かたわら=beside, while also`],
  ['numbers', 'Numbers, order and shape', `
第 / number in order / ダイ / － / 11 / 次第=しだい=depending on, gradually
壱 / one (on documents) / イチ / － / 7 / 壱万円=いちまんえん=ten thousand yen
弐 / two (on documents) / ニ / － / 6 / 弐万円=にまんえん=twenty thousand yen
甲 / first, shell / コウ、カン / － / 5 / 甲=こう=party A in a contract
乙 / second / オツ / － / 1 / 乙=おつ=party B in a contract
丙 / third / ヘイ / － / 5 / 丙=へい=third, C
斤 / loaf, unit of weight / キン / － / 4 / 一斤=いっきん=one loaf of bread
斗 / ladle, unit of volume / ト / － / 4 / 北斗七星=ほくとしちせい=the Big Dipper
厘 / a tenth of a percent / リン / － / 9 / 一厘=いちりん=0.1 percent
凸 / bump / トツ / － / 5 / 凸=とつ=bump
凹 / dent / オウ / － / 5 / 凹=おう=dent
衡 / balance / コウ / － / 16 / 均衡=きんこう=balance
且 / also / － / か（つ） / 5 / 且つ=かつ=and also`],
  ['names', 'Kanji in names and set words', `
那 / used for its sound / ナ、ダ / － / 7 / 旦那=だんな=husband, master
奈 / used for its sound / ナ / － / 8 / 奈良=なら=Nara
媛 / lady / エン / － / 12 / 才媛=さいえん=talented woman
呂 / used for its sound / ロ / － / 7 / 風呂=ふろ=bath
羅 / gauze, spread out / ラ / － / 19 / 網羅=もうら=covering everything
亜 / next to, Asia / ア / － / 7 / 亜熱帯=あねったい=subtropics
弥 / more and more / － / や / 8 / 弥生=やよい=March, the Yayoi period
玄 / dark, deep / ゲン / － / 5 / 玄関=げんかん=entrance
丹 / red, sincere / タン / － / 4 / 丹念=たんねん=careful, thorough
朱 / vermilion / シュ / － / 6 / 朱色=しゅいろ=vermilion red
郭 / enclosure / カク / － / 11 / 輪郭=りんかく=outline
虞 / fear, risk / － / おそれ / 13 / 虞=おそれ=risk, fear
須 / necessary / ス / － / 12 / 必須=ひっす=required
如 / like, as if / ジョ、ニョ / － / 6 / 欠如=けつじょ=lack
汰 / select / タ / － / 7 / 沙汰=さた=news, affair`],
]

// Word rows: word / reading / meaning
export const N1_VOCABULARY: List[] = [
  ['company-n1', 'Running a company', `経営 / けいえい / management of a business
方針 / ほうしん / policy, direction
業績 / ぎょうせき / business results
戦略 / せんりゃく / strategy
人材 / じんざい / skilled people
収益 / しゅうえき / earnings
売上高 / うりあげだか / amount of sales
株主 / かぶぬし / shareholder
役員 / やくいん / company director, officer
下請け / したうけ / subcontractor
市場調査 / しじょうちょうさ / market research
事業拡大 / じぎょうかくだい / business expansion`],
  ['worklife-n1', 'Working life', `昇進 / しょうしん / promotion
左遷 / させん / being moved to a lower post
解雇 / かいこ / dismissal
雇用主 / こようぬし / employer
労働基準法 / ろうどうきじゅんほう / Labor Standards Act
最低賃金 / さいていちんぎん / minimum wage
過労 / かろう / overwork
引き継ぎ / ひきつぎ / handing over of work
根回し / ねまわし / talking to people before a decision
即戦力 / そくせんりょく / worker who is ready from day one
社風 / しゃふう / company culture
勤続年数 / きんぞくねんすう / years of service`],
  ['law-n1', 'Law and rights', `人権 / じんけん / human rights
義務付け / ぎむづけ / making something a duty
訴訟費用 / そしょうひよう / cost of a lawsuit
賠償金 / ばいしょうきん / compensation money
被害者 / ひがいしゃ / victim
加害者 / かがいしゃ / person who caused the harm
目撃者 / もくげきしゃ / eyewitness
容疑者 / ようぎしゃ / suspect
証言 / しょうげん / testimony
弁護人 / べんごにん / defense lawyer
機密 / きみつ / secret information
時効 / じこう / legal time limit`],
  ['politics-n1', 'Government and the world', `与党 / よとう / ruling party
野党 / やとう / opposition party
議員 / ぎいん / member of parliament
世論 / よろん / public opinion
外交 / がいこう / diplomacy
条約 / じょうやく / treaty
難民 / なんみん / refugee
紛争 / ふんそう / conflict
格差 / かくさ / gap between rich and poor
過疎化 / かそか / loss of population in the country
自治体 / じちたい / local government
規制緩和 / きせいかんわ / easing of rules`],
  ['economy-n1', 'Economy', `不況 / ふきょう / recession
物価高 / ぶっかだか / high prices
円安 / えんやす / weak yen
為替 / かわせ / currency exchange
負担 / ふたん / burden, share of a cost
破産 / はさん / bankruptcy
投資 / とうし / investment
融資 / ゆうし / loan from a bank
財源 / ざいげん / source of money
利子 / りし / interest on a loan
独占 / どくせん / monopoly
供給 / きょうきゅう / supply`],
  ['site-n1', 'Building and heavy work', `施工 / せこう / carrying out construction
設計図 / せっけいず / design drawing
耐震 / たいしん / earthquake resistance
補強 / ほきょう / strengthening
老朽化 / ろうきゅうか / getting old and weak (buildings)
解体 / かいたい / taking a building down
足場材 / あしばざい / scaffolding material
墜落防止 / ついらくぼうし / fall prevention
命綱 / いのちづな / lifeline, safety rope
搬入 / はんにゅう / carrying in
基礎工事 / きそこうじ / foundation work
粉塵 / ふんじん / dust in the air`],
  ['machine-n1', 'Machines and production', `稼働率 / かどうりつ / operating rate
生産性 / せいさんせい / productivity
誤差 / ごさ / error, small difference
摩耗 / まもう / wear from rubbing
潤滑油 / じゅんかつゆ / lubricating oil
制御 / せいぎょ / control of a machine
試作品 / しさくひん / trial product
納入 / のうにゅう / delivery to a customer
在庫管理 / ざいこかんり / stock control
歩留まり / ぶどまり / share of good products
異物混入 / いぶつこんにゅう / foreign matter in a product
再発防止 / さいはつぼうし / preventing it from happening again`],
  ['care-n1', 'Care work', `尊厳 / そんげん / dignity
自立支援 / じりつしえん / support for independence
介助 / かいじょ / physical help with daily actions
老衰 / ろうすい / weakness of old age
体位変換 / たいいへんかん / changing a person’s position in bed
誤嚥 / ごえん / food going into the airway
脱水症状 / だっすいしょうじょう / dehydration
失禁 / しっきん / loss of bladder control
拘縮 / こうしゅく / stiff joints that do not move
徘徊 / はいかい / wandering
看取り / みとり / care at the end of life
守秘義務 / しゅひぎむ / duty to keep secrets`],
  ['medicine-n1', 'Medicine', `合併症 / がっぺいしょう / complication of an illness
後遺症 / こういしょう / lasting effect of illness
抗生物質 / こうせいぶっしつ / antibiotic
処方箋 / しょほうせん / prescription
慢性 / まんせい / chronic
急性 / きゅうせい / acute
感染源 / かんせんげん / source of infection
応急処置 / おうきゅうしょち / first aid
昏睡 / こんすい / coma
麻痺 / まひ / paralysis
血圧計 / けつあつけい / blood pressure monitor
余命 / よめい / time left to live`],
  ['food-n1', 'Food and hygiene', `鮮度 / せんど / freshness
消費期限 / しょうひきげん / use-by date
温度管理 / おんどかんり / temperature control
衛生管理 / えいせいかんり / hygiene control
添加物 / てんかぶつ / additive
殺菌 / さっきん / killing of germs
下ごしらえ / したごしらえ / preparing ingredients
盛り付け / もりつけ / arranging food on a plate
献立表 / こんだてひょう / menu table
風味 / ふうみ / flavor
仕入れ先 / しいれさき / supplier
廃棄量 / はいきりょう / amount thrown away`],
  ['land-n1', 'Farm, sea and forest', `収穫量 / しゅうかくりょう / size of a harvest
土壌改良 / どじょうかいりょう / soil improvement
害虫 / がいちゅう / harmful insect
酪農家 / らくのうか / dairy farmer
飼育 / しいく / raising of animals
養殖 / ようしょく / fish farming
漁獲量 / ぎょかくりょう / size of a catch
豊作 / ほうさく / good harvest
不作 / ふさく / poor harvest
後継者 / こうけいしゃ / person who takes over
間伐 / かんばつ / thinning of trees
生態系 / せいたいけい / ecosystem`],
  ['disaster-n1', 'Disaster', `津波警報 / つなみけいほう / tsunami warning
避難勧告 / ひなんかんこく / advice to evacuate
土砂崩れ / どしゃくずれ / landslide
余震 / よしん / aftershock
断水 / だんすい / water outage
救援物資 / きゅうえんぶっし / relief supplies
復旧 / ふっきゅう / restoration of service
復興 / ふっこう / rebuilding after a disaster
被災地 / ひさいち / disaster area
孤立 / こりつ / being cut off
安否確認 / あんぴかくにん / checking that people are safe
備蓄 / びちく / stored supplies`],
  ['mind-n1', 'Mind and character', `好奇心 / こうきしん / curiosity
向上心 / こうじょうしん / wish to improve oneself
責任感 / せきにんかん / sense of responsibility
劣等感 / れっとうかん / feeling of being inferior
優越感 / ゆうえつかん / feeling of being superior
偏見 / へんけん / prejudice
先入観 / せんにゅうかん / idea formed in advance
葛藤 / かっとう / inner conflict
覚悟 / かくご / being ready for the worst
良心 / りょうしん / conscience
執着 / しゅうちゃく / strong attachment
本能 / ほんのう / instinct`],
  ['idea-n1', 'Ideas and arguments', `根底 / こんてい / root, bottom
前提 / ぜんてい / condition taken as given
矛盾点 / むじゅんてん / point that does not agree
妥協案 / だきょうあん / compromise plan
論点 / ろんてん / point of an argument
見解 / けんかい / view, opinion
仮説 / かせつ / hypothesis
実態 / じったい / real state
本質 / ほんしつ / true nature
側面 / そくめん / side, aspect
兆し / きざし / sign of something coming
一環 / いっかん / one part of a larger plan`],
  ['how-n1-1', 'Words that describe how 1', `あらかじめ / あらかじめ / in advance
いっそ / いっそ / rather, might as well
いたって / いたって / very, extremely
おのずと / おのずと / naturally, by itself
かろうじて / かろうじて / barely
ことごとく / ことごとく / every one, without exception
しいて / しいて / if I had to, by force
すんなり / すんなり / smoothly, without trouble
てっきり / てっきり / surely (but wrong)
とっさに / とっさに / at once, by reflex
なおさら / なおさら / all the more
まして / まして / much less, much more`],
  ['how-n1-2', 'Words that describe how 2', `依然として / いぜんとして / still, as before
一概に / いちがいに / as a general rule (with a negative)
極めて / きわめて / extremely
若干 / じゃっかん / a little, somewhat
軽々と / かるがると / easily, as if it weighed nothing
即座に / そくざに / on the spot
着々と / ちゃくちゃくと / steadily
軒並み / のきなみ / across the board
漠然と / ばくぜんと / vaguely
頻繁に / ひんぱんに / often
無性に / むしょうに / with a strong, sudden wish
やむを得ず / やむをえず / with no other choice`],
  ['connect-n1', 'Linking ideas', `要は / ようは / in short, the point is
かつ / かつ / and also
なおかつ / なおかつ / and on top of that
ないし / ないし / or, from … to
もしくは / もしくは / or
したがいまして / したがいまして / accordingly (formal)
にもかかわらず / にもかかわらず / in spite of that
とりわけ / とりわけ / above all
ともあれ / ともあれ / in any case
さもなければ / さもなければ / otherwise
ひいては / ひいては / and in turn
それはさておき / それはさておき / setting that aside`],
  ['idioms-n1', 'Set phrases with the body', `顔が広い / かおがひろい / to know many people
口が堅い / くちがかたい / to be good at keeping secrets
耳が痛い / みみがいたい / to be painful to hear, because it is true
目が高い / めがたかい / to have a good eye
腕を磨く / うでをみがく / to improve one’s skill
手を抜く / てをぬく / to cut corners
足を引っ張る / あしをひっぱる / to hold others back
頭が下がる / あたまがさがる / to feel deep respect
肩を持つ / かたをもつ / to take someone’s side
首になる / くびになる / to be fired
骨が折れる / ほねがおれる / to take a lot of effort
胸を張る / むねをはる / to be proud, to stand tall`],
]

export const N1_VERBS: List[] = [
  ['work-verbs-n1', 'Work and business', `営む / いとなむ / to run a business
担う / になう / to carry a role
請け負う / うけおう / to take on a job by contract
携わる / たずさわる / to be involved in
取り組む / とりくむ / to work hard on
見合わせる / みあわせる / to put off, to hold off
打ち切る / うちきる / to end, to cut off
切り出す / きりだす / to bring up a subject
割り当てる / わりあてる / to assign
立て替える / たてかえる / to pay for someone for now
滞る / とどこおる / to fall behind, to be overdue
手掛ける / てがける / to handle, to work on`],
  ['change-verbs-n1', 'Change', `廃れる / すたれる / to go out of use
栄える / さかえる / to prosper
損なう / そこなう / to damage, to harm
補う / おぎなう / to make up for
施す / ほどこす / to give, to apply
覆す / くつがえす / to overturn
途絶える / とだえる / to stop, to be cut off
薄れる / うすれる / to fade
際立つ / きわだつ / to stand out
衰退する / すいたいする / to decline
和らぐ / やわらぐ / to soften, to ease
食い違う / くいちがう / to disagree, not to match`],
  ['mind-verbs-n1', 'Thinking and feeling', `うぬぼれる / うぬぼれる / to be conceited
渋る / しぶる / to be unwilling
とがめる / とがめる / to blame
なだめる / なだめる / to calm someone down
ねたむ / ねたむ / to envy
戸惑う / とまどう / to be confused
察する / さっする / to guess, to sense
見なす / みなす / to regard as
見くびる / みくびる / to look down on, to underestimate
見極める / みきわめる / to see clearly, to make sure of
思い詰める / おもいつめる / to brood over
心掛ける / こころがける / to keep in mind, to try to`],
  ['people-verbs-n1', 'With other people', `いたわる / いたわる / to treat with care
かばう / かばう / to protect, to cover for
けなす / けなす / to speak ill of
そそのかす / そそのかす / to tempt into something bad
もてなす / もてなす / to entertain guests
打ち明ける / うちあける / to tell a secret
仲直りする / なかなおりする / to make up after a fight
なつく / なつく / to become attached to
歩み寄る / あゆみよる / to meet halfway
見習う / みならう / to follow a good example
取り次ぐ / とりつぐ / to pass on a call or message
言い張る / いいはる / to insist`],
  ['hand-verbs-n1', 'With hands and body', `つねる / つねる / to pinch
つまむ / つまむ / to pick up with the fingers
ねじる / ねじる / to twist
ほぐす / ほぐす / to loosen up, to unwind
またがる / またがる / to sit astride, to extend over
もがく / もがく / to struggle
よろける / よろける / to stagger
すする / すする / to sip, to slurp
かがむ / かがむ / to bend down
さする / さする / to rub gently
拭う / ぬぐう / to wipe away
担ぐ / かつぐ / to carry on the shoulder`],
  ['compound-n1-1', 'Two verbs together 1', `受け継ぐ / うけつぐ / to inherit, to take over
打ち込む / うちこむ / to put one’s heart into
追い込む / おいこむ / to drive into a corner
押し付ける / おしつける / to push onto someone
持ち越す / もちこす / to carry over to next time
切り替える / きりかえる / to switch
差し支える / さしつかえる / to be a problem for
立ち会う / たちあう / to be present as a witness
立ち寄る / たちよる / to stop by
成り立つ / なりたつ / to be made up of, to hold true
持ちこたえる / もちこたえる / to hold out
引き延ばす / ひきのばす / to drag out, to stretch`],
  ['compound-n1-2', 'Two verbs together 2', `抱え込む / かかえこむ / to take on too much alone
食い止める / くいとめる / to stop from spreading
組み込む / くみこむ / to build into
言い残す / いいのこす / to leave word, to leave unsaid
使いこなす / つかいこなす / to use with skill
突き止める / つきとめる / to find out the cause
積み立てる / つみたてる / to save up little by little
投げ出す / なげだす / to give up halfway
練り直す / ねりなおす / to work out again
張り合う / はりあう / to compete with each other
踏み切る / ふみきる / to take a bold step
見計らう / みはからう / to choose the right time`],
  ['formal-suru-n1', 'Formal する verbs', `改善する / かいぜんする / to improve
該当する / がいとうする / to fall under, to match
把握する / はあくする / to grasp, to understand
配慮する / はいりょする / to be considerate
促進する / そくしんする / to promote an activity
是正する / ぜせいする / to put right
徹底する / てっていする / to do thoroughly
妨害する / ぼうがいする / to get in the way of
併用する / へいようする / to use together
模索する / もさくする / to search for a way
緩和する / かんわする / to ease, to relax
履行する / りこうする / to carry out a promise`],
]

export const N1_ADJECTIVES: List[] = [
  ['people-n1', 'Describing people', `几帳面 / きちょうめん / careful and exact
気さく / きさく / friendly, easy to talk to
頑固 / がんこ / stubborn
軽率 / けいそつ / careless, hasty
温厚 / おんこう / gentle, good-natured
勤勉 / きんべん / hard-working
無邪気 / むじゃき / innocent
たくましい / たくましい / strong and sturdy
しぶとい / しぶとい / tough, not giving up
厚かましい / あつかましい / shameless, pushy
そそっかしい / そそっかしい / careless, scatterbrained
情け深い / なさけぶかい / kind-hearted`],
  ['things-n1', 'Describing things', `頑丈 / がんじょう / strong, solid
精密 / せいみつ / precise
緻密 / ちみつ / detailed, fine
希薄 / きはく / thin, weak
膨大 / ぼうだい / huge
画期的 / かっきてき / ground-breaking
斬新 / ざんしん / fresh, original
煩雑 / はんざつ / complicated and troublesome
紛らわしい / まぎらわしい / easy to mix up
もろい / もろい / breaks easily
目覚ましい / めざましい / remarkable
華々しい / はなばなしい / brilliant, splendid`],
  ['feelings-n1', 'Feelings and impressions', `やるせない / やるせない / helplessly sad
もどかしい / もどかしい / frustrating, too slow
物足りない / ものたりない / not quite enough
うっとうしい / うっとうしい / gloomy, annoying
歯がゆい / はがゆい / impatient, frustrated
後ろめたい / うしろめたい / feeling guilty
名残惜しい / なごりおしい / sorry to part
ばかばかしい / ばかばかしい / silly
見苦しい / みぐるしい / ugly to see, shameful
好ましい / このましい / desirable
望ましい / のぞましい / desirable, to be hoped for
ほほえましい / ほほえましい / heart-warming`],
  ['degree-n1', 'Degree and condition', `円滑 / えんかつ / smooth
過酷 / かこく / very harsh
簡潔 / かんけつ / short and clear
顕著 / けんちょ / striking, clear to see
穏便 / おんびん / quiet, without trouble
切実 / せつじつ / urgent, heartfelt
妥当 / だとう / proper, reasonable
適切 / てきせつ / suitable
不可欠 / ふかけつ / essential
無謀 / むぼう / reckless
柔軟 / じゅうなん / flexible
おびただしい / おびただしい / a huge number of`],
]
