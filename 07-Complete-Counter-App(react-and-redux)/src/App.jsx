import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {decrementCounter, incrementCounter, resetCounter} from "./services/actions/counterActions";

import './App.css'

function App() {
  const count = useSelector((state)=>state.count);
  const dispatch = useDispatch();
  // const [count, setCount] = useState(0)

  const handleIncrement = ()=>{
    dispatch(incrementCounter())
  }
  const handleDecrement = ()=>{
    dispatch(decrementCounter())
  }
  const handleReset = ()=>{
    dispatch(resetCounter())
  }

  return (
    <>
      <h1>Counter App</h1>
      <h2>Count: {count}</h2>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
      <button onClick={handleReset}>Reset</button>
    </>
  )
}

export default App
