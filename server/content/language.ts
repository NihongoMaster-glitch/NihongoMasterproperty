import type { Block, Lesson, Question, SkillId, Word } from './types.ts'
import { makeLesson, readingQuestions, wordCards, wordQuestions, words, type RawQuestion } from './build.ts'
import { kanjiRows } from './kanji-rows.ts'
import { KANA, KANA_GROUP_LABELS } from './kana.ts'
import { VOCABULARY, VOCAB_CATEGORY_LABELS, type VocabCategory } from './vocabulary.ts'
import { GRAMMAR_LESSONS } from './grammar.ts'
import { N3 } from './n3/index.ts'
import { N2 } from './n2/index.ts'
import { N1 } from './n1/index.ts'
import { N4 } from './n4/index.ts'
import { N5 } from './n5/index.ts'

export const SKILLS: { id: SkillId; kanji: string; en: string; ja: string; about: string }[] = [
  { id: 'kanji', kanji: '漢字', en: 'Kanji', ja: '漢字', about: 'Look, trace, then write from memory.' },
  { id: 'adjectives', kanji: '形容詞', en: 'Adjectives', ja: '形容詞', about: 'Describe things and problems at work.' },
  { id: 'verbs', kanji: '動詞', en: 'Verbs', ja: '動詞', about: 'Actions, and the forms used in instructions.' },
  { id: 'vocabulary', kanji: '単語', en: 'Vocabulary', ja: '単語', about: 'Daily words first, then words for work.' },
  { id: 'grammar', kanji: '文法', en: 'Grammar', ja: '文法', about: 'One pattern at a time, with examples.' },
  { id: 'reading', kanji: '読む', en: 'Reading', ja: '読む', about: 'Signs, notices and work instructions.' },
  { id: 'speaking', kanji: '話す', en: 'Speaking', ja: '話す', about: 'Listen, repeat, and record yourself.' },
  { id: 'writing', kanji: '書く', en: 'Writing', ja: '書く', about: 'Kana by hand, then a work report for your teacher.' },
  { id: 'memorizing', kanji: '覚える', en: 'Memorizing', ja: '覚える', about: 'Add kana sets to your daily review.' },
]

const L = (skill: SkillId, n: string, l: Parameters<typeof makeLesson>[3]) => makeLesson(`${skill}.${n}`, 'language', skill, l)

