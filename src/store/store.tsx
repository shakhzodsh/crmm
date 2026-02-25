import { configureStore } from "@reduxjs/toolkit";
import { MassageSlice } from "./MessageSlice";

export const store = configureStore({
    reducer:MassageSlice.reducer
})