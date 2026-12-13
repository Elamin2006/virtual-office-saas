import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/auth-slice";
import preferencesReducer from "./slices/preferences-slice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    preferences: preferencesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

if (typeof window !== "undefined") {
  store.subscribe(() => {
    const { auth, preferences } = store.getState();

    try {
      if (auth.user) {
        localStorage.setItem("cirvo.mock-auth", JSON.stringify(auth.user));
      } else {
        localStorage.removeItem("cirvo.mock-auth");
      }

      localStorage.setItem("cirvo.language", preferences.language);
    } catch {
      // Ignore storage errors when localStorage is unavailable.
    }
  });
}
