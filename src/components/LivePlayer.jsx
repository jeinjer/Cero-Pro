import React, { useState, useEffect, useRef } from 'react';
import { ShimmerButton } from './ShimmerButton';
import { Ripple } from './Ripple';

export default function LivePlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [artTime, setArtTime] = useState('00:00:00');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString('es-AR', {
        timeZone: 'America/Argentina/Buenos_Aires',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      setArtTime(timeString);
    };
    updateClock();
    const clockInterval = setInterval(updateClock, 1000);
    return () => clearInterval(clockInterval);
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((e) => console.log('Stream failed to load: ', e));
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
      if (isMuted && newVolume > 0) {
        setIsMuted(false);
        audioRef.current.muted = false;
      }
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    const next = !isMuted;
    setIsMuted(next);
    audioRef.current.muted = next;
  };

  const displayVolume = isMuted ? 0 : volume;
  const fillPercent = displayVolume * 100;
  const sliderBg = `linear-gradient(to right, #0EA5E9 0%, #0EA5E9 ${fillPercent}%, #3f3f46 ${fillPercent}%, #3f3f46 100%)`;

  const MuteIcon = () => {
    if (isMuted || volume === 0) {
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
        </svg>
      );
    }
    if (volume < 0.5) {
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z" />
        </svg>
      );
    }
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
      </svg>
    );
  };

  return (
    <section className="w-full h-full bg-zinc-950 flex flex-col relative overflow-hidden min-h-[55vh] md:min-h-0">

      {/* Ripple background — shifted up to align center with play button */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none translate-y-[-15%] md:translate-y-[-6%]">
        <Ripple numCircles={8} mainCircleSize={160} mainCircleOpacity={0.18} />
      </div>

      {/* Subtle dark vignette overlay */}
      <div className="absolute inset-0 bg-radial-[ellipse_at_center] from-transparent via-transparent to-black/60 pointer-events-none z-0" />

      {/* Header Status */}
      <div className="p-8 flex justify-between items-start z-10 font-mono relative">
        <div className="flex items-center gap-2.5">
          <span className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_10px_#22d3ee]"></span>
          <h2 className="text-zinc-200 text-xs md:text-sm tracking-[0.25em] uppercase font-extrabold">
            En vivo
          </h2>
        </div>
        <div className="text-right">
          <p className="text-zinc-500 text-xs md:text-sm tracking-[0.15em] uppercase font-bold">
            Villa Carlos Paz
          </p>
          <p className="text-zinc-300 text-xs md:text-sm tracking-widest mt-1.5 font-bold">
            {artTime}
          </p>
        </div>
      </div>

      {/* Central Hero Control Area */}
      <div className="flex-grow flex flex-col items-center justify-center relative z-10 pb-16">
        <div className="flex flex-col items-center space-y-10 w-full px-6">

          {/* Circular Shimmer Play/Pause Button */}
          <ShimmerButton
            className="w-44 h-44 md:w-56 md:h-56 shadow-2xl p-[1.5px] flex items-center justify-center cursor-pointer"
            shimmerColor="#0EA5E9"
            background="#000000"
            borderRadius="9999px"
            onClick={togglePlay}
          >
            {isPlaying ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-16 h-16 text-cyan-400" viewBox="0 0 16 16">
                <path d="M5.5 3.5A1.5 1.5 0 0 1 7 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5zm5 0A1.5 1.5 0 0 1 12 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-16 h-16 text-cyan-400 ml-2" viewBox="0 0 16 16">
                <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z" />
              </svg>
            )}
          </ShimmerButton>

          {/* Volume slider + mute */}
          <div className="flex items-center gap-4 bg-black/60 border border-zinc-800/80 p-3 px-6 rounded-full w-72 md:w-80 shadow-lg">
            <input
              type="range"
              className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
              style={{ background: sliderBg }}
              max="1"
              min="0"
              step="0.01"
              value={displayVolume}
              onChange={handleVolumeChange}
            />
            <button
              onClick={toggleMute}
              title={isMuted ? 'Activar sonido' : 'Silenciar'}
              className="text-zinc-400 hover:text-cyan-400 transition-colors duration-200 flex-shrink-0 cursor-pointer"
            >
              <MuteIcon />
            </button>
          </div>

          {/* Station Label */}
          <p className="text-cyan-400 text-xl md:text-2xl font-black tracking-[0.25em] uppercase font-sans mt-2">
            Radio FM 97.1
          </p>
        </div>
      </div>

      <audio
        ref={audioRef}
        preload="none"
        src="https://radio01.ferozo.com/proxy/ra01001235?mp=/stream"
      ></audio>
    </section>
  );
}
