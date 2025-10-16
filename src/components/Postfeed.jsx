import React, { useState } from 'react'
import { IoShieldCheckmarkSharp } from "react-icons/io5";
import { BiWorld } from "react-icons/bi";
import { FcLike } from "react-icons/fc";
import { SlLike } from "react-icons/sl";
import { MdOutlineInsertComment } from "react-icons/md";
import { BiRepost } from "react-icons/bi";
import { IoIosSend } from "react-icons/io";
import { BsEmojiSmile } from "react-icons/bs";
import { HiPhoto } from "react-icons/hi2";



const Postfeed = ({key,name,university,badge,timeAgo,cont,likedBy,likes,comments,img}) => {
   let [like,setlike]= useState(likes)
    let [change,setchange]=useState(true);
    const [c, setc] = useState(true)
    const [comm, setcomm] = useState("hidden")
  return (
    <div key={key} className='mt-3 md:ml-5 md:w-[550px] w-[100%]  bg-white h-auto border-solid border-[1px] border-slate-400 md:rounded-lg'>
        <div className='p-4'>
            <div className='flex'>
                <img className='w-[50px] h-[50px] rounded-full' src={img} alt="" />
                <div>
                <div className='flex items-center ml-1'>
                    <h1 className='font-semibold mr-1'>{name}  </h1>
                    <span><IoShieldCheckmarkSharp /></span>
                    <p className='text-xs text-slate-600'>• {badge}</p>
                </div>
                <p className='ml-1 text-xs text-slate-600'>Student at {university}</p>
                <div className='ml-1 flex items-center'>
                <p className='text-xs text-slate-600'>{timeAgo} •</p>
                <span> {<BiWorld />} </span>
                </div>

               
                </div>

            </div>
             <p className='text-sm'>
           {cont}</p>
            

        </div>
        <img className='w-screen h-auto' src={img} alt="" />
        
        <div>
        <div className='flex justify-between p-2'>
            <div className='flex items-center'>
                <span className='text-2xl'> <FcLike /></span>
                <p className='text-sm text-slate-500 ml-1'> {likedBy} and {like} others</p>
            </div>
           <p>{comments} comment</p>
        </div>
        <hr />
        <div className=' flex justify-between '>
            <div onClick={()=>{
                if (change==true) {
                    setlike(like+1)
                    setchange(false)
                    console.log(change)
                }
                else{
                   
                    setlike(like-1)
                    setchange(true)
                    
                }
            }}className='p-3 hover:cursor-pointer onclick:blue hover:bg-slate-200 flex items-center'>
                <span className='text-xl font-semibold'><SlLike /></span>
                <p className='font-semibold'>Like</p>
            </div>
            <div onClick={()=>{
                if (c==true) {
                    
                    setcomm("contents")
                    setc(false)
                    console.log(c)
                    
                }
                else{
                   console.log(c)
                    setcomm("hidden")
                    setc(true)


                    
                }}}  className='p-3 hover:cursor-pointer hover:bg-slate-200 flex items-center'>
                <span className=' text-xl font-semibold'><MdOutlineInsertComment /></span>
                <p className='font-semibold'>Comment</p>
            </div>
            <div className='p-3 hover:cursor-pointer hover:bg-slate-200 flex items-center'>
                <span className='text-xl font-semibold'><BiRepost /></span>
                <p className='font-semibold'>Repost</p>
            </div>
            <div  className='p-3 hover:cursor-pointer hover:bg-slate-200 flex items-center'>
                <span className='text-xl font-semibold'><IoIosSend /></span>
                <p className='font-semibold'>Send</p>
            </div>
            
            </div>
            <div className={comm}>
           <div className='p-2 items-center flex w-full h-10 mb-3 mt-2'>
            <img className='w-10 h-10 rounded-full' src="oic.jpg" alt="" />
            <div className='p-[5px] flex justify-between w-full ml-2 border-solid border-2 border-slate-600 rounded-3xl'>
                <input className='bg-transparent border-hidden outline-none w-[70%]' type="text" placeholder='Add a comment' />
            <div className='flex'>
                <span className='text-2xl'><BsEmojiSmile /></span>
                <span className='text-2xl ml-3 mr-3'><HiPhoto /></span></div>
            </div>
           </div>
            </div>
        </div>
    </div>
  )
}

export default Postfeed