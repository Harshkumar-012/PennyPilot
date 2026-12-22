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

                    <button className='bg-blue-500 text-white px-4 py-2 my-2 
                    rounded-xl w-[250px] hover:cursor-pointer text-2xl 
                    transition-transform duration-400 ease-in-out 
                    hover:scale-105 hover:shadow-lg'>
                        Start Your Journey
                        </button>
            </div>

            <div className="relative w-2xl flex items-center justify-center">

    {/* Glowing background */}
    <div className="absolute -inset-7 bg-gradient-to-r 
        from-blue-500 via-cyan-400 to-indigo-500 
        blur-2xl opacity-70 animate-glow rounded-full">
    </div>

        <img
            src="https://res.cloudinary.com/jhdneqqr/image/upload/v1797712170/BudgetTrack_Dashboard_Workspace.png"
            alt="Hero Image"
            className="relative z-10 w-full animate-float 
            transition-transform duration-300 ease-in-out 
            hover:scale-105 hover:shadow-lg"
        />

    </div>

        </div>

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

export default Hero
