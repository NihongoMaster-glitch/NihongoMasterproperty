// Kanji rows: char / meaning / on / kun / strokes / word=reading=meaning;...
type List = [id: string, title: string, rows: string]

export const N3_KANJI: List[] = [
  ['government', 'Government and law', `
政 / politics / セイ / － / 9 / 政治=せいじ=politics;政府=せいふ=government
治 / govern, heal / ジ / なお（る） / 8 / 政治家=せいじか=politician;治る=なおる=to get well
民 / people / ミン / － / 5 / 市民=しみん=citizen;国民=こくみん=the people of a country
市 / city, market / シ / いち / 5 / 市長=しちょう=mayor;市場=いちば=market
法 / law, method / ホウ / － / 8 / 法律=ほうりつ=law;方法=ほうほう=method
制 / system / セイ / － / 8 / 制度=せいど=system;制服=せいふく=uniform
権 / right, power / ケン / － / 15 / 権利=けんり=a right;人権=じんけん=human rights
官 / government official / カン / － / 8 / 警官=けいかん=police officer;外交官=がいこうかん=diplomat
王 / king / オウ / － / 4 / 王様=おうさま=king;女王=じょおう=queen`],
  ['meetings', 'Meetings and decisions', `
議 / discussion / ギ / － / 20 / 会議=かいぎ=meeting;議長=ぎちょう=chairperson
決 / decide / ケツ / き（める） / 7 / 決める=きめる=to decide;解決=かいけつ=solution
選 / choose / セン / えら（ぶ） / 15 / 選ぶ=えらぶ=to choose;選手=せんしゅ=player, athlete
定 / fix, set / テイ / さだ（める） / 8 / 予定=よてい=plan, schedule;定休日=ていきゅうび=regular closing day
案 / plan, idea / アン / － / 10 / 案内=あんない=guidance;提案=ていあん=proposal
論 / argument / ロン / － / 15 / 論文=ろんぶん=thesis;議論=ぎろん=debate
談 / talk / ダン / － / 15 / 相談=そうだん=consultation;冗談=じょうだん=joke
賛 / agree, praise / サン / － / 15 / 賛成=さんせい=agreement;絶賛=ぜっさん=high praise`],
  ['work-1', 'At the office', `
務 / duty / ム / － / 11 / 事務=じむ=office work;義務=ぎむ=duty
部 / section, part / ブ / － / 11 / 部長=ぶちょう=department manager;部分=ぶぶん=part
係 / person in charge / ケイ / かかり / 9 / 係員=かかりいん=person in charge;関係=かんけい=relationship
役 / role / ヤク / － / 7 / 役に立つ=やくにたつ=to be useful;役所=やくしょ=public office
職 / job / ショク / － / 18 / 職業=しょくぎょう=occupation;職場=しょくば=workplace
任 / duty, entrust / ニン / まか（せる） / 6 / 責任=せきにん=responsibility;任せる=まかせる=to leave to someone
勤 / work for / キン / つと（める） / 12 / 勤める=つとめる=to work for;通勤=つうきん=commuting to work
労 / labor / ロウ / － / 7 / 労働=ろうどう=labor;苦労=くろう=hardship`],
  ['work-2', 'Working life', `
働 / work / ドウ / はたら（く） / 13 / 働く=はたらく=to work;共働き=ともばたらき=both partners working
給 / supply, pay / キュウ / － / 12 / 給料=きゅうりょう=salary;時給=じきゅう=hourly pay
退 / retreat, leave / タイ / しりぞ（く） / 9 / 退職=たいしょく=leaving a job;引退=いんたい=retirement
配 / hand out / ハイ / くば（る） / 10 / 配る=くばる=to hand out;心配=しんぱい=worry
申 / say humbly / シン / もう（す） / 5 / 申す=もうす=to say (humble);申請=しんせい=application
込 / be included / － / こ（む） / 5 / 申し込む=もうしこむ=to apply;税込み=ぜいこみ=tax included
記 / write down / キ / しる（す） / 10 / 記入=きにゅう=filling in;日記=にっき=diary
忙 / busy / ボウ / いそが（しい） / 6 / 忙しい=いそがしい=busy;多忙=たぼう=very busy`],
  ['numbers', 'Numbers and amounts', `
数 / number / スウ / かず / 13 / 数=かず=number;数学=すうがく=mathematics
加 / add / カ / くわ（える） / 5 / 加える=くわえる=to add;参加=さんか=taking part
増 / increase / ゾウ / ふ（える） / 14 / 増える=ふえる=to increase;増加=ぞうか=an increase
割 / divide / カツ / わり、わ（れる） / 12 / 割合=わりあい=rate, proportion;割れる=われる=to break (glass)
倒 / fall over / トウ / たお（れる） / 10 / 倒れる=たおれる=to fall over;面倒な=めんどうな=troublesome
最 / most / サイ / もっと（も） / 12 / 最近=さいきん=recently;最も=もっとも=the most
値 / value / チ / ね / 10 / 値段=ねだん=price;価値=かち=value
余 / left over / ヨ / あま（る） / 7 / 余る=あまる=to be left over;余裕=よゆう=room to spare`],
  ['money', 'Money and trade', `
費 / expense / ヒ / － / 12 / 費用=ひよう=cost;交通費=こうつうひ=transport cost
払 / pay / フツ / はら（う） / 5 / 払う=はらう=to pay;支払い=しはらい=payment
支 / support, pay / シ / ささ（える） / 4 / 支店=してん=branch office;支える=ささえる=to support
経 / pass through / ケイ / た（つ） / 11 / 経済=けいざい=economy;経つ=たつ=to pass (time)
済 / finish / サイ / す（む） / 11 / 済む=すむ=to be finished;返済=へんさい=paying back
商 / trade / ショウ / あきな（う） / 11 / 商品=しょうひん=goods for sale;商売=しょうばい=business
財 / property / ザイ、サイ / － / 10 / 財布=さいふ=wallet;財産=ざいさん=property, fortune
資 / resources / シ / － / 13 / 資料=しりょう=documents, data;資格=しかく=qualification
収 / take in / シュウ / おさ（める） / 4 / 収入=しゅうにゅう=income;収める=おさめる=to put away, obtain`],
  ['making', 'Making and producing', `
産 / produce, birth / サン / う（む） / 11 / 産業=さんぎょう=industry;生産=せいさん=production
機 / machine, chance / キ / － / 16 / 機械=きかい=machine;機会=きかい=chance
具 / tool / グ / － / 8 / 道具=どうぐ=tool;具合=ぐあい=condition
組 / group, assemble / ソ / くみ、ぐみ / 11 / 組み立てる=くみたてる=to assemble;番組=ばんぐみ=TV or radio program
構 / build, set up / コウ / かま（う） / 14 / 構造=こうぞう=structure;結構=けっこう=quite, fine
石 / stone / セキ / いし / 5 / 石=いし=stone;石油=せきゆ=oil
成 / become, achieve / セイ / な（る） / 6 / 完成=かんせい=completion;成功=せいこう=success
完 / complete / カン / － / 7 / 完全=かんぜん=perfect, complete;完了=かんりょう=finished`],
  ['technique', 'Skill and science', `
術 / art, technique / ジュツ / － / 11 / 技術=ぎじゅつ=technology, skill;手術=しゅじゅつ=surgery
科 / subject, department / カ / － / 9 / 科学=かがく=science;内科=ないか=internal medicine
解 / solve, undo / カイ / と（く） / 13 / 理解=りかい=understanding;解く=とく=to solve
化 / change into / カ / ば（ける） / 4 / 変化=へんか=change;文化=ぶんか=culture
光 / light / コウ / ひかり / 6 / 光=ひかり=light;観光=かんこう=sightseeing
番 / number, turn / バン / － / 12 / 番号=ばんごう=number (phone, room);順番=じゅんばん=order, turn
号 / number, sign / ゴウ / － / 5 / 信号=しんごう=traffic light;暗号=あんごう=secret code
単 / simple, single / タン / － / 9 / 簡単=かんたん=simple;単語=たんご=word`],
  ['checking', 'Checking and rules', `
確 / certain / カク / たし（か） / 15 / 確か=たしか=certain;確認=かくにん=confirmation
認 / recognize / ニン / みと（める） / 14 / 認める=みとめる=to admit, accept;認識=にんしき=awareness
規 / rule / キ / － / 11 / 規則=きそく=rule;定規=じょうぎ=ruler
備 / prepare / ビ / そな（える） / 12 / 準備=じゅんび=preparation;設備=せつび=equipment
調 / check, tone / チョウ / しら（べる） / 15 / 調べる=しらべる=to look up;調子=ちょうし=condition, state
査 / inspect / サ / － / 9 / 検査=けんさ=inspection;調査=ちょうさ=survey
違 / differ / イ / ちが（う） / 13 / 違う=ちがう=to be different;間違い=まちがい=mistake
誤 / mistake / ゴ / あやま（る） / 14 / 誤解=ごかい=misunderstanding;誤る=あやまる=to make an error`],
  ['danger', 'Danger and care', `
険 / steep, danger / ケン / － / 11 / 危険=きけん=danger;保険=ほけん=insurance
守 / protect, keep / シュ、ス / まも（る） / 6 / 守る=まもる=to protect, keep (rules);留守=るす=being away from home
警 / warn / ケイ / － / 19 / 警察=けいさつ=police;警告=けいこく=warning
察 / guess, observe / サツ / － / 14 / 観察=かんさつ=observation;察する=さっする=to guess, sense
消 / put out, vanish / ショウ / け（す） / 10 / 消す=けす=to turn off, erase;消防=しょうぼう=fire fighting
煙 / smoke / エン / けむり / 13 / 煙=けむり=smoke;禁煙=きんえん=no smoking
害 / harm / ガイ / － / 10 / 公害=こうがい=pollution;被害=ひがい=damage
助 / help / ジョ / たす（ける） / 7 / 助ける=たすける=to help, save;救助=きゅうじょ=rescue`],
  ['crime', 'Trouble and crime', `
犯 / crime / ハン / － / 5 / 犯人=はんにん=criminal;防犯=ぼうはん=crime prevention
罪 / guilt / ザイ / つみ / 13 / 罪=つみ=crime, sin;犯罪=はんざい=crime
盗 / steal / トウ / ぬす（む） / 11 / 盗む=ぬすむ=to steal;強盗=ごうとう=robber
殺 / kill / サツ / ころ（す） / 10 / 殺す=ころす=to kill;殺人=さつじん=murder
逃 / escape / トウ / に（げる） / 9 / 逃げる=にげる=to run away;逃走=とうそう=escape
捕 / catch / ホ / つか（まえる） / 10 / 捕まえる=つかまえる=to catch;逮捕=たいほ=arrest
疑 / doubt / ギ / うたが（う） / 14 / 疑う=うたがう=to doubt;疑問=ぎもん=question, doubt
破 / tear, break / ハ / やぶ（る） / 10 / 破る=やぶる=to tear, break (a promise);破産=はさん=bankruptcy`],
  ['war', 'Winning, losing and power', `
戦 / fight, war / セン / たたか（う） / 13 / 戦争=せんそう=war;戦う=たたかう=to fight
争 / compete / ソウ / あらそ（う） / 6 / 争う=あらそう=to compete, quarrel;競争=きょうそう=competition
勝 / win / ショウ / か（つ） / 12 / 勝つ=かつ=to win;優勝=ゆうしょう=winning a championship
敗 / lose / ハイ / やぶ（れる） / 11 / 失敗=しっぱい=failure;敗れる=やぶれる=to be beaten
負 / lose, carry / フ / ま（ける） / 9 / 負ける=まける=to lose (a game);負担=ふたん=burden
打 / hit / ダ / う（つ） / 5 / 打つ=うつ=to hit;打ち合わせ=うちあわせ=planning meeting
投 / throw / トウ / な（げる） / 7 / 投げる=なげる=to throw;投票=とうひょう=voting
球 / ball / キュウ / － / 11 / 野球=やきゅう=baseball;地球=ちきゅう=the earth`],
  ['body', 'Body', `
頭 / head / トウ、ズ / あたま / 16 / 頭=あたま=head;頭痛=ずつう=headache
顔 / face / ガン / かお / 18 / 顔=かお=face;笑顔=えがお=smiling face
歯 / tooth / シ / は / 12 / 歯=は=tooth;歯医者=はいしゃ=dentist
髪 / hair / ハツ / かみ / 14 / 髪=かみ=hair;散髪=さんぱつ=haircut
首 / neck, chief / シュ / くび / 9 / 首=くび=neck;首相=しゅしょう=prime minister
背 / back, height / ハイ / せ / 9 / 背中=せなか=back;背が高い=せがたかい=tall
腹 / belly / フク / はら / 13 / お腹=おなか=stomach;空腹=くうふく=hunger
息 / breath / ソク / いき / 10 / 息=いき=breath;休息=きゅうそく=rest`],
  ['health', 'Health', `
薬 / medicine / ヤク / くすり / 16 / 薬=くすり=medicine;薬局=やっきょく=pharmacy
熱 / heat, fever / ネツ / あつ（い） / 15 / 熱=ねつ=fever;熱い=あつい=hot (to touch)
痛 / pain / ツウ / いた（い） / 12 / 痛い=いたい=painful;腹痛=ふくつう=stomachache
疲 / tired / ヒ / つか（れる） / 10 / 疲れる=つかれる=to get tired;疲労=ひろう=fatigue
苦 / bitter, suffering / ク / くる（しい）、にが（い） / 8 / 苦しい=くるしい=painful, hard to bear;苦い=にがい=bitter
吸 / breathe in / キュウ / す（う） / 6 / 吸う=すう=to breathe in, smoke;呼吸=こきゅう=breathing
寝 / sleep / シン / ね（る） / 13 / 寝る=ねる=to go to bed;寝坊=ねぼう=oversleeping
眠 / sleepy / ミン / ねむ（い） / 10 / 眠い=ねむい=sleepy;睡眠=すいみん=sleep`],
  ['mind', 'Thinking and memory', `
想 / idea, think / ソウ / － / 13 / 想像=そうぞう=imagination;感想=かんそう=impressions
念 / thought / ネン / － / 8 / 残念=ざんねん=too bad;記念=きねん=commemoration
感 / feeling / カン / － / 13 / 感じる=かんじる=to feel;感謝=かんしゃ=gratitude
情 / feeling, situation / ジョウ / － / 11 / 感情=かんじょう=emotion;情報=じょうほう=information
覚 / remember, wake / カク / おぼ（える）、さ（ます） / 12 / 覚える=おぼえる=to memorize;目を覚ます=めをさます=to wake up
忘 / forget / ボウ / わす（れる） / 7 / 忘れる=わすれる=to forget;忘年会=ぼうねんかい=year-end party
識 / know / シキ / － / 19 / 知識=ちしき=knowledge;常識=じょうしき=common sense
夢 / dream / ム / ゆめ / 13 / 夢=ゆめ=dream;夢中=むちゅう=being absorbed in something`],
  ['feelings-1', 'Good feelings', `
好 / like / コウ / す（き） / 6 / 好き=すき=liking;好意=こうい=goodwill
愛 / love / アイ / － / 13 / 愛する=あいする=to love;愛情=あいじょう=affection
喜 / be glad / キ / よろこ（ぶ） / 12 / 喜ぶ=よろこぶ=to be glad;喜劇=きげき=comedy
笑 / laugh / ショウ / わら（う） / 10 / 笑う=わらう=to laugh;苦笑=くしょう=wry smile
幸 / happiness / コウ / しあわ（せ） / 8 / 幸せ=しあわせ=happiness;幸運=こううん=good luck
福 / good fortune / フク / － / 13 / 幸福=こうふく=happiness (formal);祝福=しゅくふく=blessing
望 / hope / ボウ / のぞ（む） / 11 / 望む=のぞむ=to hope for;希望=きぼう=hope, wish
願 / wish, ask / ガン / ねが（う） / 19 / 願う=ねがう=to wish;願書=がんしょ=application form`],
  ['feelings-2', 'Hard feelings', `
悲 / sad / ヒ / かな（しい） / 12 / 悲しい=かなしい=sad;悲劇=ひげき=tragedy
怒 / anger / ド / おこ（る） / 9 / 怒る=おこる=to get angry;怒り=いかり=anger
怖 / fear / フ / こわ（い） / 8 / 怖い=こわい=scary;恐怖=きょうふ=terror
恐 / fear, awe / キョウ / おそ（ろしい） / 10 / 恐ろしい=おそろしい=terrifying;恐らく=おそらく=probably
恥 / shame / チ / はじ、は（ずかしい） / 10 / 恥ずかしい=はずかしい=embarrassing;恥=はじ=shame
困 / be in trouble / コン / こま（る） / 7 / 困る=こまる=to be in trouble;困難=こんなん=difficulty
迷 / be lost / メイ / まよ（う） / 9 / 迷う=まよう=to lose one's way;迷惑=めいわく=trouble for others
欲 / want / ヨク / ほ（しい） / 11 / 欲しい=ほしい=wanted;食欲=しょくよく=appetite`],
  ['people-1', 'People and family', `
夫 / husband / フ、フウ / おっと / 4 / 夫=おっと=husband;夫婦=ふうふ=married couple
妻 / wife / サイ / つま / 8 / 妻=つま=wife;夫妻=ふさい=Mr. and Mrs.
婦 / woman, wife / フ / － / 11 / 主婦=しゅふ=homemaker;婦人=ふじん=lady
娘 / daughter / ジョウ / むすめ / 10 / 娘=むすめ=daughter;一人娘=ひとりむすめ=only daughter
彼 / he / ヒ / かれ、かの / 8 / 彼=かれ=he;彼女=かのじょ=she
君 / you, Mr. / クン / きみ / 7 / 君=きみ=you (to a friend);田中君=たなかくん=Tanaka (friendly)
婚 / marriage / コン / － / 11 / 結婚=けっこん=marriage;離婚=りこん=divorce
祖 / ancestor / ソ / － / 9 / 祖父=そふ=grandfather;祖先=そせん=ancestor`],
  ['people-2', 'People and roles', `
客 / guest / キャク / － / 9 / 客=きゃく=customer;乗客=じょうきゃく=passenger
様 / Mr., Ms., state / ヨウ / さま / 14 / お客様=おきゃくさま=customer (polite);様子=ようす=state, appearance
師 / teacher, expert / シ / － / 10 / 教師=きょうし=teacher;看護師=かんごし=nurse
徒 / follower / ト / － / 10 / 生徒=せいと=pupil;徒歩=とほ=on foot
若 / young / ジャク / わか（い） / 8 / 若い=わかい=young;若者=わかもの=young people
老 / old / ロウ / お（いる） / 6 / 老人=ろうじん=old person;老いる=おいる=to grow old
皆 / everyone / カイ / みな、みんな / 9 / 皆=みんな=everyone;皆さん=みなさん=everyone (polite)
互 / each other / ゴ / たが（い） / 4 / お互い=おたがい=each other;相互=そうご=mutual`],
  ['character', 'What people are like', `
優 / excellent, gentle / ユウ / やさ（しい） / 17 / 優しい=やさしい=kind;俳優=はいゆう=actor
静 / quiet / セイ / しず（か） / 14 / 静か=しずか=quiet;冷静=れいせい=calm
美 / beautiful / ビ / うつく（しい） / 9 / 美しい=うつくしい=beautiful;美人=びじん=beautiful person
偉 / great / イ / えら（い） / 12 / 偉い=えらい=admirable;偉大=いだい=great (person, work)
貧 / poor / ヒン、ビン / まず（しい） / 11 / 貧しい=まずしい=poor;貧乏=びんぼう=poverty
富 / rich / フ / とみ / 12 / 豊富=ほうふ=plentiful;富=とみ=wealth
才 / talent / サイ / － / 3 / 才能=さいのう=talent;天才=てんさい=genius
能 / ability / ノウ / － / 10 / 能力=のうりょく=ability;可能=かのう=possible`],
  ['helping', 'Meeting and helping', `
招 / invite / ショウ / まね（く） / 8 / 招く=まねく=to invite;招待=しょうたい=invitation
迎 / welcome / ゲイ / むか（える） / 7 / 迎える=むかえる=to welcome;歓迎=かんげい=a welcome
訪 / visit / ホウ / たず（ねる） / 11 / 訪ねる=たずねる=to visit;訪問=ほうもん=a visit
呼 / call / コ / よ（ぶ） / 8 / 呼ぶ=よぶ=to call;呼び出す=よびだす=to call out to
頼 / rely, ask / ライ / たの（む） / 16 / 頼む=たのむ=to ask for a favor;信頼=しんらい=trust
共 / together / キョウ / とも（に） / 6 / 共通=きょうつう=in common;共に=ともに=together with
供 / offer, attendant / キョウ / とも / 8 / 子供=こども=child;提供=ていきょう=offering
礼 / thanks, manners / レイ / － / 5 / お礼=おれい=thanks;失礼=しつれい=rude, excuse me`],
  ['talking', 'Talking and telling', `
説 / explain / セツ / と（く） / 14 / 説明=せつめい=explanation;小説=しょうせつ=novel
伝 / pass on / デン / つた（える）、つだ（う） / 6 / 伝える=つたえる=to tell, pass on;手伝う=てつだう=to help with work
告 / tell / コク / － / 7 / 報告=ほうこく=report;広告=こうこく=advertisement
報 / report / ホウ / － / 12 / 天気予報=てんきよほう=weather forecast;予報=よほう=forecast
声 / voice / セイ / こえ / 7 / 声=こえ=voice;音声=おんせい=sound of a voice
鳴 / cry, ring / メイ / な（く）、な（る） / 14 / 鳴る=なる=to ring;鳴く=なく=to cry (animals)
辞 / word, resign / ジ / や（める） / 13 / 辞書=じしょ=dictionary;辞める=やめる=to quit a job
由 / reason / ユウ、ユ / － / 5 / 理由=りゆう=reason;自由=じゆう=freedom`],
  ['promise', 'Promises and trust', `
約 / promise, about / ヤク / － / 9 / 約束=やくそく=promise;予約=よやく=reservation
束 / bundle / ソク / たば（ねる） / 7 / 花束=はなたば=bunch of flowers;束ねる=たばねる=to tie in a bundle
信 / believe / シン / － / 9 / 信じる=しんじる=to believe;自信=じしん=self-confidence
責 / blame / セキ / せ（める） / 11 / 責める=せめる=to blame;無責任=むせきにん=irresponsible
許 / allow / キョ / ゆる（す） / 11 / 許す=ゆるす=to forgive, allow;許可=きょか=permission
断 / refuse, cut / ダン / ことわ（る） / 11 / 断る=ことわる=to refuse;横断=おうだん=crossing
求 / request, seek / キュウ / もと（める） / 7 / 求める=もとめる=to ask for;求人=きゅうじん=job offer
必 / certain / ヒツ / かなら（ず） / 5 / 必ず=かならず=without fail;必要=ひつよう=necessary`],
  ['travel-1', 'Trips and transport', `
乗 / ride / ジョウ / の（る） / 9 / 乗る=のる=to get on;乗り物=のりもの=vehicle
降 / get off, fall / コウ / お（りる）、ふ（る） / 10 / 降りる=おりる=to get off;降る=ふる=to fall (rain, snow)
船 / ship / セン / ふね / 11 / 船=ふね=ship;風船=ふうせん=balloon
飛 / fly / ヒ / と（ぶ） / 9 / 飛ぶ=とぶ=to fly;飛行機=ひこうき=airplane
港 / harbor / コウ / みなと / 12 / 港=みなと=harbor;空港=くうこう=airport
路 / road / ロ / － / 13 / 道路=どうろ=road;線路=せんろ=railway track
席 / seat / セキ / － / 10 / 席=せき=seat;欠席=けっせき=absence
到 / arrive / トウ / － / 8 / 到着=とうちゃく=arrival;到着時刻=とうちゃくじこく=arrival time`],
  ['travel-2', 'On the way', `
登 / climb / トウ、ト / のぼ（る） / 12 / 登る=のぼる=to climb;登録=とうろく=registration
渡 / cross, hand over / ト / わた（る）、わた（す） / 12 / 渡る=わたる=to cross;渡す=わたす=to hand over
曲 / bend, tune / キョク / ま（がる） / 6 / 曲がる=まがる=to turn;曲=きょく=piece of music
追 / chase / ツイ / お（う） / 9 / 追う=おう=to chase;追加=ついか=an addition
越 / go over / エツ / こ（す） / 12 / 引っ越す=ひっこす=to move house;追い越す=おいこす=to overtake
途 / way / ト / － / 10 / 途中=とちゅう=on the way;用途=ようと=use, purpose
速 / fast / ソク / はや（い） / 10 / 速い=はやい=fast;高速道路=こうそくどうろ=expressway
遅 / slow, late / チ / おそ（い） / 12 / 遅い=おそい=slow, late;遅刻=ちこく=being late`],
  ['place-1', 'Places', `
所 / place / ショ / － / 8 / 場所=ばしょ=place;近所=きんじょ=neighborhood
園 / garden, park / エン / － / 13 / 公園=こうえん=park;動物園=どうぶつえん=zoo
庭 / garden / テイ / にわ / 10 / 庭=にわ=garden;家庭=かてい=home, household
宅 / home / タク / － / 6 / 自宅=じたく=one's own home;帰宅=きたく=returning home
窓 / window / ソウ / まど / 11 / 窓=まど=window;窓口=まどぐち=service counter
局 / office, bureau / キョク / － / 7 / 郵便局=ゆうびんきょく=post office;結局=けっきょく=after all
座 / sit / ザ / すわ（る） / 10 / 座る=すわる=to sit;座席=ざせき=seat (in a vehicle)
宿 / inn / シュク / やど / 11 / 宿=やど=inn;宿題=しゅくだい=homework`],
  ['place-2', 'Position', `
内 / inside / ナイ / － / 4 / 国内=こくない=inside the country;以内=いない=within
側 / side / ソク / かわ、がわ / 11 / 右側=みぎがわ=right side;内側=うちがわ=inner side
横 / side, horizontal / オウ / よこ / 15 / 横=よこ=side;横断歩道=おうだんほどう=pedestrian crossing
面 / face, surface / メン / おも / 9 / 画面=がめん=screen;面白い=おもしろい=interesting
向 / face toward / コウ / む（かう） / 6 / 向かう=むかう=to head for;方向=ほうこう=direction
頂 / top, receive / チョウ / いただ（く） / 11 / 頂上=ちょうじょう=mountain top;頂く=いただく=to receive (humble)
位 / rank, position / イ / くらい / 7 / 地位=ちい=position, status;単位=たんい=unit, credit
置 / put / チ / お（く） / 13 / 置く=おく=to put;位置=いち=location`],
  ['place-3', 'Near and far', `
都 / capital / ト、ツ / － / 11 / 都会=とかい=big city;都合=つごう=convenience
在 / exist / ザイ / あ（る） / 6 / 現在=げんざい=at present;存在=そんざい=existence
居 / be, live / キョ / い（る） / 8 / 居間=いま=living room;住居=じゅうきょ=dwelling
際 / occasion / サイ / きわ / 14 / 国際=こくさい=international;実際=じっさい=in reality
遠 / far / エン / とお（い） / 13 / 遠い=とおい=far;遠慮=えんりょ=holding back
深 / deep / シン / ふか（い） / 11 / 深い=ふかい=deep;深夜=しんや=late at night
太 / fat, thick / タイ、タ / ふと（る） / 4 / 太る=ふとる=to gain weight;太陽=たいよう=the sun
寄 / drop by / キ / よ（る） / 11 / 寄る=よる=to drop by;寄付=きふ=donation`],
  ['nature-1', 'Weather', `
晴 / clear weather / セイ / は（れる） / 12 / 晴れる=はれる=to clear up;快晴=かいせい=perfectly clear weather
雪 / snow / セツ / ゆき / 11 / 雪=ゆき=snow;新雪=しんせつ=fresh snow
寒 / cold / カン / さむ（い） / 12 / 寒い=さむい=cold (weather);寒気=さむけ=a chill
冷 / cold / レイ / つめ（たい） / 7 / 冷たい=つめたい=cold (to touch);冷蔵庫=れいぞうこ=refrigerator
吹 / blow / スイ / ふ（く） / 7 / 吹く=ふく=to blow;吹雪=ふぶき=snowstorm
陽 / sun / ヨウ / ひ / 12 / 陽気な=ようきな=cheerful;太陽光=たいようこう=sunlight
暗 / dark / アン / くら（い） / 13 / 暗い=くらい=dark;暗記=あんき=learning by heart
候 / climate / コウ / － / 10 / 気候=きこう=climate;候補=こうほ=candidate`],
  ['nature-2', 'Plants and animals', `
草 / grass / ソウ / くさ / 9 / 草=くさ=grass;草原=そうげん=grassland
葉 / leaf / ヨウ / は / 12 / 葉=は=leaf;紅葉=こうよう=autumn leaves
種 / seed, kind / シュ / たね / 14 / 種=たね=seed;種類=しゅるい=kind, type
類 / kind / ルイ / － / 18 / 書類=しょるい=documents;人類=じんるい=humankind
猫 / cat / ビョウ / ねこ / 11 / 猫=ねこ=cat;子猫=こねこ=kitten
馬 / horse / バ / うま / 10 / 馬=うま=horse;乗馬=じょうば=horse riding
景 / view / ケイ / － / 12 / 景色=けしき=scenery;風景=ふうけい=landscape
原 / field, origin / ゲン / はら / 10 / 原因=げんいん=cause;野原=のはら=field`],
  ['time-1', 'Time', `
期 / period / キ / － / 12 / 期間=きかん=period of time;期待=きたい=expectation
昔 / long ago / セキ / むかし / 8 / 昔=むかし=long ago;昔話=むかしばなし=old tale
昨 / last, previous / サク / － / 9 / 昨日=きのう=yesterday;昨年=さくねん=last year (formal)
次 / next / ジ / つぎ / 6 / 次=つぎ=next;目次=もくじ=table of contents
初 / first / ショ / はじ（め）、はじ（めて） / 7 / 初めて=はじめて=for the first time;最初=さいしょ=the beginning
末 / end / マツ / － / 5 / 週末=しゅうまつ=weekend;月末=げつまつ=end of the month
晩 / evening / バン / － / 12 / 晩=ばん=evening;今晩=こんばん=this evening
暮 / live, get dark / ボ / く（らす） / 14 / 暮らす=くらす=to live;夕暮れ=ゆうぐれ=dusk`],
  ['time-2', 'Now and later', `
現 / appear, present / ゲン / あらわ（れる） / 11 / 現れる=あらわれる=to appear;表現=ひょうげん=expression
刻 / carve, time / コク / きざ（む） / 8 / 時刻=じこく=time (on the clock);刻む=きざむ=to chop, carve
更 / renew, late / コウ / さら（に） / 7 / 更に=さらに=furthermore;変更=へんこう=a change (of plan)
未 / not yet / ミ / － / 5 / 未来=みらい=the future;未定=みてい=not decided yet
予 / beforehand / ヨ / － / 4 / 予習=よしゅう=preparing for a lesson;予想=よそう=prediction
歳 / years old / サイ / － / 13 / 五歳=ごさい=five years old;歳月=さいげつ=the passing years
幾 / how many / キ / いく（つ）、いく（ら） / 12 / 幾つ=いくつ=how many;幾ら=いくら=how much
限 / limit / ゲン / かぎ（る） / 9 / 限る=かぎる=to limit;期限=きげん=deadline`],
  ['change', 'Change and continue', `
変 / change, strange / ヘン / か（える） / 9 / 変える=かえる=to change (something);大変=たいへん=hard, terrible
続 / continue / ゾク / つづ（ける） / 13 / 続ける=つづける=to continue;手続き=てつづき=procedure
進 / advance / シン / すす（む） / 11 / 進む=すすむ=to go forward;進歩=しんぽ=progress
過 / pass, exceed / カ / す（ぎる） / 12 / 過ぎる=すぎる=to pass, exceed;過去=かこ=the past
残 / remain / ザン / のこ（る） / 10 / 残る=のこる=to remain;残業=ざんぎょう=overtime work
失 / lose / シツ / うしな（う） / 5 / 失う=うしなう=to lose (something important);失業=しつぎょう=unemployment
絶 / cut off / ゼツ / た（える） / 12 / 絶対に=ぜったいに=absolutely;絶える=たえる=to die out
亡 / die / ボウ / な（くなる） / 3 / 亡くなる=なくなる=to pass away;死亡=しぼう=death`],
  ['order', 'Order and number', `
回 / turn, times / カイ / まわ（る） / 6 / 回る=まわる=to go around;三回=さんかい=three times
列 / line / レツ / － / 6 / 列=れつ=line, row;行列=ぎょうれつ=long line of people
段 / step / ダン / － / 9 / 階段=かいだん=stairs;手段=しゅだん=means
積 / pile up / セキ / つ（む） / 16 / 積む=つむ=to pile up, load;面積=めんせき=area
両 / both / リョウ / － / 6 / 両方=りょうほう=both;両手=りょうて=both hands
差 / difference / サ / さ（す） / 10 / 差=さ=difference;差す=さす=to hold up (an umbrella)
程 / degree / テイ / ほど / 12 / 程度=ていど=degree, extent;日程=にってい=schedule of dates
等 / equal, class / トウ / ひと（しい） / 12 / 等しい=ひとしい=equal;平等=びょうどう=equality
杯 / cup / ハイ / － / 8 / 一杯=いっぱい=one cup, full;乾杯=かんぱい=cheers`],
  ['compare', 'Comparing', `
対 / against / タイ / － / 7 / 反対=はんたい=opposite, opposition;対象=たいしょう=target
反 / oppose / ハン / － / 4 / 違反=いはん=breaking a rule;反応=はんのう=reaction
似 / resemble / ジ / に（る） / 7 / 似る=にる=to look like;似合う=にあう=to suit
相 / mutual / ソウ / あい / 9 / 相手=あいて=the other person;相当=そうとう=considerable
他 / other / タ / ほか / 5 / 他=ほか=other;他人=たにん=other people, stranger
常 / usual / ジョウ / つね / 11 / 常に=つねに=always;日常=にちじょう=everyday
非 / not, wrong / ヒ / － / 8 / 非常に=ひじょうに=extremely;非難=ひなん=criticism
偶 / by chance / グウ / － / 11 / 偶然=ぐうぜん=by chance;偶数=ぐうすう=even number`],
  ['judging', 'Judging', `
判 / judge / ハン / － / 7 / 判断=はんだん=judgment;判子=はんこ=personal stamp
当 / hit, correct / トウ / あ（たる） / 6 / 当たる=あたる=to hit, win;本当=ほんとう=truth
否 / deny / ヒ / － / 7 / 否定=ひてい=denial;賛否=さんぴ=for and against
果 / result, fruit / カ / は（たす） / 8 / 結果=けっか=result;果物=くだもの=fruit
因 / cause / イン / － / 6 / 原因不明=げんいんふめい=cause unknown;要因=よういん=main factor
例 / example / レイ / － / 8 / 例えば=たとえば=for example;例外=れいがい=exception
適 / suitable / テキ / － / 14 / 適当=てきとう=suitable;快適=かいてき=comfortable
良 / good / リョウ / よ（い） / 7 / 良い=よい=good (formal);改良=かいりょう=improvement (of a product)
難 / difficult / ナン / むずか（しい） / 18 / 難しい=むずかしい=difficult;難民=なんみん=refugee`],
  ['study', 'Study and books', `
得 / gain / トク / え（る） / 11 / 得意=とくい=being good at;得る=える=to gain
努 / make an effort / ド / つと（める） / 7 / 努力=どりょく=effort;努める=つとめる=to try hard
慣 / get used to / カン / な（れる） / 14 / 慣れる=なれる=to get used to;習慣=しゅうかん=habit
育 / bring up / イク / そだ（てる） / 8 / 育てる=そだてる=to raise;教育=きょういく=education
達 / reach, plural / タツ / たち / 12 / 友達=ともだち=friend;上達=じょうたつ=improvement
示 / show / ジ、シ / しめ（す） / 5 / 示す=しめす=to show, point to;指示=しじ=instructions
指 / finger, point / シ / ゆび / 9 / 指=ゆび=finger;指定=してい=designated
易 / easy, trade / エキ、イ / やさ（しい） / 8 / 易しい=やさしい=easy;貿易=ぼうえき=foreign trade`],
  ['art', 'Art and shows', `
絵 / picture / エ / － / 12 / 絵=え=picture;絵本=えほん=picture book
形 / shape / ギョウ / かた、かたち / 7 / 形=かたち=shape;人形=にんぎょう=doll
演 / perform / エン / － / 14 / 演奏=えんそう=musical performance;講演=こうえん=lecture
舞 / dance / ブ / まい / 15 / 舞台=ぶたい=stage;見舞い=みまい=visit to a sick person
観 / look at / カン / － / 18 / 観客=かんきゃく=audience;観光客=かんこうきゃく=tourist
表 / surface, express / ヒョウ / あらわ（す） / 8 / 表=ひょう=table, chart;表す=あらわす=to express
神 / god / シン / かみ / 9 / 神=かみ=god;神社=じんじゃ=shrine
式 / ceremony, style / シキ / － / 6 / 結婚式=けっこんしき=wedding;正式=せいしき=official
御 / honorable / ゴ / おん / 12 / 御飯=ごはん=cooked rice, meal;御社=おんしゃ=your company (polite)`],
  ['daily-1', 'Daily life', `
洗 / wash / セン / あら（う） / 9 / 洗う=あらう=to wash;洗濯=せんたく=laundry
閉 / close / ヘイ / し（める） / 11 / 閉める=しめる=to close (something);閉店=へいてん=closing of a shop
掛 / hang / カイ / か（ける） / 11 / 掛ける=かける=to hang, sit on;出掛ける=でかける=to go out
押 / push / オウ / お（す） / 8 / 押す=おす=to push;押し入れ=おしいれ=closet
引 / pull / イン / ひ（く） / 4 / 引く=ひく=to pull;割引=わりびき=discount
折 / fold, break / セツ / お（る） / 7 / 折る=おる=to fold, break;右折=うせつ=right turn
抜 / pull out / バツ / ぬ（く）、ぬ（ける） / 7 / 抜く=ぬく=to pull out;抜ける=ぬける=to come out, fall out
落 / fall, drop / ラク / お（ちる） / 12 / 落ちる=おちる=to fall;落書き=らくがき=graffiti`],
  ['daily-2', 'Things at home', `
箱 / box / ソウ / はこ / 15 / 箱=はこ=box;ごみ箱=ごみばこ=trash can
靴 / shoes / カ / くつ / 13 / 靴=くつ=shoes;靴下=くつした=socks
酒 / alcohol / シュ / さけ / 10 / 酒=さけ=alcohol, sake;日本酒=にほんしゅ=Japanese sake
便 / convenient, mail / ベン、ビン / － / 9 / 便利=べんり=convenient;郵便=ゆうびん=mail
戻 / return / レイ / もど（る） / 7 / 戻る=もどる=to return, go back;払い戻し=はらいもどし=refund
返 / give back / ヘン / かえ（す） / 7 / 返す=かえす=to give back;返事=へんじ=reply
取 / take / シュ / と（る） / 8 / 取る=とる=to take;受け取る=うけとる=to receive
付 / attach / フ / つ（ける） / 5 / 付ける=つける=to attach, turn on;受付=うけつけ=reception`],
  ['action-1', 'Actions', `
受 / receive / ジュ / う（ける） / 8 / 受ける=うける=to receive, take (an exam);受験=じゅけん=taking an exam
放 / release / ホウ / はな（す） / 8 / 放す=はなす=to let go;放送=ほうそう=broadcast
散 / scatter / サン / ち（る） / 12 / 散る=ちる=to fall (petals);散歩=さんぽ=a walk
流 / flow / リュウ、ル / なが（れる） / 10 / 流れる=ながれる=to flow;流行=りゅうこう=fashion, trend
浮 / float / フ / う（く）、う（かぶ） / 10 / 浮く=うく=to float;浮かぶ=うかぶ=to float, come to mind
泳 / swim / エイ / およ（ぐ） / 8 / 泳ぐ=およぐ=to swim;水泳=すいえい=swimming
遊 / play / ユウ / あそ（ぶ） / 12 / 遊ぶ=あそぶ=to play;遊園地=ゆうえんち=amusement park
探 / look for / タン / さが（す） / 11 / 探す=さがす=to look for;探検=たんけん=exploration`],
  ['action-2', 'More actions', `
抱 / hold, hug / ホウ / だ（く）、かか（える） / 8 / 抱く=だく=to hold in the arms;抱える=かかえる=to carry, have (a problem)
留 / stay / リュウ / と（める） / 10 / 留学=りゅうがく=studying abroad;書留=かきとめ=registered mail
直 / fix, direct / ジキ / なお（す） / 8 / 直す=なおす=to repair;正直=しょうじき=honest
突 / thrust, sudden / トツ / つ（く） / 8 / 突然=とつぜん=suddenly;突く=つく=to poke
除 / remove / ジ / のぞ（く） / 10 / 除く=のぞく=to remove, exclude;掃除=そうじ=cleaning
処 / deal with / ショ / － / 5 / 処理=しょり=handling;処分=しょぶん=disposal
与 / give / ヨ / あた（える） / 3 / 与える=あたえる=to give;給与=きゅうよ=wages
精 / spirit, detail / セイ / － / 14 / 精神=せいしん=mind, spirit;精算=せいさん=fare adjustment`],
  ['connect', 'Connections', `
連 / take along, link / レン / つ（れる） / 10 / 連れる=つれる=to take (someone) along;連絡=れんらく=contact
関 / connection, gate / カン / － / 14 / 関心=かんしん=interest;玄関=げんかん=front entrance
交 / exchange, cross / コウ / まじ（わる） / 6 / 交通=こうつう=traffic;交換=こうかん=exchange
緒 / beginning, cord / ショ / － / 14 / 一緒に=いっしょに=together;内緒=ないしょ=secret
合 / fit, meet / ゴウ / あ（う）、あい / 6 / 合う=あう=to fit;具合が悪い=ぐあいがわるい=to feel unwell
参 / go, take part / サン / まい（る） / 8 / 参る=まいる=to go, come (humble);参考=さんこう=reference
和 / harmony, Japan / ワ / － / 8 / 和食=わしょく=Japanese food;平和=へいわ=peace
平 / flat / ヘイ / たい（ら）、ひら / 5 / 平日=へいじつ=weekday;平ら=たいら=flat`],
  ['value', 'Need and use', `
要 / need / ヨウ / い（る） / 9 / 要る=いる=to need;重要=じゅうよう=important
利 / profit / リ / － / 7 / 利用=りよう=use;利益=りえき=profit
件 / matter / ケン / － / 6 / 条件=じょうけん=condition, terms;事件=じけん=incident
性 / nature, sex / セイ / － / 8 / 性格=せいかく=personality;女性=じょせい=woman
格 / status / カク / － / 10 / 合格=ごうかく=passing an exam;価格=かかく=price (formal)
状 / state, letter / ジョウ / － / 7 / 状態=じょうたい=state, condition;招待状=しょうたいじょう=invitation card
容 / contain / ヨウ / － / 10 / 内容=ないよう=content;美容院=びよういん=hair salon
満 / full / マン / み（ちる） / 12 / 満足=まんぞく=satisfaction;満員=まんいん=full of people`],
  ['living', 'Life and living', `
命 / life, order / メイ / いのち / 8 / 命=いのち=life;命令=めいれい=an order
活 / lively / カツ / － / 9 / 活動=かつどう=activity;生活費=せいかつひ=living costs
存 / exist, know / ソン、ゾン / － / 6 / 保存=ほぞん=saving, keeping;ご存じ=ごぞんじ=knowing (polite)
実 / truth, fruit / ジツ / み / 8 / 実は=じつは=to tell the truth;事実=じじつ=fact
然 / so, as is / ゼン / － / 12 / 自然=しぜん=nature;全然=ぜんぜん=not at all
欠 / lack / ケツ / か（ける） / 4 / 欠ける=かける=to be missing, chipped;欠点=けってん=weak point
雑 / mixed / ザツ / － / 14 / 雑誌=ざっし=magazine;複雑=ふくざつ=complicated
米 / rice, America / ベイ、マイ / こめ / 6 / 米=こめ=rice (uncooked);米国=べいこく=the United States`],
]

