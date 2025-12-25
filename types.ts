
export interface Movie {
  id: string;
  title: string;
  year: number;
  rating: number;
  duration: string;
  genre: string[];
  description: string;
  image: string;
  backdrop: string;
  trailer?: string;
  cast: CastMember[];
}

export interface CastMember {
  name: string;
  role: string;
  image: string;
}

export interface Genre {
  id: string;
  name: string;
  image: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  category: string;
}
