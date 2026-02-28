import React from 'react'

function Pnf() {
  return (
    <>
    <div className='position: relative h-[100vh] flex items-center justify-center bg-cyan-400' style={{backgroundColor:"#90E4FF"}}>
      
    <img src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExMzZjaW9mamV1YXZlcm40bHZsZHdpMnl6YW9ucGRibmM5MXFuMTg4NiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/gX3u0staej6wAnRlcP/giphy.webp" alt="" />
    </div>
    <div className='position: absolute inset-0 h-[20vh] bottom-0 left-0 top-[70vh] flex flex-col items-center justify-center ' style={{backgroundColor:"#90E4FF"}}>
      <p>Oh No!</p>
      <h1 className='text-xl'><b>Looks Like You're Lost</b></h1>
      <p >The page you are looking for is not available</p>
    </div>
    </>
  )
}

export default Pnf