// Word rows: word / reading / meaning
export const N3_VOCABULARY: List[] = [
  ['work-place', 'At the workplace', `履歴書 / りれきしょ / resume
正社員 / せいしゃいん / full-time employee
派遣社員 / はけんしゃいん / temporary staff
新人 / しんじん / new staff member
部下 / ぶか / person who works under you
担当者 / たんとうしゃ / person responsible
出張 / しゅっちょう / business trip
締め切り / しめきり / deadline for handing in
打ち上げ / うちあげ / party after finishing work
休暇 / きゅうか / time off, vacation
制限 / せいげん / limit, restriction
契約 / けいやく / contract`],
  ['factory', 'Factory and building site', `製品 / せいひん / product
部品 / ぶひん / part of a machine
倉庫 / そうこ / warehouse
在庫 / ざいこ / stock
修正 / しゅうせい / correction
不良品 / ふりょうひん / defective product
手順 / てじゅん / steps, procedure
図面 / ずめん / drawing, plan
床 / ゆか / floor
天井 / てんじょう / ceiling
屋根 / やね / roof
壁 / かべ / wall`],
  ['care-home', 'Care and hospital', `高齢者 / こうれいしゃ / elderly people
介護 / かいご / nursing care
患者 / かんじゃ / patient
車椅子 / くるまいす / wheelchair
体温 / たいおん / body temperature
血圧 / けつあつ / blood pressure
骨 / ほね / bone
筋肉 / きんにく / muscle
皮膚 / ひふ / skin
症状 / しょうじょう / symptom
診察 / しんさつ / medical examination
副作用 / ふくさよう / side effect`],
  ['office', 'Office and documents', `封筒 / ふうとう / envelope
切手 / きって / stamp
はがき / はがき / postcard
宛先 / あてさき / address on a letter
印鑑 / いんかん / seal, stamp for signing
署名 / しょめい / signature
速達 / そくたつ / express mail
身分証明書 / みぶんしょうめいしょ / ID card
在留カード / ざいりゅうカード / residence card
手数料 / てすうりょう / handling fee
申込書 / もうしこみしょ / application form to fill in
番地 / ばんち / house number`],
  ['bank', 'Bank and money', `口座 / こうざ / bank account
通帳 / つうちょう / bankbook
暗証番号 / あんしょうばんごう / PIN
両替 / りょうがえ / money exchange
貯金 / ちょきん / savings
振り込み / ふりこみ / bank transfer
税金 / ぜいきん / tax
年金 / ねんきん / pension
物価 / ぶっか / prices in general
支出 / ししゅつ / spending
領収書 / りょうしゅうしょ / receipt
小銭 / こぜに / small change`],
  ['travel', 'Train and travel', `改札口 / かいさつぐち / ticket gate
各駅停車 / かくえきていしゃ / local train
終点 / しゅうてん / last stop
指定席 / していせき / reserved seat
往復 / おうふく / round trip
片道 / かたみち / one way
時刻表 / じこくひょう / timetable
渋滞 / じゅうたい / traffic jam
通行止め / つうこうどめ / road closed
日帰り / ひがえり / day trip
宿泊 / しゅくはく / staying overnight
観光地 / かんこうち / tourist spot`],
  ['disaster', 'Disaster', `津波 / つなみ / tsunami
洪水 / こうずい / flood
停電 / ていでん / power cut
避難所 / ひなんじょ / shelter
避難訓練 / ひなんくんれん / evacuation drill
救急車 / きゅうきゅうしゃ / ambulance
消防車 / しょうぼうしゃ / fire engine
雷 / かみなり / thunder
警報 / けいほう / official alarm
震度 / しんど / strength of shaking
懐中電灯 / かいちゅうでんとう / flashlight
非常食 / ひじょうしょく / emergency food`],
  ['house', 'House and home', `家具 / かぐ / furniture
家電 / かでん / home appliances
電球 / でんきゅう / light bulb
毛布 / もうふ / blanket
枕 / まくら / pillow
洗剤 / せんざい / detergent
蛇口 / じゃぐち / tap
流し台 / ながしだい / kitchen sink
廊下 / ろうか / hallway
居酒屋 / いざかや / Japanese-style pub
敷金 / しききん / apartment deposit
大家 / おおや / landlord`],
  ['cooking', 'Cooking', `包丁 / ほうちょう / kitchen knife
鍋 / なべ / pot
お椀 / おわん / soup bowl
食器 / しょっき / dishes, tableware
醤油 / しょうゆ / soy sauce
油 / あぶら / cooking oil
酢 / す / vinegar
小麦粉 / こむぎこ / wheat flour
栄養 / えいよう / nutrition
冷凍 / れいとう / freezing
賞味期限 / しょうみきげん / best-before date
湯気 / ゆげ / steam`],
  ['people', 'People around us', `人間 / にんげん / human being
個人 / こじん / individual
大人 / おとな / adult
親友 / しんゆう / best friend
親戚 / しんせき / relatives
長男 / ちょうなん / oldest son
末っ子 / すえっこ / youngest child
孫 / まご / grandchild
仲間 / なかま / companion, teammate
知人 / ちじん / acquaintance
恋人 / こいびと / boyfriend or girlfriend
双子 / ふたご / twins`],
  ['heart', 'Mind and feelings', `気分 / きぶん / mood
やる気 / やるき / motivation
緊張 / きんちょう / nervousness
不満 / ふまん / dissatisfaction
後悔 / こうかい / regret
感動 / かんどう / being deeply moved
退屈 / たいくつ / boredom
我慢 / がまん / patience, putting up with
勇気 / ゆうき / courage
孤独 / こどく / loneliness
性質 / せいしつ / character of a thing
印象 / いんしょう / impression`],
  ['school', 'School and study', `教科書 / きょうかしょ / textbook
成績 / せいせき / grades
学年 / がくねん / school year
奨学金 / しょうがくきん / scholarship
塾 / じゅく / cram school
学費 / がくひ / school fees
発表 / はっぴょう / presentation
正解 / せいかい / correct answer
文章 / ぶんしょう / piece of writing
作品 / さくひん / a work (of art)
通訳 / つうやく / interpreter
翻訳 / ほんやく / translation`],
  ['society', 'News and society', `世論 / せろん / public opinion
選挙 / せんきょ / election
投票所 / とうひょうじょ / polling place
少子化 / しょうしか / falling birth rate
首都 / しゅと / capital city
地域 / ちいき / local area
環境 / かんきょう / environment
温暖化 / おんだんか / global warming
原料 / げんりょう / raw material
農家 / のうか / farmer
輸出 / ゆしゅつ / export
輸入 / ゆにゅう / import`],
  ['media', 'Media and technology', `記事 / きじ / article
見出し / みだし / headline
出版社 / しゅっぱんしゃ / publisher
著者 / ちょしゃ / author
録音 / ろくおん / sound recording
録画 / ろくが / video recording
検索 / けんさく / online search
送信 / そうしん / sending a message
受信 / じゅしん / receiving a message
添付 / てんぷ / attachment
画像 / がぞう / image
設定 / せってい / settings`],
  ['time', 'Time words', `再来年 / さらいねん / the year after next
翌日 / よくじつ / the following day
先日 / せんじつ / the other day
本日 / ほんじつ / today (formal)
当日 / とうじつ / the very day
前日 / ぜんじつ / the day before
月初め / つきはじめ / beginning of the month
年末 / ねんまつ / end of the year
祝日 / しゅくじつ / national holiday
夜明け / よあけ / dawn
正午 / しょうご / noon exactly
一生 / いっしょう / one's whole life`],
  ['how-1', 'Words that describe how', `すっかり / すっかり / completely
ぐっすり / ぐっすり / soundly (asleep)
うっかり / うっかり / carelessly
はっきり / はっきり / clearly
ぴったり / ぴったり / exactly, perfectly fitting
のんびり / のんびり / in a relaxed way
いらいら / いらいら / being irritated
わくわく / わくわく / being excited
どきどき / どきどき / heart beating fast
ぺらぺら / ぺらぺら / fluently
ぼんやり / ぼんやり / vaguely, absent-mindedly
こっそり / こっそり / secretly`],
  ['how-2', 'Useful adverbs', `ついに / ついに / finally, in the end
いつの間にか / いつのまにか / before one knows it
相変わらず / あいかわらず / as always
次第に / しだいに / gradually
主に / おもに / mainly
実際に / じっさいに / actually
直接 / ちょくせつ / directly
別々に / べつべつに / separately
なるべく / なるべく / as much as possible
せっかく / せっかく / with special effort
めったに / めったに / rarely (with a negative)
まるで / まるで / just as if`],
  ['connect', 'Joining ideas', `したがって / したがって / therefore
なぜなら / なぜなら / the reason is
一方 / いっぽう / on the other hand
その上 / そのうえ / on top of that
ただし / ただし / however, with one condition
要するに / ようするに / in short
そのため / そのため / for that reason
ところが / ところが / but to one's surprise
さて / さて / well, now
すなわち / すなわち / that is to say
あるいは / あるいは / or else
その代わり / そのかわり / instead of that`],
]

