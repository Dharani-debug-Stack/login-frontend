import { useLocation } from "react-router"
const Sucess = () =>
{
    const location = useLocation()
const {username} = location.state || {}
    return(
        <div className="mx-auto m-52 bg-white w-96 h-52 gap-y-3 flex flex-col justify-center items-center text-black rounded-lg bg-opacity-45  shadow-2xl">
         <p>Welcome, <span className="font-bold ">{username}🎉</span></p>
        <h2 className="font-bold text-2xl text-red-600">FlixHub</h2>
            <p className="text-gray-800 font-bold">✅login succesfull!</p>
</div>
       
    )
}
export default Sucess