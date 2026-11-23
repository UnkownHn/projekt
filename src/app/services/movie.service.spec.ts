import { TestBed } from '@angular/core/testing';
import { Preferences } from '@capacitor/preferences';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Movie } from '../models/movie';
import { MovieService } from './movie.service';

vi.mock('@capacitor/preferences', () => ({
  Preferences: {
    get: vi.fn(),
    set: vi.fn(),
    remove: vi.fn(),
  },
}));

describe('MovieService', () => {
  let service: MovieService;

  const getMock = vi.mocked(Preferences.get);
  const setMock = vi.mocked(Preferences.set);
  const removeMock = vi.mocked(Preferences.remove);

  const first: Movie = {
    id: '1',
    name: 'Matrix',
    value: 5,
    createdAt: '2026-09-17T08:00:00.000Z',
  };

  const second: Movie = {
    id: '2',
    name: 'Avatar',
    value: 4,
    createdAt: '2026-09-17T09:00:00.000Z',
  };

  beforeEach(() => {
    vi.clearAllMocks();
    getMock.mockResolvedValue({ value: null });
    setMock.mockResolvedValue(undefined);
    removeMock.mockResolvedValue(undefined);

    TestBed.configureTestingModule({
      providers: [MovieService],
    });

    service = TestBed.inject(MovieService);
  });

  it('should create', () => {
    expect(service).toBeTruthy();
  });

  it('should add a movie', async () => {
    await service.add(first);
    expect(service.movies()).toHaveLength(1);
    expect(service.movies()[0]).toEqual(first);
    expect(setMock).toHaveBeenCalled();
  });

  it('should remove a movie by id', async () => {
    await service.add(first);
    await service.add(second);
    expect(service.movies()).toHaveLength(2);

    await service.remove('1');
    expect(service.movies()).toHaveLength(1);
    expect(service.movies()[0].id).toBe('2');
  });

  it('should clear all movies', async () => {
    await service.add(first);
    expect(service.movies()).toHaveLength(1);

    await service.clear();
    expect(service.movies()).toHaveLength(0);
    expect(removeMock).toHaveBeenCalledWith({ key: 'saved-movies' });
  });
});