// import React from 'react'
// import './App.css'
// function App() {
//   return (
//     <div>
//       <h1 className='text-orange-500'>Hello world</h1>
//     </div>
//   )
// }
// export default App



//App - Parent component
//Greeting - Child component



// import React from 'react'
// import Greeting from './Greeting' 

// const App = () => {

//    const name = "Vino";
//    const dept = "IT";
//    const year = "1";
//   //  const isLoggedIn = true;

//   return (
//     <>
//           <h1 className='text-orange-500 text-3xl'>Hello, Welcome to our college</h1>
//           <Greeting name={name} dept={dept} year={year} />
        
//     </>

//   )
// }

// export default App




import React from 'react'
import Greeting from './Greeting' 
import Home from './Home'
import Demo from './Demo'
import {Routes, Route} from 'react-router-dom'

const App = () => {
  const users = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Charlie' }
  ];

  return (
    <>
      {/* <Demo/> */}
      <Routes>
        <Route path='/' element={<Home users={users}/>}/>
        <Route path='/demo' element={<Demo/>}/>
      </Routes>
    </>
  )
}
export default App
