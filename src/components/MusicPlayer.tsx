import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music2, Share2, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Digital Abyss',
    artist: 'AI Oracle',
    duration: '03:45',
    coverUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=300&h=300&auto=format&fit=crop',
  },
  {
    id: '2',
    title: 'Neon Velocity',
    artist: 'Synth Mind',
    duration: '04:12',
    coverUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=300&h=300&auto=format&fit=crop',
  },
  {
    id: '3',
    title: 'Cybernetic Dreams',
    artist: 'Data Ghost',
    duration: '02:58',
    coverUrl: 'https://images.unsplash.com/photo-1633355120569-484197c9b31d?q=80&w=300&h=300&auto=format&fit=crop',
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];
  
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = window.setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            handleNext();
            return 0;
          }
          return prev + 0.5;
        });
      }, 100);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentTrackIndex]);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  return (
    <div className="flex flex-col gap-6 p-6 bg-black/40 backdrop-blur-xl border border-fuchsia-500/20 rounded-3xl shadow-[0_0_50px_rgba(255,0,255,0.05)] w-80">
      <div className="relative aspect-square rounded-2xl overflow-hidden group">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentTrack.id}
            src={currentTrack.coverUrl}
            alt={currentTrack.title}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
          <div className="flex flex-col">
            <span className="text-white font-bold text-xl tracking-tight leading-none mb-1">{currentTrack.title}</span>
            <span className="text-fuchsia-400/80 text-xs font-mono tracking-widest uppercase">{currentTrack.artist}</span>
          </div>
          <button 
            onClick={() => setIsLiked(!isLiked)}
            className={`p-2 rounded-full transition-all ${isLiked ? 'text-rose-500 drop-shadow-[0_0_10px_rgba(244,63,94,0.5)]' : 'text-white/50 hover:text-white'}`}
          >
            <Heart size={20} fill={isLiked ? "currentColor" : "none"} />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="space-y-1">
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-fuchsia-500 to-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.5)]"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1, ease: 'linear' }}
            />
          </div>
          <div className="flex justify-between text-[10px] font-mono text-white/30 uppercase tracking-widest">
            <span>00:{Math.floor(progress * 2).toString().padStart(2, '0')}</span>
            <span>{currentTrack.duration}</span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-6">
          <button 
            onClick={handlePrev}
            className="text-white/40 hover:text-white transition-colors"
          >
            <SkipBack size={24} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-black hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)]"
          >
            {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} className="translate-x-0.5" fill="currentColor" />}
          </button>

          <button 
            onClick={handleNext}
            className="text-white/40 hover:text-white transition-colors"
          >
            <SkipForward size={24} />
          </button>
        </div>

        <div className="flex items-center justify-between text-white/20 pt-2 border-t border-white/5">
          <div className="flex gap-4">
            <Music2 size={16} className="hover:text-white/50 cursor-pointer" />
            <Share2 size={16} className="hover:text-white/50 cursor-pointer" />
          </div>
          <div className="flex items-center gap-2">
            <Volume2 size={16} />
            <div className="w-12 h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="w-2/3 h-full bg-white/30" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