const kanjiSets: [string, string, { exam: [string, string]; work: [string, string] }, string][] = [
  ['Safety', 'safety', { exam: ['{安全|あんぜん}のために、{何|なに}をしますか。', 'What do you do for safety? Look for the answer that prevents the danger first.'], work: ['{安全第一|あんぜんだいいち}', 'Safety first. You will see this on signs at building sites and factories.'] }, `
安 / safe, calm, cheap / アン / やす（い） / 6 / 安全=あんぜん=safety;安い=やすい=cheap
全 / all, whole / ゼン / まった（く） / 6 / 全部=ぜんぶ=all of it;全員=ぜんいん=everyone
危 / dangerous / キ / あぶ（ない） / 6 / 危険=きけん=danger;危ない=あぶない=dangerous
止 / stop / シ / と（まる）、と（める） / 4 / 止まる=とまる=to stop;禁止=きんし=not allowed`],
  ['Doors and signs', 'signs', { exam: ['「{立入禁止|たちいりきんし}」は、どういう{意味|いみ}ですか。', 'What does this sign mean? Learn 禁止, “not allowed”.'], work: ['ここから{入|はい}らないでください。', 'Please do not enter past here.'] }, `
入 / enter, put in / ニュウ / はい（る）、い（れる） / 2 / 入口=いりぐち=entrance;入れる=いれる=to put in
出 / go out, take out / シュツ / で（る）、だ（す） / 5 / 出口=でぐち=exit;出す=だす=to take out
口 / mouth, opening / コウ / くち / 3 / 口=くち=mouth;人口=じんこう=population
火 / fire / カ / ひ / 4 / 火=ひ=fire;火事=かじ=a fire (accident)`],
  ['Work and people', 'work', { exam: ['{作業|さぎょう}の{前|まえ}に、{何|なに}をしますか。', 'What do you do before the work? The answer is usually a check or a safety step.'], work: ['{作業|さぎょう}を{始|はじ}めます。', 'I will start the work.'] }, `
作 / make / サク、サ / つく（る） / 7 / 作業=さぎょう=work, a task;作る=つくる=to make
業 / business, work / ギョウ / わざ / 13 / 工業=こうぎょう=industry;農業=のうぎょう=agriculture
人 / person / ジン、ニン / ひと / 2 / 人=ひと=person;外国人=がいこくじん=foreign person
前 / before, in front / ゼン / まえ / 9 / 前=まえ=before, front;午前=ごぜん=morning, a.m.`],
  ['Numbers and time', 'time', { exam: ['{何時間|なんじかん}{働|はたら}きましたか。', 'How many hours did they work? Read the start and end times, then take away breaks.'], work: ['{八時半|はちじはん}に{集|あつ}まってください。', 'Please gather at half past eight.'] }, `
時 / time, hour / ジ / とき / 10 / 時間=じかん=time, hours;一時=いちじ=one o'clock
分 / minute, divide, understand / フン、ブン / わ（ける）、わ（かる） / 4 / 五分=ごふん=five minutes;分ける=わける=to separate
半 / half / ハン / なか（ば） / 5 / 半分=はんぶん=half;半年=はんとし=half a year
日 / day, sun / ニチ、ジツ / ひ、か / 4 / 休日=きゅうじつ=day off;毎日=まいにち=every day`],
  ['Materials', 'materials', { exam: ['どの{水|みず}を{使|つか}いますか。', 'Which water do you use? Read the label words in the picture.'], work: ['{土|つち}と{水|みず}を{確認|かくにん}してください。', 'Please check the soil and water.'] }, `
水 / water / スイ / みず / 4 / 水=みず=water;水道=すいどう=water supply
土 / soil, ground / ド、ト / つち / 3 / 土=つち=soil;土曜日=どようび=Saturday
木 / tree, wood / モク、ボク / き / 4 / 木=き=tree;木材=もくざい=lumber
金 / metal, money, gold / キン / かね / 8 / 金属=きんぞく=metal;お金=おかね=money`],
  ['Checking', 'checking', { exam: ['{機械|きかい}の{点検|てんけん}は、いつしますか。', 'When do you check the machine? Usually before starting work.'], work: ['{数|かず}を{確認|かくにん}しました。', 'I checked the number.'] }, `
見 / see, look / ケン / み（る） / 7 / 見る=みる=to look;見学=けんがく=a study visit
手 / hand / シュ / て / 4 / 手=て=hand;手袋=てぶくろ=gloves
使 / use / シ / つか（う） / 8 / 使う=つかう=to use;使用=しよう=use
点 / point, dot / テン / － / 9 / 点検=てんけん=inspection, check;点数=てんすう=score`],
]
const kanji = kanjiSets.map(([title, n, b, rows]) => {
  const items = kanjiRows(rows)
  const ws = items.flatMap((k) => k.words)
  return L('kanji', n, {
    title, summary: items.map((k) => k.char).join(' '),
    blocks: [...items, { type: 'bridge', exam: { jp: b.exam[0], en: b.exam[1] }, work: { jp: b.work[0], en: b.work[1] } }],
    extra: readingQuestions(`kanji.${n}`, 'Kanji readings', ws), cards: wordCards(ws),
  })
})

// ---- Word lists
const fromVocab = (c: VocabCategory): Word[] =>
  VOCABULARY.filter((v) => v.category === c).map((v) => ({ jp: v.japanese, reading: v.reading, en: v.meaning }))
const wordLesson = (skill: SkillId, n: string, title: string, topic: string, ws: Word[], blocks: Block[] = [], questions: RawQuestion[] = [], extra: Question[] = []) =>
  L(skill, n, { title, summary: `${ws.length} words`, blocks: [{ type: 'words', words: ws }, ...blocks], questions, extra: [...wordQuestions(`${skill}.${n}`, topic, ws), ...extra], cards: wordCards(ws) })

const vocabulary = [
  ...(['greetings', 'numbers', 'people', 'time', 'food', 'places'] as const).map((c) =>
    wordLesson('vocabulary', c, VOCAB_CATEGORY_LABELS[c], 'Daily words', fromVocab(c))),
  wordLesson('vocabulary', 'workplace', 'At the workplace', 'Workplace words', words(`
工場 / こうじょう / factory
現場 / げんば / work site
道具 / どうぐ / tool
機械 / きかい / machine
材料 / ざいりょう / materials
休憩 / きゅうけい / break
残業 / ざんぎょう / overtime
給料 / きゅうりょう / pay
同僚 / どうりょう / coworker
上司 / じょうし / boss, supervisor`), [{ type: 'bridge',
    exam: { jp: '{道具|どうぐ}は、どこに{置|お}きますか。', en: 'Where do you put the tools? Choose the fixed place, not the nearest one.' },
    work: { jp: '{休憩|きゅうけい}は{何時|なんじ}からですか。', en: 'What time is the break?' } }]),
  wordLesson('vocabulary', 'reporting', 'Reporting and safety', 'Workplace words', words(`
報告 / ほうこく / report
連絡 / れんらく / contact, let someone know
相談 / そうだん / asking for advice
事故 / じこ / accident
けが / けが / injury
保護具 / ほごぐ / protective equipment
安全靴 / あんぜんぐつ / safety shoes
非常口 / ひじょうぐち / emergency exit
消火器 / しょうかき / fire extinguisher
故障 / こしょう / breakdown, not working`), [
    { type: 'text', title: 'Hō-ren-sō', body: 'Workplaces in Japan ask everyone to do three things: 報告 (report what happened), 連絡 (let people know), and 相談 (ask before you decide). Together they are called ほうれんそう. Report bad news early, even when it is small.' },
    { type: 'bridge', exam: { jp: '{事故|じこ}がありました。はじめに{何|なに}をしますか。', en: 'There was an accident. What do you do first? Keep people safe, then report.' }, work: { jp: '{報告|ほうこく}があります。', en: 'I have something to report.' } }]),
]

