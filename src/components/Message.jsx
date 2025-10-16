import React, { useState } from 'react'
import { FaEdit } from "react-icons/fa";
import { BsThreeDots } from "react-icons/bs";
import { FaSearch } from "react-icons/fa";
import MessageCard from './MessageCard';
import MessageContainer from './MessageContainer';
import Ads from './Ads';

const Message = () => {
  let [c,setc]=useState(true)
  let [click,setclick]=useState()
  let [far,farhan]=useState()
  return (
    <div className='relative w-[100%]  h-auto md:flex' >
    <div className='md:ml-20 mt-4 md:w-[60%] w-full bg-white border-solid border border-slate-600 rounded-lg'>
       
    <div className='flex justify-between border border-b  p-2'>
      <div className='flex'>
        <h2 className='mt-1 font-semibold mr-1'>Messaging</h2>
        <div className='bg-slate-200 ml-2 p-1 flex items-center border-2 w-52 hover:border-2 border-solid hover:border-slate-600  rounded border-slate-200'>
          <span className='text-slate-600'><FaSearch/></span><input className='outline-none bg-transparent border-transparent' type="text" placeholder='Search'/>
        </div>
      </div>

      <div className='flex'>
        <span className='text-slate-700 text-2xl'><BsThreeDots/></span>
        <span className='text-slate-700 text-2xl ml-4'>< FaEdit/></span>
      </div>
     </div>
    <div className='flex  border-b-[1px] border-solid border-slate-300 p-2'>

       <div className='flex  h-auto w-24 border-r border-slate-600' >

          <button className='ml-2 p-1 border-solid border bg-green-700 border-slate-600  h-auto w-20 rounded-2xl font-semibold text-white'>Focused</button>
        </div>              
          <button className='ml-2 border-solid border border-slate-600  inline-block w-auto  p-1 rounded-2xl font-semibold text-slate-600'>Jobs</button>
                     <div className='md:contents hidden'>  
          <button className='ml-2 border-solid border border-slate-600  inline-block w-auto  p-1 rounded-2xl font-semibold text-slate-600'>Unread</button></div>
                       <div className='md:contents hidden'>
          <button className='ml-2 border-solid border border-slate-600  inline-block w-auto  p-1 rounded-2xl font-semibold text-slate-600'>My Connections</button></div>
                       <div className='md:contents hidden'>
          <button className='ml-2 border-solid border border-slate-600  inline-block w-auto  p-1 rounded-2xl font-semibold text-slate-600'>InMail</button>
   </div>                    <div className='md:contents hidden'>
          <button className='ml-2 border-solid border border-slate-600  inline-block w-auto  p-1 rounded-2xl font-semibold text-slate-600'>Starred</button>
   </div>                    
        </div>
        <div className='flex md:w-full'>
        <div onClick={(()=>{
                       if (c==true) {
                        setclick("hidden")
                        farhan("contents")
                        c==false
                       }
        })} >
          <div className={click}>
               <div className=' w-full '>
                     <MessageCard/>
               </div></div></div>
        <div onClick={(()=>{
                       if (c==true) {
                        setclick("contents")
                        farhan("w-[100%]")
                        c==true
                       }
        })} ><div className={far}>
               <div className='md:contents hidden border-solid border '>
                    <MessageContainer/>
               </div></div></div>

        <div onClick={(()=>{
                       if (c==true) {
                        setclick("contents")
                        farhan("hidden")
                        c==true
                       }
        })} ><div className={far}>
               <div className=' md:hidden contents border-solid border '>
                    <MessageContainer/>
               </div></div></div>

               
        </div>
        
    </div>

    <div className=' md:w-[25%] w-[95%] mt-2'>
             <Ads/>
    </div>
    </div>
  )
}

export default Message