import {createSlice} from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name: "counter",
    initialState : {count:0},
    reducers : {
        increment: (state)=>{                   //reducer key (values are functions) --->> works as action creator
            state.count = state.count + 1;
        },
        decrement: (state)=>{
            state.count = state.count - 1;
        },
        reset: (state)=>{
            state.count = 0;
        },
        increaseByAmount: (state,action)=>{
            state.count = state.count + action.payload;
        },
    }
})

export const {increment, decrement, reset, increaseByAmount} = counterSlice.actions;          //counterSlice.actions gives you { increment, decrement, reset }

export default counterSlice.reducer;   //counterSlice.reducer is the slice’s reducer function to pass into your store.