const adjectives = [
  wordLesson('adjectives', 'basic', 'Basic adjectives', 'Adjective meanings', fromVocab('adjectives')),
  wordLesson('adjectives', 'problems', 'Describing a problem', 'Adjective meanings', words(`
熱い / あつい / hot (to touch)
冷たい / つめたい / cold (to touch)
重い / おもい / heavy
軽い / かるい / light
痛い / いたい / painful
危ない / あぶない / dangerous
汚い / きたない / dirty
滑りやすい / すべりやすい / slippery
大切な / たいせつな / important
必要な / ひつような / necessary`), [{ type: 'bridge',
    exam: { jp: '{床|ゆか}が{滑|すべ}りやすいです。どうしますか。', en: 'The floor is slippery. What do you do? Dry it or mark it before people walk there.' },
    work: { jp: '{手|て}が{痛|いた}いです。', en: 'My hand hurts. Say this at once if you are injured.' } }]),
  L('adjectives', 'forms', { title: 'Changing adjectives', summary: 'い and な types', blocks: [
    { type: 'text', title: 'い adjectives', body: 'Drop い and add くない for “not”, or かった for the past. 重い becomes 重くない and 重かった. いい is special: it becomes よくない and よかった.' },
    { type: 'text', title: 'な adjectives', body: 'Keep な before a noun: 必要な道具. At the end of a sentence use です, じゃないです or でした.' },
    { type: 'examples', lines: [
      { jp: 'この{箱|はこ}は{重|おも}くないです。', en: 'This box is not heavy.' },
      { jp: '{昨日|きのう}は{暑|あつ}かったです。', en: 'It was hot yesterday.' },
      { jp: 'これは{大切|たいせつ}な{書類|しょるい}です。', en: 'This is an important document.' }] }],
    questions: [
      ['Adjective forms', 'この{箱|はこ}は＿＿です。（{重|おも}い → not）', 'This box is not heavy.', [['{重|おも}くない', ''], ['{重|おも}いじゃない', ''], ['{重|おも}なくない', ''], ['{重|おも}かった', '']], 'For い adjectives, change い to くない.'],
      ['Adjective forms', '{昨日|きのう}は＿＿です。（{暑|あつ}い → past）', 'It was hot yesterday.', [['{暑|あつ}かった', ''], ['{暑|あつ}いでした', ''], ['{暑|あつ}くない', ''], ['{暑|あつ}な', '']], 'For the past, change い to かった.'],
      ['Adjective forms', '＿＿{道具|どうぐ}を{準備|じゅんび}してください。', 'Please prepare the necessary tools.', [['{必要|ひつよう}な', ''], ['{必要|ひつよう}い', ''], ['{必要|ひつよう}', ''], ['{必要|ひつよう}で', '']], 'な adjectives keep な before a noun.'],
      ['Adjective forms', '{天気|てんき}は＿＿です。（いい → not）', 'The weather is not good.', [['よくない', ''], ['いくない', ''], ['いいない', ''], ['よかった', '']], 'いい changes to よくない.'],
      ['Adjective forms', 'この{部屋|へや}は{静|しず}か＿＿。（not）', 'This room is not quiet.', [['じゃないです', ''], ['くないです', ''], ['ないです', ''], ['かったです', '']], '{静|しず}か is a な adjective, so “not” is じゃないです.'],
    ] }),
]

