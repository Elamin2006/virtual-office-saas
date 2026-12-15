import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/auth-slice";
import authorizationReducer from "./slices/authorization-slice";
import hydrationReducer from "./slices/hydration-slice";
import preferencesReducer from "./slices/preferences-slice";

export const makeStore = () =>
  configureStore({
    reducer: {
      auth: authReducer,
      authorization: authorizationReducer,
      hydration: hydrationReducer,
      preferences: preferencesReducer,
    },
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
