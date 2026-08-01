import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "https://saavn.sumit.co/api";

// THUNK: Dynamic search thunk dedicated completely to user queries
export const searchAll = createAsyncThunk(
  "search/searchAll",
  async (query, thunkAPI) => {
    try {
      if (!query.trim()) return [];
      const response = await axios.get(
        `${BASE_URL}/search/songs?query=${encodeURIComponent(query)}&limit=15`
      );
      return response.data.data.results || [];
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

const searchSlice = createSlice({
  name: "search",
  initialState: {
    searchResults: [],
    searchLoading: false,
    error: null,
  },
  reducers: {
    // Action to reset state vectors when input bar gets wiped out
    clearSearchResults: (state) => {
      state.searchResults = [];
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchAll.pending, (state) => {
        state.searchLoading = true;
        state.error = null;
      })
      .addCase(searchAll.fulfilled, (state, action) => {
        state.searchLoading = false;
        state.searchResults = action.payload;
      })
      .addCase(searchAll.rejected, (state, action) => {
        state.searchLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSearchResults } = searchSlice.actions;
export default searchSlice.reducer;