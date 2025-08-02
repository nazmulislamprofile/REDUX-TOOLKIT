const { createSlice } = require("@reduxjs/toolkit");

const initialState={
    pizzaBase:200
}

const pizzaSlice=createSlice({
    name:"pizza",
    initialState,
    reducers:{
        order_pizza:(state)=>{
            pizzaBase:state.pizzaBase--
        }
    }
})

module.exports=pizzaSlice.reducer; //default export
module.exports.pizzaActions=pizzaSlice.actions;// named export

console.log(pizzaSlice);
