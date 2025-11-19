import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    reloadUser: false,
  },
  reducers: {
    setUser(state, action) {
      state.user = action.payload;
    },
    setReloadUser(state, action) {
      state.reloadUser = action.payload;
    },
  },
});

export const { setUser, setReloadUser } = authSlice.actions;
export default authSlice.reducer;
