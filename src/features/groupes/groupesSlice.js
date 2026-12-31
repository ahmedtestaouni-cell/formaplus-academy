
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = 'https://6b3588cf49844334f9c3290f.mockapi.io/groupes';

// GET
export const fetchGroupes = createAsyncThunk(
  'groupes/fetchGroupes',
  async (_, thunkAPI) => {
    const response = await fetch(API_URL);

    if (!response.ok) {
      return thunkAPI.rejectWithValue('Erreur de chargement des groupes');
    }

    const data = await response.json();

    return data.filter(
      (item) => !item.type || item.type === 'groupe'
    );
  }
);

// POST
export const ajouterGroupe = createAsyncThunk(
  'groupes/ajouterGroupe',
  async (groupe, thunkAPI) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...groupe,
        type: 'groupe'
      })
    });

    if (!response.ok) {
      return thunkAPI.rejectWithValue('Erreur lors de l’ajout');
    }

    return await response.json();
  }
);

// PUT
export const modifierGroupe = createAsyncThunk(
  'groupes/modifierGroupe',
  async (groupe, thunkAPI) => {
    const response = await fetch(`${API_URL}/${groupe.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...groupe,
        type: 'groupe'
      })
    });

    if (!response.ok) {
      return thunkAPI.rejectWithValue('Erreur lors de la modification');
    }

    return await response.json();
  }
);

// DELETE
export const supprimerGroupe = createAsyncThunk(
  'groupes/supprimerGroupe',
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

const groupesSlice = createSlice({
  name: 'groupes',

  initialState: {
    liste: [],
    loading: false,
    error: null
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchGroupes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchGroupes.fulfilled, (state, action) => {
        state.loading = false;
        state.liste = action.payload;
      })

      .addCase(fetchGroupes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(ajouterGroupe.fulfilled, (state, action) => {
        state.liste.push(action.payload);
      })

      .addCase(modifierGroupe.fulfilled, (state, action) => {
        const index = state.liste.findIndex(
          (g) => g.id === action.payload.id
        );

        if (index !== -1) {
          state.liste[index] = action.payload;
        }
      })

      .addCase(supprimerGroupe.fulfilled, (state, action) => {
        state.liste = state.liste.filter(
          (g) => g.id !== action.payload
        );
      });
  }
});

export default groupesSlice.reducer;
