import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuthStore } from '../store/authStore';


const SignUp = () => {
 
    const navigate = useNavigate();
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const {signup, isLoading, error} = useAuthStore();

    const handleSignUp = async (e) => {
        e.preventDefault();

        try{
            await signup(username, email, password);
            navigate("/");
        } catch (error){
             console.log(error);
        }
    }

    console.log("Username: ", username,"\nEmail: ", email, "\nPassword: ", password)
  return (
    <div 
    className="min-h-screen bg-cover bg-center bg-no-repeat px-4 md:px-8 py-5"
        style={{
            backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/Netflix_background.jpg')"
        }}
    >

    <div className="max-w-[446px] w-full bg-black bg-opacity-75 rounded px-5 py-12 mx-auto mt-8">
        <h1 className="text-2xl font-semibold text-white mb-7">Sign Up</h1>

        <form onSubmit = {handleSignUp} className="flex flex-col space-y-5">
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Abi T" className="w-full h-[50px] bg-[#333] text-white rounded px-5 text-base"/>
             <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Abi_t@gmail.com" className="w-full h-[50px] bg-[#333] text-white rounded px-5 text-base"/>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" className="w-full h-[50px] bg-[#333] text-white rounded px-5 text-base"/>

            {error && <p className="text-red-500">{error}</p>}

            <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-[#e50914] text-white py-2 rounded text-base hover:opacity-90 cursor-pointer">
                Sign Up
            </button>
        </form>

        <div className="mt-10 text-[#737373] text-sm">
            <p>Already have an account? <span onClick={() => navigate("/signin")} className="text-white font-medium cursor-pointer ml-2 hover:underline">Sign In Now</span></p>
        </div>
    </div>

    </div>
  )
}

export default SignUp