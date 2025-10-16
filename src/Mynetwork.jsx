import React from 'react'
import ManageNet from './components/ManageNet'
import GrowCatch from './components/GrowCatch'
import Connect from './components/Connect';


const Mynetwork = () => {
    const students = [
         {
    backgroundImage: "https://images.unsplash.com/photo-1503264116251-35a269479413",
    profileImage: "fs.jpg",
    name: "Farhan Siddiqui",
    course: "Web And AI/ML"
  },
  {
    backgroundImage: "https://images.unsplash.com/photo-1503264116251-35a269479413",
    profileImage: "https://randomuser.me/api/portraits/men/45.jpg",
    name: "Ayaan Sheikh",
    course: "Web Development"
  },
  {
    backgroundImage: "https://images.unsplash.com/photo-1508780709619-79562169bc64",
    profileImage: "https://randomuser.me/api/portraits/women/65.jpg",
    name: "Meher Fatima",
    course: "Data Science"
  },
  {
    backgroundImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    profileImage: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Rohan Verma",
    course: "Cyber Security"
  },
  {
    backgroundImage: "https://images.unsplash.com/photo-1523475496153-3d6ccf4562a0",
    profileImage: "https://randomuser.me/api/portraits/women/72.jpg",
    name: "Simran Kaur",
    course: "UI/UX Design"
  },
  {
    backgroundImage: "https://images.unsplash.com/photo-1487014679447-9f8336841d58",
    profileImage: "https://randomuser.me/api/portraits/men/12.jpg",
    name: "Devansh Rao",
    course: "Machine Learning"
  }
];

  return (
    <div className='md:flex'>
        <ManageNet/>
        
        <div className='md:w-[60%] w-[90%]'><GrowCatch/>
            <div>
              <div className='overflow-hidden mt-3 ml-5 p-2 w-full h-auto bg-white border-solid border-[1px] rounded-lg '>
              <div className='flex justify-between w-full '>
                   <h2 className='font-semibold p-2   h-full text-slate-600'>People you may know based on your recent activity</h2>
                   <h2 className='hover:cursor-pointer font-semibold rounded-xl p-2 h-full text-slate-600 hover:bg-slate-200'>Show all</h2>
        
              </div>
              <div className='flex flex-wrap justify-around '>
                 {students.map((el,idx)=>{
                return <Connect key={idx} bg={el.backgroundImage} pp={el.profileImage} name={el.name} course={el.course}/>
        })}</div>
           </div>
        </div>
       
        </div>
    </div>
  )
}

export default Mynetwork