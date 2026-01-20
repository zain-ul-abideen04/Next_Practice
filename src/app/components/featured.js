import Image from 'next/image'
import React from 'react'

function Featured({title,about,image}) {
  return (
    /* eslint-disable @next/next/no-img-element */
    <div className='w-[24%]  h-[400] pt-2 mt-5 rounded-2xl border border-gray-400 shadow-2xl'>
        <div className='bg-yellow-300 h-[200] w-[95%] ml-2 rounded-2xl'>
            <img alt='pic'
            src={image}
            className='w-full h-full'
            />
        </div>
        <div className='text-2xl font-bold ml-5 mt-3'>
            {title}
        </div>
        <div className='ml-5'>
            {about}
        </div>
        <div className='flex gap-3 ml-5 mt-5'>
            <div className='bg-gray-200 w-[80] h-[40] rounded-2xl flex justify-center items-center'>Safety</div>
            <div className='bg-gray-200 w-[90] h-[40] rounded-2xl flex justify-center items-center'>Nextworld</div>
        </div>
    </div>
  )
}

export default Featured