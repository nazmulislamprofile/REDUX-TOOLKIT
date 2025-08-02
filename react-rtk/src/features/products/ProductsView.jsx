import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from './productSlice';

const ProductsView = () => {
    const dispatch=useDispatch()
    useEffect(()=>{
        dispatch(fetchProducts())
    },[])
    const product=useSelector(state=>state.product)
    console.log(product)
    return (
        <div>
            <h2>Products List of the title</h2>
            {product.loading && <h2>...loading</h2>}
            {!product.loading && product.error && <h2>Error {product.error}</h2>}
            {!product.loading && !product.error&& <h2>{product.products}</h2>}
        </div>
    );
};

export default ProductsView;