import type { Title } from '../types/title'

export const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500'
export const TMDB_BACKDROP_BASE = 'https://image.tmdb.org/t/p/w1280'
export const FALLBACK_POSTER =
    'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80'

export const TITLES: Title[] = [
    {
        id: 157336,
        name: 'Интерстеллар',
        year: 2014,
        genre: 'Фантастика',
        kind: 'movie',
        rating: '8.7',
        poster: 'gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
        description: 'Путешествие сквозь пространство и время ради будущего человечества.',
    },
    {
        id: 693134,
        name: 'Дюна: Часть вторая',
        year: 2024,
        genre: 'Фантастика',
        kind: 'movie',
        rating: '8.5',
        poster: '1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
        description: 'Пол Атрейдес объединяется с фременами, чтобы отомстить за свою семью.',
    },
    {
        id: 1399,
        name: 'Игра престолов',
        year: 2011,
        genre: 'Драма',
        kind: 'tv',
        rating: '9.2',
        poster: '1XS1oqL89qi0hXLcPFXz5xqzKc6.jpg',
        description: 'Семьи Вестероса ведут борьбу за Железный трон и судьбу королевства.',
    },
    {
        id: 550,
        name: 'Бойцовский клуб',
        year: 1999,
        genre: 'Драма',
        kind: 'movie',
        rating: '8.8',
        poster: 'bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg',
        description: 'Знакомство с харизматичным Тайлером меняет привычную жизнь героя.',
    },
    {
        id: 1396,
        name: 'Во все тяжкие',
        year: 2008,
        genre: 'Криминал',
        kind: 'tv',
        rating: '9.5',
        poster: 'ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg',
        description: 'Учитель химии решает обеспечить будущее семьи необычным способом.',
    },
    {
        id: 872585,
        name: 'Оппенгеймер',
        year: 2023,
        genre: 'Драма',
        kind: 'movie',
        rating: '8.3',
        poster: 'ptpr0kGAckfQkJeJIt8st5dglvd.jpg',
        description: 'История учёного, чьи открытия изменили ход мировой истории.',
    },
    {
        id: 66732,
        name: 'Очень странные дела',
        year: 2016,
        genre: 'Фантастика',
        kind: 'tv',
        rating: '8.6',
        poster: '56v2KjBlU4XaOv9rVYEQypROD7P.jpg',
        description: 'В маленьком городе компания друзей сталкивается с тайнами иного мира.',
    },
    {
        id: 680,
        name: 'Криминальное чтиво',
        year: 1994,
        genre: 'Криминал',
        kind: 'movie',
        rating: '8.9',
        poster: 'd5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
        description: 'Несколько историй из жизни преступников Лос-Анджелеса переплетаются.',
    },
]

export const GENRES = ['Все', ...Array.from(new Set(TITLES.map((t) => t.genre)))]