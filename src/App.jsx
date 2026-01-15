import React from 'react'

const App = () => {
  return (
    <div className='h-screen text-black'>
    <form className='flex justify-between p-10 items-start '>
      <div className='flex justify-between w-1/2 flex-col gap-5  '>
      <input  
      type ='text ' 
      placeholder="Enter Notes Heading"
      className='px-2 py-2 border-2 rounded hover:border-indigo-300'
      
      />
          <textarea
      type ='text ' 
      placeholder="Enter Details" 
      className='px-2 py-2 h-20 outline-none border-2 rounded hover:border-indigo-300'
      
      />
    <button 
    className='bg-black  text-white font-bold
     py-2 hover:text-pink-200 hover:bg-gray-400 border-2 outline-2
    w-56 mx-auto 
    
    '> Add Notes</button>

      </div>
    </form>
    </div>
  )
}

export default App