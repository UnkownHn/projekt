import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MovieService } from '../services/movie.service';
import { Tab2Page } from './tab2.page';

describe('Tab2Page', () => {
  beforeEach(() => {
    // Službu nahradíme jednoduchým mockem
    TestBed.configureTestingModule({
      providers: [{ provide: MovieService, useValue: { movies: signal([]), initialize: vi.fn() } }],
    });
  });

  it('should create', () => {
    // Ověřuje, že se stránka vytvoří
    const page = TestBed.createComponent(Tab2Page).componentInstance;
    expect(page).toBeTruthy();
  });
});
