import { ArrowDown } from "lucide-react"

const Hero = () => {
  return (
    <div className='text-[#ededed] relative mx-4 flex flex-col md:flex-row items-center gap-8'>
      <img src="../src/assets/hero-section1.png" alt=""/>
      <div className='flex-1 absolute top-70 left-50'>
        <h1 className='text-6xl md:text-7xl leading-tight mb-6'>
          DESIGN<br /><span className="ml-25">&amp; FREEDOM</span>
        </h1>
        <div className='mt-4 flex justify-between w-250 items-center'>
          <p className='text-lg mb-8 max-w-md ml-25'>
            Explore independent style by embracing uniqueness with our exclusive designer apparel!
          </p>
          <div className=' text-[#757772] rounded font-bold flex items-center gap-2.5'>
            <div className="icon bg-[#3D423C] p-1 rounded-full border border-[#757772]">
              <ArrowDown className="inline-block" />
            </div> LEARN MORE
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
