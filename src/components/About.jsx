import React from 'react'

const About = () => {
  return (
    <div className='px-4 py-4'>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4 items-center'>
        {/* Left Content */}
        <div className='bg-[#1E1E1E] p-7 rounded flex flex-col gap-4.5'>
          <p className='text-gray-500 font-bold text-sm tracking-widest mb-3'>ABOUT</p>
          <h2 className='text-5xl mb-8 leading-tight'>WHERE FASHION MEETS FREEDOM</h2>
          <div className="para flex gap-2">
            <p className='text-[#999999] flex-1 leading-normal text-sm tracking-tight'>
            We believe that fashion should be an expression of individuality. We encourage creativity and originality in every individual. Design is connected to positive culture and positive influence behind and to the beauty of individuality. Design is such an important aspect.
          </p>
          <p className='text-[#999999] flex-1 leading-normal text-sm tracking-tight'>
            With a commitment to fostering a community of creatives and innovators, we invite you to join us in celebrating the unique individuals behind each piece. Discover the designers that inspire our collections with us!
          </p>
          </div>
        </div>

        {/* Right Image */}
        <img src="../src/assets/hero-section2-CuCiP9uH.png" alt="" />
      </div>
    </div>
  )
}

export default About
