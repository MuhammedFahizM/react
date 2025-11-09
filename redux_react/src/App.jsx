import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// import { useSelector,useDispatch } from 'react-redux'
// import { decrement, increment } from './components/Action'
// function App() {
//   const count = useSelector ((state) => state.count);
//   const dispatch = useDispatch();

//   return (
//     <div style={{textAlign: "center" ,marginTop: "50px" }}>
//       <h2>REDUX COUNTER</h2>
//       <h3>{count}</h3>
//     <button onClick={()=>dispatch(increment())}>Increment</button>
//     <button onClick={()=>dispatch(decrement())}>Decrement</button>
//     </div>
//   );
// }

// export default App;

// ===================================================================

import { useSelector,useDispatch } from 'react-redux'
import { message } from './components/Action'

function App(){
  const content = useSelector((state)=>state.content);
  const dispatch = useDispatch();

  return(
    <div>
      <h2>Message Updtaing Task</h2>
      <h3> {content} </h3>
      <button onClick={()=>dispatch(message())}>click here!</button>
    </div>
  )
  
}
export default App;