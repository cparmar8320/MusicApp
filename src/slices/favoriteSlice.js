import { createSlice } from "@reduxjs/toolkit";

const favoriteSlice=createSlice({
    name:"favorites",
    initialState:{
        data:[]
    },
    reducers:{
        addfav:(state,action)=>{
            state.data=action.payload;
        }
    }
})
export const {addfav}=favoriteSlice.actions;

export default favoriteSlice.reducer