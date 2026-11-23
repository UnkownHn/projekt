import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonInput,
  IonItem,
  IonLabel,
  IonRange,
} from '@ionic/angular';
import { Movie } from '../../models/movie';

@Component({
  selector: 'app-movie',
  templateUrl: './movie.component.html',
  styleUrls: ['./movie.component.scss'],
  imports: [
    FormsModule,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonInput,
    IonItem,
    IonLabel,
    IonRange,
  ],
})
export class MovieComponent {
  readonly heading = input('Nový film');
  readonly saved = output<Movie>();

  movieName = '';
  movieImageUrl = '';
  movieRating = 8;

  save(): void {
    const name = this.movieName.trim();

    if (!name) {
      return;
    }

    this.saved.emit({
      id: crypto.randomUUID(),
      name,
      value: this.movieRating,
      imageUrl: this.movieImageUrl.trim() || undefined,
      createdAt: new Date().toISOString(),
    });

    this.movieName = '';
    this.movieImageUrl = '';
    this.movieRating = 8;
  }
}