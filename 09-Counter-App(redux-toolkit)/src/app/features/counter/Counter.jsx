import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment,decrement,reset, increaseByAmount } from './counterSlice';

const Counter = () => {
    const count = useSelector((state)=>state.counter.count)
    const dispatch = useDispatch();
  return (
    <>
    <div>Counter: {count}</div>
    <button onClick={()=>dispatch(increment())}>Incremnt</button>
    <button onClick={()=>dispatch(decrement())}>Decrement</button>
    <button onClick={()=>dispatch(reset())}>Reset</button>
    <button onClick={()=>dispatch(increaseByAmount(5))}>Increase By Amount</button>
    </>
  )
}

export default Counter