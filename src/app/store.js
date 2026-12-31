
import { configureStore } from '@reduxjs/toolkit';

import stagiaireReducer from '../features/stagiaires/stagiaireSlice';
import groupesReducer from '../features/groupes/groupesSlice';
import moduleReducer from '../features/modules/moduleSlice';
import absenceReducer from '../features/absences/absenceSlice';
import noteReducer from '../features/notes/noteSlice';

export const store = configureStore({
  reducer: {
    stagiaires: stagiaireReducer,
    groupes: groupesReducer,
    modules: moduleReducer,
    absences: absenceReducer,
    notes: noteReducer
  }
});
