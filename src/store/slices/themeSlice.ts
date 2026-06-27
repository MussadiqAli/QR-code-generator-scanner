import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { getItem, setItem } from "../../storage/mmkv";

export type ThemeMode = "light" | "dark" | "system";

const THEME_MODE_KEY = "theme_mode";

export type ThemeState = {
  mode: ThemeMode;
};

const initialState: ThemeState = {
  mode: getItem<ThemeMode>(THEME_MODE_KEY) ?? "system",
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setThemeMode(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload;
      setItem(THEME_MODE_KEY, action.payload);
    },
  },
});

export const { setThemeMode } = themeSlice.actions;
export default themeSlice.reducer;
