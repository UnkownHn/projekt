import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Movie } from '../models/movie';
import { MovieService } from '../services/movie.service';
import { Tab3Page } from './tab3.page';

describe('Tab3Page', () => {
  let page: Tab3Page;

  // Jednoduchý mock služby: jen seznam filmů a prázdná funkce initialize
  const movieServiceMock = {
    movies: signal<Movie[]>([]),
    initialize: vi.fn(),
  };

  const matrix: Movie = { id: '1', name: 'Matrix', value: 10, createdAt: '2026-01-01T10:00:00.000Z' };
  const avatar: Movie = { id: '2', name: 'Avatar', value: 6, createdAt: '2026-03-01T10:00:00.000Z' };
  const joker: Movie = { id: '3', name: 'Joker', value: 8, createdAt: '2026-02-01T10:00:00.000Z' };

  beforeEach(() => {
    // Před každým testem začínáme s prázdným seznamem filmů
    movieServiceMock.movies.set([]);

    TestBed.configureTestingModule({
      providers: [{ provide: MovieService, useValue: movieServiceMock }],
    });
    page = TestBed.createComponent(Tab3Page).componentInstance;
  });

  it('should create', () => {
    // Ověřuje, že se stránka vytvoří
    expect(page).toBeTruthy();
  });

  it('should show zero statistics for empty list', () => {
    // Ověřuje statistiky, když nemáme žádný film
    expect(page.totalMovies()).toBe(0);
    expect(page.averageRating()).toBe('0.0');
    expect(page.topMovies()).toEqual([]);
    expect(page.lastAddedMovie()).toBeNull();
  });

  it('should calculate average rating', () => {
    // Ověřuje průměr: (10 + 6 + 8) / 3 = 8.0
    movieServiceMock.movies.set([matrix, avatar, joker]);
    expect(page.averageRating()).toBe('8.0');
  });

  it('should count movies rated 10', () => {
    // Ověřuje, že se spočítá jen jeden film s hodnocením 10
    movieServiceMock.movies.set([matrix, avatar, joker]);
    expect(page.countOfTens()).toBe(1);
  });

  it('should find the best movies', () => {
    // Ověřuje, že nejlepší film je ten s nejvyšším hodnocením (Matrix)
    movieServiceMock.movies.set([matrix, avatar, joker]);
    expect(page.topMovies()).toEqual([matrix]);
  });

  it('should find the last added movie', () => {
    // Ověřuje, že poslední přidaný film je ten s nejnovějším datem (Avatar)
    movieServiceMock.movies.set([matrix, avatar, joker]);
    expect(page.lastAddedMovie()).toEqual(avatar);
  });
});
