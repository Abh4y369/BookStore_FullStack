import React from 'react'
import { FaPowerOff } from "react-icons/fa";

function AdminHeader() {
  return (
    <>
    <div className='w-full p-5 flex justify-between'>
       <div className='flex items-center gap-2'>
          <img src="/logo.png" alt="" className='w-[50px]' />
          <h1 className='text-2xl font-bold '>BOOKSTORE</h1>
        </div>
        <div className='flex items-center gap-2 border p-2 rounded-lg hover:bg-black hover:text-white'>
          <FaPowerOff />
          <button>Log Out</button>
        </div>
    </div>
    <div className='bg-black text-white p-2'>
      <marquee behavior="" direction="">
        Welcome,  Admin!    You're all set to manage and monitor the system. Let’s get to work!
      </marquee>
    </div>
    </>
  )
}

export default AdminHeader