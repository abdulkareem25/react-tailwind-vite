import React from 'react'

const Hero = () => {
  return (
    <div className='bg-linear-to-b from-[#1a1a15] to-[#2F2F25] rounded-lg mx-4 mt-4 p-8 flex flex-col md:flex-row items-center gap-8'>
      {/* Left Content */}
      <div className='flex-1'>
        <h1 className='text-6xl md:text-7xl font-bold leading-tight mb-6'>
          DESIGN<br />&amp; FREEDOM
        </h1>
        <p className='text-gray-400 text-lg mb-8 max-w-md'>
          Explore independent style by embracing uniqueness with our exclusive designer apparel!
        </p>
        <button className='bg-[#EB6E55] text-black px-6 py-3 rounded font-bold hover:bg-[#FF7F66] transition'>
          LEARN MORE
        </button>
      </div>
      
      {/* Right Image */}
      <div className='flex-1'>
        <div className='bg-[#3a3a30] rounded-lg h-96 flex items-center justify-center'>
          <div className='text-center text-gray-600'>
            <p className='text-sm'>Hero Image Placeholder</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
