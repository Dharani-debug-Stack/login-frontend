import { useState } from "react"
import { useNavigate } from "react-router"
import axios from 'axios'
const signup= () =>{
    const navigate = useNavigate()
     const [uname,setuname]=useState("")
        const [upwd,setupwd]=useState("")
        const [cpwd,setcpwd]=useState("")

  function handleSubmit(e)
    {
        e.preventDefault()
       if(upwd === cpwd){
 const SignUPDetails = axios.post("https://login-backend-pmr3.onrender.com/signup",{"username":uname,"password":upwd})
        alert("sign In successfull")
        navigate("/")
       }
       else{
        alert("Please check confirm password signup Failed")
       }
       

    }
    return (
    <>
    
    <form onSubmit={handleSubmit}>
    <div className="flex flex-col text-white justify-center w-fit mx-auto m-10 items-center gap-y-5 p-16 bg-black bg-opacity-50  shadow-lg">
        <p className="font-bold text-2xl" >Sign In</p>
            <input onChange={(e)=> setuname(e.target.value)} type="text" name="username" placeholder="UserName" className="rounded p-2 w-full  bg-gray-900" required/>
            <input onChange={(e)=> setupwd(e.target.value)} type="password" name="password" placeholder="Password" className="rounded p-2 w-full bg-gray-900 " required />
            <input onChange={(e)=> setcpwd(e.target.value)}  type="password"  placeholder="confirm password" className="rounded p-2 w-full bg-gray-900 " required />
            <input type="submit" value="Sign In" className=" p-2  rounded w-full bg-red-600 text-white" />
            <div className="text-white text-xs flex  gap-20">
                <div><input type="checkbox" required/>Remember  me</div> 
                <p>Need help?</p>
                </div>
            <p>New to FlixHub? <span className="font-bold">Sign Up Now</span></p>
            <p className="text-xs">This project is a Nextflix- inspired signup page.<br/>It is build for educational purpose.<span className="text-blue-500 underline">learnMore</span> </p>
            </div>
            </form>
            
            </>
            )
}
export default signup