import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance/axiosInstance";

export const fetchLogin = createAsyncThunk(
  "slice/fetchLogin",
  async (loginData) => {
    const res = await axiosInstance.get(`/users/${loginData.username}`)
    console.log("Axios response for login check: ", res);
    console.log(res);
    return res?.data;
  }
);

export const fetchRepo = createAsyncThunk(
  "slice/fetchRepo",
  async (loginData) => {
    const res = await axiosInstance.get(`/users/${loginData.username}/repos`)
    console.log("Axios response for login check: ", res);
    console.log(res);
    return res?.data;
  }
);
const initial_value = {
  isLoading: true,
  userData: [],
  repo:[],
  error: null,
};
export const SliceFile = createSlice({
  name: "slice",
  initialState: initial_value,
  extraReducers: (builder) => {
    //fetch user
    builder.addCase(fetchLogin.pending, (state, action) => {
      state.isLoading = true;
    });

    builder.addCase(fetchLogin.fulfilled, (state, action) => {
      console.log("Action for fulfilled: ", action);
      state.isLoading = false;
      state.error = null;
      state.userData = action.payload
    });

    builder.addCase(fetchLogin.rejected, (state, action) => {
      console.log("Action for rejected: ", action);
      state.isLoading = false;
      state.error = action.error.message;
    });
    
    //fetch repo
     builder.addCase(fetchRepo.pending, (state, action) => {
      state.isLoading = true;
    });

    builder.addCase(fetchRepo.fulfilled, (state, action) => {
      console.log("Action for fulfilled: ", action);
      state.isLoading = false;
      state.error = null;
      state.repo=action.payload;
      });

    builder.addCase(fetchRepo.rejected, (state, action) => {
      console.log("Action for rejected: ", action);
      state.isLoading = false;
      state.error = action.error.message;
    });
    
  },
});

export default SliceFile.reducer;
