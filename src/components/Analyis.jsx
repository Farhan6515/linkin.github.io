import React from 'react'
import { IoIosSave } from "react-icons/io";
import { MdGroups2 } from "react-icons/md";
import { HiNewspaper } from "react-icons/hi2";
import { BsCalendarEventFill } from "react-icons/bs";


const Analyis = () => {
  return (
    <div>
        <div className='ml-20 mt-2 w-[225px] p-2 border-[1px] border-slate-700 border-solid bg-white h-20 rounded-lg '>
           <div className='flex justify-between mt-1 ml-3'>
            <h1 className='text-sm font-semibold'>Profile viewers</h1>
            <h1 className='text-sm font-semibold'>65</h1></div> 
      
        <div>
           <div className='flex justify-between pt-3 ml-3'>
            <h1 className='text-sm font-semibold'>Post impressions</h1>
            <h1 className='text-sm font-semibold'>7980</h1></div> 
        </div>
          </div>

           <div className='ml-20 mt-2 w-[225px] p-2 border-[1px] border-slate-700 border-solid bg-white h-16 rounded-lg '>
           <h1 className='text-xs text-slate-600 ml-3'>Expand your network</h1>
            
           <div className='flex items-center mt-2 ml-3'>
                  <img className='w-3 h-3 rounded' src="prim.jpg" alt="" />
            <h1 className='ml-1 text-xs font-semibold'>Try Premium for ₹0</h1></div> 
      
        </div>

           <div className='ml-20 mt-2 w-[225px] p-2 border-[1px] border-slate-700 border-solid bg-white h-auto rounded-lg '>
           
           <div className='flex items-center mt-2 ml-3'>
                 <IoIosSave />
            <h1 className='ml-1 text-xs font-semibold'>Try Premium for ₹0</h1></div> 
      
           <div className='flex items-center mt-2 ml-3'>
              <MdGroups2 />
            <h1 className=' text-xs font-semibold ml-3'>Group</h1></div> 
      
           <div className='flex items-center mt-2 ml-3'>
                <HiNewspaper />
            <h1 className='ml-1 text-xs font-semibold'>TNewsletters</h1></div> 
      
           <div className='flex items-center mt-2 ml-3'>
                <BsCalendarEventFill />
            <h1 className='ml-1 text-xs font-semibold'>Event</h1></div> 
      
        </div>
    </div>
  )
}

export default Analyis