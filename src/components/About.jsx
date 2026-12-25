import React from 'react'

function About() {
  return (
    <div id='about' >

        <div className='mx-20 py-22'>
            <div className='flex items-center justify-center'>
                <div className='font-bold text-2xl text-blue-700 cursor-pointer border-2 rounded-full w-fit px-4 py-2'>
                About BudgetTrack
            </div>
        </div>

        <div className='flex items-center justify-center py-5 mx-90'>
            <div className='text-4xl text-center font-bold'>
                Built for Clarity, Speed & Privacy
            </div>
        </div>
        <div className='flex items-center justify-center mx-90'>
            <div className=' text-center text-gray-500'>
                Designed to help individuals build better financial habits without clutter.
            </div>
        </div>

        <div className='py-22'>
            
            <div className='flex gap-12'>

                <div className='h-50 w-105 p-6 rounded-xl bg-white
                  transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer'>
                    

                    <h2 className='font-bold text-xl py-2'>
                        No External Servers
                        </h2>

                    <h3 className='text-grey-300 py-3 text-gray-500'>
                        Your transactions stay on your device using your browser's local storage. Nothing is uploaded or shared with third parties.
                    </h3>
                </div>

                <div className='h-50 w-105  p-6 rounded-xl bg-white transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg'>

                    <h2 className='font-bold text-xl py-2'>
                        Clean Business Design
                        </h2>

                    <h3 className='text-grey-300 py-3 text-gray-500'>
                        Clear currency formatting, readable tables, and responsive charts make reviewing your monthly numbers effortless on any screen.
                    </h3>

                </div>

                <div className='h-50 w-105 p-6 rounded-xl bg-white transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg'>

                    <h2 className='font-bold text-xl py-2 '>
                        Fast & Focused
                        </h2>

                    <h3 className='text-grey-300 py-3 text-gray-500'>
                        Add an expense or income entry in seconds, filter by type or keyword, and switch months with a single click.
                    </h3>

                </div>

            </div>

        </div>

        </div>
      
    </div>
  )
}

export default About
