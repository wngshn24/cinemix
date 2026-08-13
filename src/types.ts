export type ActiveTab = 'home' | 'search' | 'library' | 'cart';

export interface CastMember {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
}

export interface ExtraMaterial {
  id: string;
  title: string;
  durationOrCount: string;
  type: 'commentary' | 'gallery' | 'featurette';
}

export interface Movie {
  id: string;
  title: string;
  category: 'Movies' | 'Dramas';
  genre: string[];
  rating: number;
  duration: string;
  maturityRating: string;
  price: number;
  description: string;
  longSynopsis?: string;
  director: string;
  releaseDate: string;
  audio?: string;
  subtitles?: string;
  posterUrl: string;
  backdropUrl?: string;
  isHero?: boolean;
  isPopular?: boolean;
  isTrending?: boolean;
  cast?: CastMember[];
  extras?: ExtraMaterial[];
}

export interface CartItem {
  movie: Movie;
  addedAt: number;
}