export const N3_VERBS: List[] = [
  ['daily', 'Everyday actions', `沸かす / わかす / to boil (water)
冷やす / ひやす / to cool down
温める / あたためる / to warm up
混ぜる / まぜる / to mix
焼く / やく / to grill, bake
炒める / いためる / to stir-fry
揚げる / あげる / to deep-fry
煮る / にる / to simmer
干す / ほす / to hang out to dry
畳む / たたむ / to fold (clothes)
拭く / ふく / to wipe
磨く / みがく / to polish, brush`],
  ['work', 'Working', `担当する / たんとうする / to be in charge of
扱う / あつかう / to handle
避ける / さける / to avoid
確かめる / たしかめる / to make sure
運び出す / はこびだす / to carry out
取り付ける / とりつける / to install
取り消す / とりけす / to cancel
間違える / まちがえる / to make a mistake
仕上げる / しあげる / to finish off (work)
引き受ける / ひきうける / to take on (a task)
取り替える / とりかえる / to replace
片付く / かたづく / to be tidied up`],
  ['pairs-1', 'It happens, someone does it 1', `燃える / もえる / to burn
燃やす / もやす / to burn (something)
減る / へる / to decrease
減らす / へらす / to reduce
増やす / ふやす / to increase (something)
残す / のこす / to leave behind
進める / すすめる / to move (something) forward
過ごす / すごす / to spend (time)
倒す / たおす / to knock over
流す / ながす / to let flow
治す / なおす / to cure
冷える / ひえる / to get cold`],
  ['pairs-2', 'It happens, someone does it 2', `折れる / おれる / to snap, be broken
破れる / やぶれる / to be torn
割る / わる / to break (glass), divide
切れる / きれる / to be cut, run out
汚れる / よごれる / to get dirty
汚す / よごす / to make dirty
乾く / かわく / to become dry
乾かす / かわかす / to dry (something)
濡れる / ぬれる / to get wet
伸びる / のびる / to grow longer
伸ばす / のばす / to stretch (something)
外れる / はずれる / to come off`],
  ['people', 'With other people', `付き合う / つきあう / to go out with, keep company
話し合う / はなしあう / to discuss together
助け合う / たすけあう / to help each other
誘う / さそう / to ask someone to join
断念する / だんねんする / to give up an idea
慰める / なぐさめる / to comfort
励ます / はげます / to encourage
従う / したがう / to follow, obey
尊敬する / そんけいする / to respect
見送る / みおくる / to see someone off
待ち合わせる / まちあわせる / to meet at a set place
裏切る / うらぎる / to betray`],
  ['thinking', 'Thinking and feeling', `気がつく / きがつく / to notice
気にする / きにする / to worry about
諦める / あきらめる / to give up
悩む / なやむ / to be troubled
飽きる / あきる / to get tired of
慌てる / あわてる / to panic, hurry
憧れる / あこがれる / to long for, admire
期待する / きたいする / to expect
想像する / そうぞうする / to imagine
誤解する / ごかいする / to misunderstand
納得する / なっとくする / to be convinced
思いつく / おもいつく / to come up with`],
  ['moving', 'Moving', `近づく / ちかづく / to come close
離れる / はなれる / to be apart, leave
通り過ぎる / とおりすぎる / to go past
滑る / すべる / to slip
転ぶ / ころぶ / to fall down
揺れる / ゆれる / to shake
移る / うつる / to move to, change to
積み上げる / つみあげる / to pile up
振り向く / ふりむく / to turn around
飛び出す / とびだす / to rush out
追いつく / おいつく / to catch up
ぶつかる / ぶつかる / to bump into`],
  ['suru', 'する verbs', `完成する / かんせいする / to be completed
成功する / せいこうする / to succeed
参加する / さんかする / to take part
報告する / ほうこくする / to report
検査する / けんさする / to inspect
交換する / こうかんする / to exchange
申請する / しんせいする / to apply officially
変更する / へんこうする / to change (a plan)
延期する / えんきする / to put off
中止する / ちゅうしする / to call off
募集する / ぼしゅうする / to look for (new people)
登録する / とうろくする / to register`],
]

