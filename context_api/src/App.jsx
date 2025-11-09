// import { useState,createContext,useContext } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
// const UserContext = createContext();
// function App() {
//       const [user,setUser] = useState("Kurosaki Ichigo");

//   return (
//     <UserContext.Provider value = {user}>
//       <Header />
//       </UserContext.Provider>
//   )
// }

// function Header() {
//   const user = useContext(UserContext);
//   return <h1>Welcome to SoulSociety {user}!</h1>
// }

// export default App




// import { useState,createContext,useContext, use } from 'react'
// const AuthContext = createContext();
// function App() {
//   const [user,setUser] = useState(null);
//   return (
//     <AuthContext.Provider value={{user,setUser}}>
//       <Login/>
//       <Profile/>
//       </AuthContext.Provider>


//   );
// }

// function Login() {
//   const {setUser} = useContext(AuthContext);
//   return (
//     <button onClick={() => setUser ("Urahara Kisuke")}>
//         Login
//     </button>
//   );
// }

// function Profile() {
//   const {user} = useContext(AuthContext);
//     return (
//       <p> {user ? `Welcome ${user}` : "Please log in"}   </p>
//     )
// }

// export default App




// function BasicTable() {
//   const data = [
//     {id:1,name:"Fahiz",age:22},
//     {id:2,name:"Jalal",age:21},
//     {id:3,name:"Anudev",age:18}
//   ];

//   return (
//     <table border={1}>
//       <thead>
//         <tr>
//           <th>ID</th>
//           <th>Name</th>
//           <th>Age</th>
//         </tr>
//       </thead>
//       <tbody>
//         {data.map((row) => (
//           <tr key={row.id}>
//             <td>{row.id}</td>
//             <td>{row.name}</td>
//             <td>{row.age}</td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   )
// }


// export default BasicTable



// =================pagination=================================

import React, { useState } from 'react'
function PaginatedTable() {
  const data = Array.from({ length: 50 }, (_, i)  => ({
    id: i + 1,
    name: `Name ${i + 1}`,
    age: 20 + (i % 10),
  }));

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;
  const start = (currentPage - 1) * rowsPerPage;
  const currentData = data.slice(start, start + rowsPerPage);

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
          </tr>
        </thead>

        <tbody>
          {currentData.map((row) => (
            <tr key={row.id}>
              <td>{row.id}</td>
              <td>{row.name}</td>
              <td>{row.name}</td>
              </tr>
          ))}
        </tbody>
      </table>
      <button onClick={()=>setCurrentPage((p)=>Math.max(p - 1,1))}>
          Previous
      </button>
      <button onClick={()=>setCurrentPage((p)=>p + 1)}>
          Next
      </button>
    </div>
  )

}

export default PaginatedTable











