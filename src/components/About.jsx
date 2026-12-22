import React from 'react'

function About() {
  return (
    <div id='about' className='bg-[#C5E6F0]'>

        <div className='mx-20 py-22'>
            
            <div className='flex gap-12'>

                <div className='h-80 w-75 border-2 p-6 rounded-xl bg-white
                  transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer'>
                    <div className='w-15'>
                        <img src='https://res.cloudinary.com/jhdneqqr/image/upload/v1797715999/accounting.png' alt='Calculate Money'/>
                    </div>

                    <h2 className='font-bold text-xl py-2 text-blue-700'>
                        Balance and Cash Flow
                        </h2>

                    <h3 className='text-grey-300 py-3 '>
                        Calculate your net money flow and track your income and expenses with ease.
                    </h3>
                </div>

                <div className='h-80 w-75 border-2 p-6 rounded-xl bg-white transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg'>
                    <div className='w-15'>
                        <img src='https://res.cloudinary.com/jhdneqqr/image/upload/v1797715985/graph.png' alt='Category Analytics'/>
                    </div>

                    <h2 className='font-bold text-xl py-2 text-blue-700'>
                        Category Analytics
                        </h2>

                    <h3 className='text-grey-300 py-3 '>
                        Visualize spending habits with clear charts and insights.
                    </h3>

                </div>

                <div className='h-80 w-75 border-2 p-6 rounded-xl bg-white transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg'>
                    <div className='w-15'>
                        <img src='https://res.cloudinary.com/jhdneqqr/image/upload/v1797715992/verified.png' alt='Budget Caps'/>
                    </div>

                    <h2 className='font-bold text-xl py-2 text-blue-700'>
                        Budget Caps
                        </h2>

                    <h3 className='text-grey-300 py-3 '>
                        Set limits for each category and never overspend again.
                    </h3>

                </div>

                <div className='h-80 w-75 border-2 p-6 rounded-xl bg-white transition-transform duration-300
                 ease-in-out hover:scale-105 hover:shadow-lg'>
                    <div className='w-15'>
                        <img src='https://res.cloudinary.com/jhdneqqr/image/upload/v1797715979/2889676.png' alt='Privacy'/>
                    </div>

                    <h2 className='font-bold text-xl py-2 text-blue-700'>
                        100% Private & Secure
                    </h2>

                    <h3 className='text-grey-300 py-3 '>
                        Your financial details stay on your device — completely private.
                    </h3>

                </div>

            </div>

        </div>
      
    </div>
  )
}

export default About
