import React from 'react'

const Stats = () => {
    const stats = [
        { label: 'DESIGNERS', value: '150+' },
        { label: 'CLIENTS', value: '500+' },
        { label: 'MASTERPICES', value: '20K+' },
        { label: 'EVENTS', value: '50+' }
    ]

    return (
        <div className='px-4 py-8'>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12'>
                {stats.map((stat, idx) => (
                    <div key={idx} className='text-center'>
                        <p className='text-[#ededed] text-xs tracking-widest text-left w-fit ml-17'>{stat.label}</p>
                        <p className='text-5xl md:text-6xl font-bold text-[#ededed] mb-3'>{stat.value}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Stats
