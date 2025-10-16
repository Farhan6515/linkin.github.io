    import React from 'react'

    const GrowCatch = () => {
        const puzzleGames = [
  {
    logo: "https://cdn-icons-png.flaticon.com/512/854/854878.png",
    name: "Brain Twist",
    date: "1mon 4d"
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/411/411775.png",
    name: "Logic Loop",
    date: "2mon 1d"
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/566/566294.png",
    name: "Mind Maze",
    date: "3w 5d"
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/1042/1042341.png",
    name: "Puzzle Box",
    date: "2w 3d"
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/1041/1041916.png",
    name: "Quick Grid",
    date: "4d"
  }
];
    return (
        <>
        <div className=' w-full'>
            <div className='overflow-hidden mt-3 ml-5 flex w-full h-14 bg-white border-solid border-[1px] rounded-lg '>
            <h2 className='cursor-pointer font-semibold ml-6 p-4 pl-6 h-full text-slate-600 hover:bg-slate-200'>Grow</h2>
            <h2 className='cursor-pointer font-semibold p-4 pl-6 h-full text-slate-600 hover:bg-slate-200'>Catch</h2>
            </div>

            <div className='overflow-hidden mt-3 ml-5 flex justify-between w-full h-14 bg-white border-solid border-[1px] rounded-lg p-2 '>
            <h2 className='   p-2  h-full text-slate-800 '>No pending invitations</h2>
            <h2 className='font-semibold p-2 rounded-lg h-full text-slate-700 hover:bg-slate-200'>
                Manage</h2>
            </div>

            <div className='overflow-hidden mt-3 ml-5 h-auto  w-full mb-3 bg-white border-solid border-[1px] rounded-lg p-2 '>
            <h2 className='   p-2  text-slate-800 '>Stay in touch through daily games</h2>
            <div className='overflow-x-auto ml-6 gap-10 flex scroll-mx-10'>
            {puzzleGames.map((el)=>{
                return  <div className='mt-3 w-[350px] justify-between items-center border-solid border-slate-300 border-r-[1px]'>
                <img className=' w-10 h-10 rounded-lg' src={el.logo} alt="" />
                <div>
                    <p className='text-sm font-semibold '>{el.name}</p>
                    <p className='text-xs text-slate-400 '>{el.date}</p>
                </div>
                <button className='  w-14 h-8 text-base hover:text-blue-900 text-blue-700  border-2 border-solid hover:border-blue-900 border-blue-700 rounded-2xl'>Solve</button>
            </div> 
            })}
           
            </div>
</div>
              
            </div>
        </>
    )
    }

    export default GrowCatch