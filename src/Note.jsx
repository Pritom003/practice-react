import React, { useState } from 'react'

const Notes = () => {
  const [title, settitle] = useState('')
  const [details, setdetails] = useState('')
  const [allNote, setallNote] = useState([])
  const submit =(e)=>{
  e.preventDefault()
  const note = {
    title,
    details,
  }
  const notes=[...allNote,note]
  setallNote(notes)
  settitle('')
  setdetails('')
  console.log(notes)
  }

  return (
<div className=' p-4   min-h-screen bg-black text-white flex 
flex-wrap justify-between gap-4 '>
<div className=' w-1/2 p-4'>
  {/* add notes  */}
  <form onSubmit={(e)=>{
    submit(e)
  }}>
    <h1 className='text-amber-200 font-bold text-2xl '> | Add Notes </h1>
<div className='flex flex-col gap-4  mt-10 px-4'>
  <input type="text" 
  placeholder='Add Title' 
  value={title}
  onChange={(e)=>{
    settitle(e.target.value)
  }}
  className='text-sm p-2 border-2 rounded  border-amber-100' />
  <textarea type="text" 
  placeholder='Write Note Details' 
  value={details}
  onChange={(e)=>{
    setdetails(e.target.value)
  }}
  className='text-sm p-2 border-2 rounded   border-amber-100' />
<button  className='bg-amber-100 active:scale-95 text-black rounded-2xl'> Add Notes</button>
</div>
  </form>
</div>
{/* Notes */}
<div className='p-4'>
<h1 className='text-amber-200 font-bold text-2xl '> | Recent Notes </h1>
<div className='flex flex-wrap gap-2  '>
{
  allNote.map((note,idx)=>(
    <div key={idx}
     className='bg-amber-50 text-black min-w-44 min-h-44 rounded p-4 mt-5'>
      <h1 className='text-xl font-semibold text-black p-2'>{note.title}</h1>
      <p className='text-sm text-gray-400'> sldfjd{note.details}</p>
      </div>
  ))
}
</div>


</div>
</div>
  )
}

export default Notes