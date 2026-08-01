import {React,useState} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Play,Heart,PlusSquare,X, Trash2 } from 'react-feather'
import { addlibr, changeload } from './slices/librarySlice';
import { addfav } from './slices/favoriteSlice';
import { addplaylists } from './slices/playlistsSlice';

function Librarycompo() {
  const dispatch = useDispatch();
  const libdata = useSelector((state) => state.library.data);
  const loaddata = useSelector((state) => state.library.load);

  let key = Object.keys(libdata)[0]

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
      dispatch(addlibr({[key]:final}))
    } else {
      dispatch(addfav([...fav, item]))
    }
  }

  const playlist = useSelector((state) => state.playlist.data);
  
  function deletesong(song){
    if(key === "favorites"){
      const edited = libdata[key].filter((i) => i != song);
      dispatch(addfav(edited))
      dispatch(addlibr({[key]:edited}))
    } else {
      const editedp = libdata[key].filter((i) => i != song);
      const playli = playlist.map((i) => {
        if(i[key]) return {[key]:editedp}
        else return i;
      })
      dispatch(addplaylists(playli))
      dispatch(addlibr({[key]:editedp}))
    }
  }

  return (
    <div>
      {loaddata && (
        /* CHANGED: absolute inset-0 instead of fixed inset-0 
           This makes it fill only the main content area (right of sidebar) */
        <div className="absolute inset-0 z-40 bg-black/80 backdrop-blur-md flex flex-col overflow-y-auto" style={{ scrollbarWidth: "thin", scrollbarColor: "#333 #0a0a0a" }}>
          <div className="flex-1 px-8 pt-24 pb-32 max-w-7xl mx-auto w-full">
            
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold capitalize tracking-tight text-white">
                {key}
              </h2>
              <button 
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all duration-200 cursor-pointer"
                onClick={() =>{
                   dispatch(addlibr({}))
                   dispatch(changeload(false))}}
              >
                <X size={24} />
              </button>
            </div>

            {/* Grid */}
            {libdata[key].length < 1 ? (
              <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                <Heart size={48} className="mb-4 text-gray-700" />
                <p className="text-lg font-medium">Nothing here yet</p>
                <p className="text-sm mt-1">Add some songs to get started</p>
              </div>
            ) : (
              <div className="flex flex-wrap gap-5">
                {libdata[key].map((item, idx) => (
                  <div key={item.id} className="group flex-none w-44 cursor-pointer">
                    <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-[#181818] shadow-lg">
                      <img
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        src={getImg(item, 2)}
                        alt={item.name}
                      />
                      
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="flex items-center gap-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          <button
                            onClick={() => handlePlaySong(item, libdata[key], idx)}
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
                          onClick={() => deletesong(item)}
                          className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white hover:text-red-500 transition-all hover:scale-110"
                        >
                          <Trash2 size={16} />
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
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Librarycompo