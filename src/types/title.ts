export type MediaKind = 'movie' | 'tv'
export type MediaKindFilter = 'all' | MediaKind

export type Title = {
    id: number
    name: string
    year: number
    genre: string
    kind: MediaKind
    rating: string
    poster: string
    description: string
}
