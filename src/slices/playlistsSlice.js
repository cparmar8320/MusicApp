import { createSlice } from "@reduxjs/toolkit";

const playlistsSlice=createSlice({
    name:"playlists",
    initialState:{
        data:[],
    },  
    reducers:{
        addplaylists:(state,action)=>{
              state.data=action.payload
        }
    }
})

export const {addplaylists}=playlistsSlice.actions

export default playlistsSlice.reducer