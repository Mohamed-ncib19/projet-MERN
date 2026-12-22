import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';

// login et register renvoient la même réponse : { token, membre }
const ouvrirSession = async (url, donnees) => {
  const { data } = await api.post(url, donnees);
  localStorage.setItem('token', data.token);
  localStorage.setItem('membre', JSON.stringify(data.membre));
  return data.membre;
};

export const login = createAsyncThunk('auth/login', (donnees) => ouvrirSession('/auth/login', donnees));
export const register = createAsyncThunk('auth/register', (donnees) => ouvrirSession('/auth/register', donnees));

export const logout = createAsyncThunk('auth/logout', () => {
  localStorage.removeItem('token');
  localStorage.removeItem('membre');
});

const connecter = (state, action) => {
  state.membre = action.payload;
};

const authSlice = createSlice({
  name: 'auth',
  // Au rechargement de la page, on retrouve la session dans le localStorage
  initialState: { membre: JSON.parse(localStorage.getItem('membre')) },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(login.fulfilled, connecter)
      .addCase(register.fulfilled, connecter)
      .addCase(logout.fulfilled, (state) => {
        state.membre = null;
      });
  },
});

export default authSlice.reducer;
