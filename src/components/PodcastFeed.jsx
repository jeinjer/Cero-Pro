import React, { useState, useEffect } from 'react';

const PROXY_URL = '/api/youtube-rss';

function parseYouTubeRSS(xmlString) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlString, 'application/xml');
  const entries = Array.from(doc.querySelectorAll('entry'));
  return entries.map((entry) => {
    const videoId = entry.querySelector('videoId')?.textContent || '';
    const title = entry.querySelector('title')?.textContent || '';
    const published = entry.querySelector('published')?.textContent || '';
    return { videoId, title, published };
  }).filter((v) => v.videoId);
}

function YouTubeIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

// Individual video card: shows thumbnail → on click, loads embedded player
function VideoCard({ video }) {
  const [playing, setPlaying] = useState(false);
  const watchUrl = `https://www.youtube.com/watch?v=${video.videoId}`;
  const embedUrl = `https://www.youtube.com/embed/${video.videoId}?autoplay=1&rel=0&modestbranding=1`;
  const thumbUrl = `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`;

  return (
    <div className="mx-4 my-4 rounded-xl overflow-hidden border-2 border-black/15 shadow-lg group bg-white">

      {/* Video / Thumbnail */}
      <div className="aspect-video bg-black relative">
        {playing ? (
          <iframe
            src={embedUrl}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        ) : (
          <button
            onClick={() => setPlaying(true)}
            className="w-full h-full relative block cursor-pointer"
            aria-label={`Reproducir: ${video.title}`}
          >
            <img
              src={thumbUrl}
              alt={video.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {/* Play button overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors duration-200">
              <div className="w-16 h-16 bg-[#FF0000] rounded-full flex items-center justify-center shadow-xl transform group-hover:scale-110 transition-transform duration-200">
                <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7 ml-1">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </button>
        )}
      </div>

      {/* Card footer */}
      <div className="bg-white px-4 py-3 flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-black text-black leading-snug tracking-tight font-sans line-clamp-2 uppercase">
            {video.title}
          </h4>
          {video.published && (
            <p className="text-xs text-black/60 font-mono mt-1.5">
              {new Date(video.published).toLocaleDateString('es-AR', {
                day: '2-digit', month: 'short', year: 'numeric',
              })}
            </p>
          )}
        </div>
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Ver en YouTube"
          className="flex-shrink-0 flex items-center gap-1.5 bg-black text-white text-[10px] font-black uppercase tracking-wide px-2.5 py-1.5 rounded-full hover:bg-white hover:text-black transition-all duration-200 border border-black"
        >
          <YouTubeIcon className="w-3.5 h-3.5" />
          Ver
        </a>
      </div>
    </div>
  );
}

export default function PodcastFeed() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchVideos() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(PROXY_URL);
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        const xmlString = await res.text();
        if (!xmlString) throw new Error('Empty response');
        const parsed = parseYouTubeRSS(xmlString);
        if (parsed.length === 0) throw new Error('No videos found in feed');
        setVideos(parsed);
      } catch (err) {
        setError('No se pudieron cargar los videos.');
        console.error('YouTube RSS fetch error:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchVideos();
  }, []);

  return (
    <section className="h-[80vh] md:h-full bg-[#0EA5E9] flex flex-col border-l border-black/10 overflow-hidden">

      {/* Header */}
      <div className="px-5 py-4 border-b-2 border-black/15 flex-shrink-0 flex items-center justify-between">
        <h2 className="text-lg font-black uppercase tracking-tight text-black font-sans">
          VIDEOS
        </h2>
        <a
          href="https://www.youtube.com/@cero_pro/streams"
          target="_blank"
          rel="noopener noreferrer"
          title="Ver canal en YouTube"
          className="flex items-center gap-1.5 bg-black text-white text-[10px] font-black tracking-wider uppercase font-mono px-3 py-1.5 rounded-full hover:bg-white hover:text-black transition-all duration-200"
        >
          <YouTubeIcon className="w-3 h-3" />
          @CERO_PRO
        </a>
      </div>

      {/* Videos List (Scrollable) */}
      <div className="flex-grow overflow-y-auto py-2">

        {loading && (
          <div className="flex flex-col items-center justify-center h-full gap-4 p-8">
            <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin" />
            <p className="text-black/60 text-xs font-mono tracking-widest uppercase">Cargando...</p>
          </div>
        )}

        {error && !loading && (
          <div className="flex flex-col items-center justify-center h-full gap-4 p-6 text-center">
            <span className="text-3xl">⚠️</span>
            <p className="text-black font-mono text-xs tracking-wide">{error}</p>
            <a
              href="https://www.youtube.com/@cero_pro/streams"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-black text-white text-xs font-black tracking-widest uppercase px-4 py-2 rounded-full hover:bg-white hover:text-black transition-all duration-200"
            >
              <YouTubeIcon className="w-4 h-4" />
              Ver en YouTube
            </a>
          </div>
        )}

        {!loading && !error && videos.map((video) => (
          <VideoCard key={video.videoId} video={video} />
        ))}
      </div>
    </section>
  );
}
