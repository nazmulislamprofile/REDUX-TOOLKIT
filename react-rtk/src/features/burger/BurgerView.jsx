import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { burger_order, customer_choice } from './burgerSlice';

const BurgerView = () => {
    const [number,setNumber]=useState(1)
    const dispatch=useDispatch()
    const burgerBuns =useSelector(state=>state.burger.burgerBuns)
    return (
        <div>
            <h2>Number of Burger buns-{burgerBuns}</h2>
            <input type="text" value={number} onChange={(e)=>setNumber(Number(e.target.value))} />
            <button onClick={()=>dispatch(customer_choice(number))}>Customer choice</button>
            <button onClick={()=>dispatch(burger_order())}>Order Burger</button>
        </div>
    );
};

export default BurgerView;