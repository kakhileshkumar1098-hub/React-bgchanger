import React from 'react'
import { toast } from 'react-toastify'



 const Onchange  = () => {
  const handleonsubmit = (e)=>{
    e.preventDefault()
  } 
  const input =(e)=>{
    // console.log(e.target.value)
    toast(e.target.value)
  } 
  return (
    <div>
        <form className='flex flex-col gap-5 ml-5 justify-center mt-10 ' action="">
            <input type="text"placeholder='Enter your name' className=' border-2 rounded-2xl text-centerw-80 '/>
            <button className='rounded-2xl shadow-lg w-25 cursor-pointer hover:bg-blue-500 duration-300 '>submit</button>
        </form>
    </div>
  )
}

export default Onchange 
