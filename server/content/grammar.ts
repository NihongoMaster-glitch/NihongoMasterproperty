export interface GrammarExample {
  japanese: string
  reading: string
  translation: string
}

export interface GrammarLesson {
  id: string
  title: string
  subtitle: string
  explanation: string
  examples: GrammarExample[]
}

export const GRAMMAR_LESSONS: GrammarLesson[] = [
  {
    id: 'desu',
    title: '～です (desu)',
    subtitle: 'The polite "to be"',
    explanation:
      'です (desu) goes at the end of a sentence to politely state that something "is" something. It doesn\'t change for person or number — just attach it after a noun or adjective.',
    examples: [
      { japanese: '私は学生です。', reading: 'わたしはがくせいです。', translation: 'I am a student.' },
      { japanese: 'これは本です。', reading: 'これはほんです。', translation: 'This is a book.' },
      { japanese: '今日は月曜日です。', reading: 'きょうはげつようびです。', translation: 'Today is Monday.' },
    ],
  },
  {
    id: 'wa-particle',
    title: '～は (wa) — topic particle',
    subtitle: 'Marking what you\'re talking about',
    explanation:
      'は (written "ha" but pronounced "wa" as a particle) marks the topic of the sentence — what you\'re talking about. Think of it as "as for ___".',
    examples: [
      { japanese: '私は田中です。', reading: 'わたしはたなかです。', translation: 'As for me, I am Tanaka.' },
      { japanese: '猫は可愛いです。', reading: 'ねこはかわいいです。', translation: 'Cats are cute.' },
    ],
  },
  {
    id: 'ga-particle',
    title: '～が (ga) — subject particle',
    subtitle: 'Marking the grammatical subject',
    explanation:
      'が marks the subject of a sentence, often used to introduce new information or highlight exactly who/what does something, in contrast to は which sets the general topic.',
    examples: [
      { japanese: '誰が来ましたか。', reading: 'だれがきましたか。', translation: 'Who came?' },
      { japanese: '田中さんが来ました。', reading: 'たなかさんがきました。', translation: 'Tanaka came.' },
    ],
  },
  {
    id: 'wo-particle',
    title: '～を (wo/o) — object particle',
    subtitle: 'Marking the direct object',
    explanation:
      'を marks the direct object of a verb — the thing that receives the action. It\'s pronounced "o" even though written with the "wo" character.',
    examples: [
      { japanese: 'パンを食べます。', reading: 'パンをたべます。', translation: 'I eat bread.' },
      { japanese: '本を読みます。', reading: 'ほんをよみます。', translation: 'I read a book.' },
    ],
  },
  {
    id: 'ni-particle',
    title: '～に (ni) — time & destination',
    subtitle: 'Marking when or where to',
    explanation:
      'に marks a specific point in time, or the destination/target of movement or an action.',
    examples: [
      { japanese: '七時に起きます。', reading: 'しちじにおきます。', translation: 'I wake up at seven o\'clock.' },
      { japanese: '学校に行きます。', reading: 'がっこうにいきます。', translation: 'I go to school.' },
    ],
  },
  {
    id: 'masu-form',
    title: '～ます (masu) verb form',
    subtitle: 'The polite present/future tense',
    explanation:
      'The ～ます form is the polite way to conjugate verbs for present or future tense. Its negative is ～ません, and its past tense is ～ました.',
    examples: [
      { japanese: '毎日勉強します。', reading: 'まいにちべんきょうします。', translation: 'I study every day.' },
      { japanese: '昨日は勉強しませんでした。', reading: 'きのうはべんきょうしませんでした。', translation: 'I didn\'t study yesterday.' },
    ],
  },
  {
    id: 'i-adjectives',
    title: 'い-adjectives',
    subtitle: 'Adjectives ending in i',
    explanation:
      'い-adjectives end in い and conjugate on their own without です changing form for negatives. To negate: drop the final い and add くない. Example: 大きい → 大きくない.',
    examples: [
      { japanese: 'この部屋は大きいです。', reading: 'このへやはおおきいです。', translation: 'This room is big.' },
      { japanese: 'この部屋は大きくないです。', reading: 'このへやはおおきくないです。', translation: 'This room is not big.' },
    ],
  },
  {
    id: 'na-adjectives',
    title: 'な-adjectives',
    subtitle: 'Adjectives that need な before a noun',
    explanation:
      'な-adjectives act more like nouns. Before です they need no extra ending, but when placed directly before a noun they require な in between.',
    examples: [
      { japanese: 'ここは静かです。', reading: 'ここはしずかです。', translation: 'It is quiet here.' },
      { japanese: '静かな部屋。', reading: 'しずかなへや。', translation: 'A quiet room.' },
    ],
  },
  {
    id: 'question-ka',
    title: '～か (ka) — question marker',
    subtitle: 'Turning a statement into a question',
    explanation:
      'Adding か to the end of a sentence turns it into a question, without needing to change word order like in English.',
    examples: [
      { japanese: 'これは本ですか。', reading: 'これはほんですか。', translation: 'Is this a book?' },
      { japanese: '学生ですか。', reading: 'がくせいですか。', translation: 'Are you a student?' },
    ],
  },
]
