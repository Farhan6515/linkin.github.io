import React from 'react'

const Connect = ({bg,pp,name,course}) => {
  return (
    <div>
        
    
          
              <div className=' flex flex-col items-center relative mt-3  md:w-60 w-40 bg-white border-solid h-auto border-[1px] rounded-lg overflow-hidden'>
                   <div className='h-16 w-full overflow-hidden'>
                        <img src={bg} alt=""/>
                        </div>
                        
                        <img className='absolute z-10 h-20 w-20  md:left-20 top-8  rounded-full overflow-hidden'  src={pp} alt="" />

                        <h3 className='font-semibold mt-12'>{name}</h3>
                        <h4 className='p-2 text-xs text-center text-slate-500 '>{course}</h4>
                        <p className='p-2 mt-2 text-[10px] text-center text-slate-500 '>Based on your profile</p>

                         <button className=' mb-2 w-32 h-8 text-base hover:text-blue-900 text-blue-700  border-2 border-solid hover:border-blue-900 border-blue-700 rounded-2xl'>Connect</button>
              </div>
            </div>
          
    
  )
}

export default Connect