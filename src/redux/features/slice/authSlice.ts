import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {jwtDecode} from 'jwt-decode';

// Define the decoded token type
type DecodedToken = {

  role: string;
  [key: string]: unknown; // optional extra fields like username, iat, exp
};

// Define the AuthState type
type AuthState = {
  token: string | null;
  user: {  role: string } | null;
  isAuthenticated: boolean;
};

// Helper function to safely retrieve data from localStorage
const getFromLocalStorage = (key: string) => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(key);
  }
  return null;
};

const tokenFromStorage = getFromLocalStorage('token');
const userFromStorage = getFromLocalStorage('user');

const initialState: AuthState = {
  token: tokenFromStorage ? tokenFromStorage : null,
  user: userFromStorage ? JSON.parse(userFromStorage) : null,
  isAuthenticated: !!tokenFromStorage,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth: (state, action: PayloadAction<{ token: string }>) => {
      const decoded = jwtDecode<DecodedToken>(action.payload.token);
console.log(decoded)
      state.token = action.payload.token;
      state.user = {
        
        role: decoded.role,
      };
      state.isAuthenticated = true;

      // Save token and user to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', action.payload.token);
        localStorage.setItem('user', JSON.stringify(state.user));
      }
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;

      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    },
  },
});

export const { setAuth, logout } = authSlice.actions;
export default authSlice.reducer;
