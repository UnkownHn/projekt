import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { TabsPage } from './tabs.page';

describe('TabsPage', () => {
  it('should create', () => {
    // Ověřuje, že se stránka se záložkami vytvoří
    const page = TestBed.createComponent(TabsPage).componentInstance;
    expect(page).toBeTruthy();
  });
});
