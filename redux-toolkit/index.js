const store=require("./app/store");
const pizzaActions=require("../features/pizza/pizzaSlice").pizzaActions;
const {burgerActions}=require("../features/burger/burgerSlice");
const { fetchProducts } = require("../features/products/productSlice");
console.log("initial state",store.getState())
const unsubscribe= store.subscribe(()=>{
    console.log("updated State",store.getState())
})
// store.dispatch(pizzaActions.order_pizza())
// store.dispatch(burgerActions.order_burger())
store.dispatch(fetchProducts())
.then(()=>{
    console.log("final state after updation",store.getState())
});

unsubscribe()