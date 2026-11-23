import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonInput,
  IonButton,
  IonSpinner,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonRange,
  IonModal,
  IonButtons,
  IonLabel,
  IonChip
} from '@ionic/angular';
import { ApiMovie } from '../models/api-movie';
import { MovieApiService } from '../services/movie-api.service';
import { MovieService } from '../services/movie.service';

@Component({
  selector: 'app-tab1',
  templateUrl: './tab1.page.html',
  styleUrls: ['./tab1.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonInput,
    IonButton,
    IonSpinner,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonRange,
    IonModal,
    IonButtons,
    IonLabel,
    IonChip
  ],
})
export class Tab1Page {
  private readonly movieApi = inject(MovieApiService);
  private readonly movieService = inject(MovieService);

  searchTerm = '';
  readonly movies = signal<ApiMovie[]>([]);
  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly ratings = signal<Record<string, number>>({});
  readonly savedIds = signal<Record<string, boolean>>({});
  readonly selectedMovie = signal<ApiMovie | null>(null);

  // Populární tipy pro okamžité vyhledání prověřených filmů
  readonly popularMovies = [
    'Pán prstenů',
    'Duna',
    'Star Wars',
    'John Wick',
    'Joker',
    'Gladiátor',
    'Avatar',
    'Matrix',
    'Interstellar'
  ];

  async ionViewWillEnter(): Promise<void> {
    await this.movieService.initialize();
  }

  async searchMovies(): Promise<void> {
    if (!this.searchTerm.trim() || this.loading()) return;

    this.loading.set(true);
    this.errorMessage.set('');

    try {
      const data = await this.movieApi.getMovies(this.searchTerm);
      this.movies.set(data);
    } catch (error: any) {
      console.error('Chyba při vyhledávání filmů:', error);
      this.errorMessage.set(error.message || 'Nepodařilo se vyhledat filmy.');
    } finally {
      this.loading.set(false);
    }
  }

  // Funkce pro výběr z populárních tipů
  async selectMovieShortcut(movieName: string): Promise<void> {
    this.searchTerm = movieName;
    await this.searchMovies();
  }

  setRating(id: string, value: unknown): void {
    const numericValue = typeof value === 'number' ? value : Number(value) || 8;
    this.ratings.update((r) => ({ ...r, [id]: numericValue }));
  }

  getRating(id: string): number {
    return this.ratings()[id] ?? 8;
  }

  async saveMovie(movie: ApiMovie): Promise<void> {
    await this.movieService.add({
      id: crypto.randomUUID(),
      name: `${movie.title} (${movie.releaseYear})`,
      value: this.getRating(movie.id),
      imageUrl: movie.posterUrl,
      createdAt: new Date().toISOString(),
    });

    this.savedIds.update((s) => ({ ...s, [movie.id]: true }));
  }

  openDetail(movie: ApiMovie): void {
    this.selectedMovie.set(movie);
  }

  closeDetail(): void {
    this.selectedMovie.set(null);
  }
}