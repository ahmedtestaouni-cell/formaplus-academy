import { describe, it, expect } from 'vitest';

import {
  selectNombreStagiaires
} from './stagiaireSelectors';

describe('selectNombreStagiaires', () => {

  it('retourne 0 si la liste est vide', () => {
    const state = {
      stagiaires: { liste: [] }
    };

    expect(selectNombreStagiaires(state)).toBe(0);
  });

  it('retourne le nombre de stagiaires', () => {
    const state = {
      stagiaires: {
        liste: [
          { id: 1, nom: 'Ahmed' },
          { id: 2, nom: 'Youssef' },
          { id: 3, nom: 'Ali' }
        ]
      }
    };

    expect(selectNombreStagiaires(state)).toBe(3);
  });

  it('retourne 1 si un seul stagiaire existe', () => {
    const state = {
      stagiaires: {
        liste: [{ id: 1, nom: 'Ahmed' }]
      }
    };

    expect(selectNombreStagiaires(state)).toBe(1);
  });

  it('retourne 5 pour cinq stagiaires', () => {
    const state = {
      stagiaires: {
        liste: [
          { id: 1 },
          { id: 2 },
          { id: 3 },
          { id: 4 },
          { id: 5 }
        ]
      }
    };

    expect(selectNombreStagiaires(state)).toBe(5);
  });

  it('retourne 0 si aucun stagiaire existe', () => {
    const state = {
      stagiaires: { liste: [] }
    };

    expect(selectNombreStagiaires(state)).toBe(0);
  });

  it('retourne 10 pour dix stagiaires', () => {
    const state = {
      stagiaires: {
        liste: Array.from({ length: 10 }, (_, i) => ({
          id: i + 1
        }))
      }
    };

    expect(selectNombreStagiaires(state)).toBe(10);
  });

});
