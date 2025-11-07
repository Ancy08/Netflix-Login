import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function Signin() {
    const navigate = useNavigate()

    const [user, setUser] = useState("")
    const [pass, setPassword] = useState("")
const[error,setError] = useState("")

    function handleUser(event) {
        setUser(event.target.value)
    }
    function handlePass(event) {
        setPassword(event.target.value)
    }
    function Check(event){
        event.preventDefault()
const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/
const passwordRegex = /^\d{6}$/

if(!emailRegex.test(user)){
    setError("Enter a Valid mail id")
    return
}
if(!passwordRegex.test(pass)){
    setError("Password must be 6 digit")
    return
}
setError("")

var logindetails = axios.post("http://localhost:5000/login", {"username":user, "password":pass})
logindetails.then(function(data)
{
    if(data.data === true){
        navigate("/success")
    }
    else{
        setError("Invalid username or password ❌")
    }
})
    }

    return (
        <div className="p-5">
            <h1 className="text-4xl font-bold mt-4 text-white">Sign In</h1>
            <div className="text-white gap-1 flex flex-col mt-5">
                <input name="username" onChange={handleUser} className="bg-black p-5 text-xl border rounded-md border-gray-400 text-gray-300 font-semibold" placeholder="Email or Mobile Number"></input><br />
                <input name="password" type="password" onChange={handlePass} className="bg-black p-5 text-xl border rounded-md border-gray-400 text-gray-300 font-semibold" placeholder="Password"></input><br />
                {error && (
                    <p className="text-red-500 font-semibold text-lg mt-2">
                        {error}
                    </p>
                )}

                <button type="submit" onClick={Check} className="bg-red-600 hover:cursor-pointer hover:bg-red-700 p-3 text-xl  rounded-md  text-white font-semibold">Sign In</button><br />
                <p className="text-xl text-center">OR</p><br />
                <button type="submit" className="bg-gray-800 bg-opacity-80 hover:cursor-pointer hover:bg-gray-700 hover:bg-opacity-40 p-3 text-xl  rounded-md  text-white font-semibold">Use a Sign In Code</button><br />
                <h1 className="underline text-center text-xl font-semibold hover:text-gray-400 hover:cursor-pointer text-gray-300">Forget Password?</h1><br />
            </div>

        </div>
    )
}
export default Signin