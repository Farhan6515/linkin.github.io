import React from 'react'

const Puzzles = (props) => {
  return (
    <div className='flex items-center justify-between hover:cursor-pointer hover:bg-slate-300'>
        <div className='flex items-center pl-2' >
            <img className=' h-10 w-10 rounded-md '  src="https://static.vecteezy.com/system/resources/previews/044/793/249/non_2x/abstract-puzzle-pieces-logo-coming-together-in-harmony-free-vector.jpg" alt="" />
            <div className=''>
                <p className='text-sm font-semibold ml-1'>{props.name}</p>
                <p className='text-xs text-slate-400 ml-1'>{props.played}</p>
            </div>
           
            
        </div>
         <h1 className='text-xl pr-2'>➤</h1>
    </div>
  )
}

export default Puzzles