import { configureStore, createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  emailVerified: boolean;
}

interface AuthState {
  user: AuthUser | false;
  ready: boolean;
}

const initialState: AuthState = { user: false, ready: false };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
      state.ready = true;
    },
    logout(state) {
      state.user = false;
      state.ready = true;
    },
    ready(state) {
      state.ready = true;
    },
  },
});

export const { login, logout, ready } = authSlice.actions;

export const store = configureStore({
  reducer: { auth: authSlice.reducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
