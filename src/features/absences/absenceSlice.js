
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = 'https://6b3588cf49844334f9c3290f.mockapi.io/groupes';

// GET
export const fetchAbsences = createAsyncThunk(
  'absences/fetchAbsences',
  async (_, thunkAPI) => {
    const response = await fetch(API_URL);

    if (!response.ok) {
      return thunkAPI.rejectWithValue('Erreur de chargement des absences');
    }

    const data = await response.json();

    return data.filter((item) => item.type === 'absence');
  }
);

// POST
export const ajouterAbsence = createAsyncThunk(
  'absences/ajouterAbsence',
  async (absence, thunkAPI) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...absence,
        type: 'absence'
      })
    });

    if (!response.ok) {
      return thunkAPI.rejectWithValue('Erreur lors de l’ajout');
    }

    return await response.json();
  }
);

// PUT
export const modifierAbsence = createAsyncThunk(
  'absences/modifierAbsence',
  async (absence, thunkAPI) => {
    const response = await fetch(`${API_URL}/${absence.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...absence,
        type: 'absence'
      })
    });

    if (!response.ok) {
      return thunkAPI.rejectWithValue('Erreur lors de la modification');
    }

    return await response.json();
  }
);

// DELETE
export const supprimerAbsence = createAsyncThunk(
  'absences/supprimerAbsence',
  async (id, thunkAPI) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) {
      return thunkAPI.rejectWithValue('Erreur lors de la suppression');
    }

    return id;
  }
);

const absenceSlice = createSlice({
  name: 'absences',

  initialState: {
    liste: [],
    loading: false,
    error: null
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchAbsences.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchAbsences.fulfilled, (state, action) => {
        state.loading = false;
        state.liste = action.payload;
      })

      .addCase(fetchAbsences.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(ajouterAbsence.fulfilled, (state, action) => {
        state.liste.push(action.payload);
      })

      .addCase(modifierAbsence.fulfilled, (state, action) => {
        const index = state.liste.findIndex(
          (a) => a.id === action.payload.id
        );

        if (index !== -1) {
          state.liste[index] = action.payload;
        }
      })

      .addCase(supprimerAbsence.fulfilled, (state, action) => {
        state.liste = state.liste.filter(
          (a) => a.id !== action.payload
        );
      });
  }
});

export default absenceSlice.reducer;
