import React, { useEffect } from 'react';
import Sidebar from './components/Sidebar';
import LivePlayer from './components/LivePlayer';
import PodcastFeed from './components/PodcastFeed';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    const faviconLink = document.querySelector("link[rel='icon']");
    if (!faviconLink) return;

    const img = new Image();
    img.src = '/favicon.ico';
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width || 32;
      canvas.height = img.height || 32;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;

      // Invert color channels (R, G, B)
      for (let i = 0; i < data.length; i += 4) {
        data[i] = 255 - data[i];       // Red
        data[i + 1] = 255 - data[i + 1]; // Green
        data[i + 2] = 255 - data[i + 2]; // Blue
      }

      ctx.putImageData(imgData, 0, 0);
      faviconLink.href = canvas.toDataURL('image/png');
    };
  }, []);

  return (
    <div className="bg-background text-on-surface font-mono overflow-x-hidden min-h-screen flex flex-col justify-between">
      <main className="grid md:grid-cols-[1fr_2fr_1fr] flex-grow md:h-[calc(100vh-72px)] w-full overflow-y-auto md:overflow-hidden">
        <Sidebar />
        <LivePlayer />
        <PodcastFeed />
      </main>
      <Footer />
    </div>
  );
}

export default App;
