import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useSelector,useDispatch } from 'react-redux'
import { decrement, increment } from './app/counterSlice'

function App() {
    const count = useSelector((state) => state.counter.value);
    const dispatch = useDispatch();

  return (
   <div>
    <h1>Count : {count} </h1>
    <button onClick={() => dispatch(increment())}>Increment</button>
    <button onClick={() => dispatch(decrement())}>Decrement</button>
    

   </div>
  )
}

export default App
