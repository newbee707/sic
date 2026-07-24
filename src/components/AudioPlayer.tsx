import { motion } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { PLAYLIST } from '../constants/songs';

interface AudioPlayerProps {
  isHighlighted?: boolean;
  currentSongIndex: number;
  setCurrentSongIndex: (index: number | ((prev: number) => number)) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

export default function AudioPlayer({ 
  isHighlighted = false,
  currentSongIndex,
  setCurrentSongIndex,
  isPlaying,
  setIsPlaying
}: AudioPlayerProps) {
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentSong = PLAYLIST[currentSongIndex];

  useEffect(() => {
    setError(null);
    if (audioRef.current) {
      // Force reload when source changes
      audioRef.current.load();
      if (isPlaying) {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.error("Playback error:", err);
            // Only set error if it's not an AbortError (which happens when switching songs quickly)
            if (err.name !== 'AbortError') {
              setIsPlaying(false);
              setError("Fichier inaccessible");
            }
          });
        }
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSongIndex]);

  const onTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const onLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const onError = () => {
    setError("Fichier inaccessible");
    setIsPlaying(false);
  };

  const nextSong = () => {
    setCurrentSongIndex((prev) => (prev + 1) % PLAYLIST.length);
    setIsPlaying(true);
  };

  const prevSong = () => {
    setCurrentSongIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
    setIsPlaying(true);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div 
      id="audio-player"
      initial={{ y: 100, opacity: 0 }}
      animate={{ 
        y: isHighlighted ? -(typeof window !== 'undefined' ? window.innerHeight - 150 : 500) : 0, 
        opacity: 1,
        scale: isHighlighted ? 1.1 : 1,
      }}
      transition={{ 
        type: "spring", 
        stiffness: 200, 
        damping: 25 
      }}
      className="fixed bottom-4 right-4 left-4 md:left-auto md:bottom-8 md:right-8 z-40 w-auto md:w-full md:max-w-sm"
    >
      <audio 
        ref={audioRef}
        src={currentSong.url}
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
        onEnded={nextSong}
        onError={onError}
      />
      
      <div className={`glass rounded-2xl p-4 md:p-6 flex flex-col gap-3 shadow-2xl cyber-border transition-all duration-500 ${isHighlighted ? 'shadow-[0_0_60px_rgba(0,240,255,0.8)] border-[#00f0ff] bg-black/40 scale-105' : ''}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <button onClick={prevSong} className="text-muted hover:text-[#00f0ff] transition-colors">
                <SkipBack size={14} />
              </button>
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#00f0ff] text-black flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_15px_rgba(0,240,255,0.4)]"
              >
                {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" className="ml-0.5" />}
              </button>
              <button onClick={nextSong} className="text-muted hover:text-[#00f0ff] transition-colors">
                <SkipForward size={14} />
              </button>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className={`text-[7px] md:text-[8px] font-mono uppercase tracking-widest text-[#00f0ff] ${isHighlighted ? 'animate-bounce font-black' : 'animate-pulse-cyan'}`}>
                  {error ? <span className="text-red-500">{error}</span> : "Audio Output"}
                </h4>
                {isHighlighted && (
                  <motion.span 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-[7px] font-mono bg-[#00f0ff] text-black px-1 rounded-sm font-bold animate-pulse"
                  >
                    ICI
                  </motion.span>
                )}
              </div>
              <p className={`text-[10px] md:text-xs font-bold tracking-tight uppercase truncate max-w-[120px] transition-all ${isHighlighted ? 'text-[#00f0ff] scale-110 origin-left' : ''}`}>
                {currentSong.title} — {currentSong.artist}
              </p>
            </div>
          </div>
          <Volume2 size={12} className={`${isHighlighted ? 'text-[#00f0ff]' : 'text-muted'}`} />
        </div>

        <div className="space-y-1.5">
          <div className="h-0.5 bg-white/5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#00f0ff] transition-all duration-300"
              style={{ width: `${(currentTime / duration) * 100 || 0}%` }}
            />
          </div>
          <div className="flex justify-between text-[7px] font-mono text-muted uppercase">
            <span>{formatTime(currentTime)}</span>
            <span>{currentSong.duration}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
