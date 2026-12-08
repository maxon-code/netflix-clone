import { useMemo } from 'react'
import type { MediaKindFilter, Title } from '../types/title.ts'

type UseCatalogFilterParams = {
    titles: Title[]
    kind: MediaKindFilter
    query: string
}

export function useCatalogFilter({ titles, kind, query }: UseCatalogFilterParams) {
    return useMemo(() => {
        const normalizedQuery = query.trim().toLocaleLowerCase('ru')

        return titles.filter((item) => {
            const matchesKind = kind === 'all' || item.kind === kind
            const matchesQuery =
                !normalizedQuery || item.name.toLocaleLowerCase('ru').includes(normalizedQuery)

            return matchesKind && matchesQuery
        })
    }, [titles, kind, query])
}
