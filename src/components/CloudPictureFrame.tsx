import React, { useState } from 'react';

interface CloudPictureFrameProps {
  imageSrc: string;
  fallbackSrc?: string;
  alt: string;
  onOpenApply?: () => void;
  onScrollTo?: (id: string) => void;
}

export const CloudPictureFrame: React.FC<CloudPictureFrameProps> = ({
  imageSrc,
  fallbackSrc,
  alt,
}) => {
  const [currentSrc, setCurrentSrc] = useState(imageSrc);
  const [imageError, setImageError] = useState(false);

  // Smooth cumulus cloud path coordinates strictly inside 0..1000 x 0..560
  const cloudPathD =
    'M 130,370 ' +
    'C 45,330 40,240 105,185 ' +
    'C 75,130 135,80 210,90 ' +
    'C 255,35 365,30 435,70 ' +
    'C 485,20 610,20 670,68 ' +
    'C 730,25 835,40 875,100 ' +
    'C 945,105 990,175 970,245 ' +
    'C 995,310 970,395 895,425 ' +
    'C 855,480 760,500 700,470 ' +
    'C 640,520 515,520 450,475 ' +
    'C 390,510 285,505 225,460 ' +
    'C 160,480 95,430 130,370 Z';

  // Exact normalized objectBoundingBox clip matching cloudPathD (0..1000 x 0..560)
  const cloudClipPathD =
    'M 0.1300,0.6607 ' +
    'C 0.0450,0.5893 0.0400,0.4286 0.1050,0.3304 ' +
    'C 0.0750,0.2321 0.1350,0.1429 0.2100,0.1607 ' +
    'C 0.2550,0.0625 0.3650,0.0536 0.4350,0.1250 ' +
    'C 0.4850,0.0357 0.6100,0.0357 0.6700,0.1214 ' +
    'C 0.7300,0.0446 0.8350,0.0714 0.8750,0.1786 ' +
    'C 0.9450,0.1875 0.9900,0.3125 0.9700,0.4375 ' +
    'C 0.9950,0.5536 0.9700,0.7054 0.8950,0.7589 ' +
    'C 0.8550,0.8571 0.7600,0.8929 0.7000,0.8393 ' +
    'C 0.6400,0.9286 0.5150,0.9286 0.4500,0.8482 ' +
    'C 0.3900,0.9107 0.2850,0.9018 0.2250,0.8214 ' +
    'C 0.1600,0.8571 0.0950,0.7679 0.1300,0.6607 Z';

  const handleImageError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else {
      setImageError(true);
    }
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto pt-2 pb-6 px-2 sm:px-4 select-none">
      {/* Playful Floating Header Pill */}
      <div className="flex items-center justify-center mb-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-child font-bold bg-white/95 text-sky-900 border-2 border-sky-200 shadow-md backdrop-blur-xs">
          <span className="animate-spin-slow text-amber-500">☀️</span>
          <span>Little Nest Montessori School • Preschool &amp; Kindergarten</span>
          <span className="hidden sm:inline text-stone-400">•</span>
          <span className="hidden sm:inline text-emerald-700">Sector I-14/3, Islamabad</span>
          <span>🌸</span>
        </div>
      </div>

      {/* CLOUD STRUCTURE FRAME CONTAINER */}
      <div className="relative group">
        {/* 1. LAYER BEHIND: Cute Smiling Sun peeking behind top-right of cloud */}
        <div className="absolute -top-7 sm:-top-10 right-8 sm:right-16 z-0 pointer-events-none transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1" aria-hidden="true">
          <div className="relative w-20 h-20 sm:w-28 sm:h-28 flex items-center justify-center">
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="w-full h-full animate-spin-slow text-amber-400 opacity-90"
            >
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                <line
                  key={deg}
                  x1="50"
                  y1="10"
                  x2="50"
                  y2="2"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  transform={`rotate(${deg} 50 50)`}
                />
              ))}
            </svg>
            <div className="absolute w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-amber-400 via-amber-300 to-yellow-200 border-2 border-white shadow-lg flex flex-col items-center justify-center">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="w-1.5 h-2 rounded-full bg-stone-800" />
                <span className="w-1.5 h-2 rounded-full bg-stone-800" />
              </div>
              <div className="w-3.5 h-1.5 border-b-2 border-stone-800 rounded-full" />
              <div className="absolute left-2.5 top-5 w-2 h-1 rounded-full bg-rose-400/80" />
              <div className="absolute right-2.5 top-5 w-2 h-1 rounded-full bg-rose-400/80" />
            </div>
          </div>
        </div>

        {/* 2. LAYER BEHIND: Cute Pastel Rainbow Arch peeking behind top-left of cloud */}
        <div className="absolute -top-6 sm:-top-8 left-6 sm:left-14 z-0 pointer-events-none opacity-95" aria-hidden="true">
          <svg viewBox="0 0 160 90" aria-hidden="true" className="w-28 sm:w-40 h-16 sm:h-24">
            <path d="M 10,85 A 70,70 0 0,1 150,85" fill="none" stroke="#FB7185" strokeWidth="8" strokeLinecap="round" />
            <path d="M 20,85 A 60,60 0 0,1 140,85" fill="none" stroke="#FBBF24" strokeWidth="8" strokeLinecap="round" />
            <path d="M 30,85 A 50,50 0 0,1 130,85" fill="none" stroke="#34D399" strokeWidth="8" strokeLinecap="round" />
            <path d="M 40,85 A 40,40 0 0,1 120,85" fill="none" stroke="#38BDF8" strokeWidth="8" strokeLinecap="round" />
          </svg>
        </div>

        {/* 3. FLOATING MINI-CLOUD COMPANIONS */}
        <div className="hidden md:flex absolute -left-6 top-1/2 -translate-y-1/2 z-20 items-center gap-1 bg-white/95 px-3 py-1.5 rounded-full shadow-lg border-2 border-sky-200 text-xs font-child font-bold text-sky-800 animate-float pointer-events-none">
          <span>☁️</span>
          <span>Joyful Nest</span>
        </div>
        <div
          className="hidden md:flex absolute -right-6 top-1/3 z-20 items-center gap-1 bg-white/95 px-3 py-1.5 rounded-full shadow-lg border-2 border-rose-200 text-xs font-child font-bold text-rose-700 animate-float pointer-events-none"
          style={{ animationDelay: '1.8s' }}
        >
          <span>⭐</span>
          <span>Ages 2 to 6</span>
        </div>

        {/* 4. THE WHOLE CLOUD FRAME (Image fills the full cloud shape edge-to-edge with crisp border) */}
        <div className="relative z-10 w-full aspect-[1000/560] transition-transform duration-500 group-hover:scale-[1.01]">
          {/* Base Cream Cloud Backing & Whole-Cloud Clip Definition */}
          <svg
            viewBox="0 0 1000 560"
            aria-hidden="true"
            className="w-full h-full overflow-hidden"
          >
            <defs>
              <clipPath id="littleNestWholeCloudClip" clipPathUnits="objectBoundingBox">
                <path d={cloudClipPathD} />
              </clipPath>
            </defs>
            <path d={cloudPathD} fill="#FAF6EC" />
          </svg>

          {/* Native HTML Image fitted cleanly across the WHOLE cloud shape */}
          {!imageError && (
            <div className="absolute inset-0 overflow-hidden pointer-events-none [clip-path:url(#littleNestWholeCloudClip)]">
              <div className="w-full h-full bg-[#FAF6EC] flex items-center justify-center">
                <picture className="w-full h-full flex items-center justify-center">
                  {currentSrc === '/little-nest-cloud-banner.webp' && (
                    <source
                      media="(max-width: 640px)"
                      srcSet="/little-nest-cloud-banner-600.webp"
                      type="image/webp"
                    />
                  )}
                  <img
                    src={currentSrc}
                    alt={alt}
                    width={840}
                    height={470}
                    fetchPriority="high"
                    decoding="async"
                    onError={handleImageError}
                    className="w-full h-full object-cover object-center"
                  />
                </picture>
              </div>
            </div>
          )}

          {/* Crisp Outer Cloud Stroke & Soft White Edge Rim */}
          <svg
            viewBox="0 0 1000 560"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
          >
            <path
              d={cloudPathD}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="12"
              strokeLinejoin="round"
            />
            <path
              d={cloudPathD}
              fill="none"
              stroke="#BAE6FD"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path
              d="M 220,95 C 260,45 360,40 430,75 M 490,28 C 600,28 660,70 670,72 M 740,32 C 825,48 865,100 870,105"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.9"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
