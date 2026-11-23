import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { Movie } from '../../models/movie';
import { MovieComponent } from './movie.component';

describe('MovieComponent', () => {
  let component: MovieComponent;
  let fixture: ComponentFixture<MovieComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MovieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not save without a name', () => {
    const emitted: Movie[] = [];
    component.saved.subscribe((movie) => emitted.push(movie));
    component.movieName = '   ';
    component.movieRating = 7;

    component.save();

    expect(emitted).toEqual([]);
  });

  it('should emit a saved movie and reset its state', () => {
    const emitted: Movie[] = [];
    component.saved.subscribe((movie) => emitted.push(movie));
    component.movieName = ' Inception ';
    component.movieRating = 9;

    component.save();

    expect(emitted).toHaveLength(1);
    expect(emitted[0]).toMatchObject({
      name: 'Inception',
      value: 9,
    });
    expect(emitted[0].id).toEqual(expect.any(String));
    expect(component.movieName).toBe('');
    expect(component.movieRating).toBe(8); // Výchozí hodnocení po resetu
  });
});