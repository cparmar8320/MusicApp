import React, { useEffect, useState } from 'react'
import { X } from 'react-feather'
import Login from './Login';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function Createplaylist({addcontainer,setaddcontainer,playlists}) {

  const navigate=useNavigate()
  const logined=useSelector((state)=>state.logindata.data);

  console.log(logined.email);
  useEffect(()=>{
    if(!logined.email && addcontainer){
      navigate("/login")
    }
  },[addcontainer])

  const [liname,setliname]=useState("");
  
  return (
    <div>
     
       {addcontainer && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-md transform overflow-hidden rounded-2xl bg-gray-800 p-6 shadow-2xl transition-all border border-gray-100">
        
      
        <button className="absolute right-4 top-4 rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors cursor-pointer" onClick={()=>setaddcontainer(false)}>
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <h3 className="text-xl font-semibold text-white mb-5">
          Create New Playlist
        </h3>

        {/* Modal Form Content */}
        <div className="space-y-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="playlist-name" className="text-sm font-medium text-gray-400">
              Playlist Name
            </label>
            <input 
              value={liname}
              onChange={(e)=>setliname(e.target.value)}
              type="text"
              id="playlist-name"
              placeholder="e.g., Chill Lo-Fi Beats"
              className="w-full px-3.5 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
            />
          </div>

          {/* Action Button */}
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg shadow-sm transition-colors cursor-pointer text-sm" onClick={()=>{
            playlists(addcontainer,null,liname)
            setliname("");
            setaddcontainer(false);
            }}>
            Create Playlist
          </button>
        </div>
      </div>
    </div>}
    </div>
  )
}

export default Createplaylist