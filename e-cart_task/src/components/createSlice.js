import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    orders: []
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addOrder:(state,action) => {
            state.orders.push({
                customerName: action.payload.customerName ,
                productName: action.payload.productName
            });
        },

        removeOrder: (state,action) => {
            state.orders.splice(action.payload,1);
        },
    
    clearOrders: (state) => {
        state.orders = [];
    }
}
})

export const {addOrder,removeOrder,clearOrders} = cartSlice.actions;
export const selectOrders = (state) =>state.cart.orders;
export default cartSlice.reducer


