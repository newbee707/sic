/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { Menu, ArrowRight, Instagram, Twitter, Youtube, ChevronRight } from 'lucide-react';
import GenreGrid from './components/GenreGrid';
import ContactForm from './components/ContactForm';
import { PLAYLIST } from './constants/songs';
import portraitImg from './assets/images/portrait_a.jpg';

// Rebuild trigger
export default function App() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  // Audio Unlocker: Tente de débloquer l'audio sur n'importe quelle interaction
  useEffect(() => {
    const unlockAudio = () => {
      if (audioRef.current) {
        audioRef.current.play().then(() => {
          audioRef.current?.pause();
          // Une fois débloqué, on retire tous les écouteurs
          removeListeners();
          console.log("Audio context unlocked by interaction");
        }).catch(() => {
          // On garde les écouteurs si ça échoue
        });
      }
    };

    const removeListeners = () => {
      window.removeEventListener('mousedown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      window.removeEventListener('wheel', unlockAudio);
    };

    window.addEventListener('mousedown', unlockAudio);
    window.addEventListener('touchstart', unlockAudio);
    window.addEventListener('keydown', unlockAudio);
    window.addEventListener('wheel', unlockAudio); // Le scroll peut aussi débloquer dans certains cas

    return () => removeListeners();
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const togglePlay = () => {
    // Si on est sur un extrait, on repasse sur le premier morceau principal
    const currentSong = PLAYLIST[currentSongIndex];
    if (currentSong.id.includes('excerpt')) {
      setCurrentSongIndex(0);
    }
    
    if (audioRef.current) {
      audioRef.current.play().catch(err => console.error("Playback error:", err));
    }
  };

  const playSongById = (id: string) => {
    const index = PLAYLIST.findIndex(s => s.id === id);
    if (index !== -1) {
      if (audioRef.current) {
        // On force la nouvelle source et on repart de zéro
        audioRef.current.pause();
        audioRef.current.src = PLAYLIST[index].url;
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(err => {
          // L'autoplay peut être bloqué par le navigateur si aucune interaction n'a eu lieu
          console.warn("Lecture bloquée ou erreur:", err);
        });
      }
      setCurrentSongIndex(index);
    }
  };

  const stopPlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  return (
    <div ref={containerRef} className="relative min-h-screen selection:bg-[#00f0ff] selection:text-black neo-grid">
      <div className="grain" />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-4 md:p-10 flex justify-between items-center bg-black/20 backdrop-blur-md md:bg-transparent md:backdrop-blur-none">
        <a 
          href="https://open.spotify.com/intl-fr/artist/3xU0LzF6mBloD28r359Yfk?si=NuQG0rSiRPqy5aSetaknRw"
          target="_blank"
          rel="noopener noreferrer"
          className="group"
        >
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3"
          >
            <div className="w-6 h-6 bg-gradient-cyber flex items-center justify-center rounded-sm group-hover:scale-110 transition-transform">
              <span className="text-black font-black text-[10px]">BM</span>
            </div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] font-bold group-hover:text-[#00f0ff] transition-colors">ByMax</span>
          </motion.div>
        </a>
        
        <button 
          onClick={scrollToContact}
          className="w-10 h-10 glass flex items-center justify-center rounded-full hover:scale-110 transition-transform"
        >
          <Menu size={18} />
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-12 px-6 md:px-20 overflow-hidden">
        <div className="absolute top-1/4 right-0 w-1/2 h-1/2 bg-[#00f0ff]/5 blur-[80px] rounded-full" />
        
        <div className="relative z-10 flex flex-col lg:grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center justify-center lg:justify-start gap-3 mb-6">
                <div className="h-px w-8 bg-[#00f0ff]" />
                <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-[#00f0ff] glow-text">Auteur • Compositeur</span>
              </div>
              <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[12rem] font-display font-black leading-[0.9] tracking-tighter uppercase mb-4">
                ByMax
              </h1>
              
              <div className="flex justify-center lg:justify-start gap-6 mb-8">
                <a href="https://open.spotify.com/intl-fr/artist/3xU0LzF6mBloD28r359Yfk?si=NuQG0rSiRPqy5aSetaknRw" target="_blank" rel="noopener noreferrer" className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#00f0ff] hover:text-white transition-colors font-bold">Spotify</a>
                <a href="https://www.youtube.com/@bymaxmusique" target="_blank" rel="noopener noreferrer" className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#00f0ff] hover:text-white transition-colors font-bold">YouTube</a>
              </div>

              <p className="text-lg md:text-xl text-muted max-w-lg mx-auto lg:mx-0 font-sans leading-snug mb-10">
                Toutes les couleurs du son. la musique sans limite. composer sans frontière.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a 
                  href="https://open.spotify.com/intl-fr/artist/3xU0LzF6mBloD28r359Yfk?si=NuQG0rSiRPqy5aSetaknRw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-cyber text-black font-mono text-[10px] uppercase tracking-[0.2em] font-bold rounded-full glow-cyan text-center"
                >
                  Écouter
                </a>
                <button 
                  onClick={scrollToContact}
                  className="w-full sm:w-auto px-8 py-4 border border-white/10 font-mono text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-white/5 transition-colors"
                >
                  Contact
                </button>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 w-full max-w-md lg:max-w-none mx-auto">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="relative aspect-[4/5] overflow-hidden rounded-[32px] cyber-border"
            >
              {/* Photo Portrait ByMax */}
              <img 
                src={portraitImg} 
                alt="ByMax Portrait" 
                className="w-full h-full object-cover brightness-105 contrast-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Genres Section */}
      <GenreGrid onPlaySong={playSongById} onStopPlayback={stopPlayback} />

      {/* Featured Project - Simplified */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div 
            onMouseEnter={() => playSongById('lumiere-doree-excerpt')}
            onMouseLeave={stopPlayback}
            className="relative rounded-[32px] overflow-hidden cyber-border group aspect-square sm:aspect-video md:aspect-[21/9] cursor-pointer"
          >
            {/* REMPLACE L'URL CI-DESSOUS PAR TON LIEN DE POCHETTE PERSO */}
            <img 
              src="https://www.hebergement-photo.fr/uploads/20260225/8ba3be91a674caee84589153cf5025dfdadd469c.jpg" 
              alt="Lumière dorée" 
              className="absolute inset-0 w-full h-full object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute inset-0 p-6 md:p-12 flex flex-col justify-end">
              <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-[#00f0ff] mb-3">Dernière Sortie • Single</span>
              <h2 className="text-3xl md:text-6xl font-display font-black uppercase tracking-tighter mb-2 md:mb-4">
                Lumière dorée
              </h2>
              <p className="text-muted text-sm md:text-base max-w-md mb-4 md:mb-6">Balade amoureuse</p>
              <div className="flex flex-wrap gap-3 mb-8">
                {['Guitare', 'Chant', 'Cœur vibrant'].map(tag => (
                  <span key={tag} className="text-[8px] font-mono uppercase border border-white/10 px-3 py-1 rounded-full text-muted">
                    {tag}
                  </span>
                ))}
              </div>
              
              {/* === EMPLACEMENT DU LIEN SPOTIFY === */}
              <a 
                href="https://open.spotify.com/intl-fr/artist/3xU0LzF6mBloD28r359Yfk?si=NuQG0rSiRPqy5aSetaknRw" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-fit px-8 py-3 bg-white text-black font-mono text-[10px] uppercase tracking-widest font-bold rounded-full hover:bg-[#00f0ff] transition-colors"
              >
                Écouter le morceau
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <ContactForm />

      {/* Footer - Simplified */}
      <footer id="footer" className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 text-center md:text-left">
          <div>
            <h3 className="text-3xl font-display font-black uppercase tracking-tighter mb-4">
              ByMax
            </h3>
            <p className="text-[10px] font-mono text-muted mt-2 uppercase tracking-widest">Région Centre</p>
          </div>
          
          <div className="flex gap-8">
            <a href="https://open.spotify.com/intl-fr/artist/3xU0LzF6mBloD28r359Yfk?si=NuQG0rSiRPqy5aSetaknRw" target="_blank" rel="noopener noreferrer" className="text-xs font-mono uppercase tracking-widest hover:text-[#00f0ff]">Spotify</a>
            <a href="https://www.youtube.com/@bymaxmusique" target="_blank" rel="noopener noreferrer" className="text-xs font-mono uppercase tracking-widest hover:text-[#00f0ff]">YouTube</a>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-12 flex justify-center text-[9px] font-mono uppercase tracking-widest text-muted">
          © 2026 ByMax. All rights reserved.
        </div>
      </footer>

      {/* Hidden Audio Engine */}
      <audio ref={audioRef} preload="auto" style={{ display: 'none' }} />
    </div>
  );
}
