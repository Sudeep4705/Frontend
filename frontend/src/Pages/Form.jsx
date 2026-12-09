
import React from 'react'

export default function Form() {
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
     <form onSubmit={handlesubmit}>
        <input type="text" placeholder="enter the name" value={data.fullname} onChange={handlechange} name="fullname" className="border-red-400 border-2" />
        <input type="email" placeholder="enter the email" value={data.email} onChange={handlechange} name="email" className="border-red-400 border-2" />
        <input type="password" placeholder="enter the password" value={data.password} onChange={handlechange} name="password" className="border-red-400 border-2" />
        <button type="submit" className="text-white bg-green-400">submit</button>
      </form>
    </>
  )
}
