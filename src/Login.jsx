import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addlogindata } from './slices/loginSlice'
import { useNavigate } from 'react-router-dom'
import { Music, Mail, Lock, ArrowRight, LogIn } from 'react-feather'

function Login() {

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [logindata, setlogindata] = useState({
    email: "",
    password: ""
  })

  const [error, seterror] = useState({})

  function handlelogin(e) {
    e.preventDefault()
    let err = {}

    if (logindata.email === "") {
      err.email = "Email is required"
    }
    if (logindata.password === "") {
      err.password = "Password is required"
    }

    if (Object.keys(err).length === 0) {
      const valdata =(JSON.parse(localStorage.getItem("users")) || []).filter((e) => e.email.includes(logindata.email))[0]

      if (valdata?.email === logindata?.email) {
        if (valdata.password === logindata.password) {
          dispatch(addlogindata(logindata))
          setlogindata({
            email: "",
            password: ""
          })
          navigate("/")
        } else {
          err.password = "Password is incorrect"
        }
      } else {
        err.email = "Incorrect email"
      }
    }
    seterror(err);
  }

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-[#0a0a0a] p-4 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-[#1db954]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        
        {/* Logo / Brand */}
        <div className="flex flex-col items-center mb-8 gap-3">
          <div className="w-12 h-12 rounded-full bg-[#1db954] flex items-center justify-center shadow-lg shadow-[#1db954]/20">
            <Music size={24} className="text-black" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Log in to continue</h1>
          <p className="text-sm text-gray-400">Enter your details below</p>
        </div>

        <div className="bg-[#181818] border border-white/5 rounded-2xl p-8 shadow-2xl">
          <form className="flex flex-col gap-5" onSubmit={handlelogin}>
            
            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  onChange={(e) => setlogindata({ ...logindata, email: e.target.value })} 
                  value={logindata.email || ''} 
                  type="email" 
                  placeholder="name@example.com"
                  className={`w-full pl-10 pr-4 py-3 bg-[#282828] border rounded-lg text-sm text-white placeholder-gray-500 transition-all outline-none focus:bg-[#323232] focus:border-white/20 ${error.email ? 'border-red-500' : 'border-transparent'}`}
                />
              </div>
              {error.email && <p className="text-xs font-medium text-red-400">{error.email}</p>}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  onChange={(e) => setlogindata({ ...logindata, password: e.target.value })} 
                  value={logindata.password || ''} 
                  type="password" 
                  placeholder="Your password"
                  className={`w-full pl-10 pr-4 py-3 bg-[#282828] border rounded-lg text-sm text-white placeholder-gray-500 transition-all outline-none focus:bg-[#323232] focus:border-white/20 ${error.password ? 'border-red-500' : 'border-transparent'}`}
                />
              </div>
              {error.password && <p className="text-xs font-medium text-red-400">{error.password}</p>}
            </div>

            {/* Submit */}
            <button 
              type="submit" 
              className="w-full mt-2 py-3.5 bg-[#1db954] hover:bg-[#1ed760] text-black font-bold text-sm rounded-full transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#1db954]/20"
            >
              <LogIn size={18} />
              Log In
            </button>

          </form>

          {/* Signup Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-400">
              Don't have an account?{' '}
              <button 
                onClick={() => navigate("/singup")}
                className="text-white font-semibold hover:underline underline-offset-4 decoration-[#1db954] transition-all cursor-pointer inline-flex items-center gap-1"
              >
                Sign up
                <ArrowRight size={14} />
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login