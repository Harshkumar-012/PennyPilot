import React from 'react'

function Hero() {
  return (
    <div>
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


        <div className='mx-20 py-22'>
            <div className='flex items-center justify-center'>
                <div className='font-bold text-2xl text-blue-700 cursor-pointer border-2 rounded-full w-fit px-4 py-2'>
                How it works
            </div>
        </div>

        <div className='flex items-center justify-center py-5 mx-90'>
            <div className='text-4xl text-center font-bold'>
                Start Managing Your Money in Three Simple Steps
            </div>
        </div>
        <div className='flex items-center justify-center mx-90'>
            <div className=' text-center text-gray-500'>
                No bank linking or complicated spreadsheets required. Jump straight into clear monthly budgeting.
            </div>
        </div>

        <div className='py-22'>
            
            <div className='flex gap-12'>

                <div className='h-60 w-105 p-6 rounded-xl bg-white
                  transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer'>
                    <div className='w-10 h-10 rounded-xl flex items-center justify-center bg-blue-300 font-bold text-xl'>
                        <div>
                            1
                        </div>
                    </div>

                    <h2 className='font-bold text-xl py-2'>
                        Log Income & Expenses
                        </h2>

                    <h3 className='text-grey-300 py-3 text-gray-500'>
                        Quickly record salaries, freelance payments, groceries, utilities, and daily
                         purchases with clean categories and dates.
                    </h3>
                </div>

                <div className='h-60 w-105  p-6 rounded-xl bg-white transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg'>
                    <div className='w-10 h-10 rounded-xl flex items-center justify-center bg-blue-300 font-bold text-xl'>
                        <div>
                            2
                        </div>
                    </div>

                    <h2 className='font-bold text-xl py-2'>
                        Track Category Limits
                        </h2>

                    <h3 className='text-grey-300 py-3 text-gray-500'>
                        Compare your actual monthly spending against built-in category capsso you know immediately where your budget stands.
                    </h3>

                </div>

                <div className='h-60 w-105 p-6 rounded-xl bg-white transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg'>
                    <div className='w-10 h-10  rounded-xl flex items-center justify-center bg-blue-300 font-bold text-xl'>
                        <div>
                            3
                        </div>
                    </div>

                    <h2 className='font-bold text-xl py-2 '>
                        Review Monthly Insights
                        </h2>

                    <h3 className='text-grey-300 py-3 text-gray-500'>
                        Switch between months anytime, inspect your savings rate, and spot your top spending categories at a glance.
                    </h3>

                </div>

            </div>

        </div>

        </div>



        <div className='mx-20 py-10 h-[500px] bg-white rounded-xl'>
            <div className='px-10'>

                <div className='w-[600px]'>

                    <div className='bg-blue-200 border-1 border-blue-400 w-fit px-2 py-2 rounded-xl font-bold text-blue-700 cursor-pointer'>
                        Smart Visibility
                    </div>

                    <div className='text-3xl whitespace-normal break-words py-3 font-bold'>
                        Stay Ahead of Overspending Before the Month Ends 
                    </div>

                    <div className='text-gray-500'>
                        BudgetTrack pairs a clean transaction log with visual category breakdowns and budget cap progress bars.
                    </div>

                    <div className='py-3 flex items-center'>
                        <span className='text-green-500 font-bold text-xl w-8 h-8 bg-green-200 rounded-full inline-flex items-center justify-center'>✓</span>
                            <span className='px-2'>Instant Income, Expense, and Net Savings calculations</span>
                    </div>

                    <div className='py-3 flex items-center'>
                        <span className='text-green-500 font-bold text-xl w-8 h-8 bg-green-200 rounded-full inline-flex items-center justify-center'>✓</span>
                            <span className='px-2'>Searchable & filterable transaction history by month</span>
                    </div>

                    <div className='py-3 flex items-center'>
                        <span className='text-green-500 font-bold text-xl w-8 h-8 bg-green-200 rounded-full inline-flex items-center justify-center'>✓</span>
                            <span className='px-2'>Category spending doughnut chart with percentage breakdown</span>
                    </div>

                    <button className='p-2 m-3 bg-blue-600 text-2xl rounded-2xl text-white cursor-pointer transition-transform duration-300 ease-in-out hover:scale-105'>Explore the PennyPilot</button>

                </div>

                

                


            </div>
        </div>



    </div>

    
  )
}

export default Hero
