export interface Category { slug: string; kanji: string; en: string; ja: string; levels: (1 | 2)[] }

// Fields checked 26 December 2026 against Immigration Services Agency material. Recheck every three months.
export const CATEGORIES: Category[] = [
  { slug: 'nursing-care', kanji: '介', en: 'Nursing care', ja: '介護', levels: [1] },
  { slug: 'building-cleaning', kanji: '清', en: 'Building cleaning', ja: 'ビルクリーニング', levels: [1, 2] },
  { slug: 'linen-supply', kanji: '布', en: 'Linen supply', ja: 'リネンサプライ', levels: [1] },
  { slug: 'manufacturing', kanji: '工', en: 'Industrial product manufacturing', ja: '工業製品製造業', levels: [1, 2] },
  { slug: 'construction', kanji: '建', en: 'Construction', ja: '建設', levels: [1, 2] },
  { slug: 'shipbuilding', kanji: '船', en: 'Shipbuilding and ship machinery', ja: '造船・舶用工業', levels: [1, 2] },
  { slug: 'automobile-repair', kanji: '車', en: 'Automobile repair and maintenance', ja: '自動車整備', levels: [1, 2] },
  { slug: 'aviation', kanji: '空', en: 'Aviation', ja: '航空', levels: [1, 2] },
  { slug: 'accommodation', kanji: '宿', en: 'Accommodation', ja: '宿泊', levels: [1, 2] },
  { slug: 'automobile-transport', kanji: '運', en: 'Automobile transportation', ja: '自動車運送業', levels: [1] },
  { slug: 'railway', kanji: '鉄', en: 'Railway', ja: '鉄道', levels: [1] },
  { slug: 'warehousing', kanji: '倉', en: 'Logistics warehousing', ja: '物流倉庫', levels: [1] },
  { slug: 'agriculture', kanji: '農', en: 'Agriculture', ja: '農業', levels: [1, 2] },
  { slug: 'fishery', kanji: '漁', en: 'Fishery and aquaculture', ja: '漁業', levels: [1, 2] },
  { slug: 'food-manufacturing', kanji: '食', en: 'Food and beverage manufacturing', ja: '飲食料品製造業', levels: [1, 2] },
  { slug: 'food-service', kanji: '店', en: 'Food service', ja: '外食業', levels: [1, 2] },
  { slug: 'forestry', kanji: '林', en: 'Forestry', ja: '林業', levels: [1] },
  { slug: 'wood-products', kanji: '木', en: 'Wood products', ja: '木材産業', levels: [1] },
  { slug: 'resource-circulation', kanji: '循', en: 'Resource circulation', ja: '資源循環', levels: [1] },
]

export const moduleId = (level: number, slug: string) => `ssw${level}-${slug}`

export function parseModuleId(id: string) {
  const m = /^ssw([12])-([a-z-]+)$/.exec(id)
  const category = m && CATEGORIES.find((c) => c.slug === m[2])
  if (!m || !category) return null
  const level = Number(m[1]) as 1 | 2
  return category.levels.includes(level) ? { level, category } : null
}
