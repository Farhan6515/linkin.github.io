
import { Weight } from 'lucide-react'
import React from 'react'

const Ads = () => {
  return (
    <div>
    <div className='m-2 w-[100%] rounded-lg overflow-hidden'>
           <img src="https://media.licdn.com/media/AAYABATPAAgAAQAAAAAAAKwYrfHUPkoBQGmwnaG71Ps_5Q.png" alt="" />
    </div>
     <div className=' md:ml-20 md:w-[225px] p-4 mt-3 md:h-auto w-[100%] md:rounded-xl overflow-hidden  relative '>
                <p className='text-center flex justify-center flex-wrap text-xs gap-x-3 gap-y-2 text-slate-500'>
                  <p>About</p> <p>Accessibility</p> <p>Help Center</p>
                                                          <p>Privacy & Terms</p> <p>Ad Choices</p>
                                                          <p>Advertising</p> <p>Business Services </p>
                                                          <p>Get the LinkedIn app</p>  <p>More</p>
                                                          <p className='text-sm mt-4'>LinkedIn Corporation © 2025</p></p>
              </div>

    </div>
  )
}

export default Ads