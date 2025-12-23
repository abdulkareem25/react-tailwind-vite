import React from 'react'

const Footer = () => {
  return (
    <footer className='bg-[#0a0a08] border-t border-gray-900'>
      <div className='px-4 py-4 md:px-8'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-12 my-8'>
          <div>
            <h3 className='text-white font-bold text-xl mb-2'>DVSY</h3>
            <p className='text-gray-600 text-sm'>Design & Freedom</p>
          </div>
          <div>
            <h4 className='text-white font-bold mb-6 text-xs tracking-widest'>EXPLORE</h4>
            <ul className='space-y-3 text-gray-600 text-sm'>
              <li><a href='#' className='hover:text-white transition'>Designers</a></li>
              <li><a href='#' className='hover:text-white transition'>Masterpices</a></li>
              <li><a href='#' className='hover:text-white transition'>Events</a></li>
            </ul>
          </div>
          <div>
            <h4 className='text-white font-bold mb-6 text-xs tracking-widest'>SUPPORT</h4>
            <ul className='space-y-3 text-gray-600 text-sm'>
              <li><a href='#' className='hover:text-white transition'>FAQ</a></li>
              <li><a href='#' className='hover:text-white transition'>Contact</a></li>
              <li><a href='#' className='hover:text-white transition'>Shipping</a></li>
            </ul>
          </div>
          <div>
            <h4 className='text-white font-bold mb-6 text-xs tracking-widest'>FOLLOW</h4>
            <ul className='space-y-3 text-gray-600 text-sm'>
              <li><a href='#' className='hover:text-white transition'>Instagram</a></li>
              <li><a href='#' className='hover:text-white transition'>Twitter</a></li>
              <li><a href='#' className='hover:text-white transition'>Facebook</a></li>
            </ul>
          </div>
        </div>
        <div className='border-t border-gray-900 pt-4 flex flex-col md:flex-row justify-between items-center'>
          <p className='text-gray-700 text-xs md:mb-0'>&copy; 2024 DVSY. All rights reserved.</p>
          <div className='flex gap-8 text-xs text-gray-700'>
            <a href='#' className='hover:text-white transition'>Privacy Policy</a>
            <a href='#' className='hover:text-white transition'>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
