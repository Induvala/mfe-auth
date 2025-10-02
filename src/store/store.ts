import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";

export type User = { id: string; name: string; roles?: string[] } | null;

const sessionSlice = createSlice({
  name: "session",
  initialState: { user: null as User },
  reducers: {
    setUser(state, action: PayloadAction<User>) {
      state.user = action.payload;
    },
    clearUser(state) {
      state.user = null;
    }
  }
});

export const { setUser, clearUser } = sessionSlice.actions;

export const store = configureStore({
  reducer: {
    session: sessionSlice.reducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
