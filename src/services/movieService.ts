import axios from 'axios';
import { type Movie } from '../types/movie';

export interface MovieResponse {
  results: Movie[];
  total_pages: number;
  page: number;
  total_results: number;
}

const TMDB_TOKEN = import.meta.env.VITE_TMDB_TOKEN;

const movieApi = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  headers: {
    Authorization: `Bearer ${TMDB_TOKEN}`,
  },
});

export const fetchMovies = async (query: string, page: number = 1): Promise<MovieResponse> => {
  const response = await movieApi.get<MovieResponse>('/search/movie', {
    params: {
      query,
      page,
      include_adult: false,
      language: 'en-US',
    },
  });
  return response.data;
};