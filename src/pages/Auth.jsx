import React from 'react'
import { FaRegCircleUser } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import { FaRegEyeSlash } from 'react-icons/fa6';


function Auth({ register }) {
  console.log(register)
  return (
    <div className='w-screen min-h-screen bg-[url(/Background.png)] bg-colour flex flex-col items-center py-10'>
      <h1 className='text-center text-4xl font-bold '>BOOK STORE</h1>
      <div className='w-[50vh] py-3 bg-gray-800 mt-10 flex flex-col items-center  text-white'>
        <FaRegCircleUser className='text-8xl text-white my-5' />
        <h1 className='text-3xl'>{register ? <>Register</> : <>Login</>}</h1>
        <div className='w-full my-10 px-20'>
          <input type="text" name="" id="" className='w-full bg-white py-2 rounded-sm  text-gray-500' placeholder='Email ID' />
          {
            register &&
            <input type="text" name="" id="" className='w-full bg-white py-2 rounded-sm mt-5 text-gray-500 ' placeholder='Username' />
          }
          <div className='relative '>
            <input type="text" className='w-full bg-white py-4 my-2 rounded-sm placeholder-gray-500' placeholder='Password' />
            <button className='absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-500'><FaRegEyeSlash /></button>
          </div>
          <div className='flex justify-between text-sm'>
            <span className='text-yellow-600'>*Never share your password with others </span>
            {
              !register &&
              <span className='underline'>Forgot Password</span>

            }

          </div>
          {
            register ?
              <button className='w-full bg-green-700 py-2 rounded-sm text-white font-semibold mt-4'>
                Register
              </button>
              :

              <button className='w-full bg-green-700 py-2 rounded-sm text-white font-semibold mt-4'>
                Login
              </button>
          }


        </div>
        {
          register ?
            <p > Already a User <Link className='text-blue-600 underline' to={'/login'}>Login</Link>


            </p>
            :
            <p > Are you a New User <Link className='text-blue-600 underline' to={'/register'}>Register</Link>

            </p>
        }



      </div>
    </div>
  )
}

export default Auth