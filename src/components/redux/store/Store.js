
import { configureStore } from "@reduxjs/toolkit";
import  SliceReducer  from "../slice/SliceFile";

const store = configureStore({
  reducer: {
    posts: SliceReducer,
  },
});
export default store;
