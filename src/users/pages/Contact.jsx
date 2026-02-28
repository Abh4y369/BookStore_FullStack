import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { MdLocationOn } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";
import { IoIosSend } from "react-icons/io";

function Contact() {
  return (
    <>
      <Header />
      <div className='min-h-[60vh] px-5 py-10 md:px-40'>
        <h1 className='text-4xl text-center'>Contact</h1>
        <p className='text-justify my-5'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Possimus distinctio dolor impedit, temporibus laudantium ea omnis libero id hic illum eligendi maxime nemo eum culpa a, pariatur quis et ipsam!</p>
        <div className='md:flex md:flex-row md:justify-around flex flex-col '>
          {/* {Address} */}
          <div className='flex items-center gap-2'>
            <span className='p-4 bg-gray-400 inline-block rounded-full' >
              <MdLocationOn />
            </span>
            <span>
              123 Main Street, Apt 4B,<br />
              Anytown, CA 91234
            </span>
          </div>
          {/* {Phone} */}
          <div className='flex items-center gap-2'>
            <span className='p-4 bg-gray-400 inline-block rounded-full' >
              <FaPhone />
            </span>
            <span>
              +91 9497682446
            </span>
          </div>
          {/* {E-Mail} */}
          <div className='flex items-center gap-2'>
            <span className='p-4 bg-gray-400 inline-block rounded-full' >
              <IoIosMail />
            </span>
            <span>
              Bookstore1@gmail.com
            </span>
          </div>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 mt-10 gap-4 '>
          <div className='p-3 bg-gray-200'>
            <h1 className='text-center text-xl'>Send a message</h1>
            <input type="text" className='w-full mt-5 bg-white rounded-sm py-2 placeholder:px-2' placeholder='Name' />
            <input type="text" className='w-full mt-5 bg-white rounded-sm py-2 placeholder:px-2' placeholder='Email ID' />
            <textarea name="" id="" className='w-full mt-5 bg-white rounded-sm py-2 placeholder:px-2' rows={'8'} placeholder='Message'></textarea>
            <button className='bg-black text-white py-4 w-full flex items-center gap-2 justify-center'>Send <IoIosSend /></button>

          </div>
          <div>
            <iframe className='w-full h-[450px]' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.0329717584705!2d75.78116707509567!3d11.258984788920639!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba65900d568d853%3A0x86dc9f15ee869de3!2sLuminar%20Technolab%20-%20Software%20Training%20Institute%20in%20Calicut!5e0!3m2!1sen!2sin!4v1771477900445!5m2!1sen!2sin"   allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
      </div>


      <Footer />


    </>

  )
}

export default Contact