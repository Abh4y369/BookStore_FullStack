import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import Footer from '../../components/Footer'

function Settings() {
  return (
    <>
    <AdminHeader/>
      <div className='min-h-[60vh] grid grid-cols-4'>
        <div className='col-span-1'>
          <AdminSidebar/>
        </div>
        <h1>Settings</h1>
      </div>
      <Footer/></>
  )
}

export default Settings