import React from 'react';

const DEFAULT_CIRCLES = 7;

export function Ripple({
  mainCircleSize = 180,
  mainCircleOpacity = 0.22,
  numCircles = DEFAULT_CIRCLES,
}) {
  return (
    <div className="relative flex items-center justify-center pointer-events-none w-full h-full">
      {Array.from({ length: numCircles }, (_, i) => {
        const size = mainCircleSize + i * 80;
        const opacity = mainCircleOpacity - i * 0.025;
        return (
          <div
            key={i}
            className="absolute rounded-full border border-cyan-400/30 animate-ripple"
            style={{
              width: size,
              height: size,
              opacity: Math.max(opacity, 0),
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${4 + i * 0.4}s`,
            }}
          />
        );
      })}
    </div>
  );
}