const verbs = [
  wordLesson('verbs', 'basic', 'Basic verbs', 'Verb meanings', fromVocab('verbs')),
  wordLesson('verbs', 'work', 'Verbs for work', 'Verb meanings', words(`
運ぶ / はこぶ / to carry
洗う / あらう / to wash
切る / きる / to cut
押す / おす / to push, press
引く / ひく / to pull
集める / あつめる / to collect
片付ける / かたづける / to tidy up
知らせる / しらせる / to tell, inform
確認する / かくにんする / to check
手伝う / てつだう / to help`), [{ type: 'bridge',
    exam: { jp: '{緊急|きんきゅう}のとき、どのボタンを{押|お}しますか。', en: 'Which button do you press in an emergency? The stop button.' },
    work: { jp: '{手伝|てつだ}ってください。', en: 'Please help me. Ask before you lift something heavy.' } }]),
  L('verbs', 'te-form', { title: 'The て form', summary: 'The form used in instructions', blocks: [
    { type: 'text', body: 'Most instructions at work use the て form with ください. Learn the change by group.' },
    { type: 'words', title: 'How it changes', words: words(`
使う → 使って / つかって / う・つ・る become って
運ぶ → 運んで / はこんで / む・ぶ・ぬ become んで
書く → 書いて / かいて / く becomes いて
押す → 押して / おして / す becomes して
止める → 止めて / とめて / group 2: る becomes て
する → して / して / irregular
来る → 来て / きて / irregular`) },
    { type: 'examples', lines: [{ jp: '{機械|きかい}を{止|と}めてください。', en: 'Please stop the machine.' }, { jp: 'ここに{名前|なまえ}を{書|か}いてください。', en: 'Please write your name here.' }] },
    { type: 'bridge', exam: { jp: '「{手|て}を{洗|あら}ってください」は、どういう{意味|いみ}ですか。', en: 'What does this instruction mean? Find the verb, then turn the て form back.' }, work: { jp: 'もう{一度|いちど}{言|い}ってください。', en: 'Please say it once more.' } }],
    questions: [
      ['Verb て form', '{機械|きかい}を＿＿ください。（{止|と}める）', 'Please stop the machine.', [['{止|と}めて', ''], ['{止|と}めって', ''], ['{止|と}んで', ''], ['{止|と}めいて', '']], 'Group 2 verbs drop る and add て.'],
      ['Verb て form', 'この{箱|はこ}を＿＿ください。（{運|はこ}ぶ）', 'Please carry this box.', [['{運|はこ}んで', ''], ['{運|はこ}って', ''], ['{運|はこ}びて', ''], ['{運|はこ}いて', '']], 'Verbs ending in ぶ change to んで.'],
      ['Verb て form', '{手|て}を＿＿ください。（{洗|あら}う）', 'Please wash your hands.', [['{洗|あら}って', ''], ['{洗|あら}いて', ''], ['{洗|あら}んで', ''], ['{洗|あら}て', '']], 'Verbs ending in う change to って.'],
      ['Verb て form', '{名前|なまえ}を＿＿ください。（{書|か}く）', 'Please write your name.', [['{書|か}いて', ''], ['{書|か}って', ''], ['{書|か}きて', ''], ['{書|か}んで', '']], 'Verbs ending in く change to いて.'],
      ['Verb て form', 'もう{一度|いちど}{確認|かくにん}＿＿ください。', 'Please check once more.', [['して', ''], ['しって', ''], ['すて', ''], ['しいて', '']], 'する becomes して.'],
    ] }),
  L('verbs', 'nai-form', { title: 'The ない form', summary: 'Telling someone not to', blocks: [
    { type: 'text', body: 'Use the ない form with でください for “please do not”. Group 1: change the last sound to its あ sound and add ない. Group 2: change る to ない. する becomes しない, 来る becomes 来ない (こない).' },
    { type: 'examples', lines: [{ jp: 'ここに{入|はい}らないでください。', en: 'Please do not enter here.' }, { jp: '{手|て}で{触|さわ}らないでください。', en: 'Please do not touch it with your hands.' }] },
    { type: 'bridge', exam: { jp: '「{使|つか}わないでください」と{書|か}いてあります。どうしますか。', en: 'A label says “Do not use”. Leave the item and ask.' }, work: { jp: '{無理|むり}をしないでください。', en: 'Please do not push yourself too hard.' } }],
    questions: [
      ['Verb ない form', 'ここに＿＿でください。（{入|はい}る）', 'Please do not enter here.', [['{入|はい}らない', ''], ['{入|はい}ない', ''], ['{入|はい}りない', ''], ['{入|はい}るない', '']], '{入|はい}る is group 1: る becomes らない.'],
      ['Verb ない form', 'この{道具|どうぐ}を＿＿でください。（{使|つか}う）', 'Please do not use this tool.', [['{使|つか}わない', ''], ['{使|つか}あない', ''], ['{使|つか}いない', ''], ['{使|つか}うない', '']], 'Verbs ending in う change to わない.'],
      ['Verb ない form', '{窓|まど}を＿＿でください。（{開|あ}ける）', 'Please do not open the window.', [['{開|あ}けない', ''], ['{開|あ}けらない', ''], ['{開|あ}かない', ''], ['{開|あ}けるない', '']], 'Group 2 verbs drop る and add ない.'],
      ['Verb ない form', '{無理|むり}を＿＿でください。（する）', 'Please do not overdo it.', [['しない', ''], ['すない', ''], ['さない', ''], ['するない', '']], 'する becomes しない.'],
      ['Verb ない form', 'ボタンを＿＿でください。（{押|お}す）', 'Please do not press the button.', [['{押|お}さない', ''], ['{押|お}しない', ''], ['{押|お}すない', ''], ['{押|お}せない', '']], 'Verbs ending in す change to さない.'],
    ] }),
]

