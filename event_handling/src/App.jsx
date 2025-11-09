import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

// ---------------onClick-----------------------------------

  //   function handleClick() {
  //     alert("Button clicked")
  //   }
  // return (
  //   <button onClick={handleClick}>Click me</button>
  // );


  // -----------------onChange_event---------------------------

  // function handleChange(event) {
  //   console.log("Input value:",event.target.value);
  // }

  // return (
  //   <input type="text" onChange={handleChange} />
  // );

  // -------------------------------onmouse_over---------------------
//   function handleMouseOver() {
//     console.log("You hovered over the text!");
//   }
// return (
//   <div>
//     <h2 onMouseOver={handleMouseOver}>Hover over this text</h2>
//   </div>
// );


// -----------------------passing parameter-----------------------

// function greet(name) {
//   alert(`Hello ${name}`)
// }
// return (
//   <button onClick={()=> greet("Fahiz")}>Greet</button>
// );

// ---------------------------------------------------------------
// function  handleClick(id) {
//   console.log(`Item with ID:${id} clicked`);
// }
// return (
//   <div>
//     <button onClick={()=>handleClick(1)}>Item1</button>
//     <button onClick={()=>handleClick(2)}>Item2</button>

//   </div>
// )

// ----------------inline conditional rendering------------
  // const isLoggedIn = true;

  // return (
  // <div>
  //     {isLoggedIn && <h1>Welcome Back!</h1>}
  //   </div>
  // );


  // -------------------------Conditional rendering with ternery operator--------------
const isLoggedIn = false;

  return (
  <div>
      {isLoggedIn ? <h1>Welcome Back!</h1> : <h1>Please sign in.</h1>}
    </div>
  );
}

export default App;







































































