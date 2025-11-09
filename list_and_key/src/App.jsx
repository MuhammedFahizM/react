import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// function App() {

  // -------------------rendering lists---------------------

  // ----------------------map() method -----------------------------


  //   const items = ['apple','banana','plums']
  // return (
  //  <ol>
  //   {items.map(item =><li key = {item}>{item} </li>)}
  //  </ol>
  // )
// }
// export default App


//   function Movies() {
//   const movies = ['lokah','coolie','bahubali','war']
//   return (
//     <ol>
//       {movies.map(movie=><li key={movie}>{movie}</li>)}
//     </ol>
//   )

// }

// export default Movies


// ----------------------keys in react------------------


// function GroceryList() {
//   const groceries = ['fruits','bread','snacks']
//   return (
//     <ul>
//       {groceries.map((item,index)=>(
//         <li key={index}>{item}</li>
//       )
//     )}
//     </ul>
//   );
// }
// export default GroceryList



// function Task(){
//     const mytask = [
//       {id:1,name:"Fahiz"},
//       {id:2,name:"Jalal"}
//     ];
//   return (
//     <ul>
//       {mytask.map(object=>(
//         <li key={object.id}> {object.name} </li>
//       ))}
//     </ul>
//   );

// }


// export default Task


// -----------------mapping data component------------------


function Product({name,price}) {
  return (
    <div>
      <h3>
        {name}
      </h3>
      <p>Price: ${price} </p>
    </div>
  );
}
  function ProductList() {
    const products = [
      {id:1,name:"Laptop",price:999},
      {id:2,name:"Phone",price:799},
      {id:3,name:"Tablet",price:499}


    ];
    return (
      <div>
        {products.map(product=>(
          <Product key={product.id} name={product.name} price={product.price} />
        ))}
      </div>
    );
  
}
export default ProductList


































