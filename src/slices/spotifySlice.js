import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "https://saavn.sumit.co/api";

// THUNK: Run parallel search queries to populate your entire dashboard matrix
export const fetchsongs = createAsyncThunk(
  "spotify/fetchHomeModules",
  async (_, thunkAPI) => {
    try {
      // Parallel Axios requests fetching both catalog types concurrently
      const [
        trendingRes, 
        albumsRes, 
        hindiSongsRes, 
        punjabiSongsRes, 
        englishSongsRes
      ] = await Promise.all([
        axios.get(`${BASE_URL}/search/songs?query=Trending&limit=41`),
        axios.get(`${BASE_URL}/search/albums?query=Top%20Hits&limit=41`),
        axios.get(`${BASE_URL}/search/songs?query=Hindi%20Hits&limit=41`), 
        axios.get(`${BASE_URL}/search/songs?query=Punjabi%20Hits&limit=41`), 
        axios.get(`${BASE_URL}/search/songs?query=English%20Hits&limit=41`) 
      ]);

      return {
        trending: trendingRes.data.data.results || [],
        albums: albumsRes.data.data.results || [],
        hindi: hindiSongsRes.data.data.results || [],
        punjabi: punjabiSongsRes.data.data.results || [],
        english: englishSongsRes.data.data.results || []
      };
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

const spotifySlice = createSlice({
  name: "spotify",
  initialState: {
    trending: [],
    albums: [],
    hindi: [],     
    punjabi: [],   
    english: [],   
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchsongs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchsongs.fulfilled, (state, action) => {
        state.loading = false;
        state.trending = action.payload.trending;
        state.albums = action.payload.albums;
        state.hindi = action.payload.hindi;
        state.punjabi = action.payload.punjabi;
        state.english = action.payload.english;
      })
      .addCase(fetchsongs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default spotifySlice.reducer;

