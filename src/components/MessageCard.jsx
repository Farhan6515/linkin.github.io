import React from 'react'

const MessageCard = () => {
  return (
    <div className='w-full p-2 flex hover:bg-slate-200 bg-slate-100 '>
        <img className="w-20 h-16 rounded-full overflow-hidden"src="oic.jpg" alt="" />
        <div className='w-[60%] ml-2'>
            <h1 className='text-lg text-slate-600'>Puja Sharma</h1>
            <p className='text-sm'>Hii Raj I an your big fan i just wnat too....</p>
        </div>
        <div className='w-[20%] mt-2'>
            <p className='text-sm mt-0'>16 Mar</p>
        </div>
    </div>
  )
}

export default MessageCard