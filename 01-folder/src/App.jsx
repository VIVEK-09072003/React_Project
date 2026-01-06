// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//  return <h1>Hello World, kaise ho sb log</h1>
// }

// export default App
import React from 'react'

const App = () => {
  return (

//    <div>
//      <div id='parent'>
//     <h1 id='child1'>Hello World, kaise ho sb log ssssssssssss</h1>
//     <h2 id='child2'>i am reetu</h2>

//   </div>
//  <div id="chacha"> uncle</div>
//    </div>    if we dont wantto make two divs then we have to create fragment
<>
 <div id='parent'>
    <h1 id='child1'>Hello World, kaise ho sb log ssssssssssss</h1>
    <h2 id='child2'>i am reetu</h2>

  </div>
 <div id="chacha"></div>
</>
    )
}

export default App