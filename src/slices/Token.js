import {createSlice} from '@reduxjs/toolkit'

const Token=createSlice({
    name:"token",
    initialState:{
        value:false
    },
    reducers:{
        toggletokken:(state,action)=>{
           state.value=action.payload;
        }
    }
})

export const {toggletokken}=Token.actions

export default Token.reducer;