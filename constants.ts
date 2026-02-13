
import { Movie } from './types';

export const MOCK_MOVIES: Movie[] = [
  {
    id: 1,
    titleKo: "조각상의 눈물",
    titleEn: "Tears of the Statue",
    synopsis: "A hauntingly beautiful journey through the mind of a sculptor who finds life in cold marble.",
    poster: "https://picsum.photos/seed/sculpture1/600/900",
    rating: 8.9,
    growthRate: "+2.4%",
    genre: ["Drama", "Art"],
    year: 2024,
    stills: ["https://picsum.photos/seed/s1/800/450", "https://picsum.photos/seed/s2/800/450", "https://picsum.photos/seed/s3/800/450"],
    ottLinks: [{ name: "Netflix", url: "#" }, { name: "Watcha", url: "#" }]
  },
  {
    id: 2,
    titleKo: "대리석의 고동",
    titleEn: "Beat of Marble",
    synopsis: "In the heart of Athens, a forgotten myth begins to beat within the stones of a modern city.",
    poster: "https://picsum.photos/seed/sculpture2/600/900",
    rating: 9.2,
    growthRate: "+1.1%",
    genre: ["Fantasy", "Mystery"],
    year: 2024,
    stills: ["https://picsum.photos/seed/s4/800/450", "https://picsum.photos/seed/s5/800/450"],
    ottLinks: [{ name: "Disney+", url: "#" }]
  },
  {
    id: 3,
    titleKo: "백색의 그림자",
    titleEn: "White Shadows",
    synopsis: "An exploration of silence and light in the high galleries of Europe.",
    poster: "https://picsum.photos/seed/sculpture3/600/900",
    rating: 7.5,
    growthRate: "-0.5%",
    genre: ["Documentary"],
    year: 2023,
    stills: ["https://picsum.photos/seed/s6/800/450"],
    ottLinks: [{ name: "Amazon", url: "#" }]
  },
  {
    id: 4,
    titleKo: "아폴로의 꿈",
    titleEn: "Apollo's Dream",
    synopsis: "What does a god dream of when he is made of stone? A visual masterpiece.",
    poster: "https://picsum.photos/seed/sculpture4/600/900",
    rating: 8.4,
    growthRate: "+5.2%",
    genre: ["Art", "History"],
    year: 2024,
    stills: ["https://picsum.photos/seed/s7/800/450"],
    ottLinks: []
  },
  {
    id: 5,
    titleKo: "무제의 기억",
    titleEn: "Untitled Memory",
    synopsis: "A conceptual piece about the textures of loss and the weight of history.",
    poster: "https://picsum.photos/seed/sculpture5/600/900",
    rating: 8.1,
    growthRate: "+0.2%",
    genre: ["Noir", "Drama"],
    year: 2023,
    stills: ["https://picsum.photos/seed/s8/800/450"],
    ottLinks: []
  }
];

export const GENRES = ["Drama", "Action", "Romance", "Horror", "Sci-Fi", "Fantasy", "Comedy", "Art", "Mystery", "Noir"];
