    import React from 'react'
    import { BsThreeDots } from "react-icons/bs";
    import { IoIosStarOutline } from "react-icons/io";
    import { IoIosPersonAdd } from "react-icons/io";


    const MessageContainer = () => {
    return (
        <div className='w-full'>
            <div className='p-2 flex justify-between border-solid border-b-[1px] border-slate-400'>
                <div>
                    <h1>
                        <h2 className='text-sm font-semibold'>Puja Sharma</h2>
                        <p className='text-xs text-slate-500'>Freelancer</p>
                    </h1>
                </div>

                <div className='flex'>
                    <samp className='mr-2 text-2xl'>< BsThreeDots/></samp>
                    <span className='text-2xl'><IoIosStarOutline /></span>
                </div>
            </div>

            <div className='bg-slate-100 p-2 flex justify-between border-solid border-b-[1px] border-slate-400'>
                <p className='mt-1 text-xs text-slate-400'>You haven’t connected with <b className='text-slate-700'>Puja Sharma</b></p>
                <span className='text-2xl p-1 text-blue-600  items-center rounded-full  border-2 border-solid border-blue-500 hover:border-blue-700'>
                    < IoIosPersonAdd />
                </span>
                </div>

                <div className='p-2 border-b border'>
                    <img className='w-20 h-20 rounded-full' src="oic.jpg" alt="" />
                    <p className='font-semibold inline-block'>Puja Sharma .</p> <p className='inline-block text-slate-400 text-sm '>3rd</p>
                    <p className='text-sm'>Freelancer</p>
                </div>

                <div className='p-2 flex '>
                    <img className='w-10 h-10 rounded-full' src="oic.jpg" alt="" />
                    <div className='ml-2'>
                        <h2 className='text-sm font-semibold inline-block'>Puja Sharma</h2> <p className='text-xs text-slate-500 inline-block'>. 12:09 PM</p>
                        <p className='text-sm'>
                            Dear Candidate,<br />
                            <br />
                            Thank you for your application for the position of Web Developer Intern.
<br /><br />
    Kindly visit the link below to find more details and complete your registration: <br /><br />

    https://letsintern.in/full-stack-web-development-2/ <br /> <br />

    Best regards,
    Vartika Mishra
    HR (Support Team)
    hr@letsintern.in</p>
                    </div>
                </div>
                <div className='w-full p-2'>
                <div className='w-full h-10 bg-slate-200 rounded-lg'>
                    <input className='ml-2 bg-transparent outline-none' type="text" placeholder='Write a message...' />
                </div>
                </div>
        </div>

    )
    }

    export default MessageContainer