import React from 'react'

const About = () => {
  return (
    <div className='px-4 py-16 md:px-8'>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-start'>
        {/* Left Image */}
        <div className='bg-[#2F2F25] rounded-lg h-80 md:h-96 flex items-center justify-center'>
          <p className='text-gray-600'>About Image</p>
        </div>

        {/* Right Content */}
        <div>
          <p className='text-gray-500 font-bold text-sm tracking-widest mb-3'>ABOUT</p>
          <h2 className='text-5xl md:text-6xl font-bold mb-8 leading-tight'>WHERE FASHION MEETS FREEDOM</h2>
          <p className='text-gray-400 mb-6 leading-relaxed text-base'>
            We believe that fashion should be an expression of individuality. We encourage creativity and originality in every individual. Design is connected to positive culture and positive influence behind and to the beauty of individuality. Design is such an important aspect.
          </p>
          <p className='text-gray-400 leading-relaxed text-base'>
            With a commitment to fostering a community of creatives and innovators, we invite you to join us in celebrating the unique individuals behind each piece. Discover the designers that inspire our collections with us!
          </p>
        </div>
      </div>
    </div>
  )
}

export default About
