import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import appReducer from "./appSlice"

export default configureStore({
 reducer: { counter: counterReducer
},
})
