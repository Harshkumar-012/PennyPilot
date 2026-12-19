import React from 'react'

function Hero() {
  return (
    <div className=' bg-[#C5E6F0]'>
        <div className='mx-20 py-20 h-[500px] flex'>
            <div className='flex flex-col'>
                <h1 className='h-auto w-2xl font-extrabold text-7xl'>
                Take Total Control of Your <span className=' text-violet-700 my-3'>
                Monthly 
                </span>
                 <span>{" "}Expenses</span>
                </h1>
                
                <h3 className='py-5 text-2xl text-gray-500'>Track income, manage expenses and reach your 
                    savings goals effortlessly.</h3>

                    <button className='bg-blue-500 text-white px-4 py-2 my-2 rounded-xl w-[250px] hover:cursor-pointer text-2xl '>
                        Start Your Journey
                        </button>
            </div>

            <div className='w-2xl'>
                <img src='https://res.cloudinary.com/jhdneqqr/image/upload/v1797712170/BudgetTrack_Dashboard_Workspace.png' 
                alt='Hero Image '/>
            </div>

        </div>
    </div>
  )
}

export default Hero
