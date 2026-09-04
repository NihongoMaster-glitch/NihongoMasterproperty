export type KanaScript = 'hiragana' | 'katakana'
export type KanaGroup = 'seion' | 'dakuten' | 'handakuten' | 'yoon'

export interface KanaEntry {
  id: string
  hiragana: string
  katakana: string
  romaji: string
  group: KanaGroup
  row: string
}

// [romaji, hiragana, katakana, row]
const SEION: [string, string, string, string][] = [
  ['a', 'あ', 'ア', 'a'], ['i', 'い', 'イ', 'a'], ['u', 'う', 'ウ', 'a'], ['e', 'え', 'エ', 'a'], ['o', 'お', 'オ', 'a'],
  ['ka', 'か', 'カ', 'k'], ['ki', 'き', 'キ', 'k'], ['ku', 'く', 'ク', 'k'], ['ke', 'け', 'ケ', 'k'], ['ko', 'こ', 'コ', 'k'],
  ['sa', 'さ', 'サ', 's'], ['shi', 'し', 'シ', 's'], ['su', 'す', 'ス', 's'], ['se', 'せ', 'セ', 's'], ['so', 'そ', 'ソ', 's'],
  ['ta', 'た', 'タ', 't'], ['chi', 'ち', 'チ', 't'], ['tsu', 'つ', 'ツ', 't'], ['te', 'て', 'テ', 't'], ['to', 'と', 'ト', 't'],
  ['na', 'な', 'ナ', 'n'], ['ni', 'に', 'ニ', 'n'], ['nu', 'ぬ', 'ヌ', 'n'], ['ne', 'ね', 'ネ', 'n'], ['no', 'の', 'ノ', 'n'],
  ['ha', 'は', 'ハ', 'h'], ['hi', 'ひ', 'ヒ', 'h'], ['fu', 'ふ', 'フ', 'h'], ['he', 'へ', 'ヘ', 'h'], ['ho', 'ほ', 'ホ', 'h'],
  ['ma', 'ま', 'マ', 'm'], ['mi', 'み', 'ミ', 'm'], ['mu', 'む', 'ム', 'm'], ['me', 'め', 'メ', 'm'], ['mo', 'も', 'モ', 'm'],
  ['ya', 'や', 'ヤ', 'y'], ['yu', 'ゆ', 'ユ', 'y'], ['yo', 'よ', 'ヨ', 'y'],
  ['ra', 'ら', 'ラ', 'r'], ['ri', 'り', 'リ', 'r'], ['ru', 'る', 'ル', 'r'], ['re', 'れ', 'レ', 'r'], ['ro', 'ろ', 'ロ', 'r'],
  ['wa', 'わ', 'ワ', 'w'], ['wo', 'を', 'ヲ', 'w'],
  ['n', 'ん', 'ン', 'n-final'],
]

const DAKUTEN: [string, string, string, string][] = [
  ['ga', 'が', 'ガ', 'g'], ['gi', 'ぎ', 'ギ', 'g'], ['gu', 'ぐ', 'グ', 'g'], ['ge', 'げ', 'ゲ', 'g'], ['go', 'ご', 'ゴ', 'g'],
  ['za', 'ざ', 'ザ', 'z'], ['ji', 'じ', 'ジ', 'z'], ['zu', 'ず', 'ズ', 'z'], ['ze', 'ぜ', 'ゼ', 'z'], ['zo', 'ぞ', 'ゾ', 'z'],
  ['da', 'だ', 'ダ', 'd'], ['ji', 'ぢ', 'ヂ', 'd'], ['zu', 'づ', 'ヅ', 'd'], ['de', 'で', 'デ', 'd'], ['do', 'ど', 'ド', 'd'],
  ['ba', 'ば', 'バ', 'b'], ['bi', 'び', 'ビ', 'b'], ['bu', 'ぶ', 'ブ', 'b'], ['be', 'べ', 'ベ', 'b'], ['bo', 'ぼ', 'ボ', 'b'],
]

const HANDAKUTEN: [string, string, string, string][] = [
  ['pa', 'ぱ', 'パ', 'p'], ['pi', 'ぴ', 'ピ', 'p'], ['pu', 'ぷ', 'プ', 'p'], ['pe', 'ぺ', 'ペ', 'p'], ['po', 'ぽ', 'ポ', 'p'],
]

const YOON: [string, string, string, string][] = [
  ['kya', 'きゃ', 'キャ', 'ky'], ['kyu', 'きゅ', 'キュ', 'ky'], ['kyo', 'きょ', 'キョ', 'ky'],
  ['sha', 'しゃ', 'シャ', 'sh'], ['shu', 'しゅ', 'シュ', 'sh'], ['sho', 'しょ', 'ショ', 'sh'],
  ['cha', 'ちゃ', 'チャ', 'ch'], ['chu', 'ちゅ', 'チュ', 'ch'], ['cho', 'ちょ', 'チョ', 'ch'],
  ['nya', 'にゃ', 'ニャ', 'ny'], ['nyu', 'にゅ', 'ニュ', 'ny'], ['nyo', 'にょ', 'ニョ', 'ny'],
  ['hya', 'ひゃ', 'ヒャ', 'hy'], ['hyu', 'ひゅ', 'ヒュ', 'hy'], ['hyo', 'ひょ', 'ヒョ', 'hy'],
  ['mya', 'みゃ', 'ミャ', 'my'], ['myu', 'みゅ', 'ミュ', 'my'], ['myo', 'みょ', 'ミョ', 'my'],
  ['rya', 'りゃ', 'リャ', 'ry'], ['ryu', 'りゅ', 'リュ', 'ry'], ['ryo', 'りょ', 'リョ', 'ry'],
  ['gya', 'ぎゃ', 'ギャ', 'gy'], ['gyu', 'ぎゅ', 'ギュ', 'gy'], ['gyo', 'ぎょ', 'ギョ', 'gy'],
  ['ja', 'じゃ', 'ジャ', 'j'], ['ju', 'じゅ', 'ジュ', 'j'], ['jo', 'じょ', 'ジョ', 'j'],
  ['bya', 'びゃ', 'ビャ', 'by'], ['byu', 'びゅ', 'ビュ', 'by'], ['byo', 'びょ', 'ビョ', 'by'],
  ['pya', 'ぴゃ', 'ピャ', 'py'], ['pyu', 'ぴゅ', 'ピュ', 'py'], ['pyo', 'ぴょ', 'ピョ', 'py'],
]

function buildGroup(rows: [string, string, string, string][], group: KanaGroup): KanaEntry[] {
  return rows.map(([romaji, hiragana, katakana, row], i) => ({
    id: `${group}-${row}-${romaji}-${i}`,
    hiragana,
    katakana,
    romaji,
    group,
    row,
  }))
}

export const KANA: KanaEntry[] = [
  ...buildGroup(SEION, 'seion'),
  ...buildGroup(DAKUTEN, 'dakuten'),
  ...buildGroup(HANDAKUTEN, 'handakuten'),
  ...buildGroup(YOON, 'yoon'),
]

export const KANA_GROUP_LABELS: Record<KanaGroup, string> = {
  seion: 'Basic (清音)',
  dakuten: 'Voiced (濁音)',
  handakuten: 'Semi-voiced (半濁音)',
  yoon: 'Combo sounds (拗音)',
}
