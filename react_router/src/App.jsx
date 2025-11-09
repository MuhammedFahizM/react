// ==================================setting browser router===========================================
// import { BrowserRouter, Routes, Route } from "react-router-dom";

import './App.css'


// import React from 'react'
// import Home from "./Home";
// import About from "./About";
// import Contact from "./Contact";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />


//       </Routes>
//     </BrowserRouter>

//   );
// }

// export default App

// ===============================navigation with link=============================

// import { BrowserRouter as Router , Routes , Route ,Link } from "react-router-dom";

// import React from 'react'



//   function Home() {
//     return <h2>Welcome to home page</h2>
//   }
//   function About() {
//     return <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis cumque error maxime ad. Rerum soluta quia consequuntur modi laboriosam, architecto asperiores voluptatibus voluptatem quos at similique neque beatae, labore eius.</p>
//   }

//   function Contact() {
//     return <p>Contact number:9778128644</p>
//   }


//   function App() {
//   return (
//     <Router>
//       <div>
//         <nav style={{display:"flex" , gap:"1rem",marginBottom :"20px"}}>
//           <Link to= "/">Home</Link>
//           <Link to= "/about">About</Link>
//           <Link to= "/contact">Contact</Link>
//         </nav>

//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App


// import React from 'react'

// import { BrowserRouter as Router ,Routes ,Route,NavLink } from 'react-router-dom'
// function Home() {
//     return <h2>Welcome to home page</h2>
//   }
//   function About() {
//     return <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis cumque error maxime ad. Rerum soluta quia consequuntur modi laboriosam, architecto asperiores voluptatibus voluptatem quos at similique neque beatae, labore eius.</p>
//   }

//   function Contact() {
//     return <p>Contact number:9778128644</p>
//   }


// function App() {

//   return (

//     <Router>
//       <div>
//         <nav>
//           <NavLink to="/" end className={({isActive})=>(isActive ? "active" : "")}>
//             Home
//           </NavLink>
//           <NavLink to="/about" end className={({isActive})=>(isActive ? "active" : "")}>
//             About
//           </NavLink>
//           <NavLink to="/contact" end className={({isActive})=>(isActive ? "active" : "")}>
//             Contact
//           </NavLink>
//         </nav>

//         <Routes>
//           <Route path="/" element={<Home />} />
//            <Route path="/about" element={<About />} />
//            <Route path="/contact" element={<Contact />} />
//          </Routes>
//       </div>
//     </Router>
//   )
// }

// export default App




// ==========================nested routers=========================


// import { BrowserRouter as Router, Routes, Route, Link, Outlet } from "react-router-dom";

// import React from 'react'


// function Home() {
//   return <h2>Welcome to home page</h2>
// }

// function Dashboard() {
//   return (
//     <div>
//       <h2>Dashboard</h2>

//       <nav style={{ display: "flex", gap: "1rem", marginTop: "20px" }}>
//         <Link to="/profile">Profile</Link>
//         <Link to="/settings">Settings</Link>
//       </nav>

//       {/*Nested routes will render here*/}
//       <Outlet />
//     </div>
//   )
// }

// function Profile() {
//   return <h3>Profile Page</h3>
// }

// function Settings() {
//   return <h3>Settings page Page</h3>
// }

// function App() {

//   return (
//     <Router>
//       <nav style={{ display: "flex", gap: "1rem", marginTop: "20px" }}>
//         <Link to="/">Home</Link>
//         <Link to="/dashboard">Dashboard</Link>
//       </nav>

//       <Routes>

//         <Route path='/' element={<Home />} />
//         <Route path='/dashboard' element={<Dashboard />} />
//         <Route path='/profile' element={<Profile />} />
//         <Route path='/settings' element={<Settings />} />
//         <Route />

//       </Routes>
//     </Router>

//   )
// }

// export default App



// ========================Route Parameter=======================


// import { BrowserRouter as Router, Routes, Route, Link, Outlet } from "react-router-dom";


// import React from 'react'
// import User from './User';

// function App() {
//   return (
//     <Router>
//       <div>
//         <h1>Route parameters example</h1>

//         <nav>
//           <Link to= "/user/1">User 1</Link>|{" "}
//           <Link to= "/user/2">User 2</Link> |{" "}
//           <Link to= "/user/3">User 3</Link>
//         </nav>
//             <Routes>
//               <Route path='/user/:id' element={<User />}>

//               </Route>

//             </Routes>
//         </div>
//     </Router>
//   );
// }

// export default App;


// task :

import { BrowserRouter as Router, Routes, Route, Link, Outlet, useParams } from "react-router-dom";


import React from 'react'


function Home() {
  return <h2>This is home Page</h2>
}

function Blog() {
  return (
    <div>
      <h3>Here are the list of different blogs</h3>
  
        <ol>
        <li><Link to="/blog/1">Blog 1</Link></li>
        <li><Link to="/blog/2">Blog 2</Link></li>
        <li><Link to="/blog/3">Blog 3</Link></li>
        </ol>
      
      <Outlet />
    </div>
  )
}

function BlogSpot() {
  const { id } = useParams();
  return (
    <h2>Welcome to Blog {id}</h2>
  )
}
function App() {
  return (
    <div>
      <Router>
        <nav style={{ display: "flex", gap: "1rem", marginTop: "20px" }}>
          <Link to="/">Home</Link>
          <Link to="/blog">Blog</Link>
        </nav>
        <Routes>
          <Route path='/' element={<Home />} />

          <Route path='/blog' element={<Blog />}>
            <Route path=':id' element={<BlogSpot />} />
          </Route>
        </Routes>

      </Router>
    </div>
  )
}

export default App;






