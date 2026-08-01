import { createSlice } from "@reduxjs/toolkit";

const singupSlice=createSlice({
    name:"singupdata",
    initialState:{
        data:{}
    },
    reducers:{
        addsingupdata:(state,action)=>{
            state.data=action.payload
        }
    }
})

export const {addsingupdata}=singupSlice.actions

export default singupSlice.reducer