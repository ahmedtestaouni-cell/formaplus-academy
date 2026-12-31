
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = 'https://6b3588cf49844334f9c3290f.mockapi.io/stagiaires';

// GET : récupérer les stagiaires
export const fetchStagiaires = createAsyncThunk(
  'stagiaires/fetchStagiaires',
  async (_, thunkAPI) => {
    const response = await fetch(API_URL);

    if (!response.ok) {
      return thunkAPI.rejectWithValue('Erreur de chargement');
    }

    return await response.json();
  }
);

// POST : ajouter un stagiaire
export const ajouterStagiaire = createAsyncThunk(
  'stagiaires/ajouterStagiaire',
  async (stagiaire, thunkAPI) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(stagiaire)
    });

    if (!response.ok) {
      return thunkAPI.rejectWithValue('Erreur lors de l’ajout');
    }

    return await response.json();
  }
);

// PUT : modifier un stagiaire
export const modifierStagiaire = createAsyncThunk(
  'stagiaires/modifierStagiaire',
  async (stagiaire, thunkAPI) => {
    const response = await fetch(`${API_URL}/${stagiaire.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(stagiaire)
    });

    if (!response.ok) {
      return thunkAPI.rejectWithValue('Erreur lors de la modification');
    }

    return await response.json();
  }
);

// DELETE : supprimer un stagiaire
export const supprimerStagiaire = createAsyncThunk(
  'stagiaires/supprimerStagiaire',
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

const initialState = {
  liste: [],
  loading: false,
  error: null
};

const stagiaireSlice = createSlice({
  name: 'stagiaires',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStagiaires.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStagiaires.fulfilled, (state, action) => {
        state.loading = false;
        state.liste = action.payload;
      })
      .addCase(fetchStagiaires.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(ajouterStagiaire.fulfilled, (state, action) => {
        state.liste.push(action.payload);
      })

      .addCase(modifierStagiaire.fulfilled, (state, action) => {
        const index = state.liste.findIndex(
          (s) => s.id === action.payload.id
        );

        if (index !== -1) {
          state.liste[index] = action.payload;
        }
      })

      .addCase(supprimerStagiaire.fulfilled, (state, action) => {
        state.liste = state.liste.filter(
          (s) => s.id !== action.payload
        );
      });
  }
});

export default stagiaireSlice.reducer;
