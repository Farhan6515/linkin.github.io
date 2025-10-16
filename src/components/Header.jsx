import React, { useState } from 'react'
import { BsSearch } from 'react-icons/bs';
import { HiHome } from 'react-icons/hi';
import { MdPeopleAlt } from 'react-icons/md';
import { MdWork } from 'react-icons/md';
import { BiSolidMessageRoundedDots } from 'react-icons/bi';
import { IoNotificationsSharp } from 'react-icons/io5';
import { BsGrid3X3GapFill } from "react-icons/bs";
import { FaSearch } from "react-icons/fa";
import { Link } from 'react-router-dom';
<FaSearch />

const Header = () => {
  let[search,setsearch]=useState(true)
  let sclass="hidden md:contents"
  let a="Farhan bhai backend likhlo"
  let b='flex justify-center items-center md:ml-6 ml-[10%]  md:justify-between'
  let [open,setOpen]=useState(true)
  let [c,setc]=useState("hidden")
  return (


    <div className='relative'>

        
        
        <div className=' overflow-hidden bg-white max-w-screen border-solid border-slate-500 border-b-[1px] w-full   md:p-3 pt-3 pb-3 pl-[5%] flex md:justify-around'>

       <div>
            <div className='flex '>
                <img className='w-16' src="logo-Linkedin.png" alt="" />
                <span onClick={(()=>{
                  if (search==true) {
                    setsearch(false)
                  }
                  else{
                    setsearch(true)
                  }
                })} className='md:hidden  pt-2 text-slate-600 ml-[4%] text-xl'><FaSearch /></span>
                
                <div className={search==true?sclass:null}>
                <div className='flex w-50 md:w-72 border-[1px] rounded-3xl border-solid border-slate-500 pl-2'>
                     <span className='mt-2 '><BsSearch/></span>  <input onKeyDown={((e)=>{
                      if (e.key=="Enter") {
                        {alert(a)}
                      }
                     })} className='pb-1 pt-1 focus:outline-none bg-transparent border-transparent w-auto' type="text" placeholder='Search' />
                </div>
                </div>
            </div>
         </div>
            
            <div className={search==true?b:sclass}>
              
                <div className='flex flex-col items-center w-10   '>
                 <Link to='/' className='mt-0 flex flex-col items-center'> <span className='text-slate-600 hover:text-black text-2xl '><HiHome/></span><p className='hidden md:contents text-slate-600 hover:text-black text-xs'>Home</p></Link>
                </div>
                

                <div className='flex flex-col w-auto md:ml-6 ml-[4%]  '>
                   <Link to='/mynetwork'><span className='text-slate-600 hover:text-black text-2xl ml-3 flex flex-col items-center'><MdPeopleAlt/></span><p className='hidden md:contents text-slate-600 hover:text-black text-xs'>My Network</p></Link> 
                </div>

                <div className='flex flex-col w-10 md:ml-8 ml-[4%]  '>
                  <Link to='/job'><span className=' text-slate-600 hover:text-black text-2xl  flex flex-col items-center'><MdWork/></span><p className=' hidden md:contents text-slate-600 hover:text-black text-xs'>Jobs</p></Link>  
                </div>
                
                <div className='flex flex-col w-10 md:ml-3 ml-[4%] '>
                   <Link to='/message'><span className='text-slate-600 hover:text-black text-2xl ml-3 flex flex-col items-center'>< BiSolidMessageRoundedDots/></span><p className='hidden md:contents text-slate-600 hover:text-black text-xs'>Messaging</p></Link>
                </div>
                <div className='flex flex-col w-10 md:ml-8 ml-[4%]  '>
                  <Link to='/notifi'><span className='text-slate-600 hover:text-black text-2xl ml-3 flex flex-col items-center'><IoNotificationsSharp/></span><p className='hidden md:contents text-slate-600 hover:text-black text-xs'>Notification</p></Link> 
                </div>
                <div className='hover:cursor-pointer hidden md:contents'>
                <div onClick={(()=>{
                  if(open==true){
                            setc("contents")
                            setOpen(false)
                  }
                  else{
                             setc("hidden")
                             setOpen(true)
                  }
                  
                              
                })} className='flex flex-col w-10 ml-11  justify-center '>
                   <img className='rounded-full w-6 h-6' src="https://images.pexels.com/photos/15006243/pexels-photo-15006243.jpeg?cs=srgb&dl=pexels-adrian-akash-15006243.jpg&fm=jpg" alt="" />
                    <h4 className='text-slate-600 text-xs'>Me^</h4>
                </div>
<div className={c}>
                 <div className='p-3 border shadow-black shadow-lg absolute top-20 right-80 z-50 w-60 h-auto rounded-l-lg rounded-b-lg bg-white'>
                                
                                <div className='flex'> <img className='rounded-full w-16 h-16' src="oic.jpg" alt="" />
                                 <div className='ml-1'>
                                 <h2 className='text-sm font-semibold'>Puja Sharma</h2>
                                 <h2 className='text-sm '>Student at Guru Kashi University</h2></div>
                               
                                 </div>
                                   <div className='border-b border-solid pb-2 '>
                                  <button className='mt-2 ml-1 pl-1 pr-1 rounded-xl items-center text-center text-blue-500 border-2 border-blue-500 w-24 text-sm h-6'>View Profile</button>
                                  <button className='mt-2 ml-2 pl-1 pr-1 rounded-xl text-white items-center text-center w-24 text-sm h-6 bg-blue-500'>Verify</button>
                                 </div>
                                 <h1 className=' font-semibold'>Account</h1>
                                 <div className='flex items-center mt-2'>
                                  <img className='w-4 h-4 rounded' src="prim.jpg" alt="" />
                                  <p className='ml-2 text-sm font-medium text-slate-600'>Claim trial for free </p>
                                 </div>

                                 <div className='border-solid pb-1 border-b'>
                                  <p className='mt-2 text-sm text-slate-500'>Setting & Privacy</p>
                                  <p className='mt-2 text-sm text-slate-500'>Help</p>
                                  <p className='mt-2 text-sm text-slate-500'>Language</p>
                                 </div>
                                 <h1 className=' font-semibold'>Manage</h1>
                                 <div className='border-solid pb-1 border-b'>
                                  <p className='mt-2 text-sm text-slate-500'>Post & Activity</p>
                                  <p className='mt-2 text-sm text-slate-500'>Job Posting Account</p>
                                  
                                 </div>
                                 <p className='mt-2 text-sm text-slate-500'>Sign Out</p>

                  </div></div>
                
              </div>

               <div className='hidden md:contents'>
                <div className='border-l-[1px] border-r-slate-600 flex '>

                <div className='flex flex-col w-20 ml-7  justify-center'>
                    <span className='text-slate-600 ml-3 text-2xl'><BsGrid3X3GapFill/></span>
                    <h4 className='text-slate-600 text-xs'>For Business</h4>
                </div>

                <div className='flex flex-col w-28 ml-3  justify-center'>
                    <img className='w-6 rounded ml-8' src="prim.jpg" alt="" />
                    <h4 className='text-slate-600 text-xs'>Try Premium for $0</h4>
                </div>
</div>
                </div>
                
            </div>
        </div>
    </div>
  )
}

export default Header