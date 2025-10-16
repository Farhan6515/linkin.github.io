import React from 'react'

const News = (props) => {
  return (
    <div>
        <div className='hover:bg-slate-300 pl-4 hover:cursor-pointer'>
            <h2 className='text-sm mt-1 font-semibold '>{props.title}</h2>
            <p className='text-xs text-slate-400 '>{props.posted} • {props.readers}</p>
        </div>
    </div>
  )
}

export default News