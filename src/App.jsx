import { useState, useEffect } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Preloader from './components/Preloader'
import AllBooks from './users/pages/AllBooks'
import ViewBook from './users/pages/ViewBook'
import Auth from './pages/Auth'
import Career from './users/pages/Career'
import Contact from './users/pages/Contact'
import UserProfile from './users/pages/UserProfile'
import CareerList from './admin/pages/CareerList'
import Dashboard from './admin/pages/Dashboard'
import Settings from './admin/pages/Settings'
import BookList from './admin/pages/BookList'
import Home from './users/pages/Home'
import Pnf from './pages/Pnf'

function App() {
  const [loading, setloading] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      setloading(false)
    }, 3000)
  }, [])

  return (
    <>
      <Routes>
        <Route path='/' element={loading ? <Preloader /> : <Home />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth register />} />
        <Route path='/books' element={<AllBooks />} />
        <Route path='/books/:id/view' element={<ViewBook />} />
        <Route path='/career' element={<Career />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/user-profile' element={<UserProfile />} />
         <Route path='/*' element={<Pnf />} />


        <Route path='/admin-dashboard' element={loading ? <Preloader /> : <Dashboard />} />
        <Route path='/admin-career' element={<CareerList />} />
        <Route path='/admin-booklist' element={<BookList />} />
        <Route path='/admin-settings' element={<Settings />} />


      </Routes>

    </>
  )
}

export default App
