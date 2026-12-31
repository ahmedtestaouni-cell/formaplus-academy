
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = 'https://6b3588cf49844334f9c3290f.mockapi.io/groupes';

// GET
export const fetchModules = createAsyncThunk(
  'modules/fetchModules',
  async (_, thunkAPI) => {
    const response = await fetch(API_URL);

    if (!response.ok) {
      return thunkAPI.rejectWithValue('Erreur de chargement des modules');
    }

    const data = await response.json();

    return data.filter(
      (item) => item.type === 'module'
    );
  }
);

// POST
export const ajouterModule = createAsyncThunk(
  'modules/ajouterModule',
  async (module, thunkAPI) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...module,
        type: 'module'
      })
    });

    if (!response.ok) {
      return thunkAPI.rejectWithValue('Erreur lors de l’ajout du module');
    }

    return await response.json();
  }
);

// PUT
export const modifierModule = createAsyncThunk(
  'modules/modifierModule',
  async (module, thunkAPI) => {
    const response = await fetch(`${API_URL}/${module.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...module,
        type: 'module'
      })
    });

    if (!response.ok) {
      return thunkAPI.rejectWithValue('Erreur lors de la modification du module');
    }

    return await response.json();
  }
);

// DELETE
export const supprimerModule = createAsyncThunk(
  'modules/supprimerModule',
  async (id, thunkAPI) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) {
      return thunkAPI.rejectWithValue('Erreur lors de la suppression du module');
    }

    return id;
  }
);

// SLICE
const moduleSlice = createSlice({
  name: 'modules',

  initialState: {
    liste: [],
    loading: false,
    error: null
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchModules.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchModules.fulfilled, (state, action) => {
        state.loading = false;
        state.liste = action.payload;
      })

      .addCase(fetchModules.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(ajouterModule.fulfilled, (state, action) => {
        state.liste.push(action.payload);
      })

      .addCase(modifierModule.fulfilled, (state, action) => {
        const index = state.liste.findIndex(
          (m) => m.id === action.payload.id
        );

        if (index !== -1) {
          state.liste[index] = action.payload;
        }
      })

      .addCase(supprimerModule.fulfilled, (state, action) => {
        state.liste = state.liste.filter(
          (m) => m.id !== action.payload
        );
      });
  }
});

export default moduleSlice.reducer;
