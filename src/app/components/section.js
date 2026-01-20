import React from 'react'

function Section({icons, title}) {
  return (
    <div className=' h-[90] w-[30%] rounded-2xl border border-gray-400 shadow-md'>
        <p className='text-2xl pt-5 pl-5'>{icons}</p>
        <p className='pl-5 mt-1'>{title}</p>
    </div>
  )
}

export default Section