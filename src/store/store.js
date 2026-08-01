import { configureStore } from "@reduxjs/toolkit";
import spotifyReducer from "../slices/spotifySlice";
import tokenreducer from '../slices/Token'
import playerreducer from '../slices/playerSlice'
import searchReducer from "../slices/searchSlice";
import favReducer from "../slices/favoriteSlice"
import loginreducer from '../slices/loginSlice'
import singupreducer from "../slices/singupSlice";
import libraryreducer from "../slices/librarySlice"
import playlistreducer from '../slices/playlistsSlice'
 
export const store = configureStore({
  reducer: {
    spotify: spotifyReducer,
    token: tokenreducer,
    player: playerreducer,
    search: searchReducer,
    favorites:favReducer,
    logindata:loginreducer,
    singupdata:singupreducer,
    library:libraryreducer,
    playlist:playlistreducer
  },
});

export default store