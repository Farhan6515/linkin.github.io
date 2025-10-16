import React from 'react'
import Profile from './Profile'
import { Post } from './Post'
import News from './News'
import { Puzzle } from 'lucide-react'
import Puzzles from './Puzzles'
import Message from './Message'
import Analyis from './Analyis'
import Postfeed from './Postfeed'

const Body = () => {
  const jobs = [
{
  title: "Senior Frontend Developer at TechNova Inc",
  posted: "2d ago",
  readers: "1143 readers"
},
{
  title: "Full Stack Engineer for AI Applications",
  posted: "1d ago",
  readers: "987 readers"
},
{
  title: "Remote Backend Developer in Node.js Team",
  posted: "3d ago",
  readers: "1256 readers"
},
{
  title: "UI/UX Designer Needed for Mobile Projects",
  posted: "5h ago",
  readers: "842 readers"
},
{
  title: "DevOps Engineer Role at FinTech Startup",
  posted: "4d ago",
  readers: "1095 readers"
}
]

const puzzles = [
{
  title: "Zip #125",
  played: "3 connections played",
  icon: "➤"
},
{
  title: "Link #88",
  played: "5 connections played",
  icon: "➤"
},
{
  title: "Dot #207",
  played: "2 connections played",
  icon: "➤"
}
]

const posts = [
{
  user: {
    name: "Shofia Rajput",
    badge: "1st",
    university: "GURU KASHI UNIVERSITY",
    timeAgo: "4mon",
    visibility: "Public"
  },
  content: "Amet repellendus cumque enim ut temporibus ex sequi fuga harum voluptas...",
  image: "https://aylaspace.com/wp-content/uploads/2023/07/AI-in-the-Classroom-Harvards-Pioneering-Approach-to-Teaching-with-AI.jpeg",
  reactions: {
    likedBy: "Farhan",
    likes: 79,
    comments: 1
  },
  
},
{
  user: {
    name: "Arman Shaikh",
    badge: "2nd",
    university: "Jamia Millia Islamia",
    timeAgo: "2w",
    visibility: "Connections"
  },
  content: "Just started my internship at Microsoft! Super excited to learn and grow.",
  image: "https://i.pinimg.com/originals/09/12/5c/09125c14c227e7e3fc715569f2ce91e7.png",
  reactions: {
    likedBy: "Mehwish",
    likes: 132,
    comments: 9
  },
  
},
{
  user: {
    name: "Neha Verma",
    badge: "1st",
    university: "IIT Delhi",
    timeAgo: "3d",
    visibility: "Public"
  },
  content: "Completed my ML project on skin disease detection! Feeling proud 🎉",
  image: "https://cdn.pixabay.com/photo/2018/11/02/10/00/girl-face-3789933_1280.jpg",
  reactions: {
    likedBy: "Maruf",
    likes: 245,
    comments: 12
  },
  
},
{
  user: {
    name: "Aamir Khan",
    badge: "3rd",
    university: "AMU",
    timeAgo: "5h",
    visibility: "Public"
  },
  content: "Is web development oversaturated? Here's my take...",
  image: "https://c.stocksy.com/a/LXjD00/z9/3273311.jpg",
  reactions: {
    likedBy: "Sofia",
    likes: 63,
    comments: 4
  },
  
},
{
  user: {
    name: "Sana Sheikh",
    badge: "1st",
    university: "DU",
    timeAgo: "1w",
    visibility: "Connections"
  },
  content: "Attended an amazing webinar on AI + Healthcare. Future is bright! 💡",
  image: "https://cdn.pixabay.com/photo/2020/03/28/21/00/black-and-white-4978546_1280.jpg",
  reactions: {
    likedBy: "Ankit",
    likes: 110,
    comments: 7
  },
  
},
{
  user: {
    name: "Devpal Singh",
    badge: "2nd",
    university: "GKU",
    timeAgo: "3d",
    visibility: "Public"
  },
  content: "Built my first portfolio website using React and TailwindCSS! 🚀",
  image: "https://aylaspace.com/wp-content/uploads/2023/07/AI-in-the-Classroom-Harvards-Pioneering-Approach-to-Teaching-with-AI.jpeg",
  reactions: {
    likedBy: "Farhan",
    likes: 98,
    comments: 6
  },
  
},
{
  user: {
    name: "Ayesha Noor",
    badge: "1st",
    university: "NIT Patna",
    timeAgo: "2h",
    visibility: "Connections"
  },
  content: "Day 50 of #100DaysOfCode – created a login system using JWT and React! 🔐",
  image: "https://preview.redd.it/completed-an-year-of-leetcode-also-100-days-of-streak-v0-bqce8bw8azsa1.png?width=1366&format=png&auto=webp&s=f53468170dc1293a45474fe5d718fdf8df4e59b5",
  reactions: {
    likedBy: "Mehwish",
    likes: 67,
    comments: 2
  },
  
},
{
  user: {
    name: "Tarique Anwar",
    badge: "3rd",
    university: "BHU",
    timeAgo: "5d",
    visibility: "Public"
  },
  content: "Contributed to an open-source React Native project. Feels great to give back! 💪",
  image: "https://cdn.thecoolist.com/wp-content/uploads/2017/05/Quiff-classic-mens-hairstyle.jpg",
  reactions: {
    likedBy: "Maruf",
    likes: 154,
    comments: 10
  },
  
},
{
  user: {
    name: "Zainab Fatima",
    badge: "1st",
    university: "JMI",
    timeAgo: "1w",
    visibility: "Connections"
  },
  content: "Published my first research paper on AI in agriculture 🌾📄",
  image: "https://cdn.pixabay.com/photo/2014/08/27/19/29/selfie-429449_1280.jpg",
  reactions: {
    likedBy: "Ankit",
    likes: 211,
    comments: 15
  },
  
},
{
  user: {
    name: "Mohd Suhail",
    badge: "2nd",
    university: "AMU",
    timeAgo: "6mon",
    visibility: "Public"
  },
  content: "Throwback to my first hackathon win 🏆💻",
  image: "oic.jpg",
  reactions: {
    likedBy: "Farhan",
    likes: 90,
    comments: 5
  },
  
}
];

return (
  
  <div className='relative max-w-screen w-full md:flex-row flex-col h-auto  flex border-t-[1px] border-solid border-slate-400 '>
 
    <div> 
      <Profile/>

    <div className='hidden md:contents'>

          <Analyis/>
    </div>
    </div>

      <div>
        <Post/>
      
      {posts.map((el,idx)=>{
              return <Postfeed value={idx} name={el.user.name} university={el.user.university} timeAgo={el.user.timeAgo}  badge={el.user.badge} cont={el.content} likedBy={el.reactions.likedBy} likes={el.reactions.likes} comments={el.reactions.comments} img={el.image}/>
      })}
      </div>
    
      <div className='mt-3 ml-5 bg-white w-72 h-auto  border-[1px] border-solid border-slate-400 rounded-lg'>
      <h3 className='ml-4 mt-4 text-xl font-semibold'>LinkedIn News</h3>
      <p className='text-base text-slate-600 ml-4'>Top Stories</p>
      {jobs.map(( el,idx)=>{
                return <News key={idx} title={el.title} posted={el.posted} readers={el.readers}/>
      })}
      <p className='text-sm font-semibold mt-1 ml-4 hover:cursor-pointer hover:text-blue-600'>Show more</p>
      <p className='text-base text-slate-600 ml-4 mt-2'>Today’s puzzles</p>
      {puzzles.map((el,idx)=>{
              return <Puzzles key={idx} name={el.title} played={el.played} />
      })}
      </div>
      
  </div>
)
}

export default Body