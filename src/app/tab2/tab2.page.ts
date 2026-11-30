import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton
} from '@ionic/angular';
import { MovieService } from '../services/movie.service';

@Component({
  selector: 'app-tab2',
  templateUrl: './tab2.page.html',
  styleUrls: ['./tab2.page.scss'],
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
    IonButton
  ],
})
export class Tab2Page implements OnInit {
  readonly movieService = inject(MovieService);

  async ngOnInit(): Promise<void> {
    await this.movieService.initialize();
  }

  // Alias / metoda remove pro shodu s HTML šablonou
  async remove(id: string): Promise<void> {
    await this.movieService.remove(id);
  }

  async removeMovie(id: string): Promise<void> {
    await this.movieService.remove(id);
  }

  async clearAllMovies(): Promise<void> {
    await this.movieService.clearAll();
  }
}