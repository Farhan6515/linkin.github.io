import React from 'react'

const Profile = () => {
  return (
    <div>
        <div className='hover:cursor-pointer pb-2 md:ml-20 md:w-[225px] mt-3 md:h-[225px] w-[100%] md:rounded-xl overflow-hidden bg-white relative border-solid border-slate-300 border-[1px]'>
             <div className='w-full h-20  overflow-hidden  '>
                <img src="https://soyacincau.com/wp-content/uploads/2023/02/230205-Samsung-Galaxy-S23-Ultra-sample-photo-11.jpg" alt="" />
                </div>       
             <div className='absolute overflow-hidden rounded-full top-10 left-5'>
                <img className='w-[72px] h-[72px]' src="https://images.pexels.com/photos/15006243/pexels-photo-15006243.jpeg?cs=srgb&dl=pexels-adrian-akash-15006243.jpg&fm=jpg" alt="" />
             </div>
             
             <h3 className='mt-10 ml-5 text-xl font-semibold'>Shofia Rajput</h3>
             <p className='ml-5 text-xs mt-1'>Student at GURU KASHI UNIVERSITY</p>
             <p className='text-xs ml-5 mt-1 text-slate-500'>Bhatinda, Punjab</p>
             <img className='w-5 h-5 rounded-md mt-1 ml-5 inline-block' src="http://gurukashiuniversity.co.in/gkuadmin/images/logo2.png" alt="" />
             <p className='mt-1 ml-2 text-xs font-semibold inline-block'>GURU KASHI UNIVERSITY</p>
        </div>
    </div>
  )
}

export default Profile