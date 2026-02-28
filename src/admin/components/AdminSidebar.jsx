import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { IoMdHome } from "react-icons/io";
import { MdLibraryBooks } from "react-icons/md";
import { IoMdBasket } from "react-icons/io";
import { IoMdSettings } from "react-icons/io";
import { useLocation } from 'react-router-dom';
import { GiHamburgerMenu } from "react-icons/gi";

function AdminSidebar() {
    const location = useLocation()
    const [collapse,setCollapse]=useState()
    return (
        <>
            <div className='bg-blue-300 min-h-full flex flex-col items-center justify-center py-10'>
                <img src="/pro-icon.png" alt="adminpp" className='w-[70%]' />
                <h1 className='font-semibold flex items-center gap-4 my-3'>Admin
                    <button onClick={()=>{setCollapse(!collapse)}}>
                        <GiHamburgerMenu/>
                    </button>
                </h1>
               {
                !collapse &&
                 <div>
                    <div className='flex gap-1 md:gap-2 items-center my-3'>
                        <input type="radio" name='sidebar' id='home' checked={location.pathname==='/admin-dashboard'} />{' '}
                        <Link to={'/admin-dashboard'}>
                            <label htmlFor="home" className='flex gap-1 items-center'>
                                <IoMdHome />
                                Home
                            </label>
                        </Link>
                    </div>
                    <div className='flex gap-1 md:gap-2 items-center my-3'>
                        <input type="radio" name='sidebar' id='home' checked={location.pathname==='/admin-booklist'} />{' '}
                        <Link to={'/admin-booklist'}>
                            <label htmlFor="home" className='flex gap-1 items-center'>
                                <MdLibraryBooks />
                                Books
                            </label>
                        </Link>
                    </div>
                    <div className='flex gap-1 md:gap-2 items-center my-3 '>
                        <input type="radio" name='sidebar' id='home' checked={location.pathname==='/admin-career'} />{' '}
                        <Link to={'/admin-career'}>
                            <label htmlFor="home" className='flex gap-1 items-center'>
                                <IoMdBasket />
                                Career
                            </label>
                        </Link>
                    </div>
                    <div className='flex gap-1 md:gap-2 items-center my-3 '>
                        <input type="radio" name='sidebar' id='home' checked={location.pathname==='/admin-settings'} />{' '}
                        <Link to={'/admin-settings'}>
                            <label htmlFor="home" className='flex gap-1 items-center'>
                                <IoMdSettings />
                                Settings
                            </label>
                        </Link>
                    </div>

                </div>
               }
            </div>
        </>
    )
}

export default AdminSidebar