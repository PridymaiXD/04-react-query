export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  vote_average: number;
  release_date: string;
}

export interface MovieResponse {
  results: Movie[];
  total_pages: number;
  page: number;
  total_results: number;
}