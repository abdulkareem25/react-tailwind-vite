import React from 'react'

const Advantages = () => {
  const advantages = [
    {
      title: 'INDEPENDENT DESIGNERS',
      description: 'Our platform empowers the ingenuity of independent designers, offering a space for their unique creativity to flourish. Discover a curated collection of designs by talented designers from around the globe.'
    },
    {
      title: 'EXCLUSIVE & UNIQUITY',
      description: 'Indulge in exclusive collections showcasing one-of-a-kind pieces, each with its own story and charm. Experience the allure of unique fashion pieces that define sophistication and individuality.'
    },
    {
      title: 'HIGH QUALITY',
      description: 'Embrace superior craftsmanship with our meticulously curated collection, each piece crafted with utmost attention to detail and finest materials, promising longevity and timeless style.'
    },
    {
      title: 'ECO-FRIENDLY',
      description: 'Join our commitment to sustainability with eco-friendly fashion options. Explore guilt-free shopping with our sustainable collections, crafted with planet-friendly materials and ethical practices.'
    }
  ]

  return (
    <div className='px-4 py-20 md:px-8'>
      <h2 className='text-6xl md:text-7xl font-bold mb-16'>OUR ADVANTAGES</h2>
      
      <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
        {advantages.map((adv, idx) => (
          <div key={idx} className='bg-[#1F1F1F] rounded-lg p-10 hover:bg-[#2a2a25] transition'>
            <h3 className='text-white font-bold text-lg mb-4 tracking-wide'>{adv.title}</h3>
            <p className='text-gray-500 text-sm leading-relaxed mb-6'>{adv.description}</p>
            <button className='text-gray-400 text-xs font-bold hover:text-white transition'>
              EXPLORE
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Advantages
