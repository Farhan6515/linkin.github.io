import React from 'react'
import { MdPeopleAlt } from 'react-icons/md';
import { IoIosPersonAdd } from "react-icons/io";
import { IoIosPeople } from "react-icons/io";
import { MdOutlineEventNote } from "react-icons/md";
import { RiPagesLine } from "react-icons/ri";
import { FaRegNewspaper } from "react-icons/fa";



const ManageNet = () => {
  return (
    
        <div className='ml-[5%] mt-5 md:ml-20 md:w-[25%] w-[90%] h-96 border-solid border-[1px] bg-white rounded-lg p-2'>
            <div className="flex items-center text-lg font-semibold p-2  border-b-[1px]"> Manage my network</div>
            
            <div className="flex justify-between hover:bg-slate-100 hover:cursor-pointer">
            <div className="flex items-center text-base font-semibold text-slate-600 p-2 pb-3 hover:bg-slate-100">
                <span className="text-3xl mr-2"><MdPeopleAlt/></span>
                <h2>Connection</h2>
                </div>
                <h2 className="flex items-center text-base font-semibold text-slate-600 p-2 pb-3 hover:bg-white">265</h2>
                </div>
            <div className="flex justify-between hover:bg-slate-100 hover:cursor-pointer">
            <div className="flex items-center text-base font-semibold text-slate-600 p-2 pb-3 p hover:bg-slate-100">
                <span className="text-3xl mr-2"><IoIosPersonAdd /></span>
                <h2>Following & followerss</h2></div>
                <h2 className="flex items-center text-base font-semibold text-slate-600 p-2 pb-3 hover:bg-white"></h2></div>
<div className="flex justify-between hover:bg-slate-100 hover:cursor-pointer">
            <div className="flex items-center text-base font-semibold text-slate-600 p-2 pb-3 hover:bg-slate-100">
                <span className="text-3xl mr-2"><IoIosPeople /></span>
                <h2>Group</h2></div>
                <h2 className="flex items-center text-base font-semibold text-slate-600 p-2 pb-3 hover:bg-white">9</h2></div>
<div className="flex justify-between hover:bg-slate-100 hover:cursor-pointer">
            <div className="flex items-center text-base font-semibold text-slate-600 p-2 pb-3 hover:bg-slate-100">
                <span className="text-2xl mr-2"><MdOutlineEventNote /></span>
                <h2>Event</h2></div>
                <h2 className="flex items-center text-base font-semibold text-slate-600 p-2 pb-3 hover:bg-white"></h2></div>
<div className="flex justify-between hover:bg-slate-100 hover:cursor-pointer">
            <div className="flex items-center text-base font-semibold text-slate-600 p-2 pb-3 hover:bg-slate-100">
                <span className="text-3xl mr-2"><RiPagesLine /></span>
                <h2>Pages</h2></div>
                <h2 className="flex items-center text-base font-semibold text-slate-600 p-2 pb-3 hover:bg-white">17</h2></div>
<div className="flex justify-between hover:bg-slate-100 hover:cursor-pointer">
            <div className="flex items-center text-base font-semibold text-slate-600 p-2 pb-3 hover:bg-white">
                <span className="text-3xl mr-2"><FaRegNewspaper /></span>
                <h2>Newslatters</h2></div>
                <h2 className="flex items-center text-base font-semibold text-slate-600 p-2 pb-3 hover:bg-white">7</h2>

                </div>

        </div>
    
  )
}

export default ManageNet