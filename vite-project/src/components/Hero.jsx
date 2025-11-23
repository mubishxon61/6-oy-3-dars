import React from 'react'

function Hero() {
  return (
   <section className='bg-linear-to-t h-full from-[#0F0F1E] to-[#1A1A2E] pt-[155px]'>
    <div className='align-center flex items-center justify-between'>
    <div>
      <div className='py-2.5 px-[17px] max-w-[201px] whitespace-nowrap rounded-2xl border
    border-[#7C3AED1A] bg-rgba(124 58 237,0.3) mb-8 text-[#7C3AED] text-center'> 👋 Hello, I'm Mubina</div>
    <h1 className='text-7xl leading-[72px] text-white w-[365px] mp-[13px]'>Fronted Developer</h1>
      <p className='text-white leading-8 text-2xl mb-8'>
        I build interactive and responsive web experiences
    </p>
    <div className='flex items-center gap-4 mb-9'>
      <a href="#">
        <button className='py-3.5 px-[31px] bg-[#7C3AED] text-white rounded-2xl'>View My Work</button>
      </a>
      <a href="#">
        <button className='py-3.5 border border-[#7C3AED] text-[#7C3AED] bg-white rounded-2xl px-[31px]'>Contact Me</button>
      </a>
    </div>
    <div>
      <a href="#">
        <img src={Github} alt="" />
      </a>
      <a href="#">
        <img src={Linkedin} alt="" />
      </a>
      <a href="#">
        <img src={Tg} alt="" />
      </a>
    </div>
    
    </div>

  
    <div className='w-[512px]]'>
      <img src={MyImage} alt="" />
    </div>
    </div>
   </section>
  )
}

export default Hero