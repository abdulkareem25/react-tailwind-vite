import React from 'react'
import { ArrowUpRight } from "lucide-react"

const Advantages = () => {
  const advRight = [
    {
      title: 'INDEPENDENT DESIGNERS',
      description: 'Our platform empowers the ingenuity of independent designers, offering a space for their unique creativity to flourish. Discover a curated collection of designs by talented designers from around the globe.'
    },
    {
      title: 'EXCLUSIVE & UNIQUITY',
      description: 'Indulge in exclusive collections showcasing one-of-a-kind pieces, each with its own story and charm. Experience the allure of unique fashion pieces that define sophistication and individuality.'
    }]
  const advLeft = [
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
    <div className='px-4 py-4'>
      <h2 className='text-6xl md:text-7xl font-bold mb-8'>OUR ADVANTAGES</h2>

      <div className='flex gap-4 mb-4'>
        <div className="img-container flex-1">
          <img src="../src/assets/advantage-1-DlbU4hRO.jpg" alt="Advantages" className='w-full h-full object-cover rounded-lg' />
        </div>
        <div className="advRight flex flex-col gap-4 flex-1">
          {advRight.map((adv, idx) => (
            <div key={idx} className='bg-[#1E1E1E] rounded-lg p-10 relative'>
              <h3 className='text-white font-bold text-lg mb-4 tracking-wide'>{adv.title}</h3>
              <p className='text-[#999999] text-sm leading-tight pr-30 tracking-tight '>{adv.description}</p>
              <div className=' text-[#757772] rounded font-bold text-sm flex items-center gap-2.5 absolute bottom-10 right-10'>
                <div className="icon bg-[#3D423C] p-1 rounded-full border border-[#757772]">
                  <ArrowUpRight className="inline-block " />
                </div> EXPLORE
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className='flex gap-4'>
        <div className="advRight flex flex-col gap-4 flex-1">
          {advLeft.map((adv, idx) => (
            <div key={idx} className='bg-[#1E1E1E] rounded-lg p-10 relative'>
              <h3 className='text-white font-bold text-lg mb-4 tracking-wide'>{adv.title}</h3>
              <p className='text-[#999999] text-sm leading-tight pr-30 tracking-tight '>{adv.description}</p>
              <div className=' text-[#757772] rounded font-bold text-sm flex items-center gap-2.5 absolute bottom-10 right-10'>
                <div className="icon bg-[#3D423C] p-1 rounded-full border border-[#757772]">
                  <ArrowUpRight className="inline-block " />
                </div> EXPLORE
              </div>
            </div>
          ))}
        </div>
        <div className="img-container flex-1">
          <img src="../src/assets/advantage-2-B2RydJqn.jpeg" alt="Advantages" className='w-full h-full object-cover rounded-lg' />
        </div>
      </div>
    </div>
  )
}

export default Advantages
