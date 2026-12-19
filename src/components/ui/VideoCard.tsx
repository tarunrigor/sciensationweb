import { useState } from 'react';
import { Play } from 'lucide-react';

/* YouTube card that loads the player only when clicked. Mono caption under the frame (overlaid captions clashed with subtitles burned into the videos). */
export const VideoCard = ({ id, caption, thumb = 'sddefault' }: { id: string; caption: string; thumb?: 'sddefault' | 'maxresdefault' }) => {
  const [play, setPlay] = useState(false);
  return (
    <figure>
    <div className="relative aspect-video rounded-xl overflow-hidden bg-[#001233] shadow-lg shadow-black/10 ring-1 ring-black/5">
      {play ? (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={caption}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button onClick={() => setPlay(true)} className="group absolute inset-0 w-full h-full cursor-pointer" aria-label={`Play: ${caption}`}>
          <img src={`https://i.ytimg.com/vi/${id}/${thumb}.jpg`} alt={caption} className="w-full h-full object-cover" loading="lazy" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center group-hover:bg-white transition-colors">
              <Play className="w-4 h-4 text-[#0A0A0A] ml-0.5" fill="currentColor" />
            </span>
          </span>
        </button>
      )}
    </div>
    <figcaption className="mt-3 sm:mt-4 font-mono text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.18em] opacity-55 leading-relaxed">{caption}</figcaption>
    </figure>
  );
};
