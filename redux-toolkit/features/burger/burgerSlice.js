const { createSlice } = require("@reduxjs/toolkit");
const { pizzaActions } = require("../pizza/pizzaSlice");


const initialState={
    burgerBuns:1000
}
const burgerSlice=createSlice({
    name:"burger",
    initialState,
    reducers:{
        order_burger:(state)=>{
            state.burgerBuns--
        }
    },
    // this is a extra reducer when order_pizza action called it also reduce burger 
    extraReducers:(builder)=>{
        builder.addCase(pizzaActions.order_pizza(), (state)=>{
            state.burgerBuns--
        })
    }
})

module.exports=burgerSlice.reducer;
module.exports.burgerActions=burgerSlice.actions;

console.log(burgerSlice)