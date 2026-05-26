import React from 'react';

export function ShimmerButton({
  shimmerColor = "#ffffff",
  shimmerSize = "0.05em",
  shimmerDuration = "3s",
  borderRadius = "100px",
  background = "rgba(0, 0, 0, 1)",
  className = "",
  children,
  ...props
}) {
  return (
    <button
      style={{
        "--shimmer-color": shimmerColor,
        "--shimmer-size": shimmerSize,
        "--shimmer-duration": shimmerDuration,
        "--border-radius": borderRadius,
        "--background": background,
      }}
      className={`group relative z-0 flex cursor-pointer items-center justify-center overflow-hidden border border-white/10 px-8 py-4 text-white [background:var(--background)] [border-radius:var(--border-radius)] transition-transform duration-300 active:scale-95 shadow-2xl ${className}`}
      {...props}
    >
      {/* Spark container */}
      <div className="absolute inset-0 -z-30 overflow-visible [border-radius:var(--border-radius)]">
        {/* Spark */}
        <div className="absolute inset-[-100%] animate-shimmer [background:conic-gradient(from_0deg_at_50%_50%,var(--shimmer-color)_0deg,transparent_120deg,transparent_360deg)] [border-radius:inherit]" />
      </div>

      {/* Backdrop */}
      <div className="absolute inset-[1px] -z-20 [background:var(--background)] [border-radius:calc(var(--border-radius)-1px)] transition-colors duration-300 group-hover:bg-black/90" />

      <div className="relative z-10 flex items-center justify-center">
        {children}
      </div>
    </button>
  );
}
