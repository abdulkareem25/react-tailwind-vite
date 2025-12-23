import React from 'react'

const Features = () => {
  const features = [
    {
      title: 'INDEPENDENCY',
      description: 'Explore the diversity of independence-designs that make the grade.'
    },
    {
      title: 'UNIQUITY',
      description: 'Discover the allure of unique pieces, stand-out effortlessly.'
    },
    {
      title: 'QUALITY',
      description: 'Embrace exquisite craftsmanship and attention to detail.'
    },
    {
      title: 'SUSTAINABILITY',
      description: 'Embrace eco-conscious fashion choices without compromising on style.'
    }
  ]

  return (
    <div className='px-4 py-12 md:px-8'>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        {features.map((feature, idx) => (
          <div key={idx} className='bg-[#1F1F1F] rounded-lg p-8'>
            <h3 className='text-white font-bold text-base mb-3 tracking-widest'>{feature.title}</h3>
            <p className='text-gray-500 text-sm mb-6 leading-relaxed'>{feature.description}</p>
            <button className='text-gray-400 text-xs font-bold hover:text-white transition flex items-center gap-2'>
              <span>🔍</span> LEARN MORE
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Features
