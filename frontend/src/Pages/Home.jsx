import React from 'react'

export default function Home() {

  return (
   <>
   {/* Display property */}
    <div className='display'>
          {/* block */}
         <div className="text-2xl text-red-600 w-2xl bg-white">
        hello1
      </div>
      <div className="text-2xl text-red-600 w-20 bg-white">
        hello2
      </div>
      {/* inline element */}
      <span className="text-2xl text-red-500 w-2xl h-30 mr-10 bg-amber-50">hi hello1 wassup</span>
      <span className="text-2xl text-red-500 w-2xl h-80 bg-amber-50">hi hello2 wassup</span>

      {/* inline-block */}
      <div className="inline-block text-green-500 bg-amber-50 w-2xl">
          hi im inline-element
      </div>
    </div>
     


   </>
  )
}
