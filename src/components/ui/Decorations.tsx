"use client";

import React from "react";

export function SparkleIcon({
  className = "w-6 h-6",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z"
        fill={color}
      />
    </svg>
  );
}

export function StarburstIcon({
  className = "w-10 h-10",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 2L28.2 13.6L38.9 7.5L34.7 19.1L46 24L34.7 28.9L38.9 40.5L28.2 34.4L24 46L19.8 34.4L9.1 40.5L13.3 28.9L2 24L13.3 19.1L9.1 7.5L19.8 13.6L24 2Z"
        fill={color}
      />
    </svg>
  );
}

export function PixelAsterisk({
  className = "w-8 h-8",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <rect x="7" y="1" width="2" height="14" fill={color} />
      <rect x="1" y="7" width="14" height="2" fill={color} />
      <rect x="3" y="3" width="2" height="2" fill={color} />
      <rect x="11" y="3" width="2" height="2" fill={color} />
      <rect x="3" y="11" width="2" height="2" fill={color} />
      <rect x="11" y="11" width="2" height="2" fill={color} />
    </svg>
  );
}

/**
 * Cute 12x12 pixel-art Tamagotchi-style buddy (zero AI images, pure SVG pixels)
 */
export function PixelBuddy({ className = "w-11 h-11" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 14 14"
      fill="none"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Ears */}
      <rect x="2" y="1" width="2" height="2" className="fill-vinho dark:fill-rosa" />
      <rect x="10" y="1" width="2" height="2" className="fill-vinho dark:fill-rosa" />
      {/* Head outline */}
      <rect x="3" y="3" width="8" height="1" className="fill-vinho dark:fill-rosa" />
      <rect x="2" y="4" width="1" height="6" className="fill-vinho dark:fill-rosa" />
      <rect x="11" y="4" width="1" height="6" className="fill-vinho dark:fill-rosa" />
      <rect x="3" y="10" width="8" height="1" className="fill-vinho dark:fill-rosa" />
      {/* Body fill */}
      <rect x="3" y="4" width="8" height="6" className="fill-rosa dark:fill-vinho" />
      {/* Eyes */}
      <rect x="4" y="6" width="1" height="2" className="fill-vinho dark:fill-lima" />
      <rect x="9" y="6" width="1" height="2" className="fill-vinho dark:fill-lima" />
      {/* Cheeks */}
      <rect x="3" y="8" width="1" height="1" fill="#FF6B9D" />
      <rect x="10" y="8" width="1" height="1" fill="#FF6B9D" />
      {/* Smile */}
      <rect x="6" y="8" width="2" height="1" className="fill-vinho dark:fill-rosa" />
      {/* Little feet */}
      <rect x="4" y="11" width="2" height="1" className="fill-vinho dark:fill-rosa" />
      <rect x="8" y="11" width="2" height="1" className="fill-vinho dark:fill-rosa" />
    </svg>
  );
}

/**
 * Stepped pixel divider inspired by Reference 3 (Tamagotchi)
 */
export function PixelDivider({
  topColor = "fill-page",
  bottomColor = "fill-vinho",
  accentColor = "fill-rosa",
}: {
  topColor?: string;
  bottomColor?: string;
  accentColor?: string;
}) {
  return (
    <div className="w-full overflow-hidden leading-none select-none" aria-hidden="true">
      <svg
        viewBox="0 0 1200 48"
        preserveAspectRatio="none"
        className="w-full h-8 sm:h-11 block"
        shapeRendering="crispEdges"
      >
        <rect width="1200" height="48" className={topColor} />
        {/* Stepped blocks */}
        <path
          d="M0 32 H60 V16 H120 V32 H180 V24 H240 V40 H300 V16 H360 V32 H420 V8 H480 V32 H540 V24 H600 V40 H660 V16 H720 V32 H780 V24 H840 V8 H900 V32 H960 V16 H1020 V40 H1080 V24 H1140 V16 H1200 V48 H0 Z"
          className={bottomColor}
        />
        {/* Playful pixel accents */}
        <rect x="120" y="8" width="24" height="16" className={accentColor} />
        <rect x="480" y="16" width="24" height="16" className={accentColor} />
        <rect x="780" y="8" width="24" height="16" className={accentColor} />
        <rect x="1080" y="8" width="24" height="16" className={accentColor} />
      </svg>
    </div>
  );
}
