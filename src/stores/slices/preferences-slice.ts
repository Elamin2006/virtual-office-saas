import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Language = "en" | "ar";

interface PreferencesState {
  language: Language;
}

function getInitialLanguage(): Language {
  if (typeof window === "undefined") {
    return "en";
  }

  try {
    return localStorage.getItem("cirvo.language") === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
}

const initialState: PreferencesState = {
  language: getInitialLanguage(),
};

const preferencesSlice = createSlice({
  name: "preferences",
  initialState,
  reducers: {
    setLanguage(state, action: PayloadAction<Language>) {
      state.language = action.payload;
    },
  },
});

export const { setLanguage } = preferencesSlice.actions;

export default preferencesSlice.reducer;
