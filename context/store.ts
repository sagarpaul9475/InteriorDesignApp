import { configureStore } from "@reduxjs/toolkit"

import themeReducer from "./theme"

export const store = configureStore({
  reducer: {
    theme: themeReducer,
  },
})

// Infer the `RootState` and `AppDispatch` types from the store

export type RootState = ReturnType<
  typeof store.getState
>

// Inferred type: { theme: ThemeState }

export type AppDispatch = typeof store.dispatch