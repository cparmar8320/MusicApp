import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { togglePlayPause, nextTrack, prevTrack } from "./slices/playerSlice";
import { Play, Pause, SkipBack, SkipForward, Volume2, Volume1, VolumeX } from "react-feather";

function PlayerBar() {
  const dispatch = useDispatch();
  const audioRef = useRef(null);

  const { currentTrack, isPlaying } = useSelector((state) => state.player);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);

  useEffect(() => {
    if (!audioRef.current || !currentTrack) return;

    if (isPlaying) {
      audioRef.current.play().catch((err) => console.log("Playback interrupted:", err));
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrack]);

  useEffect(() => {
    if (currentTrack && audioRef.current) {
      setCurrentTime(0);
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch((err) => console.log("Playback failed:", err));
      }
    }
  }, [currentTrack]);

  if (!currentTrack) return null;

  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration);
  };

  const handleScrubChange = (e) => {
    const targetTime = parseFloat(e.target.value);
    audioRef.current.currentTime = targetTime;
    setCurrentTime(targetTime);
  };

  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = val;
    }
  };

  const VolumeIcon = volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-[#181818] border-t border-white/10 px-4 flex items-center justify-between font-sans z-50">
      
      {/* Hidden Audio Driver */}
      <audio
        ref={audioRef}
        src={currentTrack.src}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => dispatch(nextTrack())}
      />

      {/* LEFT: Track Info */}
      <div className="flex items-center gap-4 w-[30%] min-w-0">
        <div className="relative group">
          <img 
            src={currentTrack.image} 
            alt="" 
            className="h-14 w-14 rounded-md object-cover shadow-lg bg-[#282828] shrink-0 group-hover:brightness-110 transition-all" 
          />
          <div className="absolute inset-0 bg-black/20 rounded-md opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <button onClick={() => dispatch(togglePlayPause())} className="text-white">
              {isPlaying ? <Pause size={20} fill="white" /> : <Play size={20} fill="white" className="ml-1" />}
            </button>
          </div>
        </div>
        <div className="truncate min-w-0">
          <p className="text-sm font-semibold truncate text-white hover:underline cursor-pointer">{currentTrack.name}</p>
          <p className="text-xs text-gray-400 truncate hover:text-white cursor-pointer transition-colors">{currentTrack.artist}</p>
        </div>
      </div>

      {/* CENTER: Controls + Progress */}
      <div className="flex flex-col items-center gap-2 w-[40%] max-w-xl">
        {/* Playback Buttons */}
        <div className="flex items-center gap-5">
          <button 
            onClick={() => dispatch(prevTrack())} 
            className="text-gray-400 hover:text-white transition-colors cursor-pointer p-1"
            title="Previous"
          >
            <SkipBack size={20} />
          </button>
          
          <button
            onClick={() => dispatch(togglePlayPause())}
            className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg"
          >
            {isPlaying ? <Pause size={20} fill="black" /> : <Play size={20} fill="black" className="ml-0.5" />}
          </button>
          
          <button 
            onClick={() => dispatch(nextTrack())} 
            className="text-gray-400 hover:text-white transition-colors cursor-pointer p-1"
            title="Next"
          >
            <SkipForward size={20} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full flex items-center gap-2 text-xs text-gray-400 font-medium">
          <span className="w-10 text-right tabular-nums">{formatTime(currentTime)}</span>
          <div className="flex-1 relative group h-4 flex items-center">
            <div className="absolute w-full h-1 bg-white/20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white rounded-full group-hover:bg-[#1db954] transition-colors"
                style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
              />
            </div>
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={handleScrubChange}
              className="absolute w-full h-full opacity-0 cursor-pointer"
            />
            {/* Thumb indicator on hover */}
            <div 
              className="absolute h-3 w-3 bg-white rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
              style={{ left: `${duration ? (currentTime / duration) * 100 : 0}%`, transform: 'translateX(-50%)' }}
            />
          </div>
          <span className="w-10 tabular-nums">{formatTime(duration)}</span>
        </div>
      </div>

      {/* RIGHT: Volume */}
      <div className="w-[30%] flex justify-end items-center gap-2">
        <button 
          onClick={() => {
            const newVol = volume === 0 ? 0.8 : 0;
            setVolume(newVol);
            if (audioRef.current) audioRef.current.volume = newVol;
          }}
          className="text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          <VolumeIcon size={20} />
        </button>
        <div className="w-24 relative group h-4 flex items-center">
          <div className="absolute w-full h-1 bg-white/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full group-hover:bg-[#1db954] transition-colors"
              style={{ width: `${volume * 100}%` }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={handleVolumeChange}
            className="absolute w-full h-full opacity-0 cursor-pointer"
          />
          <div 
            className="absolute h-3 w-3 bg-white rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
            style={{ left: `${volume * 100}%`, transform: 'translateX(-50%)' }}
          />
        </div>
      </div>

    </div>
  );
}

export default PlayerBar;