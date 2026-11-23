import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom, timeout } from 'rxjs';
import { ApiMovie } from '../models/api-movie';

interface CineSterMovie {
  id?: string;
  title?: string;
  type?: string;
  year?: number | string;
  cast?: string;
  poster?: string;
  imdbUrl?: string;
}

interface CineSterResponse {
  success?: boolean;
  query?: string;
  total?: number;
  results?: CineSterMovie[];
}

@Injectable({
  providedIn: 'root',
})
export class MovieApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://freeapi.pro/api/msearch';
  private readonly fallbackPoster = 'assets/no-poster.png';

  async getMovies(query: string): Promise<ApiMovie[]> {
    const searchTerm = query.trim();

    if (searchTerm.length < 2) {
      return [];
    }

    try {
      const response = await firstValueFrom(
        this.http
          .get<CineSterResponse>(this.apiUrl, {
            params: {
              q: searchTerm,
            },
          })
          .pipe(timeout(15000))
      );

      if (!response.success || !Array.isArray(response.results)) {
        return [];
      }

      return response.results
        .filter((movie) => {
          return (
            movie.title &&
            (!movie.type || movie.type.toLowerCase() === 'movie')
          );
        })
        .map((movie) => {
          const poster = movie.poster?.trim() || '';

          const validPoster =
            /^https:\/\/.+\.(jpg|jpeg|png|webp)(\?.*)?$/i.test(poster) ||
            /^https:\/\/.+/i.test(poster);

          let desc = `Rok vydání: ${movie.year || 'neuvedeno'}.`;
          if (movie.cast) {
            desc += ` Hrají: ${movie.cast}.`;
          }

          return {
            id: movie.id || movie.title!,
            title: movie.title!,
            releaseYear: Number(movie.year) || 0,
            posterUrl: validPoster ? poster : this.fallbackPoster,
            description: desc,
            imdbUrl: movie.imdbUrl || '',
          };
        });
    } catch (error) {
      console.error('Movie API error:', error);

      if (error instanceof HttpErrorResponse && error.status === 404) {
        return [];
      }

      throw new Error(
        'Vyhledávání filmů se nezdařilo. Zkus to prosím znovu.'
      );
    }
  }
}