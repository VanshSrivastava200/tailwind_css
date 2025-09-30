import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { ToggleSwitch } from './components/ToggleSwitch';
import { Navbar } from './components/Navbar';
import { Cases } from './components/Cases';
import "tailwindcss";
// import './App.css'

function App() {
  return(
    <div className=' bg-gray-200 h-[100vh] w-[100vw] flex items-center justify-center'>
      {/* <Navbar/> */}
      {/* <ToggleSwitch/> */}
      <Cases/>
    </div>
  )
}

export default App
