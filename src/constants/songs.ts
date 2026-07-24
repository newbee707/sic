export interface Song {
  id: string;
  title: string;
  artist: string;
  url: string; // L'URL de ton fichier .mp3
  duration: string;
}

export const PLAYLIST: Song[] = [
  {
    id: '1',
    title: 'Seconde peau',
    artist: 'ByMax',
    // Lien Dropbox converti en lien direct pour le streaming
    url: 'https://dl.dropboxusercontent.com/scl/fi/04vln7vx19snp7phmkx25/Secondepeau.mp3?rlkey=cnszomcv9oc347h68iqw3mj08&st=01530d1y&raw=1', 
    duration: '03:07',
  },
  {
    id: '2',
    title: 'Seven',
    artist: 'ByMax',
    // Lien Dropbox converti en lien direct pour le streaming
    url: 'https://dl.dropboxusercontent.com/scl/fi/uygzuidwo3arjgk6cfrq7/SEVEN.mp3?rlkey=u0iswlcibb1jinri4m47wp8ah&st=3aiccor0&raw=1',
    duration: '04:35'
  },
  {
    id: 'pop-excerpt',
    title: 'Peau sous néon (Extrait)',
    artist: 'ByMax',
    url: 'https://dl.dropboxusercontent.com/scl/fi/ga5h5917dyn8ws2b2c4r0/Peausousneon_extrait.mp3?rlkey=lw7r15v87n52m0c4tvzlq5ugx&st=kwijafo4&raw=1',
    duration: '00:30'
  },
  {
    id: 'electro-excerpt',
    title: 'Contrôle (Extrait)',
    artist: 'ByMax',
    url: 'https://dl.dropboxusercontent.com/scl/fi/g8qje5q1c1f41uj1cqncv/controle_extrait.mp3?rlkey=05762fy7suzd8y1pzsap010x8&st=ek4mgz7e&raw=1',
    duration: '00:30'
  },
  {
    id: 'rock-excerpt',
    title: 'Fourth (Extrait)',
    artist: 'ByMax',
    url: 'https://dl.dropboxusercontent.com/scl/fi/xpvjzvvh2sz2is1l9cbp0/FOURTH_extrait.mp3?rlkey=inqida1u7d2dgyqoc0gxw16il&st=6iqelfdq&raw=1',
    duration: '00:30'
  },
  {
    id: 'lumiere-doree-excerpt',
    title: 'Lumière dorée (Extrait)',
    artist: 'ByMax',
    url: 'https://dl.dropboxusercontent.com/scl/fi/2hl2c5et0c2s6d2mbnzss/Lumi-re-Dor-e_extrait.mp3?rlkey=8kf3diuayqtb53q0hoymtbnwq&st=nnhxl13i&raw=1',
    duration: '00:30'
  },
];
