import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-zinc-200 py-5 text-center select-none relative z-50 font-mono">
      <div className="absolute left-0 top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent"></div>
      <p className="text-sm md:text-base tracking-[0.25em] uppercase text-zinc-800 font-black">
        CERO PRO
      </p>
      <p className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-zinc-600 font-light mt-1.5">
        TODOS LOS DERECHOS RESERVADOS &copy; {new Date().getFullYear()}
      </p>
    </footer>
  );
}
