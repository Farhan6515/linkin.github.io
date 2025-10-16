import React from 'react'
import { Video, Image,FileText } from "lucide-react"

export const Post = () => {
  return (
    <div className='md:w-[555px] md:h-[116px] w-[100%]  bg-white md:rounded-lg p-4 mt-3 md:ml-5 border-solid border-slate-400 border-[0.5px]'>
        <div className=' flex'>
            <img className='w-12 h-12 rounded-full ' src="https://images.pexels.com/photos/15006243/pexels-photo-15006243.jpeg?cs=srgb&dl=pexels-adrian-akash-15006243.jpg&fm=jpg" alt="" />

          <input className='hover:cursor-pointer ml-4 w-[450px] rounded-3xl pl-4 text-slate-700 border-solid border-slate-700 border-[1px]' type="text" placeholder='Start a post'/>
        </div>
        <div className='flex justify-evenly mt-3'>
            <div className='hover:cursor-pointer hover:bg-slate-200 flex justify-center items-center'>
            <span className='inline-block text-green-600  text-sm'><Video/></span>
            <p className='inline-block text-xs font-semibold ml-1'>Video</p>
            </div>

            <div className='hover:cursor-pointer hover:bg-slate-200 flex justify-center items-center'>
            <span className='inline-block text-blue-600  text-sm'><Image/></span>
            <p className='inline-block text-xs font-semibold ml-1'>Photo</p>
            </div>

            <div className='hover:cursor-pointer hover:bg-slate-200 flex justify-center items-center'>
            <span className='inline-block text-orange-600  text-xs'><FileText/></span>
            <p className='inline-block text-xs font-semibold ml-1'>Artical</p>
            </div>
        </div>
    </div>
  )
}