const grammarQ: Record<string, RawQuestion[]> = {
  'desu': [['Particles and patterns', '{私|わたし}は{学生|がくせい}＿＿。', 'I am a student.', [['です', ''], ['ます', ''], ['を', ''], ['か', '']], 'Use です after a noun.']],
  'wa-particle': [['Particles and patterns', '{私|わたし}＿＿{田中|たなか}です。', 'I am Tanaka.', [['は', ''], ['を', ''], ['に', ''], ['か', '']], 'は marks what the sentence is about.']],
  'ga-particle': [['Particles and patterns', '{誰|だれ}＿＿{来|き}ましたか。', 'Who came?', [['が', ''], ['は', ''], ['を', ''], ['に', '']], 'Question words such as 誰 take が, not は.']],
  'wo-particle': [['Particles and patterns', '{本|ほん}＿＿{読|よ}みます。', 'I read a book.', [['を', ''], ['が', ''], ['に', ''], ['は', '']], 'を marks the thing the action is done to.']],
  'ni-particle': [
    ['Particles and patterns', '{八時|はちじ}＿＿{始|はじ}まります。', 'It starts at eight.', [['に', ''], ['を', ''], ['か', ''], ['が', '']], 'Clock times take に.'],
    ['Particles and patterns', '{倉庫|そうこ}＿＿{行|い}きます。', 'I go to the warehouse.', [['に', ''], ['を', ''], ['か', ''], ['が', '']], 'に marks where you are going.']],
  'masu-form': [
    ['Particles and patterns', '{毎日|まいにち}{水|みず}を＿＿。（{飲|の}む）', 'I drink water every day.', [['{飲|の}みます', ''], ['{飲|の}むます', ''], ['{飲|の}まます', ''], ['{飲|の}ります', '']], 'Group 1 verbs change to the い sound before ます.']],
  'i-adjectives': [
    ['Adjective forms', '＿＿{箱|はこ}を{運|はこ}びます。', 'I carry a heavy box.', [['{重|おも}い', ''], ['{重|おも}いな', ''], ['{重|おも}な', ''], ['{重|おも}いの', '']], 'い adjectives go straight before the noun.']],
  'na-adjectives': [
    ['Adjective forms', 'ここは{静|しず}か＿＿{部屋|へや}です。', 'This is a quiet room.', [['な', ''], ['い', ''], ['を', ''], ['に', '']], 'な adjectives need な before a noun.']],
  'question-ka': [
    ['Particles and patterns', 'これは{安全|あんぜん}です＿＿。', 'Is this safe?', [['か', ''], ['を', ''], ['に', ''], ['は', '']], 'か at the end makes a polite question.']],
}
const grammar = [
  ...GRAMMAR_LESSONS.map((g) => L('grammar', g.id, { title: g.title, summary: g.subtitle,
    blocks: [{ type: 'text', body: g.explanation }, { type: 'examples', lines: g.examples.map((e) => ({ jp: `{${e.japanese}|${e.reading}}`, en: e.translation })) }],
    questions: grammarQ[g.id] })),
  L('grammar', 'must', { title: '～てはいけません・～なければなりません', summary: 'Must not, and must', blocks: [
    { type: 'text', body: 'て form + はいけません means you must not do it. ない form without い + ければなりません means you must do it. Both are common in rules and exam questions.' },
    { type: 'examples', lines: [{ jp: 'ここでたばこを{吸|す}ってはいけません。', en: 'You must not smoke here.' }, { jp: 'ヘルメットをかぶらなければなりません。', en: 'You must wear a helmet.' }] },
    { type: 'bridge', exam: { jp: 'してはいけないことは、どれですか。', en: 'Which one must you NOT do? Many students miss this and choose a correct action.' }, work: { jp: 'ここで{食|た}べてもいいですか。', en: 'May I eat here? Ask before you do.' } }],
    questions: [
      ['Rules: must and must not', '「{入|はい}ってはいけません」の{意味|いみ}は？', 'What does 入ってはいけません mean?', [['You must not enter', ''], ['You must enter', ''], ['You may enter', ''], ['Please enter', '']], '～てはいけません means “must not”.'],
      ['Rules: must and must not', '「{手|て}を{洗|あら}わなければなりません」の{意味|いみ}は？', 'What does this mean?', [['You must wash your hands', ''], ['You must not wash your hands', ''], ['You do not need to wash your hands', ''], ['You washed your hands', '']], '～なければなりません means “must”.'],
      ['Rules: must and must not', '「ここで{食|た}べてもいいです」の{意味|いみ}は？', 'What does this mean?', [['You may eat here', ''], ['You must not eat here', ''], ['You must eat here', ''], ['You ate here', '']], '～てもいいです gives permission.'],
    ] }),
  L('grammar', 'tara', { title: '～たら', summary: 'When or if something happens', blocks: [
    { type: 'text', body: 'た form + ら means “when” or “if”. Workplaces use it to say what to do in a certain case.' },
    { type: 'examples', lines: [{ jp: '{終|お}わったら、{片付|かたづ}けてください。', en: 'When you finish, please tidy up.' }, { jp: '{困|こま}ったら、{相談|そうだん}してください。', en: 'If you have a problem, please ask for advice.' }] }],
    questions: [
      ['Particles and patterns', '{仕事|しごと}が＿＿、{報告|ほうこく}してください。', 'When the work is finished, please report.', [['{終|お}わったら', ''], ['{終|お}わりたら', ''], ['{終|お}わるたら', ''], ['{終|お}わてら', '']], 'Use the た form, then ら: 終わった → 終わったら.'],
      ['Particles and patterns', '「{困|こま}ったら、{相談|そうだん}してください」の{意味|いみ}は？', 'What does this mean?', [['If you have a problem, ask for advice', ''], ['Do not ask for advice', ''], ['I asked for advice because I had a problem', ''], ['Solve the problem yourself', '']], '～たら gives the condition: “if you have a problem”.'],
    ] }),
]

