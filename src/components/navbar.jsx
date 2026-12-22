import React, { useState } from 'react'
import { Sun, Moon } from "lucide-react";

function Navbar() {

  const[dark,setDark] = useState(false);

  return (
    <div className='bg-[#C5E6F0]'>

      {/* left section */}
      <div className='mx-20 h-20 flex items-center justify-between'>

        <div className='flex items-center'>
        <img src='https://res.cloudinary.com/jhdneqqr/image/upload/v1797701608/Glossy_Finance_Growth_Icon.png' 
        alt='Logo' className='h-18 w-auto py-1 gap-1 hover:cursor-pointer'/>
        <div className='flex flex-col ml-2'>
          <div className='flex items-center'>
            <h1 className='text-3xl font-bold'>Penny</h1>
            <h1 className='text-3xl font-bold text-violet-700'>Pilot</h1>
          </div>

          <h6 className='text-[10px] py-0.5 text-gray-500'>Smart Budget Tracker</h6>
      </div>
      </div>

    {/* btn */}
    <div className='flex gap-4'>

        <button className={`ml-2 hover:cursor-pointer mt-1 
        pl-1.5 rounded-full border  h-[40px] w-[40px] 
        transition-transform duration-300 ease-in-out 
        hover:scale-105 hover:shadow-lg
         ${dark?'bg-[#192223] text-yellow-400 border-gray-500':'bg-[#C5E6F0] text-gray-800 border-gray-400'}` }
          onClick={()=>setDark(!dark)}>
            {dark?<Sun size={24}/>:<Moon size={24}/>}
            </button>
        <a
          href="#about"
          className='px-4 py-2 rounded hover:cursor-pointer
          transition-transform duration-300 ease-in-out
          hover:scale-105 hover:shadow-lg'>
          About
        </a>

         <button className='border-2 rounded-xl px-4 py-2 
         hover:cursor-pointer transition-transform duration-300
          ease-in-out hover:scale-105 hover:shadow-lg'>Sign In</button>

         <button className='bg-blue-500 text-white px-4 py-2
          rounded-2xl hover:cursor-pointer transition-transform
          duration-300 ease-in-out hover:scale-105 hover:shadow-lg'>Get Started</button>
         
    </div>
   


    </div>


    </div>
  )
}

export default Navbar
