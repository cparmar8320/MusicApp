import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Music, Mail, User, Phone, Lock, ArrowRight } from 'react-feather'

function Singup() {

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [singupdata, setsingupdata] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  })

  const [error, seterror] = useState({})

  function handlesingup(e) {
    e.preventDefault()
    let err = {}

    if (singupdata.name === "") {
      err.name = "Name is required"
    }
    if (singupdata.email === "") {
      err.email = "Email is required"
    }
    if (singupdata.phone === "") {
      err.phone = "Phone number is required"
    }
    if (singupdata.password === "") {
      err.password = "Password is required"
    }

    seterror(err)
    if (Object.keys(err).length === 0) {
      const usersd = JSON.parse(localStorage.getItem("users")) || [];
      localStorage.setItem("users", JSON.stringify([...usersd, singupdata]))
      setsingupdata({
        name: "",
        email: "",
        phone: "",
        password: "",
      })
      navigate("/login")
    }
  }

  function handlechange() {
    // preserved as-is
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
          <h1 className="text-2xl font-bold text-white tracking-tight">Create account</h1>
          <p className="text-sm text-gray-400">Sign up to start listening</p>
        </div>

        <div className="bg-[#181818] border border-white/5 rounded-2xl p-8 shadow-2xl">
          <form className="flex flex-col gap-5" onSubmit={handlesingup}>
            
            {/* Name */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Name</label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  onChange={(e) => setsingupdata({ ...singupdata, name: e.target.value })} 
                  value={singupdata.name || ''} 
                  type="text" 
                  placeholder="Your name"
                  className={`w-full pl-10 pr-4 py-3 bg-[#282828] border rounded-lg text-sm text-white placeholder-gray-500 transition-all outline-none focus:bg-[#323232] focus:border-white/20 ${error.name ? 'border-red-500' : 'border-transparent'}`}
                />
              </div>
              {error.name && <p className="text-xs font-medium text-red-400">{error.name}</p>}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  onChange={(e) => setsingupdata({ ...singupdata, email: e.target.value })} 
                  value={singupdata.email || ''} 
                  type="email" 
                  placeholder="name@example.com"
                  className={`w-full pl-10 pr-4 py-3 bg-[#282828] border rounded-lg text-sm text-white placeholder-gray-500 transition-all outline-none focus:bg-[#323232] focus:border-white/20 ${error.email ? 'border-red-500' : 'border-transparent'}`}
                />
              </div>
              {error.email && <p className="text-xs font-medium text-red-400">{error.email}</p>}
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Phone</label>
              <div className="relative">
                <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  onChange={(e) => setsingupdata({ ...singupdata, phone: e.target.value })} 
                  value={singupdata.phone || ''} 
                  type="tel" 
                  placeholder="Your phone number"
                  className={`w-full pl-10 pr-4 py-3 bg-[#282828] border rounded-lg text-sm text-white placeholder-gray-500 transition-all outline-none focus:bg-[#323232] focus:border-white/20 ${error.phone ? 'border-red-500' : 'border-transparent'}`}
                />
              </div>
              {error.phone && <p className="text-xs font-medium text-red-400">{error.phone}</p>}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  onChange={(e) => setsingupdata({ ...singupdata, password: e.target.value })} 
                  value={singupdata.password || ''} 
                  type="password" 
                  placeholder="Create a password"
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
              Sign Up
              <ArrowRight size={18} />
            </button>

          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-400">
              Already have an account?{' '}
              <button 
                onClick={() => navigate("/login")}
                className="text-white font-semibold hover:underline underline-offset-4 decoration-[#1db954] transition-all cursor-pointer"
              >
                Log in
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Singup