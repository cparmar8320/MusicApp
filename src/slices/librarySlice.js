import { createSlice } from "@reduxjs/toolkit";

const librarySlice=createSlice({
    name:"library",
    initialState:{
        data:{},
        load:false,
    },
    reducers:{
        addlibr:(state,action)=>{
            state.data=action.payload;
        },
        changeload:(state,action)=>{
            state.load=action.payload;
        }
    }
})

export const {addlibr,changeload}=librarySlice.actions

export default librarySlice.reducer