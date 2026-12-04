import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ToastController } from '@ionic/angular';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MovieApiService } from '../services/movie-api.service';
import { MovieService } from '../services/movie.service';
import { Tab1Page } from './tab1.page';

describe('Tab1Page', () => {
  let page: Tab1Page;

  beforeEach(() => {
    // Služby nahradíme co nejjednoduššími mocky
    TestBed.configureTestingModule({
      providers: [
        { provide: MovieApiService, useValue: {} },
        { provide: MovieService, useValue: { movies: signal([]), initialize: vi.fn() } },
        { provide: ToastController, useValue: {} },
      ],
    });
    page = TestBed.createComponent(Tab1Page).componentInstance;
  });

  it('getRating should return 8 by default', () => {
    // Ověřuje, že film bez hodnocení má výchozí hodnocení 8
    expect(page.getRating('1')).toBe(8);
  });

  it('setRating should save the rating', () => {
    // Ověřuje, že po nastavení hodnocení ho getRating vrátí
    page.setRating('1', 3);
    expect(page.getRating('1')).toBe(3);
  });

  it('getRatingColor should return red for low rating', () => {
    // Ověřuje červenou barvu pro hodnocení 4 a méně
    page.setRating('1', 2);
    expect(page.getRatingColor('1')).toBe('#ef4444');
  });

  it('getRatingColor should return orange for medium rating', () => {
    // Ověřuje oranžovou barvu pro hodnocení 5 až 7
    page.setRating('1', 6);
    expect(page.getRatingColor('1')).toBe('#f97316');
  });

  it('getRatingColor should return green for high rating', () => {
    // Ověřuje zelenou barvu pro hodnocení 8 a více
    page.setRating('1', 9);
    expect(page.getRatingColor('1')).toBe('#22c55e');
  });

  it('isSaved should return true only for saved movie', () => {
    // Ověřuje, že isSaved pozná uložený a neuložený film
    page.savedIds.set({ '1': true });
    expect(page.isSaved('1')).toBe(true);
    expect(page.isSaved('2')).toBe(false);
  });
});