const reading = [
  L('reading', 'safety-notice', { title: 'A safety notice', summary: 'What to wear in the factory', blocks: [
    { type: 'passage', jp: ['{工場|こうじょう}に{入|はい}る{人|ひと}へ', '{工場|こうじょう}の{中|なか}では、{必|かなら}ずヘルメットと{安全靴|あんぜんぐつ}を{身|み}につけてください。', '{機械|きかい}が{動|うご}いているときは、{近|ちか}くに{行|い}かないでください。', 'けがをしたときは、すぐにリーダーに{知|し}らせてください。'], en: 'To people entering the factory. Always wear a helmet and safety shoes inside. Do not go near machines while they are moving. If you are injured, tell the leader at once.' }],
    questions: [
      ['Reading notices', '{工場|こうじょう}の{中|なか}で{必要|ひつよう}なものは{何|なに}ですか。', 'What do you need inside the factory?', [['ヘルメットと{安全靴|あんぜんぐつ}', 'A helmet and safety shoes'], ['{手袋|てぶくろ}だけ', 'Gloves only'], ['かさ', 'An umbrella'], ['スマートフォン', 'A smartphone']], 'The second line says to always wear both.'],
      ['Reading notices', 'けがをしたら、どうしますか。', 'What do you do if you are injured?', [['すぐにリーダーに{知|し}らせる', 'Tell the leader at once'], ['{家|いえ}に{帰|かえ}ってから{電話|でんわ}する', 'Call after going home'], ['{何|なに}も{言|い}わない', 'Say nothing'], ['{明日|あした}{知|し}らせる', 'Tell someone tomorrow']], 'すぐに means “at once”.'],
      ['Reading notices', '{機械|きかい}が{動|うご}いているとき、してはいけないことは？', 'What must you not do while machines are moving?', [['{近|ちか}くに{行|い}く', 'Go near them'], ['{離|はな}れて{待|ま}つ', 'Wait at a distance'], ['ヘルメットをかぶる', 'Wear a helmet'], ['リーダーに{聞|き}く', 'Ask the leader']], '{近|ちか}くに{行|い}かないでください means “do not go near”.'],
    ] }),
  L('reading', 'morning-meeting', { title: 'Morning safety meeting', summary: 'Today’s plan from the leader', blocks: [
    { type: 'passage', jp: ['おはようございます。{今日|きょう}の{作業|さぎょう}を{説明|せつめい}します。', '{午前|ごぜん}は{倉庫|そうこ}の{掃除|そうじ}をします。{午後|ごご}は{荷物|にもつ}を{運|はこ}びます。', '{今日|きょう}はとても{暑|あつ}いですから、{一時間|いちじかん}に{一回|いっかい}{休|やす}んで、{水|みず}を{飲|の}んでください。', '{気分|きぶん}が{悪|わる}くなったら、すぐに{言|い}ってください。'], en: 'Good morning. I will explain today’s work. In the morning we clean the warehouse. In the afternoon we carry loads. It is very hot today, so rest once an hour and drink water. If you feel unwell, say so at once.' }],
    questions: [
      ['Reading notices', '{午後|ごご}の{作業|さぎょう}は{何|なに}ですか。', 'What is the afternoon work?', [['{荷物|にもつ}を{運|はこ}ぶ', 'Carry loads'], ['{倉庫|そうこ}を{掃除|そうじ}する', 'Clean the warehouse'], ['{会議|かいぎ}をする', 'Hold a meeting'], ['{機械|きかい}を{直|なお}す', 'Repair a machine']], '{午前|ごぜん} is morning and {午後|ごご} is afternoon.'],
      ['Reading notices', 'どのくらい{休|やす}みますか。', 'How often do you rest?', [['{一時間|いちじかん}に{一回|いっかい}', 'Once an hour'], ['{一日|いちにち}に{一回|いっかい}', 'Once a day'], ['{二時間|にじかん}に{一回|いっかい}', 'Once every two hours'], ['{休|やす}まない', 'No rest']], '{一時間|いちじかん}に{一回|いっかい} means once an hour.'],
      ['Reading notices', '{気分|きぶん}が{悪|わる}いとき、どうしますか。', 'What do you do if you feel unwell?', [['すぐに{言|い}う', 'Say so at once'], ['{作業|さぎょう}が{終|お}わるまで{待|ま}つ', 'Wait until the work is done'], ['{一人|ひとり}で{帰|かえ}る', 'Go home alone'], ['{水|みず}を{飲|の}まない', 'Do not drink water']], 'Heat illness gets worse quickly, so tell someone at once.'],
    ] }),
  L('reading', 'work-instruction', { title: 'A work instruction', summary: 'Steps in order', blocks: [
    { type: 'passage', jp: ['{作業手順|さぎょうてじゅん}', '１．{電源|でんげん}を{切|き}ります。', '２．{手袋|てぶくろ}をします。', '３．ブラシで{機械|きかい}のごみを{取|と}ります。', '４．きれいになったか{確認|かくにん}して、{記録|きろく}を{書|か}きます。'], en: 'Work procedure. 1. Turn off the power. 2. Put on gloves. 3. Remove dirt from the machine with a brush. 4. Check that it is clean and write the record.' }],
    questions: [
      ['Order of work', 'はじめに{何|なに}をしますか。', 'What do you do first?', [['{電源|でんげん}を{切|き}る', 'Turn off the power'], ['{記録|きろく}を{書|か}く', 'Write the record'], ['ごみを{取|と}る', 'Remove the dirt'], ['{手袋|てぶくろ}をする', 'Put on gloves']], 'Step 1 is to turn off the power, so the machine cannot start.'],
      ['Order of work', 'ごみを{取|と}ったあとで、{何|なに}をしますか。', 'What do you do after removing the dirt?', [['{確認|かくにん}して{記録|きろく}を{書|か}く', 'Check and write the record'], ['{電源|でんげん}を{切|き}る', 'Turn off the power'], ['{手袋|てぶくろ}をする', 'Put on gloves'], ['すぐに{帰|かえ}る', 'Go home at once']], 'Step 4 follows step 3: check, then record.'],
    ] }),
]

