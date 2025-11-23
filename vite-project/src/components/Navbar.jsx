import React from 'react'

function Navbar() {
  return (

    <nav className='bg-[#111121] text-white py-4'>
      <div className='align-center flex  items-center justify-between'>
        <a href="/">
        <h2>Mubina</h2>
        </a>
        <div className='flex items-center gap-8'>
            <a href="#">About</a>
            <a href="#">Skills</a>
            <a href="#">Projects</a>
            <a href="#">Experiens</a>
            <a href="#">Contact</a>
        </div>
        <button>Hire Me</button>
      </div>
    </nav>

  )
}

export default Navbar