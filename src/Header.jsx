import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Archive, Home, Search, X, LogOut, User } from 'react-feather'
import { useNavigate } from 'react-router-dom'
import headlogo from './assets/headlogo.png'
import { searchAll, clearSearchResults } from './slices/searchSlice'
import { setCurrentTrack } from './slices/playerSlice'
import { addlogindata } from './slices/loginSlice'
import { addplaylists } from './slices/playlistsSlice'

function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [input, setInput] = useState('');
  
  const { searchResults, searchLoading } = useSelector((state) => state.search);

  useEffect(() => {
    if (!input.trim()) {
      dispatch(clearSearchResults());
      return;
    }

    const delayDebounceFn = setTimeout(() => {
      dispatch(searchAll(input));
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [input, dispatch]);

  const getImg = (item) => item?.image?.[2]?.url || item?.image?.[0]?.url || "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=500";

  const handlePlaySearchTrack = (track) => {
    const audioUrl = track.downloadUrl?.[4]?.url || track.downloadUrl?.[0]?.url;
    if (!audioUrl) return;

    dispatch(setCurrentTrack({
      track: {
        id: track.id,
        name: track.name,
        artist: track.artists?.primary?.[0]?.name || "Unknown Artist",
        image: getImg(track),
        src: audioUrl
      },
      queue: [
        {
          id: track.id,
          name: track.name,
          artist: track.artists?.primary?.[0]?.name || "Unknown Artist",
          image: getImg(track),
          src: audioUrl
        }
      ],
      index: 0
    }));
    
    setInput(''); 
  };

  const [showmenu, setshowmenu] = useState(false);
  const [char, setchar] = useState("")
  const userlogin = useSelector((state) => state.logindata.data)
  
  useEffect(() => {
    if (Object.keys(userlogin).length !== 0) {
      setchar(userlogin?.email[0])
    } else {
      setchar("")
    }
  }, [userlogin])

  function handlelogout(){
     dispatch(addplaylists([]))
     dispatch(addlogindata({}))
     setshowmenu(false)
  }

  return (
    <div className='h-18 w-full bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/5 flex justify-between items-center px-6 font-sans select-none fixed z-50 top-0 left-0'>
      
      {/* Logo */}
      <div className='h-10 w-10 rounded-full overflow-hidden ring-2 ring-white/10 hover:ring-[#1db954]/50 transition-all duration-300 cursor-pointer' onClick={() => navigate("/")}>
        <img className='h-full w-full object-cover hover:scale-110 transition-transform duration-300' src={headlogo} alt="Logo" /> 
      </div>

      {/* Center: Navigation + Search */}
      <div className='flex items-center gap-3 relative'>
        {/* Home Button */}
        <button 
          className='rounded-full bg-white/5 text-gray-400 p-2.5 hover:bg-white/10 hover:text-white transition-all duration-200 cursor-pointer' 
          onClick={() => navigate("/")}
        >
          <Home size={20} />
        </button>
        
        {/* Search Bar */}
        <div className='bg-white/5 border border-white/10 rounded-full w-80 md:w-96 h-10 flex items-center px-4 focus-within:bg-white/10 focus-within:border-white/20 focus-within:w-96 md:focus-within:w-md transition-all duration-300 group'>
          <Search className='text-gray-500 group-focus-within:text-white mr-3 transition-colors' size={18} />
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What do you want to play?"
            className='border-none outline-none bg-transparent text-white placeholder-gray-500 font-medium text-sm w-full'
          /> 
          {input && (
            <button 
              className='text-gray-500 hover:text-white transition-colors cursor-pointer ml-2' 
              onClick={() => setInput('')}
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Search Results Dropdown */}
        {input.trim() && (
          <div className='text-white rounded-xl w-80 md:w-96 max-h-80 overflow-y-auto bg-[#181818] border border-white/5 absolute top-12 left-14 shadow-2xl z-50 py-2 flex flex-col' style={{ scrollbarWidth: "thin", scrollbarColor: "#333 #181818" }}>
            
            {searchLoading ? (
              <div className='flex items-center justify-center gap-3 p-4 text-sm text-gray-400'>
                <div className='w-4 h-4 border-2 border-gray-500 border-t-[#1db954] rounded-full animate-spin' />
                Searching...
              </div>
            ) : searchResults.length === 0 ? (
              <div className='flex flex-col items-center gap-2 p-6 text-gray-400'>
                <Search size={24} className='text-gray-600' />
                <p className='text-sm font-medium'>No results found</p>
                <p className='text-xs text-gray-600'>Try a different search term</p>
              </div>
            ) : (
              <div className='flex flex-col'>
                <div className='px-4 py-2 text-xs font-bold text-gray-500 uppercase tracking-wider'>
                  Songs
                </div>
                {searchResults.map((song) => (
                  <div 
                    key={song.id} 
                    onClick={() => handlePlaySearchTrack(song)}
                    className='flex items-center gap-3 px-3 py-2.5 cursor-pointer hover:bg-white/5 group transition-colors mx-1 rounded-lg'
                  >
                    <img src={getImg(song)} alt="" className='h-10 w-10 rounded-md object-cover bg-[#282828]' />
                    <div className='truncate flex-1 min-w-0'>
                      <p className='text-sm font-medium truncate text-white group-hover:text-[#1db954] transition-colors'>{song.name}</p>
                      <p className='text-xs text-gray-500 truncate'>{song.artists?.primary?.[0]?.name}</p>
                    </div>
                    <div className='opacity-0 group-hover:opacity-100 transition-opacity'>
                      <div className='w-8 h-8 rounded-full bg-[#1db954] flex items-center justify-center'>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="black">
                          <polygon points="5 3 19 12 5 21 5 3" />
                        </svg>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* User Section */}
      <div className='relative'>
        {char ? (
          <div className='relative'>
            <button 
              onClick={() => setshowmenu(!showmenu)}
              className='rounded-full bg-linear-to-br from-[#1db954] to-[#169c45] h-9 w-9 flex items-center justify-center text-sm font-bold text-black hover:scale-105 hover:shadow-lg hover:shadow-[#1db954]/20 transition-all duration-200'
            >
              {char.toUpperCase()}
            </button>
            
            {showmenu && (
              <div className='absolute top-12 right-0 w-48 rounded-xl bg-[#282828] border border-white/10 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200'>
                <div className='px-4 py-3 border-b border-white/5'>
                  <p className='text-xs text-gray-500 uppercase tracking-wider font-bold'>Account</p>
                  <p className='text-sm text-white truncate mt-0.5'>{userlogin?.email}</p>
                </div>
                <button 
                  className='w-full text-left px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors flex items-center gap-3' 
                  onClick={() => {
                    handlelogout()
                  }}
                >
                  <LogOut size={14} />
                  Log out
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className='flex items-center gap-3'>
            <button 
              className='text-sm font-bold text-gray-400 hover:text-white transition-colors px-4 py-2' 
              onClick={() => navigate("/login")}
            >
              Log in
            </button>
            <button 
              className='text-sm font-bold bg-white text-black rounded-full px-5 py-2 hover:scale-105 transition-transform' 
              onClick={() => navigate("/singup")}
            >
              Sign up
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Header;