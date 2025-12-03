// Datos a leer
import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import counterReducer from './features/counterSlice';
import { userApi } from './services/userApi';

export const store = configureStore({
    reducer: {
        counterReducer,
        [userApi.reducerPath]: userApi.reducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat([userApi.middleware])
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>; // Tipado del estado en el store
export type AppDispatch = typeof store.dispatch; // Que funciones puede ejecutar