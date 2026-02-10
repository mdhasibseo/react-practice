import React, { use, useState } from 'react'
import './App.css';

const App = () => {
  const [count , setcount]=useState(0)

  // increase section
  const increase=()=>{
    setcount(count+1)
  }
  // dicrase section

  const dicrase=()=>{
    if(count>0){
      setcount(count-1)
    }
  }

  return (
   <div className='bg-black h-screen  flex justify-center items-center'>
    <div className='bg-white rounded-2xl'>
      <h2 className='text-3xl px-15 py-5 font-bold '>Count App</h2>
      <p className='text-center pb-3  '> count : {count}</p>
      <div className='flex space-x-2 px-5 py-5'>
        <button onClick={increase} className='bg-green-500 cursor-pointer hover:bg-green-600 transition px-3 py-1.5 rounded'>increase</button>
        <button onClick={dicrase} className='bg-red-500 cursor-pointer px-3 py-1.5 rounded'>dicrase</button>
        <button onClick={resizeTo=()=>setcount(0)} className='rounded px-3 py-1.5 hover:border transition cursor-pointer'>reset</button>
      </div>
    </div>
    
   </div>
  )
}

export default App