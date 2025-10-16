import React, { useState } from 'react'

const JobCard = ({title,company,location,image}) => {
    let [a,seta]=useState("")
  return (
<div className={a}>
    <div className='flex w-full items-center relative hover:cursor-pointer border-solid border-t-[1px] border-slate-200 mt-3'>
       
          <img className='w-16' src={image} alt="" />

          <div  className='ml-3'>
            <h2 className='md:text-base text-sm md:w-auto w-56 font-semibold hover:text-blue-800 text-blue-600 '>{title}</h2>
            <h2 className='text-sm'>{company}.{location}</h2>
            <div className='mt-2 flex'><p className='text-xs text-slate-600'><b>View</b> . Promoted</p> <img className='  w-5' src="logo-Linkedin.png" alt="" /><p className='text-xs text-slate-600'>Easy Apply</p> </div>
          </div>
          <h1 onClick={(()=>{
                  seta("hidden")
          })} className='hover:bg-slate-200  w-8 text-center rounded-full overflow-hidden text-xl absolute right-5 top-2'>X</h1>
    </div>
     </div>
  )
}

export default JobCard