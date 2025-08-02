import { createSlice } from "@reduxjs/toolkit"
import { pizza_order } from "../pizza/pizzaSlice"


const initialState={
    burgerBuns:200,
}
const burgerSlice=createSlice({
    name:"burger",
    initialState,
    reducers:{
        burger_order:(state)=>{
            state.burgerBuns--
        },
        customer_choice:(state,action)=>{
            state.burgerBuns-=action.payload;
            console.log(action)
        }
    },
    extraReducers:(builder)=>{
       builder.addCase(pizza_order,(state)=>{
        state.burgerBuns--;
       })
    },
})

export default burgerSlice.reducer;
export const {burger_order,customer_choice}=burgerSlice.actions;