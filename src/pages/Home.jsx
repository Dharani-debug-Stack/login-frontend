import { useState } from "react"
import { useNavigate } from "react-router"
import { Link } from "react-router"
import axios from 'axios'

const Home = () => {
    const navigate = useNavigate()
    const [uname, setuname] = useState("")
    const [upwd, setupwd] = useState("")

    function handleSubmit(e) {
        e.preventDefault()

        const loginDetails = axios.post("https://login-backend-pmr3.onrender.com/", { "username": uname, "password": upwd })
        loginDetails.then(function (data) {
            if (data.data === true) {
                navigate("/sucess",{state:{username:uname}})
            }
            else {
                alert("please Sign in before login")
            }
        })

    }

    return (
        <>
        
       
             <form  onSubmit={handleSubmit} >
            <div className="flex flex-col text-white  justify-center w-fit mx-auto mt-32 items-center gap-y-5 p-16 bg-black bg-opacity-50 shadow-lg">
                <p className="font-bold text-2xl" >Log In</p>
               
                <input onChange={(e) => setuname(e.target.value)} type="text" name="username" placeholder="Name" className="rounded p-2 w-full  bg-gray-900" required/>
                <input onChange={(e) => setupwd(e.target.value)} type="password" name="password" placeholder="Password" className="rounded p-2 w-full  bg-gray-900" required/>
                <input type="submit" value="Login" className=" p-2  rounded w-full bg-red-600 text-white" />
                
                 <p className="text-xs"> don't have an account? <Link to={"/signup"} className="underline text-red-500">Signup</Link> </p>
            </div>
            </form>
         
        </>
    )

}
export default Home










