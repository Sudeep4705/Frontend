import { useState } from "react"

function App(){
  const [data,Setdata] = useState({fullname:"",email:"",password:""})

  const handlechange = (e)=>{
  
    Setdata({...data,[e.target.name]:e.target.value})
  }

  const handlesubmit = (e)=>{
    e.preventDefault()
    console.log(data);
  }
  return (
    <>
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


      <form onSubmit={handlesubmit}>
        <input type="text" placeholder="enter the name" value={data.fullname} onChange={handlechange} name="fullname" className="border-red-400 border-2" />
        <input type="email" placeholder="enter the email" value={data.email} onChange={handlechange} name="email" className="border-red-400 border-2" />
        <input type="password" placeholder="enter the password" value={data.password} onChange={handlechange} name="password" className="border-red-400 border-2" />
        <button type="submit" className="text-white bg-green-400">submit</button>
      </form>
    </>
  )
}

export default App
