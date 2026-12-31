
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = 'https://6b3588cf49844334f9c3290f.mockapi.io/groupes';

// GET
export const fetchNotes = createAsyncThunk(
  'notes/fetchNotes',
  async (_, thunkAPI) => {
    const response = await fetch(API_URL);

    if (!response.ok) {
      return thunkAPI.rejectWithValue('Erreur de chargement des notes');
    }

    const data = await response.json();

    return data.filter((item) => item.type === 'note');
  }
);

// POST
export const ajouterNote = createAsyncThunk(
  'notes/ajouterNote',
  async (note, thunkAPI) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...note,
        type: 'note'
      })
    });

    if (!response.ok) {
      return thunkAPI.rejectWithValue('Erreur lors de l’ajout');
    }

    return await response.json();
  }
);

// PUT
export const modifierNote = createAsyncThunk(
  'notes/modifierNote',
  async (note, thunkAPI) => {
    const response = await fetch(`${API_URL}/${note.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...note,
        type: 'note'
      })
    });

    if (!response.ok) {
      return thunkAPI.rejectWithValue('Erreur lors de la modification');
    }

    return await response.json();
  }
);

// DELETE
export const supprimerNote = createAsyncThunk(
  'notes/supprimerNote',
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

// SLICE
const noteSlice = createSlice({
  name: 'notes',

  initialState: {
    liste: [],
    loading: false,
    error: null
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchNotes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchNotes.fulfilled, (state, action) => {
        state.loading = false;
        state.liste = action.payload;
      })

      .addCase(fetchNotes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(ajouterNote.fulfilled, (state, action) => {
        state.liste.push(action.payload);
      })

      .addCase(modifierNote.fulfilled, (state, action) => {
        const index = state.liste.findIndex(
          (n) => n.id === action.payload.id
        );

        if (index !== -1) {
          state.liste[index] = action.payload;
        }
      })

      .addCase(supprimerNote.fulfilled, (state, action) => {
        state.liste = state.liste.filter(
          (n) => n.id !== action.payload
        );
      });
  }
});

export default noteSlice.reducer;
