import { createSlice } from "@reduxjs/toolkit";

const appSlice = createSlice {
    name: 'app',
    initialState: {
        darkMode: false,
        screenSize: 420,
    },
}
