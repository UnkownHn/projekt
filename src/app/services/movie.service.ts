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

  async saveOrUpdate(movie: Movie): Promise<void> {
    await this.initialize();
    const current = this.movies();
    
    const existingIndex = current.findIndex(
      (m) => m.id === movie.id || (m.name && movie.name && m.name.toLowerCase() === movie.name.toLowerCase())
    );

    let updated: Movie[];
    if (existingIndex >= 0) {
      updated = [...current];
      updated[existingIndex] = {
        ...updated[existingIndex],
        value: movie.value,
        createdAt: new Date().toISOString()
      };
    } else {
      updated = [movie, ...current];
    }

    this.movies.set(updated);
    await this.saveToStorage(updated);
  }

  async remove(id: string | number): Promise<void> {
    await this.initialize();
    const updated = this.movies().filter((m) => m.id !== id);
    this.movies.set(updated);
    await this.saveToStorage(updated);
  }

  async clear(): Promise<void> {
    this.movies.set([]);
    await Preferences.remove({ key: this.storageKey });
  }

  // Alias pro kompatibilitu s Tab2Page (tlačítko "Smazat vše")
  async clearAll(): Promise<void> {
    await this.clear();
  }

  private async saveToStorage(list: Movie[]): Promise<void> {
    await Preferences.set({
      key: this.storageKey,
      value: JSON.stringify(list),
    });
  }
}