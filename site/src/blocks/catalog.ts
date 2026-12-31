import rawCatalog from './catalog.json'

export type BlockDomainT = {
	id: string
	title: string
	description: string
}

export type BlockCategoryT = {
	id: string
	domain: string
	title: string
	description: string
}

export type BlockItemT = {
	id: string
	domain: string
	category: string
	title: string
	summary: string
	keywords: string
	demo: string
	demoTitle: string
	demoDescription: string
	elements: string[]
	isContained?: boolean
}

type RawCatalogT = {
	domains: BlockDomainT[]
	categories: BlockCategoryT[]
	blocks: BlockItemT[]
}

const catalog = rawCatalog as RawCatalogT

export const BLOCK_DOMAINS: readonly BlockDomainT[] = catalog.domains
export const BLOCK_CATEGORIES: readonly BlockCategoryT[] = catalog.categories
export const ALL_BLOCKS: readonly BlockItemT[] = catalog.blocks

const blocksByCategoryMap = new Map<string, BlockItemT[]>()
const blocksByDomainMap = new Map<string, BlockItemT[]>()
const blockByIdMap = new Map<string, BlockItemT>()
const categoryByKeyMap = new Map<string, BlockCategoryT>()
const domainByIdMap = new Map<string, BlockDomainT>()

for (const domain of BLOCK_DOMAINS) {
	domainByIdMap.set(domain.id, domain)
	blocksByDomainMap.set(domain.id, [])
}
for (const category of BLOCK_CATEGORIES) {
	categoryByKeyMap.set(`${category.domain}/${category.id}`, category)
	blocksByCategoryMap.set(`${category.domain}/${category.id}`, [])
}
for (const block of ALL_BLOCKS) {
	blockByIdMap.set(block.id, block)
	blocksByDomainMap.get(block.domain)?.push(block)
	blocksByCategoryMap.get(`${block.domain}/${block.category}`)?.push(block)
}

export const ACTIVE_BLOCK_DOMAINS: readonly BlockDomainT[] = BLOCK_DOMAINS.filter(
	(domain) => (blocksByDomainMap.get(domain.id)?.length ?? 0) > 0
)

export const getDomain = (domainId: string): BlockDomainT | undefined => domainByIdMap.get(domainId)

export const getCategory = (domainId: string, categoryId: string): BlockCategoryT | undefined =>
	categoryByKeyMap.get(`${domainId}/${categoryId}`)

export const getCategoriesByDomain = (domainId: string): BlockCategoryT[] =>
	BLOCK_CATEGORIES.filter((category) => category.domain === domainId)

export const getBlocksByCategory = (domainId: string, categoryId: string): BlockItemT[] =>
	blocksByCategoryMap.get(`${domainId}/${categoryId}`) ?? []

export const getBlocksByDomain = (domainId: string): BlockItemT[] =>
	blocksByDomainMap.get(domainId) ?? []

export const getBlockById = (id: string): BlockItemT | undefined => blockByIdMap.get(id)

export const getBlockUrl = (block: BlockItemT): string => `/blocks/${block.domain}/${block.category}#${block.id}`

export const getCategoryUrl = (category: BlockCategoryT): string => `/blocks/${category.domain}/${category.id}`

export const getUsedElementCounts = (): Array<{ tag: string; count: number }> => {
	const counts = new Map<string, number>()
	for (const block of ALL_BLOCKS) {
		for (const tag of block.elements) {
			counts.set(tag, (counts.get(tag) ?? 0) + 1)
		}
	}
	return [...counts.entries()]
		.map(([tag, count]) => ({ tag, count }))
		.sort((a, b) => a.tag.localeCompare(b.tag))
}
