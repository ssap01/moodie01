
export interface Movie {
  id: number;
  titleKo: string;
  titleEn: string;
  synopsis: string;
  poster: string;
  rating: number;
  growthRate: string;
  genre: string[];
  year: number;
  stills: string[];
  ottLinks: { name: string; url: string }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  preferences: string[];
  likedMovies: number[];
  ratedMovies: { movieId: number; rating: number }[];
  lastLogin: string;
  loginCount: number;
}

export type Page = 'HOME' | 'LOGIN' | 'MYPAGE' | 'ADMIN';
