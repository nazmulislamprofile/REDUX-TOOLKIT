const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit")
const { default: axios } = require("axios")

const initialState={
    loading:false,
    products:[],
    error:""
}

const fetchProducts=createAsyncThunk("product/fetchProducts",()=>{
    return axios.get("https://fakestoreapi.com/products")
    .then(res=>console.log(res.data.map((productData)=>productData.title)))
    // don't need case block because createAsyncThunk automatic dispatch life cycle actions based on the return promise 
    // so promise can either be pending,fullfilled,rejected
})

const productSlice=createSlice({
    name:"product",
    initialState,
    extraReducers:(builder)=>{
        builder.addCase(fetchProducts.pending,(state)=>{
            state.loading=true
        })
        builder.addCase(fetchProducts.fulfilled,(state,action)=>{
            state.loading=false,
            state.products=action.payload
        })
        builder.addCase(fetchProducts.rejected,(state,action)=>{
            state.loading=false,
            state.error=action.error.message
        })
        
    }
})

console.log(productSlice)
module.exports=productSlice.reducer;
module.exports.fetchProducts=fetchProducts