export const N3_ADJECTIVES: List[] = [
  ['people', 'Describing people', `おとなしい / おとなしい / quiet, gentle
賢い / かしこい / wise, smart
厳しい / きびしい / strict
ずるい / ずるい / unfair, sly
しつこい / しつこい / too persistent
積極的な / せっきょくてきな / active, positive
消極的な / しょうきょくてきな / passive, holding back
正直な / しょうじきな / honest
わがままな / わがままな / selfish
明らかな / あきらかな / obvious
けちな / けちな / stingy
勤勉な / きんべんな / hardworking`],
  ['things', 'Describing things', `鋭い / するどい / sharp
緩い / ゆるい / loose
きつい / きつい / tight, hard
濃い / こい / dark (color), strong (taste)
詳しい / くわしい / detailed
細かい / こまかい / fine, small in size
新鮮な / しんせんな / fresh
豊かな / ゆたかな / rich, plentiful
清潔な / せいけつな / clean and hygienic
丈夫な / じょうぶな / strong, not easily broken
高価な / こうかな / expensive (formal)
派手な / はでな / showy, bright`],
  ['feeling', 'How it feels', `懐かしい / なつかしい / dear, bringing back memories
羨ましい / うらやましい / envious
悔しい / くやしい / frustrating (after losing)
もったいない / もったいない / wasteful
おかしい / おかしい / funny, strange
眩しい / まぶしい / too bright (light)
蒸し暑い / むしあつい / hot and humid
だるい / だるい / heavy and tired (body)
面倒くさい / めんどうくさい / bothersome
不思議な / ふしぎな / mysterious
幸せな / しあわせな / happy
楽しみな / たのしみな / looked forward to`],
]
