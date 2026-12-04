import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  it('should create', () => {
    // Ověřuje, že se hlavní komponenta aplikace vytvoří
    // (ion-router-outlet potřebuje router, proto přidáme prázdný)
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const app = TestBed.createComponent(AppComponent).componentInstance;
    expect(app).toBeTruthy();
  });
});
