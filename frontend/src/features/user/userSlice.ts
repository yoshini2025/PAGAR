import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserState {
  username: string | null;
  email: string | null;
  token: string | null;
}

const initialState: UserState = {
  username: null,
  email: null,
  token: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (
      state,
      action: PayloadAction<{ name: string; email: string; token: string }>
    ) => {
      state.username = action.payload.name;
      state.email = action.payload.email;
      state.token = action.payload.token;
    },
    logoutUser: (state) => {
      state.username = null;
      state.email = null;
      state.token = null;
    },
  },
});

export const { setUser, logoutUser } = userSlice.actions;
export default userSlice.reducer;
