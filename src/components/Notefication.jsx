import React from 'react'
import Profile from './Profile'
import { BsThreeDots } from "react-icons/bs";
import Ads from './Ads';
const Notefication = () => {
    const notification = [
  {
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "Raja and 45 others liked your pic",
    time: "2h ago"
  },
  {
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    text: "Simran viewed your profile",
    time: "30m ago"
  },
  {
    image: "https://randomuser.me/api/portraits/men/21.jpg",
    text: "Aman and 12 others reacted to your post",
    time: "5h ago"
  },
  {
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "Alia shared your story",
    time: "1d ago"
  },
  {
    image: "https://randomuser.me/api/portraits/men/76.jpg",
    text: "Kunal mentioned you in a comment",
    time: "3d ago"
  },
  {
    image: "https://randomuser.me/api/portraits/women/12.jpg",
    text: "Priya followed you",
    time: "10m ago"
  },
  {
    image: "https://randomuser.me/api/portraits/men/49.jpg",
    text: "Dev sent you a message",
    time: "1h ago"
  }
    ]
  return (
    <div>
        <div className='w-screen md:flex '>
           <div>
            <div className='md:contents hidden  w-auto '>
              <Profile/>
              <div className='md:ml-20 mt-3 p-3 w-[225px] bg-white border rounded-lg'>
                   <h2 className='font-semibold'>Manage your notifications</h2>
                   <h3 className='text-blue-600 text-sm font-semibold mt-3'>View settings</h3>
              </div>
            </div>
</div>
            <div className='md:w-[45%] w-full mt-3 md:ml-3'>
                 <div className='flex bg-white  border-[1px] border-solid border-slate-300 p-4 rounded-lg'>

       <div className='flex  h-auto w-24 border-r border-slate-600' >

          <button className='ml-2 p-1 border-solid border bg-green-700 border-slate-600  h-auto w-20 rounded-2xl font-semibold text-white'>All</button>
        </div>              
          <button className='ml-2 border-solid border border-slate-600  inline-block w-auto  p-1 rounded-2xl font-semibold text-slate-600'>Jobs</button>
                     <div className='md:contents hidden'>  
          <button className='ml-2 border-solid border border-slate-600  inline-block w-auto  p-1 rounded-2xl font-semibold text-slate-600'>My Post</button></div>
                       <div className='md:contents hidden'>
          <button className='ml-2 border-solid border border-slate-600  inline-block w-auto  p-1 rounded-2xl font-semibold text-slate-600'>Mentions</button></div>


          
           </div>
           {notification.map((el)=>{
            return <div className=' cursor-pointer overflow-hidden w-full h-auto border rounded-lg mt-3 bg-white'>
           <div className='flex justify-between p-2 hover:bg-slate-200'>                  
              <div className='items-center flex'>
                <img className='w-12 h-12 rounded-full' src={el.image} alt="" />
                <h3 className='ml-2 text-sm'>{el.text}</h3>
              </div>

              <div className='flex flex-col justify-between'>
                <p className='text-sm text-slate-500'>{el.time}</p>
                <span><BsThreeDots/></span>
              </div>
         </div>
         </div>  
            
          })}
           </div>
            <div className='mt-1 md:w-[25%] w-[95%]'>
                <Ads/>

            </div>
        </div>
    </div>
  )
}

export default Notefication