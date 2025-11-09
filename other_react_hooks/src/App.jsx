// import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserList from './UserList'
// import { useCallback } from 'react'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <UserList/>
//     </>
//   )
// }

// export default App



// =================Usememo================================

// import { useState,useMemo } from 'react';
// function ExepensiveCalculation ({number}) {
//   const calculate = (num) => {
//     console.log("Calculating.....");
//     return num * 2;
//   }
//   const result = useMemo(() => calculate(number),[number]);
//   return <p>Result: {result} </p>;
// }


// function App(){
//   const [number,setNumber] = useState(0);
//   return (
//     <div>
//       <input type="number" value={number} onChange={(e) => setNumber(Number(e.target.value))} />
//       <ExepensiveCalculation number={number}/>
//     </div>

//   )
// }

// export default App





// ====================================useCallback=====================================

// import { useState,useCallback } from 'react'

// function Child({increment}) {
//   console.log("Child renederd....");
//   return <button onClick={increment}>Increment</button>;

// }
// function Parent(){
//   const [count,setCount] = useState(0);
//   const increment = useCallback(()=>{
//     setCount((prev)=>prev + 1);
//   },[]);

//   return (
//     <div>
//       <p>
//         Count:{count}
//       </p>
//       <Child increment={increment}/>
//     </div>
//   );
// }
// export default Parent




// Use useMemo to optimize a filtered list and useCallback to optimize event handlers?



import { useState,useMemo,useCallback } from 'react'

function FilteredList() {
  const [query,setQuery] = useState("");
  const [items] = useState(["Apple","Plums","Guava"]);
  const filteredItems = useMemo(
    ()=> items.filter((item)=> item.toLowerCase().includes(query.toLowerCase())),
    [query,items]
  );

  const handleChange = useCallback((e)=> setQuery(e.target.value),[]);
  return (
    <div>
      <input type="text" value={query} onChange={handleChange} />
      <ul>
        {filteredItems.map((item,index)=>(
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default FilteredList

























