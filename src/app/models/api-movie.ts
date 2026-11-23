export interface ApiMovie {
  id: string;
  title: string;
  releaseYear: number;
  posterUrl: string;
  description: string;
  imdbUrl?: string;
}