import { TestBed } from '@angular/core/testing';
import { Preferences } from '@capacitor/preferences';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Movie } from '../models/movie';
import { MovieService } from './movie.service';

// Místo skutečného úložiště použijeme falešné (mock) funkce
vi.mock('@capacitor/preferences', () => ({
  Preferences: {
    get: vi.fn(),
    set: vi.fn(),
    remove: vi.fn(),
  },
}));

describe('MovieService', () => {
  let service: MovieService;

  const matrix: Movie = {
    id: '1',
    name: 'Matrix',
    value: 5,
    createdAt: '2026-09-17T08:00:00.000Z',
  };

  const avatar: Movie = {
    id: '2',
    name: 'Avatar',
    value: 4,
    createdAt: '2026-09-17T09:00:00.000Z',
  };

  beforeEach(() => {
    // Před každým testem vynulujeme mocky a úložiště je prázdné
    vi.clearAllMocks();
    vi.mocked(Preferences.get).mockResolvedValue({ value: null });
    vi.mocked(Preferences.set).mockResolvedValue(undefined);
    vi.mocked(Preferences.remove).mockResolvedValue(undefined);

    TestBed.configureTestingModule({
      providers: [MovieService],
    });
    service = TestBed.inject(MovieService);
  });

  it('should create', () => {
    // Ověřuje, že se služba vytvoří
    expect(service).toBeTruthy();
  });

  it('initialize should load movies from storage', async () => {
    // Ověřuje, že initialize načte filmy uložené v úložišti
    vi.mocked(Preferences.get).mockResolvedValue({ value: JSON.stringify([matrix]) });

    await service.initialize();

    expect(service.movies()).toEqual([matrix]);
  });

  it('saveOrUpdate should add a new movie', async () => {
    // Ověřuje, že se nový film přidá do seznamu a uloží pod klíč 'saved_movies'
    await service.saveOrUpdate(matrix);

    expect(service.movies()).toEqual([matrix]);
    expect(Preferences.set).toHaveBeenCalledWith({
      key: 'saved_movies',
      value: JSON.stringify([matrix]),
    });
  });

  it('saveOrUpdate should change rating of an existing movie', async () => {
    // Ověřuje, že u filmu, který už v seznamu je, se jen změní hodnocení
    await service.saveOrUpdate(matrix);

    await service.saveOrUpdate({ ...matrix, value: 9 });

    expect(service.movies()).toHaveLength(1);
    expect(service.movies()[0].value).toBe(9);
  });

  it('remove should delete a movie by id', async () => {
    // Ověřuje, že remove smaže jen film se zadaným id
    await service.saveOrUpdate(matrix);
    await service.saveOrUpdate(avatar);

    await service.remove('1');

    expect(service.movies()).toEqual([avatar]);
  });

  it('clear should delete all movies', async () => {
    // Ověřuje, že clear vyprázdní seznam i úložiště
    await service.saveOrUpdate(matrix);

    await service.clear();

    expect(service.movies()).toEqual([]);
    expect(Preferences.remove).toHaveBeenCalledWith({ key: 'saved_movies' });
  });
});
