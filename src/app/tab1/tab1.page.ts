import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonInput,
  IonButton,
  IonSpinner,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonRange,
  IonModal,
  IonButtons,
  IonLabel,
  IonChip,
  ToastController
} from '@ionic/angular';
import { ApiMovie } from '../models/api-movie';
import { MovieApiService } from '../services/movie-api.service';
import { MovieService } from '../services/movie.service';

@Component({
  selector: 'app-tab1',
  templateUrl: './tab1.page.html',
  styleUrls: ['./tab1.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonInput,
    IonButton,
    IonSpinner,
    IonCard,
    IonCardHeader,
    IonCardTitle,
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
  private readonly toastController = inject(ToastController);

  searchTerm = '';
  readonly movies = signal<ApiMovie[]>([]);
  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly ratings = signal<Record<string, number>>({});
  readonly savedIds = signal<Record<string, boolean>>({});
  readonly selectedMovie = signal<ApiMovie | null>(null);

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
    
    const savedMap: Record<string, boolean> = {};
    const savedList = this.movieService.movies();
    for (const m of savedList) {
      savedMap[m.id] = true;
    }
    this.savedIds.set(savedMap);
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

  getRatingColor(id: string): string {
    const val = this.getRating(id);
    if (val <= 4) return '#ef4444';
    if (val <= 7) return '#f97316';
    return '#22c55e';
  }

  isSaved(id: string): boolean {
    return !!this.savedIds()[id];
  }

  async presentToast(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'top',
    });
    await toast.present();
  }

  async saveMovie(movie: ApiMovie): Promise<void> {
    const rating = this.getRating(movie.id);
    await this.movieService.saveOrUpdate({
      id: movie.id,
      name: movie.title,
      value: rating,
      imageUrl: movie.posterUrl,
      createdAt: new Date().toISOString(),
    });
    this.savedIds.update((s) => ({ ...s, [movie.id]: true }));
    await this.presentToast(`Film „${movie.title}“ byl uložen!`);
  }

  async updateRating(movie: ApiMovie): Promise<void> {
    const rating = this.getRating(movie.id);
    await this.movieService.saveOrUpdate({
      id: movie.id,
      name: movie.title,
      value: rating,
      imageUrl: movie.posterUrl,
      createdAt: new Date().toISOString(),
    });
    await this.presentToast(`Hodnocení filmu „${movie.title}“ bylo upraveno!`);
  }

  openDetail(movie: ApiMovie): void {
    this.selectedMovie.set(movie);
  }

  closeDetail(): void {
    this.selectedMovie.set(null);
  }
}