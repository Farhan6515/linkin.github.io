import React from 'react'
import Profile from './Profile'
import JobCard from './JobCard'
import { IoListOutline } from "react-icons/io5";
import { IoNewspaper } from "react-icons/io5";
import { BiNews } from "react-icons/bi";
import { FiEdit } from "react-icons/fi";




const Job = () => {
 const jobs = [
  {
    title: "Remote Full-Stack Developer (JS/TS) - 20414",
    company: "Turing",
    location: "India (Remote)",
    tags: ["Promoted", "Easy Apply", "Be an early applicant"],
    verified: true,
    image: "https://logo.clearbit.com/turing.com"
  },
  {
    title: "Senior Frontend Developer (React/TS) - 19431",
    company: "Toptal",
    location: "India (Remote)",
    tags: ["Easy Apply", "Be an early applicant"],
    verified: true,
    image: "https://logo.clearbit.com/toptal.com"
  },
  {
    title: "Backend Engineer (Node.js/AWS) - 20221",
    company: "X-Team",
    location: "India (Remote)",
    tags: ["Promoted", "Be an early applicant"],
    verified: false,
    image: "https://logo.clearbit.com/x-team.com"
  },
  {
    title: "Full Stack Engineer (Python/React) - 19876",
    company: "Andela",
    location: "India (Remote)",
    tags: ["Promoted", "Easy Apply"],
    verified: true,
    image: "https://logo.clearbit.com/andela.com"
  },
  {
    title: "Remote Software Developer (Go/Rust) - 20789",
    company: "Scalable Path",
    location: "India (Remote)",
    tags: ["Be an early applicant"],
    verified: false,
    image: "https://logo.clearbit.com/scalablepath.com"
  }
];


  
  return (
    <div className='w-[100%]'>
             <div className='md:flex'>
              <div className=''>
              <Profile/>
              <div className=' md:ml-20 md:w-[225px] mt-3 md:h-auto w-[100%] md:rounded-xl overflow-hidden bg-white relative border-solid border-slate-700 border-[1px]'>
               <div className='p-2 mt-3 pl-6 flex items-center hover:bg-slate-200'>
                <span className='text-3xl'><IoListOutline /></span>
                <h1 className='ml-2 text-base font-semibold'>Preferences</h1>
               </div>
               <div className='md:contents hidden'>
               <div className='p-2 pl-6 flex items-center hover:bg-slate-200'>
                <span className='text-3xl'><IoNewspaper /></span>
                <h1 className='ml-2 text-base font-semibold'>My Job</h1>
               </div>
               </div>
               <div className='md:contents hidden'>
               <div className='p-2 mb-3 pl-6 flex items-center hover:bg-slate-200'>
                <span className='text-3xl'><BiNews /></span>
                <h1 className='ml-2 text-base font-semibold'>Interview prep</h1>
               </div>
               </div>
               <div className='md:contents hidden'>
               <div className='pt-5 mb-3 border-solid border-t-[1px] border-slate-200 p-2 pl-6 flex items-center hover:bg-slate-200'>
                <span className='text-blue-700 text-3xl'><FiEdit /></span>
                <h1 className='text-blue-700 ml-2 text-base font-semibold'>Post a free job</h1>
               </div>
               </div>
             </div>
       <div className='md:contents hidden'>
              <div className=' md:ml-20 md:w-[225px] p-4 mt-3 md:h-auto w-[100%] md:rounded-xl overflow-hidden  relative '>
                <p className='text-center flex justify-center flex-wrap text-xs gap-x-3 gap-y-2 text-slate-500'>
                  <p>About</p> <p>Accessibility</p> <p>Help Center</p>
                                                          <p>Privacy & Terms</p> <p>Ad Choices</p>
                                                          <p>Advertising</p> <p>Business Services </p>
                                                          <p>Get the LinkedIn app</p>  <p>More</p>
                                                          <p className='text-sm mt-4'>LinkedIn Corporation © 2025</p></p>
              </div>
              </div>
              </div>
               <div className='md:w-[65%] w-screen '>
                <div className='flex justify-between p-6 pt-8 mt-3 md:ml-3 rounded-lg w-full-44 bg-white border-solid border-slate-400 border-[1px]'>
                       <div>
                        <h1 className='text-xl font-semibold'>Farhan, are you looking for a new job?</h1>
                        <p className='text-sm text-slate-500 mt-1'>Add your preferences to find relevant jobs and get notified about new open roles.</p>
                        <button className='mt-6 inline-block p-1 w-36 h-8 rounded-2xl font-semibold text-white bg-blue-700'>Actively looking</button>
                         <button className='md:ml-4 border-solid border-2 border-blue-600 mt-6 inline-block w-36 h-8 rounded-2xl font-semibold text-blue-700'>Casually browsing</button>
                       
                        </div>
                       <img src="https://static.licdn.com/aero-v1/sc/h/5i1dq5b4w5vyu5nihh3ntgpy3" alt="" />
                </div>

                <div>
                 
                  <div className=' p-6 pt-8 mt-3 md:ml-3 rounded-lg  h-auto bg-white border-solid border-slate-400 border-[1px]'>
                        <h1 className='text-xl font-semibold'>Top job picks for you</h1>
                        <p className='text-sm text-slate-500 mt-1'>Based on your profile, preferences, and activity like applies, searches, and saves</p>
                        {jobs.map((el,idx)=>{
                          return <JobCard key={idx} title={el.title} company={el.company} location={el.location} image={el.image}/>
                        })}
                        
                       
                </div>
                </div>
                <div>
                   
                  <div className='overflow-hidden rounded-lg mt-3 md:ml-3  h-auto bg-white border-solid border-slate-400 border-[1px]'>
                    <div className=' w-full h-auto'>
                    <div className='flex w-full h-2 bg-yellow-400'></div>
                    <div className='flex items-center pl-6 pr-6 pt-8 '>
                     <img className='w-3  inline-block ' src="prim.jpg" alt="" />
                     <h1 className='text-xs ml-2 inline-block text-slate-600'>PREMIUM</h1>
                     </div>
                    </div>
                    
                   <div className='pl-6 pr-6  pt-2  '>
                        <h1 className='text-xl font-semibold'>Jobs where you’d be a top applicant</h1>
                        <p className='text-sm text-slate-500 mt-1'>Based on your chances of hearing back</p>
                        <div className='flex items-start pl-6 pr-6 pt-2 '>
                              <img className='md:w-16 h-16 rounded-full overflow-hidden' src="oic.jpg" alt="" />
                              <div className='relative ml-3'>
                                <h2 className='font-semibold'>Stand out to recruiters with jobs personalized for you</h2>
                                <img className='w-8 h-7 rounded-full absolute' src="https://images.pexels.com/photos/1239288/pexels-photo-1239288.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="" />
                                <img className='w-8 h-7 rounded-full left-5 absolute' src="https://c.pxhere.com/photos/76/4e/business_people_meeting_office_work_corporate_job_male-1079382.jpg!d" alt="" />
                                <img className='w-8 h-7 rounded-full left-9 absolute' src="https://img.freepik.com/free-photo/portrait-dark-skinned-cheerful-woman-with-curly-hair-touches-chin-gently-laughs-happily-enjoys-day-off-feels-happy-enthusiastic-hears-something-positive-wears-casual-blue-turtleneck_273609-43443.jpg" alt="" />
                                <p className=' ml-20 mt-1 text-xs text-slate-500'>Millions of members use Premium</p>
                                 <button className='mt-6  inline-block p-1 w-44 h-8 rounded-2xl font-semibold text-black bg-yellow-300 hover:bg-yellow-600'>Try Premium for ₹0</button>
                                 <p className='text-xs text-slate-500 mt-3'>1-month free with 24/7 support. Cancel anytime. We’ll remind you 7 days before your trial ends.</p>
                              </div>
                    </div>
                        {jobs.map((el,idx)=>{
                          return <JobCard key={idx} title={el.title} company={el.company} location={el.location} image={el.image}/>
                        })}
                        
                     </div>  
                </div>
                </div>
                </div>
              </div>
             
    </div>
  )
}

export default Job