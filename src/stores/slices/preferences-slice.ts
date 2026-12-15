import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Language = "en" | "ar";

interface PreferencesState {
  language: Language;
}

export const LANGUAGE_STORAGE_KEY = "cirvo.language";

export function isLanguage(value: unknown): value is Language {
  return value === "en" || value === "ar";
}

const initialState: PreferencesState = {
  language: "en",
};

const preferencesSlice = createSlice({
  name: "preferences",
  initialState,
  reducers: {
    setLanguage(state, action: PayloadAction<Language>) {
      state.language = action.payload;
    },

    restoreLanguage(state, action: PayloadAction<Language>) {
      state.language = action.payload;
    },
  },
});

export const { setLanguage, restoreLanguage } = preferencesSlice.actions;

export default preferencesSlice.reducer;
