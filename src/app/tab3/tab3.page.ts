import { Component, inject, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonBadge
} from '@ionic/angular';
import { MovieService } from '../services/movie.service';
import { Movie } from '../models/movie';

@Component({
  selector: 'app-tab3',
  templateUrl: './tab3.page.html',
  styleUrls: ['./tab3.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonBadge
  ],
})
export class Tab3Page implements OnInit {
  readonly movieService = inject(MovieService);

  async ngOnInit(): Promise<void> {
    await this.movieService.initialize();
  }

  readonly totalMovies = computed(() => this.movieService.movies().length);

  // Přidáno pro šablonu tab3 (poslední přidaný film)
  readonly lastAddedMovie = computed(() => {
    const movies = this.movieService.movies();
    if (movies.length === 0) return null;
    return movies.reduce((latest, current) => {
      const latestTime = latest.createdAt ? new Date(latest.createdAt).getTime() : 0;
      const currentTime = current.createdAt ? new Date(current.createdAt).getTime() : 0;
      return currentTime > latestTime ? current : latest;
    }, movies[0]);
  });

  readonly averageRating = computed(() => {
    const movies = this.movieService.movies();
    if (movies.length === 0) return '0.0';
    const sum = movies.reduce((acc, m) => acc + m.value, 0);
    return (sum / movies.length).toFixed(1);
  });

  readonly countOfTens = computed(() => {
    const movies = this.movieService.movies();
    return movies.filter(m => Math.round(m.value) === 10).length;
  });

  readonly percentageHighRated = computed(() => {
    const movies = this.movieService.movies();
    if (movies.length === 0) return 0;
    const highRated = movies.filter(m => m.value >= 8).length;
    return Math.round((highRated / movies.length) * 100);
  });

  readonly topMovies = computed<Movie[]>(() => {
    const movies = this.movieService.movies();
    const ratedMovies = movies.filter(m => Number.isFinite(Number(m.value)));
    if (ratedMovies.length === 0) return [];
    const highestRating = Math.max(...ratedMovies.map(m => Number(m.value)));

    return ratedMovies
      .filter(m => Number(m.value) === highestRating)
      .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
  });

  readonly ratingDistribution = computed(() => {
    const movies = this.movieService.movies();
    const distribution: Record<number, number> = {};
    for (let i = 1; i <= 10; i++) {
      distribution[i] = 0;
    }
    for (const movie of movies) {
      const val = Math.round(movie.value);
      if (val >= 1 && val <= 10) {
        distribution[val] = (distribution[val] || 0) + 1;
      }
    }
    return distribution;
  });

  readonly maxChartCount = computed(() => {
    const dist = this.ratingDistribution();
    const counts = Object.values(dist);
    const max = Math.max(...counts);
    return max > 0 ? max : 1;
  });

  calculateBarHeight(count: number): string {
    const max = this.maxChartCount();
    if (max === 0 || count === 0) return '6px';
    const percentage = (count / max) * 100;
    return `${Math.max(percentage, 12)}%`;
  }
}