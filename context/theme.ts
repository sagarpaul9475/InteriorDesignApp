import { createSlice, PayloadAction } from "@reduxjs/toolkit"

import type { RootState } from "./store"

export interface ThemeState {
  sidebar: boolean
  isLogin: boolean
  showPanel: boolean
  panelFor: string

  vendor: {
    name?: string
    _id?: string
    token?: string
    profilePic?: string
  }
}

const initialState: ThemeState = {
  sidebar: false,

  isLogin: false,

  showPanel: false,

  panelFor: "",

  vendor: {
    name: "",
    _id: "",
    token: "",
    profilePic: "",
  },
}

export const themeSlice = createSlice({
  name: "theme",

  initialState,

  reducers: {
    // TOGGLE PANEL
    togglePanel: (
      state,
      action: PayloadAction<string>
    ) => {
      const panelType = action.payload

      if (panelType === "HIDE") {
        state.showPanel = false
        state.panelFor = ""
      } else {
        state.showPanel = true
        state.panelFor = panelType
      }
    },

    // SHOW SIDEBAR
    showSidebar: (state) => {
      state.sidebar = true
    },

    // HIDE SIDEBAR
    hideSidebar: (state) => {
      state.sidebar = false
    },

    // LOGIN
    setLogin: (
      state,
      action: PayloadAction<{
        name?: string
        _id?: string
        token?: string
        profilePic?: string
      }>
    ) => {
      state.isLogin = true

      const {
        name,
        _id,
        token,
        profilePic,
      } = action.payload

      state.vendor.name = name
      state.vendor._id = _id
      state.vendor.token = token
      state.vendor.profilePic = profilePic

      if (name && _id) {
        localStorage.setItem("vendor", name)
        localStorage.setItem("v_id", _id)
      }
    },

    // LOGOUT
    setLogout: (state) => {
      state.isLogin = false

      state.vendor = {
        name: "",
        _id: "",
        token: "",
        profilePic: "",
      }

      localStorage.removeItem("vendor")
      localStorage.removeItem("v_id")
    },
  },
})

// ACTIONS
export const {
  showSidebar,
  hideSidebar,
  setLogin,
  setLogout,
  togglePanel,
} = themeSlice.actions

// SELECTORS
export const sidebar = (state: RootState) =>
  state.theme.sidebar

export const isLogin = (state: RootState) =>
  state.theme.isLogin

export const panelFor = (state: RootState) =>
  state.theme.panelFor

export const showPanel = (state: RootState) =>
  state.theme.showPanel

export const vendor = (state: RootState) =>
  state.theme.vendor

// REDUCER
export default themeSlice.reducer