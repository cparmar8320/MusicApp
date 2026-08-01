import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchsongs } from './slices/spotifySlice' 
import { setCurrentTrack } from './slices/playerSlice'
import Sidebar from './Sidebar'
import PlayerBar from './PlayerBar'
import { Play, Heart, PlusSquare, X } from 'react-feather'
import { addfav } from './slices/favoriteSlice'
import Createplaylist from './Createplaylist'
import Librarycompo from './Librarycompo'
import { addlibr } from './slices/librarySlice'
import { addplaylists } from './slices/playlistsSlice'

function Home() {
  const dispatch = useDispatch()
  
  
  const { 
    trending,  
    punjabi,
    hindi, 
    english,
  } = useSelector((state) => state.spotify);

  useEffect(() => {
    if (dispatch && fetchsongs) {
      dispatch(fetchsongs())
    }
  }, [dispatch])

  const getImg = (item, index = 2) => item?.image?.[index]?.url || "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=500";
  const [music, setmusic] = useState("all")

  const handlePlaySong = (track, trackList, trackingIndex) => {
    const audioUrl = track.downloadUrl?.[4]?.url || track.downloadUrl?.[0]?.url;
    
    if (!audioUrl) {
      alert("Streaming path not available for this song!");
      return;
    }

    dispatch(setCurrentTrack({
      track: {
        id: track.id,
        name: track.name,
        artist: track.artists?.primary?.[0]?.name || "Unknown Artist",
        image: getImg(track, 2),
        src: audioUrl
      },
      queue: trackList.map(t => ({
        id: t.id,
        name: t.name,
        artist: t.artists?.primary?.[0]?.name || "Unknown Artist",
        image: getImg(t, 2),
        src: t.downloadUrl?.[4]?.url || t.downloadUrl?.[0]?.url
      })),
      index: trackingIndex
    }));
  };

  const fav = useSelector((state) => state.favorites.data)
  
  function addfavorite(item){
    if(fav.find((i) => i == item)){
      let final = fav.filter((i) => i.id != item.id);
      dispatch(addfav(final)) 
    } else {
      dispatch(addfav([...fav, item]))
    }
  }
    
  const [addcontainer, setaddcontainer] = useState(false)
  const [activeidx, setactiveindex] = useState(null);
  
  function toggleindex(idx){
    if(activeidx !== idx){
      setactiveindex(idx)
    } else {
      activeidx !== null ? setactiveindex(null) : setactiveindex(idx)
    }
  }
  
  const playlist = useSelector((state) => state.playlist.data)
   
  const [notific, setnotific] = useState("")
  
  function playlists(song, opt, liname = null){
    if(liname){
      dispatch(addplaylists([...playlist, { [liname]: [song] }]))
      setnotific("Playlist created");
    } else {
      let newedited = [...playlist].map((i) => {
        if(i[opt]) return { [opt]: [...i[opt].filter((i) => i.id != song.id), song] }
        else return i;
      })
      dispatch(addplaylists(newedited))
      setnotific("song added to playlist");
    }
    clearnotific()
  }
  
  function clearnotific(){
    setTimeout(() => {
      setnotific("")
    }, 3000);
  }
    
  function playlistopt(song){
    let lists = playlist.map((i) => { return Object.keys(i) }).flat()
    return lists.map((i) => (
      <button 
        key={i}
        className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-colors duration-200" 
        onClick={() => playlists(song, i)}
      >
        {i}
      </button>
    ))
  }
  
  const data = [{ trending }, { punjabi }, { english }, { hindi }].filter((i) => {
    if(music == "all") return i;
    else if(music == "punjabi") return i.punjabi;
    else if(music == "hindi") return i.hindi;
    else if(music == "english") return i.english;
    else if(music == "trending") return i.trending;
  })

  const filters = [
    { id: "all", label: "All" },
    { id: "trending", label: "Trending" },
    { id: "punjabi", label: "Punjabi" },
    { id: "hindi", label: "Hindi" },
    { id: "english", label: "English" },
  ]

  return (
    <div className="h-screen flex flex-col bg-[#0a0a0a] text-white font-sans overflow-hidden relative selection:bg-[#1db954] selection:text-white">
      {/* 
        NOTE: <Header /> is rendered by your App.js / Router Layout above this component.
        This component accounts for it with pt-16 on the inner flex container.
      */}

      {/* ═══ MAIN LAYOUT: Sidebar + Content ═══ */}
      <div className="flex flex-1 pt-10 overflow-hidden">
        
        {/* Sidebar — Always Visible, Collapsible */}
        <Sidebar />
        
        {/* Main Content Area — Scrollable, Relative for Library Overlay */}
        <div className="flex-1 relative overflow-y-auto overflow-x-hidden" style={{ scrollbarWidth: "thin", scrollbarColor: "#333 #0a0a0a" }}>
          
          {/* ─── HOME CONTENT ─── */}
          <div className="relative z-10 px-8 pt-6 pb-32 space-y-10">
            
            {/* Toast Notification */}
            <div className={`fixed top-24 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${notific ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
              <div className="bg-[#1db954] text-black px-6 py-3 rounded-full font-semibold text-sm shadow-2xl flex items-center gap-2">
                <div className="w-2 h-2 bg-black rounded-full animate-pulse" />
                {notific}
              </div>
            </div>

    

            {/* Sticky Filter Bar */}
            <div className="sticky top-0 z-30  -mx-8 px-8 py-4 backdrop-blur-xl bg-[#0a0a0a]/80 border-b border-white/5">
              <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mr-2 shrink-0">Mood</span>
                {filters.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setmusic(f.id)}
                    className={`shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      music === f.id
                        ? "bg-white text-black shadow-lg shadow-white/10 scale-105"
                        : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* SECTIONS */}
            {data.map((section) => {
              const name = Object.keys(section)[0];
             
              const sectionData = section[name];
              if (!sectionData || sectionData.length === 0) return null;
              
              return (
                <div key={name} className="flex flex-col gap-5">
  
                    <h2 className="text-2xl font-bold capitalize tracking-tight hover:underline cursor-pointer decoration-2 underline-offset-4 decoration-[#1db954]/50">
                      {name}
                    </h2>
      
                
                  <div className={`flex gap-5 ${music === "all" ? "overflow-x-scroll overflow-y-hidden pb-4 -mx-8 px-8 h-70" : "flex-wrap"} no-scrollbar`}>
                    {sectionData.map((item, idx) => (
                      <div key={item.id} className="group flex-none w-44 cursor-pointer">
                        <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-[#181818] shadow-lg">
                          <img
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            src={getImg(item, 2)}
                            alt={item.name}
                            loading="lazy"
                          />
                          
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <div className="flex items-center gap-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                              <button
                                onClick={() => handlePlaySong(item, sectionData, idx)}
                                className="w-14 h-14 bg-[#1db954] rounded-full flex items-center justify-center shadow-xl hover:scale-105 hover:bg-[#1ed760] transition-all duration-200 active:scale-95"
                              >
                                <Play size={24} fill="black" className="text-black ml-1" />
                              </button>
                            </div>
                          </div>

                          <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-2 group-hover:translate-x-0">
                            <button
                              onClick={() => addfavorite(item)}
                              className={`w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center transition-all hover:scale-110 ${fav.find((i) => i == item) ? 'text-[#1db954]' : 'text-white hover:text-[#1db954]'}`}
                            >
                              <Heart size={16} fill={fav.find((i) => i == item) ? "currentColor" : "none"} />
                            </button>
                            
                            <button
                              onClick={() => toggleindex(item.id)}
                              className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white hover:text-[#1db954] transition-all hover:scale-110"
                            >
                              <PlusSquare size={16} />
                            </button>
                          </div>

                          
                        </div>

                        <div className="space-y-1 px-1">
                          <p className="text-sm font-semibold truncate group-hover:text-white transition-colors">
                            {item.name}
                          </p>
                          <p className="text-xs text-gray-500 truncate group-hover:text-gray-400 transition-colors">
                            {item.artists?.primary?.[0]?.name || "Unknown Artist"}
                          </p>

                          {/* plus square button menu */}
                          {activeidx === item.id && (
                            <div className="relative  left-28 bottom-35 w-42  h-40 bg-[#282828] rounded-lg shadow-2xl border border-white/10 overflow-y-scroll z-30 py-1 animate-in fade-in slide-in-from-top-2 duration-200" style={{scrollbarWidth:"thin"}}>
                              <div className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-white/5">
                                Add to playlist
                              </div>
                              <button
                                className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-2"
                                onClick={() => setaddcontainer(item)}
                              >
                                <PlusSquare size={14} />
                                Create new playlist
                              </button>
                              {playlist.length > 0 && (
                                <div className="border-t border-white/5 mt-1 pt-1 max-h-40 overflow-y-auto">
                                  {playlistopt(item)}
                                </div>
                              )}
                            </div>
                          )}
                          {/* plus square end here */}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}

          </div>
            <Createplaylist addcontainer={addcontainer} setaddcontainer={setaddcontainer} playlists={playlists} />
          {/* ─── END HOME CONTENT ─── */}

          {/* Library Overlay — Absolute within main area (naturally respects sidebar width) */}
          <Librarycompo />

        </div>
      </div>

      {/* PlayerBar — Fixed at bottom, spans full viewport width */}
      <PlayerBar />
    </div>
  )
}

export default Home