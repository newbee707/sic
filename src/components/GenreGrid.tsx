import { motion } from 'motion/react';
import { Play } from 'lucide-react';

const genres = [
  { 
    id: 'pop-excerpt',
    name: 'Pop', 
    desc: 'Comme une envie de s\'exprimer.', 
    img: 'https://picsum.photos/seed/pop-vibrant/600/600',
    link: 'https://open.spotify.com/intl-fr/artist/3xU0LzF6mBloD28r359Yfk?si=NuQG0rSiRPqy5aSetaknRw'
  },
  { 
    id: 'electro-excerpt',
    name: 'Électro', 
    desc: 'Tout dépend de l\'état d\'esprit du moment.', 
    img: 'https://dl.dropboxusercontent.com/scl/fi/eeagc22e69l3jw332356j/ittit.JPG?rlkey=3zp0er083esvrerc6k4tygcau&st=zsyyht23&raw=1',
    link: 'https://open.spotify.com/intl-fr/artist/3xU0LzF6mBloD28r359Yfk?si=NuQG0rSiRPqy5aSetaknRw'
  },
  { 
    id: 'rock-excerpt',
    name: 'Rock', 
    desc: 'Ça peut être du blues, du hard ou de l\'électro.', 
    img: 'https://dl.dropboxusercontent.com/scl/fi/1l31tzh1s9j5z3ub8th0z/g1.JPG?rlkey=h36j006093zhqtzlw3ot9di2e&st=6m1dk9fk&raw=1',
    link: 'https://open.spotify.com/intl-fr/artist/3xU0LzF6mBloD28r359Yfk?si=NuQG0rSiRPqy5aSetaknRw'
  },
];

interface GenreGridProps {
  onPlaySong?: (id: string) => void;
  onStopPlayback?: () => void;
}

export default function GenreGrid({ onPlaySong, onStopPlayback }: GenreGridProps) {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-1.5 h-1.5 bg-gradient-cyber rounded-full animate-pulse" />
          <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-gradient-cyber font-bold">Univers</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-display font-black tracking-tighter uppercase flex items-center justify-center gap-4">
          Le <span className="text-[#00f0ff] glow-text" translate="no">Son</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {genres.map((genre, idx) => (
          <a 
            key={genre.name}
            href={genre.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
            onMouseEnter={() => genre.id && onPlaySong?.(genre.id)}
            onMouseLeave={() => genre.id && onStopPlayback?.()}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative aspect-square overflow-hidden rounded-2xl cyber-border cursor-pointer"
            >
            <img 
              src={genre.img} 
              alt={genre.name} 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            
            {/* Effet "Peinture Rose" pour la rubrique Pop */}
            {genre.name === 'Pop' && (
              <div className="absolute inset-0 bg-pink-500/30 mix-blend-color pointer-events-none group-hover:bg-pink-500/40 transition-colors duration-700" />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            
            <div className="absolute bottom-0 left-0 p-6 w-full flex justify-between items-end">
              <div>
                <span className="text-[8px] font-mono text-[#00f0ff] mb-1 block">0{idx + 1}</span>
                <h3 className="text-xl font-display font-bold uppercase tracking-tight">{genre.name}</h3>
                <p className="text-[9px] font-mono text-muted mt-2">
                  {genre.desc}
                </p>
              </div>
              
              {genre.link && (
                <div className="flex flex-col items-center gap-2">
                  <span className="text-[7px] font-mono uppercase tracking-widest text-[#00f0ff] opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    Écouter le morceau
                  </span>
                  <motion.a
                    href={genre.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ scale: 1.1 }}
                    className="opacity-0 group-hover:opacity-100 transition-all duration-300 w-10 h-10 rounded-full bg-[#00f0ff] text-black flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.4)]"
                  >
                    <Play size={16} fill="currentColor" className="ml-0.5" />
                  </motion.a>
                </div>
              )}
            </div>
          </motion.div>
          </a>
        ))}
      </div>
    </section>
  );
}
