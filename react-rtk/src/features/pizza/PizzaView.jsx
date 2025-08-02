import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { pizza_order } from './pizzaSlice';

const PizzaView = () => {
    const dispatch=useDispatch()
    const pizzaBase =useSelector(state=>state.pizza.pizzaBase)
    return (
        <div>
            <h2>Number of Pizza Base-{pizzaBase}</h2>
            <button onClick={()=>dispatch(pizza_order())}>Order pizza</button>
        </div>
    );
};

export default PizzaView;