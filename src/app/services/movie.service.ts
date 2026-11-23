import { Injectable, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Movie } from '../models/movie';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private readonly storageKey = 'saved_movies';
  readonly movies = signal<Movie[]>([]);
  private initialized = false;

  async initialize(): Promise<void> {
    if (this.initialized) return;
    const { value } = await Preferences.get({ key: this.storageKey });
    if (value) {
      try {
        this.movies.set(JSON.parse(value));
      } catch {
        this.movies.set([]);
      }
    }
    this.initialized = true;
  }

  async add(movie: Movie): Promise<void> {
    await this.initialize();
    const updated = [movie, ...this.movies()];
    this.movies.set(updated);
    await this.saveToStorage(updated);
  }

  async remove(id: string): Promise<void> {
    await this.initialize();
    const updated = this.movies().filter((m) => m.id !== id);
    this.movies.set(updated);
    await this.saveToStorage(updated);
  }

  async clear(): Promise<void> {
    this.movies.set([]);
    await Preferences.remove({ key: this.storageKey });
  }

  private async saveToStorage(list: Movie[]): Promise<void> {
    await Preferences.set({
      key: this.storageKey,
      value: JSON.stringify(list),
    });
  }
}