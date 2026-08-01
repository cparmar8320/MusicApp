import React, { useEffect, useState } from 'react'
import logo from './assets/logo.png'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchsongs } from './slices/spotifySlice';
import { toggletokken } from './slices/Token';
import { PacmanLoader } from 'react-spinners'
import { Music, AlertCircle, RefreshCw } from 'react-feather'

function Connect() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const loading = useSelector((state) => state.spotify.error)

  const connect = async () => {
    const result = await dispatch(fetchsongs());
    
    if (typeof(result.payload) == "object") {
      dispatch(toggletokken(true))
      navigate("/")
    }
  };
    
  useEffect(() => {
    setTimeout(() => {
      connect()
    }, 2000); 
  }, []);

  return (
    <div className='h-screen bg-[#0a0a0a] flex items-center justify-center select-none relative overflow-hidden'>
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-linear-to-b from-[#1a1a2e] via-[#0a0a0a] to-[#0a0a0a] pointer-events-none" />
      
      {/* Optional ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#1db954]/5 rounded-full blur-3xl pointer-events-none" />

      <div className='relative z-10 flex flex-col items-center gap-8'>

        {(loading) ? (
          /* Error State */
          <div className="flex flex-col items-center gap-4 animate-in fade-in duration-500">
            <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
              <AlertCircle size={24} className="text-red-500" />
            </div>
            <div className="text-center space-y-1">
              <p className="text-white font-semibold text-sm">Something went wrong</p>
              <p className="text-gray-500 text-xs max-w-xs">{loading}</p>
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="flex items-center gap-2 mt-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-full transition-all hover:scale-105 active:scale-95 cursor-pointer border border-white/10"
            >
              <RefreshCw size={14} />
              Try again
            </button>
          </div>
        ) : (
          /* Loading State */
          <div className="flex flex-col items-center gap-5">
            <PacmanLoader color="#1db954" size={22} />
            
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-2 text-gray-400">
                <Music size={14} className="text-[#1db954]" />
                <span className="text-xs font-medium tracking-wide uppercase">
                  Loading your music
                </span>
              </div>
              
              {/* Progress dots */}
              <div className="flex items-center gap-1">
                <span className="w-1 h-1 bg-[#1db954] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1 h-1 bg-[#1db954] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1 h-1 bg-[#1db954] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Connect