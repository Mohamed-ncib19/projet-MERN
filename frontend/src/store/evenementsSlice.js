import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';

export const chargerEvenements = createAsyncThunk('evenements/chargerTous', async () => {
  const { data } = await api.get('/evenements');
  return data;
});

// Un événement avec ses ateliers et ses avis : trois requêtes en parallèle
export const chargerEvenement = createAsyncThunk('evenements/chargerUn', async (id) => {
  const [evenement, ateliers, avis] = await Promise.all([
    api.get(`/evenements/${id}`),
    api.get('/ateliers', { params: { evenement: id } }),
    api.get('/avis', { params: { evenement: id } }),
  ]);
  return { evenement: evenement.data, ateliers: ateliers.data, avis: avis.data };
});

const enAttente = (state) => {
  state.chargement = true;
  state.erreur = null;
};

const enEchec = (state, action) => {
  state.chargement = false;
  state.erreur = action.error.message;
};

const evenementsSlice = createSlice({
  name: 'evenements',
  initialState: { liste: [], detail: null, chargement: true, erreur: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(chargerEvenements.pending, enAttente)
      .addCase(chargerEvenements.rejected, enEchec)
      .addCase(chargerEvenements.fulfilled, (state, action) => {
        state.chargement = false;
        state.liste = action.payload;
      })
      .addCase(chargerEvenement.pending, enAttente)
      .addCase(chargerEvenement.rejected, enEchec)
      .addCase(chargerEvenement.fulfilled, (state, action) => {
        state.chargement = false;
        state.detail = action.payload;
      });
  },
});

export default evenementsSlice.reducer;
