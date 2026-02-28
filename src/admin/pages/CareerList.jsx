import React,{useState} from 'react'
import AdminHeader from '../components/AdminHeader'
import Footer from '../../components/Footer'
import AdminSidebar from '../components/AdminSidebar'
import { FaLocationDot } from "react-icons/fa6";
import { FaTrash } from "react-icons/fa";
import { IoClose } from 'react-icons/io5';

function CareerList() {

  const [jobStatus,setJobStatus]=useState(true)
  const [applicationStatus,setApplicationStatus]=useState(false)
  const [modalStatus,setModalStatus]=useState(false)

  

  return (
    <>
      <AdminHeader/>
      <div className='min-h-[60vh] md:grid grid-cols-4'>
        <div className='col-span-1'>
          <AdminSidebar/>
        </div>
        <div className='col-span-3'>
          <h1 className='text-center text-2xl my-10'>Career</h1>
          {/* Tabs */}
          <div className='flex justify-center items-center my-5'>
            <div onClick={()=>{setJobStatus(true);setApplicationStatus(false)}} className={jobStatus?'p-3 border-l border-r border-t rounded-t-sm border-gray-600 text-blue-600':
             'p-3 border-b border-gray-600 cursor-pointer' 
            } >
             Job Post
            </div>
            <div onClick={()=>{setJobStatus(false);setApplicationStatus(true)}} className={applicationStatus?'p-3 border-l border-r border-t rounded-t-sm border-gray-600 text-blue-600':
             'p-3 border-b border-gray-600 cursor-pointer'} >
                   View Applicants
            </div>

          </div>
          {
            jobStatus &&

            //  {/* Search and Addjob */}
          <div className="md:px-10 px-2 md:flex md:justify-between flex flex-col items-center gap-3">
            <div className='flex' >
              <input type="text" className='rounded-l-sm w-[20vh] py-1 border  bg-white' placeholder='Search By Title'/>
              <button className='rounded-r-sm bg-blue-900 text-white p-1 border border-blue-900 hover:bg-green-400 hover:text-black'>Search</button>
            </div>
            <div>
            <button onClick={()=>{setModalStatus(true)}} className='bg-green-500 text-white p-1 border border-green-600 rounded-sm hover:bg-blue-700'>
              Add Job +
            </button>
            </div>
          </div>
          }
          
          {
            jobStatus && 

            <div className="my-5 px-10">
            {/* Job Card */}
            <div className='border-2 rounded-lg border-gray-500 shadow-lg py-3 px-2 md:grid md:grid-cols-7 flex flex-col '>
              <div className="md:col-span-6">
                <h1 className="text-lg mb-2">Job Title</h1>
                <br />
                <p className="mt-5 flex gap-2 items-center"><FaLocationDot className='text-blue-800'/>Location</p>
                <p className="mt-5">Job Type :</p>
                <p className="mt-5">Salary :</p>
                <p className="mt-5">Qualification :</p>
                <p className="mt-5">Experience :</p>
                <p className="mt-5">Description :</p>
              </div>
              <div className="px-4">
                <button className='bg-red-800 text-light md:p-4 p-2 text-white float-end rounded-sm flex gap-1 items-center'>
                  Delete 
                  <FaTrash />
                </button>
              </div>
            </div>
          </div>
          }
        
        {
          applicationStatus &&

          <div className='my-5 px-10'>
          <table className='w-full'>
            <thead className='bg-blue-700 text-white' >
              <tr>
                <th>SL:NO</th>
                <th>Job Title</th>
                <th>Name</th>
                <th>Qualification</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Cover Letter</th>
                <th>Resume</th>
                
              </tr>

            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Jr Software Engineer</td>
                <td>Abhay S</td>
                <td>BSC CS</td>
                <td>abhaynhc123@gmail.com</td>
                <td>9497685463</td>
                <td>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</td>
                <td><a href="" className='underline '>Resume</a></td>
              </tr>
            </tbody>
          </table>
        </div>
        }
        {
          modalStatus &&

          <div className="relative z-10">
                    <div className="bg-gray-500/75 fixed inset-0">
                      <div className="flex justify-center items-center min-h-screen">
                        <div style={{ width: "700px" }} className="bg-white rounded-2xl">
                          <div className="bg-black text-white flex justify-between items-center p-3 rounded-t-2xl">
                            <h1 className="text-xl">Book Images</h1>
                            <button onClick={()=>setModalStatus(false)}>
                              <IoClose />
                            </button>
                          </div>
            
                          <div className="m-5 p-5 ">
                            <input type="text" placeholder='Job Title' className='p-2  border bg-white placeholder-gray-600 rounded-sm w-full mb-2 ' />
                            <input type="text" placeholder='Location' className='p-2 border bg-white placeholder-gray-600 rounded-sm w-full mb-2 ' />
                            <input type="text" placeholder='Job Type' className='p-2 border bg-white placeholder-gray-600 rounded-sm w-full mb-2 ' />
                            <input type="text" placeholder='Salary' className='p-2 border bg-white placeholder-gray-600 rounded-sm w-full mb-2 ' />
                            <input type="text" placeholder='Qualification' className='p-2 border bg-white placeholder-gray-600 rounded-sm w-full mb-2 ' />
                            <input type="text" placeholder='Description' className='p-2 border bg-white placeholder-gray-600 rounded-sm w-full mb-2 ' />

                          </div>
                          <div className='bg-gray-200 p-3 flex justify-end gap-3 rounded-b-lg'>
                            <button className='p-2 rounded-sm border bg-orange-500 text-white hover:border-orange-500 hover:bg-white hover:text-orange-500'>Reset</button>
                            <button className='p-2 rounded-sm border border-red bg-green-500 text-white hover:border-green-500 hover:bg-white hover:text-green-500'>Add</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
        }
        
        </div>
        
        
      </div>
      <Footer/>
    </>
  )
}

export default CareerList