const speaking = [
  L('speaking', 'broken-tool', { title: 'Reporting a broken tool', summary: 'Tell your leader', blocks: [
    { type: 'speak', title: 'Listen, then say your lines aloud', lines: [
      { who: 'You', jp: 'すみません、{今|いま}よろしいですか。', en: 'Excuse me, do you have a moment?' },
      { who: 'Leader', jp: 'はい、どうしましたか。', en: 'Yes, what is the matter?' },
      { who: 'You', jp: 'この{道具|どうぐ}がこわれています。', en: 'This tool is broken.' },
      { who: 'Leader', jp: 'わかりました。{使|つか}わないでください。', en: 'I see. Please do not use it.' },
      { who: 'You', jp: 'はい、わかりました。ありがとうございます。', en: 'Yes, I understand. Thank you.' }] }] }),
  L('speaking', 'ask-again', { title: 'Asking again', summary: 'When you do not understand', blocks: [
    { type: 'speak', title: 'Listen, then say your lines aloud', lines: [
      { who: 'Leader', jp: 'この{箱|はこ}を{二階|にかい}に{運|はこ}んでください。', en: 'Please carry this box to the second floor.' },
      { who: 'You', jp: 'すみません、もう{一度|いちど}ゆっくり{言|い}ってください。', en: 'Sorry, please say it once more, slowly.' },
      { who: 'Leader', jp: 'この{箱|はこ}を、{二階|にかい}に、{運|はこ}んでください。', en: 'Please carry this box, to the second floor.' },
      { who: 'You', jp: '{二階|にかい}ですね。わかりました。', en: 'The second floor, right? I understand.' }] },
    { type: 'text', body: 'Repeating the key word with ですね shows what you understood. It is better than only saying はい.' }] }),
  L('speaking', 'absence', { title: 'Calling in sick', summary: 'A phone call to work', blocks: [
    { type: 'speak', title: 'Listen, then say your lines aloud', lines: [
      { who: 'You', jp: 'おはようございます。サントスです。', en: 'Good morning. This is Santos. (Use your own name.)' },
      { who: 'Leader', jp: 'おはようございます。どうしましたか。', en: 'Good morning. What is the matter?' },
      { who: 'You', jp: '{熱|ねつ}がありますから、{今日|きょう}{休|やす}みたいです。', en: 'I have a fever, so I would like to take today off.' },
      { who: 'Leader', jp: 'わかりました。お{大事|だいじ}に。', en: 'I understand. Get well soon.' }] }] }),
]

