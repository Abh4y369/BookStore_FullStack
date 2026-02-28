import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";


function Header() {

  const [menuState,setMenuState]=useState(false)
  return (
    <>
      <div className='grid grid-cols-3 p-5'>
        {/* {Logo} */}
        <div className='flex items-center gap-2'>
          <img src="/logo.png" alt="" className='w-[50px]' />
          <h1 className='text-2xl font-bold md:hidden'>BOOKSTORE</h1>
        </div>
        <div className='md:flex justify-center items-center hidden'>
          <h1 className='text-2xl font-bold'>BOOK STORE</h1>
        </div>
        <div className='md:flex justify-end items-center gap-2 hidden'>
          <FaInstagram />
          <FaXTwitter />
          <FaFacebookF />
          <Link>
            <button className='flex items-center border border-black rounded px-2 py-2 hover:bg-black hover:text-white'>
              <FaUser />
              Login
            </button>
          </Link>
        </div>
      </div>
      <nav className='w-full p-3 bg-gray-900 text-white md:flex justify-center items-center'>
        <div className='flex justify-between'>
          <button onClick={()=>setMenuState(!menuState)} className='md:hidden'>
             <GiHamburgerMenu />    
          </button>
          <Link>
            <button className='flex items-center border border-black rounded px-2 py-2 hover:bg-black hover:text-white md:hidden'>
              <FaUser />
              Login
            </button>
          </Link>
        </div>
        <ul className={menuState?'flex flex-col md:flex-row md:gap-2':'md:flex gap-3 hidden'}>
          <Link className='hover:text-gray'>Home</Link>
          <Link>Books</Link>
          <Link>Careers</Link>
          <Link>Contact</Link>

        </ul>
      </nav>
    </>
  )
}

export default Header