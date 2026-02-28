import React from 'react'

function Preloader() {
  return (
    <>
    <div className='flex justify-center items-center min-h-[100vh] bg-teal-400'>
      <img src="https://assets-v2.lottiefiles.com/a/d5440116-1150-11ee-8305-33b666e5fae6/UWQyfAQvFk.gif" alt="Loading-img"
       className='img-fluid' height={'30%'} width={'30%'} />

    </div>
    </>
  )
}

export default Preloader