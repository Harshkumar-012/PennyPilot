import React from 'react'

function Help() {
  return (
    <>
      <div>

        <div className='mx-20 py-15'>
            <div className='flex items-center justify-center'>
                <div className='font-bold text-xl text-blue-700 cursor-pointer border-2 rounded-full w-fit px-2 py-1'>
                Help & FAQ
            </div>
        </div>

        <div className='flex items-center justify-center py-5 mx-90'>
            <div className='text-4xl text-center font-bold'>
                Frequently Asked Questions
            </div>
        </div>
        <div className='flex items-center justify-center mx-90'>
            <div className=' text-center text-gray-500'>
                Quick answers on how BudgetTrack stores and calculates your monthly budget.
            </div>
        </div>
        </div>


        <details className=" mx-50 group bg-white rounded-xl border-1  transition-all duration-200">
      <summary className="flex justify-between items-center p-5 cursor-pointer list-none font-semibold text-slate-800">
        <span>Where is my financial data stored?</span>
        {/* <!-- Arrow Icon (Click karne par rotate hoga) --> */}
        <svg className="w-5 h-5 text-blue-600 transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"></path>
        </svg>
      </summary>
      {/* <!-- Hidden Answer Text --> */}
      <div className="px-5 pb-5 text-slate-600 text-sm leading-relaxed border-t border-slate-200/50 pt-3">
        Your financial data is securely stored locally on your device or encrypted in your private cloud storage so only you have access to it.
      </div>
    </details>

        <div className='mx-50 border-1 h-[60px] bg-white my-5 rounded-2xl'>
            <div className='mx-5 flex items-center h-full text-xl font-bold'>
                <span>How do I add or delete transaction ?</span>
            </div>
        </div>

        <div className='mx-50 border-1 h-[60px] bg-white my-5 rounded-2xl'>
            <div className='mx-5 flex items-center h-full text-xl font-bold'>
                <span>Can I view different months ?</span>
            </div>
        </div>

      </div>
    </>
  )
}

export default Help
