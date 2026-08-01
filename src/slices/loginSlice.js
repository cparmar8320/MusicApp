import { createSlice } from "@reduxjs/toolkit";

const loginSlice=createSlice({
    name:"logindata",
    initialState:{
        data:{}
    },
    reducers:{
        addlogindata:(state,action)=>{
            state.data=action.payload
        }
    }
})

export const {addlogindata}=loginSlice.actions

export default loginSlice.reducer