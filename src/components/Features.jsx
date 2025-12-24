import { ArrowUpRight } from 'lucide-react'
import React from 'react'

const Features = () => {
  const features = [
    {
      title: 'INDEPENDENCY',
      description: 'Explore the diversity of independence designs that make the grade.'
    },
    {
      title: 'UNIQUITY',
      description: 'Discover the allure of unique pieces, stand out effortlessly.'
    },
    {
      title: 'QUALITY',
      description: 'Embrace exquisite craftsmanship and attention to detail.'
    },
    {
      title: 'SUSTAINABILITY',
      description: 'Embrace eco conscious fashion choices without compromising on style.'
    }
  ]

  return (
    <div className='px-4 py-4'>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        {features.map((feature, idx) => (
          <div key={idx} className='bg-[#1E1E1E] text-[#ededed] rounded-lg p-8'>
            <h3 className='font-bold text-base mb-3 tracking-tight'>{feature.title}</h3>
            <p className='text-[13px] mb-6 leading-relaxed tracking-tighter'>{feature.description}</p>
            <div className=' text-[#757772] rounded font-bold text-sm flex items-center gap-2.5'>
              <div className="icon bg-[#3D423C] p-1 rounded-full border border-[#757772]">
                <ArrowUpRight className="inline-block " />
              </div> LEARN MORE
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Features
