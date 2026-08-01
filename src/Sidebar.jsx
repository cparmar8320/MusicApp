import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Heart, List, Music, Trash2 } from 'react-feather';
import { useDispatch, useSelector } from 'react-redux';
import { addlibr, changeload } from './slices/librarySlice';
import { addplaylists } from './slices/playlistsSlice';

function Sidebar() {
   const dispatch = useDispatch();
   const [collapse, setcollapse] = useState(false);
   
   const favdata = useSelector((state) => state.favorites.data)
    const playlist = useSelector((state) => state.playlist.data)
    const libdata = useSelector((state)=>state.library.data)
    
    
   function handlelibr(item) {
     if (item === "fav") {
       dispatch(addlibr({ favorites: favdata }))
       dispatch(changeload(true))
     } else {
       playlist.map((i) => {
         if (item == Object.keys(i)) {
           dispatch(addlibr(i))
           dispatch(changeload(true))
         }
       })
     }
   }

  

   function deleteplaylist(name,idx){
      const deleted=playlist.filter((d,ind)=> ind!=idx)
      dispatch(addplaylists(deleted))
      
      const libname=Object.keys(libdata)[0]
      if(name==libname){
        dispatch(addlibr({}))
        dispatch(changeload(false))
      }

   }

   return (
     <div className={`mt-6 bg-[#0a0a0a] h-full border-r border-white/5 font-sans transition-all z-50 duration-300 ease-in-out select-none shrink-0 ${collapse ? "w-60" : "w-16"}`}>
       
       {/* Collapse Toggle */}
       <div className={`flex pt-6 ${collapse ? "px-4 justify-end" : "justify-center"}`}>
         <button 
           className='text-gray-400 hover:text-white p-2 rounded-full hover:bg-white/5 transition-all duration-200 cursor-pointer' 
           onClick={() => setcollapse(!collapse)}
         >
           {collapse ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
         </button>
       </div>

       {/* Expanded Content */}
       {collapse && (
         <div className='flex flex-col pt-6 px-3 gap-1'>
           
           {/* Section Header */}
           <div className='px-3 mb-2'>
             <p className='text-xs font-bold text-gray-500 uppercase tracking-widest'>Library</p>
           </div>

           {/* Favorites */}
           <button 
             className='flex items-center gap-3 w-full text-left text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 rounded-lg px-3 py-3 transition-all duration-200 group cursor-pointer'
             onClick={() => handlelibr("fav")}
           >
             <Heart size={20} className='group-hover:text-[#1db954] transition-colors' />
             <span className='truncate'>Favorites</span>
           </button>

           {/* Divider */}
           {playlist.length > 0 && (
             <div className='my-2 mx-3 h-px bg-white/5' />
           )}

           {/* Playlists */}
           {playlist.map((i, idx) => {
             const playlistName = Object.keys(i)[0];
             return (
              <div className='flex'>
               <button 
                 key={idx}
                 className='flex items-center gap-3 w-full text-left text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 rounded-lg px-3 py-3 transition-all duration-200 group cursor-pointer'
                 onClick={() => handlelibr(playlistName)}
               >
                 <Music size={20} className='text-gray-600 group-hover:text-white transition-colors' />
                 <span className='truncate'>{playlistName}</span>
               </button>
              <button className='cursor-pointer' onClick={()=>deleteplaylist(playlistName,idx)}><Trash2></Trash2></button>
              </div>
             )
           })}
         </div>
       )}

       {/* Collapsed Icons Only */}
       {!collapse && (
         <div className='flex flex-col pt-6 items-center gap-4'>
           <button 
             className='p-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200 cursor-pointer'
             onClick={() => handlelibr("fav")}
           >
             <Heart size={22} />
           </button>
           
           {playlist.map((i, idx) => {
             const playlistName = Object.keys(i)[0];
             return (
               <button 
                 key={idx}
                 className='p-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200 cursor-pointer relative group'
                 onClick={() => handlelibr(playlistName)}
               >
                 <Music size={22} />
                 {/* Tooltip */}
                 <div className='absolute left-14 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-[#282828] text-white text-xs font-medium rounded-md opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap shadow-xl border border-white/5 transition-opacity duration-200 z-50 flex'>
                   {playlistName}
                 </div>
               </button>
             )
           })}
         </div>
       )}
     </div>
   )
}

export default Sidebar