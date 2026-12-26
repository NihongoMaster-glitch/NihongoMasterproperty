export type VocabCategory =
  | 'greetings'
  | 'numbers'
  | 'people'
  | 'time'
  | 'food'
  | 'places'
  | 'verbs'
  | 'adjectives'

export interface VocabEntry {
  id: string
  japanese: string
  reading: string
  romaji: string
  meaning: string
  category: VocabCategory
  level: 'N5'
}

export const VOCAB_CATEGORY_LABELS: Record<VocabCategory, string> = {
  greetings: 'Greetings',
  numbers: 'Numbers',
  people: 'People & Family',
  time: 'Time',
  food: 'Food & Drink',
  places: 'Places',
  verbs: 'Verbs',
  adjectives: 'Adjectives',
}

const raw: Omit<VocabEntry, 'id' | 'level'>[] = [
  // Greetings
  { japanese: 'こんにちは', reading: 'こんにちは', romaji: 'konnichiwa', meaning: 'hello / good afternoon', category: 'greetings' },
  { japanese: 'おはよう', reading: 'おはよう', romaji: 'ohayou', meaning: 'good morning', category: 'greetings' },
  { japanese: 'こんばんは', reading: 'こんばんは', romaji: 'konbanwa', meaning: 'good evening', category: 'greetings' },
  { japanese: 'さようなら', reading: 'さようなら', romaji: 'sayounara', meaning: 'goodbye', category: 'greetings' },
  { japanese: 'ありがとう', reading: 'ありがとう', romaji: 'arigatou', meaning: 'thank you', category: 'greetings' },
  { japanese: 'すみません', reading: 'すみません', romaji: 'sumimasen', meaning: 'excuse me / sorry', category: 'greetings' },
  { japanese: 'はい', reading: 'はい', romaji: 'hai', meaning: 'yes', category: 'greetings' },
  { japanese: 'いいえ', reading: 'いいえ', romaji: 'iie', meaning: 'no', category: 'greetings' },
  // Numbers
  { japanese: '一', reading: 'いち', romaji: 'ichi', meaning: 'one', category: 'numbers' },
  { japanese: '二', reading: 'に', romaji: 'ni', meaning: 'two', category: 'numbers' },
  { japanese: '三', reading: 'さん', romaji: 'san', meaning: 'three', category: 'numbers' },
  { japanese: '四', reading: 'よん', romaji: 'yon', meaning: 'four', category: 'numbers' },
  { japanese: '五', reading: 'ご', romaji: 'go', meaning: 'five', category: 'numbers' },
  { japanese: '六', reading: 'ろく', romaji: 'roku', meaning: 'six', category: 'numbers' },
  { japanese: '七', reading: 'なな', romaji: 'nana', meaning: 'seven', category: 'numbers' },
  { japanese: '八', reading: 'はち', romaji: 'hachi', meaning: 'eight', category: 'numbers' },
  { japanese: '九', reading: 'きゅう', romaji: 'kyuu', meaning: 'nine', category: 'numbers' },
  { japanese: '十', reading: 'じゅう', romaji: 'juu', meaning: 'ten', category: 'numbers' },
  // People & Family
  { japanese: '私', reading: 'わたし', romaji: 'watashi', meaning: 'I / me', category: 'people' },
  { japanese: 'あなた', reading: 'あなた', romaji: 'anata', meaning: 'you', category: 'people' },
  { japanese: '友達', reading: 'ともだち', romaji: 'tomodachi', meaning: 'friend', category: 'people' },
  { japanese: '家族', reading: 'かぞく', romaji: 'kazoku', meaning: 'family', category: 'people' },
  { japanese: '母', reading: 'はは', romaji: 'haha', meaning: 'mother (own)', category: 'people' },
  { japanese: '父', reading: 'ちち', romaji: 'chichi', meaning: 'father (own)', category: 'people' },
  { japanese: '先生', reading: 'せんせい', romaji: 'sensei', meaning: 'teacher', category: 'people' },
  { japanese: '学生', reading: 'がくせい', romaji: 'gakusei', meaning: 'student', category: 'people' },
  // Time
  { japanese: '今日', reading: 'きょう', romaji: 'kyou', meaning: 'today', category: 'time' },
  { japanese: '明日', reading: 'あした', romaji: 'ashita', meaning: 'tomorrow', category: 'time' },
  { japanese: '昨日', reading: 'きのう', romaji: 'kinou', meaning: 'yesterday', category: 'time' },
  { japanese: '今', reading: 'いま', romaji: 'ima', meaning: 'now', category: 'time' },
  { japanese: '朝', reading: 'あさ', romaji: 'asa', meaning: 'morning', category: 'time' },
  { japanese: '夜', reading: 'よる', romaji: 'yoru', meaning: 'night', category: 'time' },
  { japanese: '週', reading: 'しゅう', romaji: 'shuu', meaning: 'week', category: 'time' },
  // Food & Drink
  { japanese: '水', reading: 'みず', romaji: 'mizu', meaning: 'water', category: 'food' },
  { japanese: 'お茶', reading: 'おちゃ', romaji: 'ocha', meaning: 'tea', category: 'food' },
  { japanese: 'ご飯', reading: 'ごはん', romaji: 'gohan', meaning: 'rice / meal', category: 'food' },
  { japanese: 'パン', reading: 'パン', romaji: 'pan', meaning: 'bread', category: 'food' },
  { japanese: '魚', reading: 'さかな', romaji: 'sakana', meaning: 'fish', category: 'food' },
  { japanese: '肉', reading: 'にく', romaji: 'niku', meaning: 'meat', category: 'food' },
  { japanese: '果物', reading: 'くだもの', romaji: 'kudamono', meaning: 'fruit', category: 'food' },
  // Places
  { japanese: '家', reading: 'いえ', romaji: 'ie', meaning: 'house / home', category: 'places' },
  { japanese: '学校', reading: 'がっこう', romaji: 'gakkou', meaning: 'school', category: 'places' },
  { japanese: '会社', reading: 'かいしゃ', romaji: 'kaisha', meaning: 'company / office', category: 'places' },
  { japanese: '駅', reading: 'えき', romaji: 'eki', meaning: 'station', category: 'places' },
  { japanese: '店', reading: 'みせ', romaji: 'mise', meaning: 'shop', category: 'places' },
  { japanese: '病院', reading: 'びょういん', romaji: 'byouin', meaning: 'hospital', category: 'places' },
  { japanese: '日本', reading: 'にほん', romaji: 'nihon', meaning: 'Japan', category: 'places' },
  // Verbs
  { japanese: '食べる', reading: 'たべる', romaji: 'taberu', meaning: 'to eat', category: 'verbs' },
  { japanese: '飲む', reading: 'のむ', romaji: 'nomu', meaning: 'to drink', category: 'verbs' },
  { japanese: '行く', reading: 'いく', romaji: 'iku', meaning: 'to go', category: 'verbs' },
  { japanese: '来る', reading: 'くる', romaji: 'kuru', meaning: 'to come', category: 'verbs' },
  { japanese: '見る', reading: 'みる', romaji: 'miru', meaning: 'to see / watch', category: 'verbs' },
  { japanese: '聞く', reading: 'きく', romaji: 'kiku', meaning: 'to listen / ask', category: 'verbs' },
  { japanese: '話す', reading: 'はなす', romaji: 'hanasu', meaning: 'to speak', category: 'verbs' },
  { japanese: '読む', reading: 'よむ', romaji: 'yomu', meaning: 'to read', category: 'verbs' },
  { japanese: '書く', reading: 'かく', romaji: 'kaku', meaning: 'to write', category: 'verbs' },
  { japanese: '買う', reading: 'かう', romaji: 'kau', meaning: 'to buy', category: 'verbs' },
  { japanese: 'する', reading: 'する', romaji: 'suru', meaning: 'to do', category: 'verbs' },
  { japanese: 'ある', reading: 'ある', romaji: 'aru', meaning: 'to exist (things)', category: 'verbs' },
  // Adjectives
  { japanese: '大きい', reading: 'おおきい', romaji: 'ookii', meaning: 'big', category: 'adjectives' },
  { japanese: '小さい', reading: 'ちいさい', romaji: 'chiisai', meaning: 'small', category: 'adjectives' },
  { japanese: '新しい', reading: 'あたらしい', romaji: 'atarashii', meaning: 'new', category: 'adjectives' },
  { japanese: '古い', reading: 'ふるい', romaji: 'furui', meaning: 'old (things)', category: 'adjectives' },
  { japanese: '良い', reading: 'いい', romaji: 'ii', meaning: 'good', category: 'adjectives' },
  { japanese: '楽しい', reading: 'たのしい', romaji: 'tanoshii', meaning: 'fun / enjoyable', category: 'adjectives' },
  { japanese: '難しい', reading: 'むずかしい', romaji: 'muzukashii', meaning: 'difficult', category: 'adjectives' },
  { japanese: '簡単', reading: 'かんたん', romaji: 'kantan', meaning: 'easy / simple', category: 'adjectives' },
]

export const VOCABULARY: VocabEntry[] = raw.map((entry, i) => ({
  ...entry,
  id: `vocab-${i}`,
  level: 'N5',
}))
