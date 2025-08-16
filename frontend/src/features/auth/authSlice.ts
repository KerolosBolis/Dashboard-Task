import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { signupAPI, loginAPI } from './authAPI';

interface AuthState {
  isLoggedIn: boolean;
  token: string | null;
}

const initialState: AuthState = {
  isLoggedIn: !!localStorage.getItem('token'),
  token: localStorage.getItem('token') || null,
};

// Signup thunk
export const signup = createAsyncThunk('auth/signup', async (data: { email: string; password: string }) => {
  const result = await signupAPI(data);
  return result; // { token: "..." }
});

// Login thunk
export const login = createAsyncThunk('auth/login', async (data: { email: string; password: string }) => {
  const result = await loginAPI(data);
  return result;
});

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.isLoggedIn = false;
      state.token = null;
      localStorage.removeItem('token');
    },
  },
  extraReducers: (builder) => {
    builder.addCase(signup.fulfilled, (state, action: PayloadAction<{ token: string }>) => {
      state.isLoggedIn = true;
      state.token = action.payload.token;
      localStorage.setItem('token', action.payload.token);
    });
    builder.addCase(login.fulfilled, (state, action: PayloadAction<{ token: string }>) => {
      state.isLoggedIn = true;
      state.token = action.payload.token;
      localStorage.setItem('token', action.payload.token);
    });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