const rows: [string, string][] = [['a-ka', 'あ い う え お か き く け こ'], ['sa-ta', 'さ し す せ そ た ち つ て と'], ['na-ha', 'な に ぬ ね の は ひ ふ へ ほ'], ['ma-wa', 'ま み む め も や ゆ よ ら り る れ ろ わ を ん']]
const kataRows: [string, string][] = [['kata-a-ka', 'ア イ ウ エ オ カ キ ク ケ コ'], ['kata-sa-ta', 'サ シ ス セ ソ タ チ ツ テ ト'], ['kata-na-ha', 'ナ ニ ヌ ネ ノ ハ ヒ フ ヘ ホ'], ['kata-ma-wa', 'マ ミ ム メ モ ヤ ユ ヨ ラ リ ル レ ロ ワ ヲ ン']]
const romaji = new Map(KANA.flatMap((k) => [[k.hiragana, k.romaji], [k.katakana, k.romaji]] as [string, string][]))
const writing = [
  ...[...rows, ...kataRows].map(([n, chars]) => L('writing', n, {
    title: `${n.startsWith('kata') ? 'Katakana' : 'Hiragana'}: ${chars.split(' ')[0]} to ${chars.split(' ').at(-1)}`, summary: chars,
    blocks: [{ type: 'trace', chars: chars.split(' ').map((c) => ({ char: c, reading: romaji.get(c) ?? '' })) }] })),
  L('writing', 'work-report', { title: 'A daily work report', summary: 'Your teacher will read this', blocks: [
    { type: 'text', body: 'Write three or four sentences about today: what you did, what happened, and what you will do tomorrow. Use です and ます.' },
    { type: 'compose', prompt: 'Write your report in Japanese.', example: { jp: '{今日|きょう}は{倉庫|そうこ}を{掃除|そうじ}しました。{道具|どうぐ}が{一|ひと}つこわれていました。リーダーに{報告|ほうこく}しました。{明日|あした}は{荷物|にもつ}を{運|はこ}びます。', en: 'Today I cleaned the warehouse. One tool was broken. I reported it to the leader. Tomorrow I will carry loads.' } }] }),
  L('writing', 'self-introduction', { title: 'Introducing yourself', summary: 'Your teacher will read this', blocks: [
    { type: 'text', body: 'Write four or five sentences to introduce yourself at a new workplace.' },
    { type: 'compose', prompt: 'Write your introduction in Japanese.', example: { jp: 'はじめまして。サントスです。フィリピンから{来|き}ました。{農業|のうぎょう}の{仕事|しごと}をします。よろしくお{願|ねが}いします。', en: 'Nice to meet you. I am Santos. I came from the Philippines. I will work in agriculture. I look forward to working with you.' } }] }),
]

const memorizing = (['seion', 'dakuten', 'handakuten', 'yoon'] as const).flatMap((g) => (['hiragana', 'katakana'] as const).map((s) => {
  const items = KANA.filter((k) => k.group === g)
  return L('memorizing', `${s}-${g}`, {
    title: `${s === 'hiragana' ? 'Hiragana' : 'Katakana'}: ${KANA_GROUP_LABELS[g]}`, summary: `${items.length} cards for My Daily Review`,
    blocks: [{ type: 'text', body: 'Read through the set once, then finish the lesson. The cards join My Daily Review and come back after 1, 2, 4, 8 and 16 days as you remember them.' },
      { type: 'words', words: items.map((k) => ({ jp: k[s], reading: k.romaji, en: '' })) }],
    cards: items.map((k) => ({ id: `kana:${k[s]}`, front: k[s], reading: k.romaji, meaning: s === 'hiragana' ? 'Hiragana' : 'Katakana' })) })
}))

export const LANGUAGE_LESSONS: Lesson[] = [
  ...kanji, ...N5.kanji, ...N4.kanji, ...N3.kanji, ...N2.kanji, ...N1.kanji, ...adjectives, ...N5.adjectives, ...N4.adjectives, ...N3.adjectives, ...N2.adjectives, ...N1.adjectives, ...verbs, ...N5.verbs, ...N4.verbs, ...N3.verbs, ...N2.verbs, ...N1.verbs, ...vocabulary, ...N5.vocabulary, ...N4.vocabulary, ...N3.vocabulary, ...N2.vocabulary, ...N1.vocabulary, ...grammar, ...N5.grammar, ...N4.grammar, ...N3.grammar, ...N2.grammar, ...N1.grammar,
  ...reading, ...N5.reading, ...N4.reading, ...N3.reading, ...N2.reading, ...N1.reading, ...speaking, ...N5.speaking, ...N4.speaking, ...N3.speaking, ...N2.speaking, ...N1.speaking, ...writing, ...N5.writing, ...N4.writing, ...N3.writing, ...N2.writing, ...N1.writing, ...memorizing,
]
