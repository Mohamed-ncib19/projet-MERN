import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import evenementsReducer from './evenementsSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    evenements: evenementsReducer,
  },
});

export default store;
