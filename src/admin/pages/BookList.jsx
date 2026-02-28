import React, { useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import Footer from '../../components/Footer'

function BookList() {
  const [bookStatus, setBookStatus] = useState(true)
  const [userStatus, setUserStatus] = useState(false)

  return (
    <>
      <AdminHeader />
      <div className='min-h-[60vh] md:grid grid-cols-4'>
        <div className='col-span-1'>
          <AdminSidebar />
        </div>
        <div className='col-span-3'>
          <h2 className='text-center text-2xl my-5'>Resources</h2>
          <div className=' flex justify-center items-center'>
            <div onClick={() => { setBookStatus(true); setUserStatus(false) }}
              className={bookStatus ? 'p-3 border-t border-l border-r text-blue-600 rounded-t-sm border-gray-600' : 'p-3 border-b border-gray-600'}>
              All Books
            </div>
            <div onClick={() => { setBookStatus(false); setUserStatus(true) }}
              className={userStatus ? 'p-3 border-t border-l border-r text-blue-600 rounded-t-sm border-gray-600' : 'p-3 border-b border-gray-600'}>
              Users
            </div>
          </div>

          {
            bookStatus &&

            <div className='flex flex-wrap justify-center px-10 py-5' >
              {/* Card */}
              <div className="p-1 w-[70%] md:w-[16rem] shadow-xl text-center ">
                <img
                  src="http://www.thrillaura.com/cdn/shop/files/IKIGAI-FRONT-HARD-pdf.jpg?v=1732457900"
                  alt=""
                  style={{ height: "320px", width: "100%" }}
                />
                <h2 className="text-lg">Harry potter</h2>
                <p>Lorem ipsum .....</p>
                <h4 className="text-lg text-blue-600">$40</h4>
              </div>
              {/* Card */}
              <div className="p-1 w-[70%] md:w-[16rem] shadow-xl text-center ">
                <img
                  src="http://www.thrillaura.com/cdn/shop/files/IKIGAI-FRONT-HARD-pdf.jpg?v=1732457900"
                  alt=""
                  style={{ height: "320px", width: "100%" }}
                />
                <h2 className="text-lg">Harry potter</h2>
                <p>Lorem ipsum .....</p>
                <h4 className="text-lg text-blue-600">$40</h4>
              </div>
              {/* Card */}
              <div className="p-1 w-[70%] md:w-[16rem] shadow-xl text-center ">
                <img
                  src="http://www.thrillaura.com/cdn/shop/files/IKIGAI-FRONT-HARD-pdf.jpg?v=1732457900"
                  alt=""
                  style={{ height: "320px", width: "100%" }}
                />
                <h2 className="text-lg">Harry potter</h2>
                <p>Lorem ipsum .....</p>
                <h4 className="text-lg text-blue-600">$40</h4>
              </div>
              {/* Card */}
              <div className="p-1 w-[70%] md:w-[16rem] shadow-xl text-center ">
                <img
                  src="http://www.thrillaura.com/cdn/shop/files/IKIGAI-FRONT-HARD-pdf.jpg?v=1732457900"
                  alt=""
                  style={{ height: "320px", width: "100%" }}
                />
                <h2 className="text-lg">Harry potter</h2>
                <p>Lorem ipsum .....</p>
                <h4 className="text-lg text-blue-600">$40</h4>
              </div>
              {/* Card */}
              <div className="p-1 w-[70%] md:w-[16rem] shadow-xl text-center ">
                <img
                  src="http://www.thrillaura.com/cdn/shop/files/IKIGAI-FRONT-HARD-pdf.jpg?v=1732457900"
                  alt=""
                  style={{ height: "320px", width: "100%" }}
                />
                <h2 className="text-lg">Harry potter</h2>
                <p>Lorem ipsum .....</p>
                <h4 className="text-lg text-blue-600">$40</h4>
              </div>
              {/* Card */}
              <div className="p-1 w-[70%] md:w-[16rem] shadow-xl text-center ">
                <img
                  src="http://www.thrillaura.com/cdn/shop/files/IKIGAI-FRONT-HARD-pdf.jpg?v=1732457900"
                  alt=""
                  style={{ height: "320px", width: "100%" }}
                />
                <h2 className="text-lg">Harry potter</h2>
                <p>Lorem ipsum .....</p>
                <h4 className="text-lg text-blue-600">$40</h4>
              </div>
            </div>

          }
          {
            userStatus &&
            <div className='px-10 py-5 flex flex-wrap justify-around gap-4'>
              {/* user card */}
              <div className='max-w-[16rem] border-gray-500 rounded-lg bg-gray-200 px-4 py-2 '>
                <h1 className='text-center text-amber 900 my-5'>ID: qjbdhf456875564</h1>
                <div className='grid grid-cols-3 gap-3'>
                  <div className='col-span-1'>
                    <img src="/tonykkuttan.jpg" className='rounded-full' alt="user Pic" width={'150x'} />
                  </div>
                  <div className='col-span-2 flex flex-col justify-center'>
                    <h2 className='text-blue-800'>Username</h2>
                    <p className='text-green-800'>usermail@gmail.com</p>

                  </div>
                </div>
              </div>
               {/* user card */}
              <div className='max-w-[16rem] border-gray-500 rounded-lg bg-gray-200 px-4 py-2 '>
                <h1 className='text-center text-amber 900 my-5'>ID: qjbdhf456875564</h1>
                <div className='grid grid-cols-3 gap-3'>
                  <div className='col-span-1'>
                    <img src="/tonykkuttan.jpg" className='rounded-full' alt="user Pic" width={'150x'} />
                  </div>
                  <div className='col-span-2 flex flex-col justify-center'>
                    <h2 className='text-blue-800'>Username</h2>
                    <p className='text-green-800'>usermail@gmail.com</p>

                  </div>
                </div>
              </div>
               {/* user card */}
              <div className='max-w-[16rem] border-gray-500 rounded-lg bg-gray-200 px-4 py-2 '>
                <h1 className='text-center text-amber 900 my-5'>ID: qjbdhf456875564</h1>
                <div className='grid grid-cols-3 gap-3'>
                  <div className='col-span-1'>
                    <img src="/tonykkuttan.jpg" className='rounded-full' alt="user Pic" width={'150x'} />
                  </div>
                  <div className='col-span-2 flex flex-col justify-center'>
                    <h2 className='text-blue-800'>Username</h2>
                    <p className='text-green-800'>usermail@gmail.com</p>

                  </div>
                </div>
              </div>
               {/* user card */}
              <div className='max-w-[16rem] border-gray-500 rounded-lg bg-gray-200 px-4 py-2 '>
                <h1 className='text-center text-amber 900 my-5'>ID: qjbdhf456875564</h1>
                <div className='grid grid-cols-3 gap-3'>
                  <div className='col-span-1'>
                    <img src="/tonykkuttan.jpg" className='rounded-full' alt="user Pic" width={'150x'} />
                  </div>
                  <div className='col-span-2 flex flex-col justify-center'>
                    <h2 className='text-blue-800'>Username</h2>
                    <p className='text-green-800'>usermail@gmail.com</p>

                  </div>
                </div>
              </div>
               {/* user card */}
              <div className='max-w-[16rem] border-gray-500 rounded-lg bg-gray-200 px-4 py-2 '>
                <h1 className='text-center text-amber 900 my-5'>ID: qjbdhf456875564</h1>
                <div className='grid grid-cols-3 gap-3'>
                  <div className='col-span-1'>
                    <img src="/tonykkuttan.jpg" className='rounded-full' alt="user Pic" width={'150x'} />
                  </div>
                  <div className='col-span-2 flex flex-col justify-center'>
                    <h2 className='text-blue-800'>Username</h2>
                    <p className='text-green-800'>usermail@gmail.com</p>

                  </div>
                </div>
              </div>
               {/* user card */}
              <div className='max-w-[16rem] border-gray-500 rounded-lg bg-gray-200 px-4 py-2 '>
                <h1 className='text-center text-amber 900 my-5'>ID: qjbdhf456875564</h1>
                <div className='grid grid-cols-3 gap-3'>
                  <div className='col-span-1'>
                    <img src="/tonykkuttan.jpg" className='rounded-full' alt="user Pic" width={'150x'} />
                  </div>
                  <div className='col-span-2 flex flex-col justify-center'>
                    <h2 className='text-blue-800'>Username</h2>
                    <p className='text-green-800'>usermail@gmail.com</p>

                  </div>
                </div>
              </div>
               {/* user card */}
              <div className='max-w-[16rem] border-gray-500 rounded-lg bg-gray-200 px-4 py-2 '>
                <h1 className='text-center text-amber 900 my-5'>ID: qjbdhf456875564</h1>
                <div className='grid grid-cols-3 gap-3'>
                  <div className='col-span-1'>
                    <img src="/tonykkuttan.jpg" className='rounded-full' alt="user Pic" width={'150x'} />
                  </div>
                  <div className='col-span-2 flex flex-col justify-center'>
                    <h2 className='text-blue-800'>Username</h2>
                    <p className='text-green-800'>usermail@gmail.com</p>

                  </div>
                </div>
              </div>
               {/* user card */}
              <div className='max-w-[16rem] border-gray-500 rounded-lg bg-gray-200 px-4 py-2 '>
                <h1 className='text-center text-amber 900 my-5'>ID: qjbdhf456875564</h1>
                <div className='grid grid-cols-3 gap-3'>
                  <div className='col-span-1'>
                    <img src="/tonykkuttan.jpg" className='rounded-full' alt="user Pic" width={'150x'} />
                  </div>
                  <div className='col-span-2 flex flex-col justify-center'>
                    <h2 className='text-blue-800'>Username</h2>
                    <p className='text-green-800'>usermail@gmail.com</p>

                  </div>
                </div>
              </div>
               {/* user card */}
              <div className='max-w-[16rem] border-gray-500 rounded-lg bg-gray-200 px-4 py-2 '>
                <h1 className='text-center text-amber 900 my-5'>ID: qjbdhf456875564</h1>
                <div className='grid grid-cols-3 gap-3'>
                  <div className='col-span-1'>
                    <img src="/tonykkuttan.jpg" className='rounded-full' alt="user Pic" width={'150x'} />
                  </div>
                  <div className='col-span-2 flex flex-col justify-center'>
                    <h2 className='text-blue-800'>Username</h2>
                    <p className='text-green-800'>usermail@gmail.com</p>

                  </div>
                </div>
              </div>
               {/* user card */}
              <div className='max-w-[16rem] border-gray-500 rounded-lg bg-gray-200 px-4 py-2 '>
                <h1 className='text-center text-amber 900 my-5'>ID: qjbdhf456875564</h1>
                <div className='grid grid-cols-3 gap-3'>
                  <div className='col-span-1'>
                    <img src="/tonykkuttan.jpg" className='rounded-full' alt="user Pic" width={'150x'} />
                  </div>
                  <div className='col-span-2 flex flex-col justify-center'>
                    <h2 className='text-blue-800'>Username</h2>
                    <p className='text-green-800'>usermail@gmail.com</p>

                  </div>
                </div>
              </div>
               {/* user card */}
              <div className='max-w-[16rem] border-gray-500 rounded-lg bg-gray-200 px-4 py-2 '>
                <h1 className='text-center text-amber 900 my-5'>ID: qjbdhf456875564</h1>
                <div className='grid grid-cols-3 gap-3'>
                  <div className='col-span-1'>
                    <img src="/tonykkuttan.jpg" className='rounded-full' alt="user Pic" width={'150x'} />
                  </div>
                  <div className='col-span-2 flex flex-col justify-center'>
                    <h2 className='text-blue-800'>Username</h2>
                    <p className='text-green-800'>usermail@gmail.com</p>

                  </div>
                </div>
              </div>
               {/* user card */}
              <div className='max-w-[16rem] border-gray-500 rounded-lg bg-gray-200 px-4 py-2 '>
                <h1 className='text-center text-amber 900 my-5'>ID: qjbdhf456875564</h1>
                <div className='grid grid-cols-3 gap-3'>
                  <div className='col-span-1'>
                    <img src="/tonykkuttan.jpg" className='rounded-full' alt="user Pic" width={'150x'} />
                  </div>
                  <div className='col-span-2 flex flex-col justify-center'>
                    <h2 className='text-blue-800'>Username</h2>
                    <p className='text-green-800'>usermail@gmail.com</p>

                  </div>
                </div>
              </div>
            </div>
            
          }




        </div>
      </div>
      <Footer />
    </>
  )
}

export default BookList