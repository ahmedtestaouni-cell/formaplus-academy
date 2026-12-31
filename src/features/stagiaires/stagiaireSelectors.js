import { createSelector } from '@reduxjs/toolkit';

const selectListeStagiaires = (state) => state.stagiaires.liste;

export const selectNombreStagiaires = createSelector(
  [selectListeStagiaires],
  (stagiaires) => stagiaires.length
);