import React from 'react';
import { SCHOOL_IMAGES } from '../assets/images';
import { DEDICATED_ROUTE_LIST } from '../data/dedicatedRoutes';
import { CloudPictureFrame } from './CloudPictureFrame';
import { PlayLearnGrowRibbon } from './PlayLearnGrowRibbon';
import { CheckCircle2, ChevronRight, Star } from 'lucide-react';

interface HeroBannerProps {
  onOpenApply: () => void;
  onScrollTo: (id: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onOpenApply, onScrollTo }) => {
  return (
    <div id="top" className="relative bg-[#F0F9FF] overflow-hidden">
      {/* 1. TOP OF WEBSITE: Cloud-like Structure Frame for Top Picture */}
      <div className="pt-2 pb-0 px-2 sm:px-6 max-w-6xl mx-auto">
        <CloudPictureFrame
          imageSrc="/little-nest-cloud-banner.webp"
          fallbackSrc={SCHOOL_IMAGES.logoBannerFallback}
          alt="Little Nest Montessori campus banner in Sector I-14/3 Islamabad"
          onOpenApply={onOpenApply}
          onScrollTo={onScrollTo}
        />
      </div>

      {/* 2. VIBRANT HERO SECTION (Inspired by Kindergarten reference layout) */}
      <section className="relative pt-6 pb-12 sm:pb-16 px-4 sm:px-6">
        {/* Playful background doodles: Clouds, sun rays, floating sparkles */}
        <div className="absolute top-10 left-6 text-4xl select-none opacity-80 animate-float pointer-events-none">
          ☁️
        </div>
        <div className="absolute top-20 right-12 text-3xl select-none opacity-80 animate-float pointer-events-none" style={{ animationDelay: '1.5s' }}>
          ☁️
        </div>
        <div className="absolute top-4 right-1/4 text-2xl select-none opacity-90 pointer-events-none">
          ✨
        </div>
        <div className="absolute bottom-16 left-12 text-2xl select-none opacity-80 pointer-events-none">
          💛
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-6 text-center lg:text-left space-y-4">
              {/* Location Tag */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-child font-bold bg-white text-sky-900 border-2 border-sky-200 shadow-xs">
                <span className="text-amber-500">🌱</span>
                <span>Sector I-14/3, Islamabad • Serving Islamabad &amp; Rawalpindi</span>
              </div>

              {/* Vibrant Main Headline */}
              <h1 className="font-child text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.15] text-[#1E3A8A]">
                Little Nest Montessori School
                <span className="block text-xl sm:text-2xl lg:text-[1.9rem] text-[#E11D48] mt-2 drop-shadow-xs font-black leading-snug">
                  Trusted Among Montessori Schools — Playgroup, Nursery &amp; Kindergarten in Islamabad
                </span>
              </h1>

              {/* Play Learn Grow in vibrant colors ribbon */}
              <div className="pt-1 flex flex-col items-center lg:items-start gap-1.5">
                <PlayLearnGrowRibbon size="md" onScrollTo={onScrollTo} />
              </div>

              {/* Keyword-Rich Subtitle for SEO & Parents */}
              <p className="text-stone-700 font-medium text-sm sm:text-base max-w-lg leading-relaxed pt-1">
                Comparing <strong className="font-bold text-stone-900">Montessori schools</strong> or searching for the best <strong className="font-bold text-stone-900">school near me</strong>? Welcome to <strong className="font-bold text-stone-900">Little Nest Montessori</strong> — a caring preschool, playgroup, and kindergarten in Sector I-14/3, serving Islamabad &amp; Rawalpindi with bilingual phonics, small classes, and hands-on discovery.
              </p>

              {/* 40–60 Word Direct Answer Summary (Top-of-Page AI Extraction Block) */}
              <div className="bg-white/95 rounded-2xl p-3.5 sm:p-4 border border-sky-200 shadow-xs text-left max-w-lg mx-auto lg:mx-0">
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#BE123C] mb-1">
                  Quick Overview · Ages 2–6
                </div>
                <p className="text-xs sm:text-[13px] text-stone-800 leading-relaxed font-semibold">
                  For families comparing Montessori schools in Sector I-14/3, Islamabad, Little Nest Montessori (House 1460, Street 76) offers Playgroup (2–3), Nursery (3–4), and Kindergarten (4–6) Monday–Friday (8:30 AM – 12:00 PM). Blending an Oxford-based syllabus with Children’s House hands-on learning, affordable fees, small classes, and daily WhatsApp updates, it holds a 5.0 Google rating.
                </p>
              </div>

              {/* Action Buttons (Pill buttons matching reference: Enroll Now pink + Learn More white) */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                <button
                  onClick={onOpenApply}
                  className="px-7 py-3.5 rounded-full font-child font-black text-sm text-white bg-[#E11D48] hover:bg-[#BE123C] transition-all shadow-md hover:shadow-xl flex items-center gap-2 hover:scale-105 active:scale-95 cursor-pointer"
                  id="hero-enroll-now-btn"
                >
                  <span>Enroll Now</span>
                  <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>

                <button
                  onClick={() => onScrollTo('book-visit')}
                  className="px-7 py-3.5 rounded-full font-child font-bold text-sm text-stone-800 bg-white hover:bg-stone-50 transition-all border-2 border-stone-300 hover:border-sky-400 shadow-xs flex items-center gap-2 hover:scale-105 active:scale-95 cursor-pointer"
                  id="hero-learn-more-btn"
                >
                  <span>Book a Visit</span>
                  <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>

                <button
                  onClick={() => onScrollTo('programs')}
                  className="px-5 py-3.5 rounded-full font-child font-bold text-xs text-sky-900 hover:text-[#1E3A8A] transition-colors cursor-pointer"
                >
                  Explore Classes 🧸
                </button>
              </div>

              {/* Friendly trust indicators */}
              <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-semibold text-stone-600">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Playgroup, Nursery & KG</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>8:30 AM – 12:00 PM Timings</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Loving Female Guides</span>
                </div>
                <button
                  type="button"
                  onClick={() => onScrollTo('reviews')}
                  className="flex items-center gap-1.5 text-[#1E3A8A] hover:text-[#BE123C] transition-colors cursor-pointer"
                >
                  <Star className="w-4 h-4 text-[#FBBC05] fill-[#FBBC05] shrink-0" />
                  <span className="underline decoration-amber-400 underline-offset-4 font-bold">5.0 Google Reviews</span>
                </button>
              </div>
            </div>

            {/* Right Visual Composition with Rainbow, Clouds, and Happy Kids */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              {/* Decorative Rainbow Arch */}
              <div className="absolute -top-6 right-2 w-48 sm:w-64 h-24 sm:h-32 rounded-t-full border-t-8 border-rose-400/70 border-r-8 border-amber-300/70 border-l-8 border-emerald-300/70 pointer-events-none -rotate-6" />

              {/* Sun Badge */}
              <div className="absolute -top-3 left-4 w-12 h-12 rounded-full bg-amber-300 flex items-center justify-center text-2xl shadow-md border-2 border-white animate-bounce pointer-events-none">
                ☀️
              </div>

              {/* Main Photo Card */}
              <div className="relative z-10 w-full max-w-sm rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-white ring-2 ring-sky-200/80">
                <div className="aspect-[3/4] w-full overflow-hidden bg-amber-50 relative">
                  <picture className="w-full h-full block">
                    <source
                      media="(max-width: 640px)"
                      srcSet="/little-nest-classroom-shapes-540.webp"
                      type="image/webp"
                    />
                    <img
                      src="/little-nest-classroom-shapes.webp"
                      alt="Little Nest Montessori School preschool students learning with shape puzzles and workbooks in Sector I-14/3, Islamabad"
                      width={700}
                      height={933}
                      fetchPriority="high"
                      className="w-full h-full object-cover object-top transform hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (!img.src.endsWith('/little-nest-classroom-shapes.png')) {
                          img.src = '/little-nest-classroom-shapes.png';
                        } else if (img.src !== SCHOOL_IMAGES.learningActivity) {
                          img.src = SCHOOL_IMAGES.learningActivity;
                        }
                      }}
                    />
                  </picture>
                  {/* Bottom overlay pill on photo */}
                  <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-xs px-3.5 py-2 rounded-2xl border border-white/80 shadow-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center text-xs font-bold">
                        ❤️
                      </div>
                      <div className="text-[11px] font-black text-stone-900">
                        Happy Minds • Safe Hands
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                      I-14/3 Islamabad
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Child Quote Tag */}
              <div className="hidden sm:flex absolute -bottom-4 -left-4 z-20 bg-white p-3 rounded-2xl shadow-xl border-2 border-amber-200 items-center gap-3 animate-float">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-lg">
                  🎨
                </div>
                <div className="text-left">
                  <div className="text-xs font-black text-stone-900">Hands-on Learning</div>
                  <div className="text-[10px] text-stone-600">Every child learns at their own pace</div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. FOUR VIBRANT COLOR FEATURE CARDS (WCAG AA Accessible Contrast) */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Card 1: Play & Learn */}
            <div className="bg-gradient-to-br from-[#0284C7] to-[#0369A1] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden flex flex-col justify-between group hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 border-2 border-white/40">
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/15 rounded-full pointer-events-none group-hover:scale-125 transition-transform" />
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl group-hover:scale-125 group-hover:rotate-12 transition-transform" aria-hidden="true">🧩</span>
                    <h2 className="font-child text-lg font-black tracking-wide">Play &amp; Learn</h2>
                  </div>
                  <span className="text-[10px] font-child font-black bg-sky-950/35 px-2.5 py-0.5 rounded-full">
                    Ages 2-6
                  </span>
                </div>

                {/* Circular Photo */}
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-white shadow-lg mb-4 bg-sky-800 ring-2 ring-white/50">
                  <img
                    src={SCHOOL_IMAGES.learningActivity}
                    alt="Play & Learn Montessori sensorial activities at Little Nest Montessori Islamabad"
                    width={96}
                    height={96}
                    className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>

                <p className="text-xs text-white leading-relaxed text-center mb-5 font-medium">
                  Fun Montessori sensorial activities that encourage curiosity, motor skills, and creative problem-solving.
                </p>
              </div>

              <button
                onClick={() => onScrollTo('programs')}
                className="w-full py-2.5 rounded-full font-child font-black text-xs text-[#0369A1] bg-white hover:bg-sky-50 shadow-md flex items-center justify-center gap-1 transition-all cursor-pointer hover:scale-105 active:scale-95"
              >
                <span>Read More</span>
                <ChevronRight className="w-3.5 h-3.5 stroke-[3]" />
              </button>
            </div>

            {/* Card 2: Growing Together */}
            <div className="bg-gradient-to-br from-[#E11D48] to-[#BE123C] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden flex flex-col justify-between group hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 border-2 border-white/40">
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/15 rounded-full pointer-events-none group-hover:scale-125 transition-transform" />
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl group-hover:scale-125 group-hover:-rotate-12 transition-transform" aria-hidden="true">💛</span>
                    <h2 className="font-child text-lg font-black tracking-wide">Growing Together</h2>
                  </div>
                  <span className="text-[10px] font-child font-black bg-rose-950/35 px-2.5 py-0.5 rounded-full">
                    Social Joy
                  </span>
                </div>

                {/* Circular Photo */}
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-white shadow-lg mb-4 bg-rose-800 ring-2 ring-white/50">
                  <img
                    src={SCHOOL_IMAGES.outdoorPlay}
                    alt="Growing Together in outdoor play and social development at Little Nest I-14 Islamabad"
                    width={96}
                    height={96}
                    className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>

                <p className="text-xs text-white leading-relaxed text-center mb-5 font-medium">
                  Building confidence, friendships, sharing, emotional intelligence, and mutual respect in circle time.
                </p>
              </div>

              <button
                onClick={() => onScrollTo('parents')}
                className="w-full py-2.5 rounded-full font-child font-black text-xs text-[#BE123C] bg-white hover:bg-rose-50 shadow-md flex items-center justify-center gap-1 transition-all cursor-pointer hover:scale-105 active:scale-95"
              >
                <span>Read More</span>
                <ChevronRight className="w-3.5 h-3.5 stroke-[3]" />
              </button>
            </div>

            {/* Card 3: Smart Start */}
            <div className="bg-gradient-to-br from-[#4D7C0F] to-[#3F6212] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden flex flex-col justify-between group hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 border-2 border-white/40">
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/15 rounded-full pointer-events-none group-hover:scale-125 transition-transform" />
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl group-hover:scale-125 group-hover:rotate-12 transition-transform" aria-hidden="true">📖</span>
                    <h2 className="font-child text-lg font-black tracking-wide">Smart Start</h2>
                  </div>
                  <span className="text-[10px] font-child font-black bg-lime-950/35 px-2.5 py-0.5 rounded-full">
                    Phonics &amp; Math
                  </span>
                </div>

                {/* Circular Photo */}
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-white shadow-lg mb-4 bg-lime-800 ring-2 ring-white/50">
                  <img
                    src={SCHOOL_IMAGES.artCreative}
                    alt="Smart Start phonics and early mathematics at Little Nest Montessori Islamabad"
                    width={96}
                    height={96}
                    className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>

                <p className="text-xs text-white leading-relaxed text-center mb-5 font-medium">
                  Early language phonics, mathematical exploration, and practical life skills designed for bright futures.
                </p>
              </div>

              <button
                onClick={() => onScrollTo('programs')}
                className="w-full py-2.5 rounded-full font-child font-black text-xs text-[#3F6212] bg-white hover:bg-lime-50 shadow-md flex items-center justify-center gap-1 transition-all cursor-pointer hover:scale-105 active:scale-95"
              >
                <span>Read More</span>
                <ChevronRight className="w-3.5 h-3.5 stroke-[3]" />
              </button>
            </div>

            {/* Card 4: Safe & Caring */}
            <div className="bg-gradient-to-br from-[#B45309] to-[#92400E] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden flex flex-col justify-between group hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 border-2 border-white/40">
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/15 rounded-full pointer-events-none group-hover:scale-125 transition-transform" />
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl group-hover:scale-125 group-hover:-rotate-12 transition-transform" aria-hidden="true">🛡️</span>
                    <h2 className="font-child text-lg font-black tracking-wide">Safe &amp; Caring</h2>
                  </div>
                  <span className="text-[10px] font-child font-black bg-amber-950/35 px-2.5 py-0.5 rounded-full">
                    Peace of Mind
                  </span>
                </div>

                {/* Circular Photo */}
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-white shadow-lg mb-4 bg-amber-800 ring-2 ring-white/50">
                  <img
                    src={SCHOOL_IMAGES.learningActivity}
                    alt="Safe and caring Montessori early learning environment in Sector I-14/3 Islamabad"
                    width={96}
                    height={96}
                    className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>

                <p className="text-xs text-white leading-relaxed text-center mb-5 font-medium">
                  A safe, happy, and home-like nurturing environment in Sector I-14/3 for every single child to thrive.
                </p>
              </div>

              <button
                onClick={() => onScrollTo('contact')}
                className="w-full py-2.5 rounded-full font-child font-black text-xs text-[#92400E] bg-white hover:bg-amber-50 shadow-md flex items-center justify-center gap-1 transition-all cursor-pointer hover:scale-105 active:scale-95"
              >
                <span>Read More</span>
                <ChevronRight className="w-3.5 h-3.5 stroke-[3]" />
              </button>
            </div>
          </div>

          {/* 4. "WHY CHOOSE US" TRUST STRIP (Matching reference image) */}
          <div className="mt-10 p-5 sm:p-6 bg-white rounded-3xl border border-sky-100 shadow-md">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              {/* Left label */}
              <div className="text-center lg:text-left shrink-0">
                <div className="font-child text-xl font-black text-[#1E3A8A]">
                  Why <span className="text-[#BE123C]">Choose Us</span>
                </div>
                <div className="text-[11px] text-stone-700 font-medium">
                  Parents trust Little Nest in Islamabad
                </div>
              </div>

              {/* 4 trust items */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                {/* 1 */}
                <div className="flex items-center gap-3 p-2 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-lg shrink-0">
                    👩‍🏫
                  </div>
                  <div>
                    <div className="text-xs font-black text-stone-800">Experienced Teachers</div>
                    <div className="text-[10px] text-stone-700">Caring Guides</div>
                  </div>
                </div>

                {/* 2 */}
                <div className="flex items-center gap-3 p-2 rounded-2xl bg-purple-50/60 border border-purple-100">
                  <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-lg shrink-0">
                    🛡️
                  </div>
                  <div>
                    <div className="text-xs font-black text-stone-800">Safe & Secure</div>
                    <div className="text-[10px] text-stone-700">Child-Proofed</div>
                  </div>
                </div>

                {/* 3 */}
                <div className="flex items-center gap-3 p-2 rounded-2xl bg-amber-50/60 border border-amber-100">
                  <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-lg shrink-0">
                    🎨
                  </div>
                  <div>
                    <div className="text-xs font-black text-stone-800">Creative Learning</div>
                    <div className="text-[10px] text-stone-700">Sensory & Art</div>
                  </div>
                </div>

                {/* 4 */}
                <div className="flex items-center gap-3 p-2 rounded-2xl bg-sky-50/60 border border-sky-100">
                  <div className="w-10 h-10 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center text-lg shrink-0">
                    🤝
                  </div>
                  <div>
                    <div className="text-xs font-black text-stone-800">Trusted by Parents</div>
                    <div className="text-[10px] text-stone-700">Montessori Way</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 5. CRAWLABLE QUICK DIRECTORY & OFFICIAL SCHOOL IDENTITY FOR PARENTS & AI SEARCH */}
          <nav
            aria-label="School programs and parent guides"
            className="mt-5 p-4 sm:p-5 bg-white/90 rounded-3xl border border-sky-100 shadow-xs text-center lg:text-left"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 mb-3">
              <div className="text-xs font-extrabold text-[#1E3A8A]">
                Little Nest Montessori — House No. 1460, Street 76, Sector I-14/3, Islamabad · +92 344 0555262
              </div>
              <div className="text-[11px] font-semibold text-stone-600">
                Oxford-based syllabus &amp; Montessori hands-on learning · Mon–Fri, 8:30 AM – 12:00 PM
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
              {DEDICATED_ROUTE_LIST.map((route) => (
                <a
                  key={route.slug}
                  href={`/${route.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onScrollTo(route.slug);
                  }}
                  className="px-3 py-1.5 rounded-full text-[11px] font-bold text-[#1E3A8A] bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-colors"
                >
                  {route.navLabel}
                </a>
              ))}
              <a
                href="/montessori-school-blog-islamabad"
                onClick={(e) => {
                  e.preventDefault();
                  onScrollTo('montessori-school-blog-islamabad');
                }}
                className="px-3 py-1.5 rounded-full text-[11px] font-bold text-[#BE123C] bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors"
              >
                Montessori School Blog &amp; Guides
              </a>
            </div>
          </nav>

          {/* 6. STRUCTURED PARENT Q&A ANSWER BLOCKS (SSR Readable & Direct Quotable Answers) */}
          <section
            aria-label="Quick parent answers about Little Nest Montessori Islamabad"
            className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-left"
          >
            <article className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-sky-100 shadow-xs space-y-1.5">
              <h3 className="font-child text-sm sm:text-base font-black text-[#1E3A8A]">
                Why do families comparing Montessori schools in Islamabad choose Little Nest (ages 2–6)?
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                Among Montessori schools in Islamabad, Little Nest Montessori (House No. 1460, Street 76, Sector I-14/3) serves ages 2 to 6 across Playgroup (2–3), Nursery (3–4), and Kindergarten (4–6) under one roof. Holding a 5.0-star rating across 4 verified Google reviews, it combines small classes, trained female teachers, outdoor play, and daily WhatsApp updates.
              </p>
            </article>

            <article className="md:col-span-2 bg-white/95 rounded-2xl p-4 sm:p-5 border border-indigo-200 shadow-xs space-y-1.5">
              <h3 className="font-child text-sm sm:text-base font-black text-[#1E3A8A]">
                What are the best nursery classes in Pakistan for a child starting school for the first time?
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                Look for small ratios, gentle gradual settling, trained female teachers, hands-on Montessori learning over rote drills, half-day hours, and daily parent updates. In Sector I-14/3, Islamabad,{' '}
                <a
                  href="/nursery-i14-islamabad"
                  onClick={(e) => {
                    e.preventDefault();
                    onScrollTo('nursery-i14-islamabad');
                  }}
                  className="font-bold text-[#BE123C] hover:underline"
                >
                  Little Nest Montessori’s Nursery (ages 3–4)
                </a>{' '}
                welcomes first-time starters directly without requiring Playgroup, with Oxford-based phonics, Children’s House trays, and daily WhatsApp reassurance.
              </p>
            </article>

            <article className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-rose-100 shadow-xs space-y-1.5">
              <h3 className="font-child text-sm sm:text-base font-black text-[#1E3A8A]">
                Where can parents find an affordable Montessori school and transparent fees in I-14 Islamabad?
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                Families seeking an affordable Montessori school near Islamabad or Sector I-14 choose Little Nest Montessori because its residential I-14/3 campus avoids steep commercial chain markups. Classroom Montessori apparatus, art supplies, and daily WhatsApp updates are included, with 25% OFF on the Session 2026–27 admission fee via +92 344 0555262.
              </p>
            </article>

            <article className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-purple-100 shadow-xs space-y-1.5">
              <h3 className="font-child text-sm sm:text-base font-black text-[#1E3A8A]">
                Which Montessori schools in Islamabad offer Children’s House style hands-on activities?
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                At Little Nest Montessori in Sector I-14/3 Islamabad, Nursery (3–4) and Kindergarten (4–6) guide Children’s House early-years learning alongside Toddler Playgroup (2–3). Children build reading, math, and independence through hands-on Montessori activities—Pink Tower, Knobbed Cylinders, Sandpaper Letters, Practical Life pouring trays, and Golden Beads.
              </p>
            </article>

            <article className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-emerald-100 shadow-xs space-y-1.5">
              <h3 className="font-child text-sm sm:text-base font-black text-[#1E3A8A]">
                Which Montessori in Islamabad follows an Oxford-based syllabus alongside Montessori learning?
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                Little Nest Montessori pairs a structured Oxford-based English and mathematics syllabus with Montessori-inspired hands-on learning, gentle Islamic values (Adab), and creative expression. Children grasp concepts first through wooden phonics and math apparatus before writing neatly, creating smooth Grade 1 readiness across Islamabad and Rawalpindi.
              </p>
            </article>

            <article className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-teal-100 shadow-xs space-y-1.5">
              <h3 className="font-child text-sm sm:text-base font-black text-[#1E3A8A]">
                What should I look for when choosing a preschool for my 2-year-old or shy child in Islamabad?
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                Accepting children under 3 starting at age 2 in Playgroup, a good Montessori preschool offers small class ratios, caring female teachers, gentle drop-off transitions, and screen-free sensory trays. Shy or sensitive toddlers at Little Nest settle naturally at their own pace while parents receive reassuring daily WhatsApp updates.
              </p>
            </article>

            <article className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-amber-100 shadow-xs space-y-1.5">
              <h3 className="font-child text-sm sm:text-base font-black text-[#1E3A8A]">
                What is the difference between a Montessori preschool and a regular nursery in Pakistan?
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                A regular nursery often relies on passive sitting, whiteboard copying, and early memorization. A Montessori preschool builds real focus using self-correcting wooden sensorial and counting materials, practical life independence, and sound-based phonics. Little Nest’s blend ensures children love learning without stressful classroom drills.
              </p>
            </article>

            <article className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-cyan-100 shadow-xs space-y-1.5">
              <h3 className="font-child text-sm sm:text-base font-black text-[#1E3A8A]">
                Do Montessori preschools in Islamabad offer half-day classes and daily parent updates?
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                Yes. Little Nest Montessori runs half-day morning classes Monday through Friday from 8:30 AM to 12:00 PM—balancing welcome choice time, circle time, Montessori hands-on trays, snack manners, creative art, and outdoor garden play—while keeping families informed through daily WhatsApp classroom updates.
              </p>
            </article>

            <article className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-pink-100 shadow-xs space-y-1.5">
              <h3 className="font-child text-sm sm:text-base font-black text-[#1E3A8A]">
                How do I find a good Montessori playgroup near I-14 Islamabad and book a tour?
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                Tour nearby preschools during live morning class hours (8:30 AM – 12:00 PM) so you can observe real teacher warmth and classroom cleanliness. Families near I-14, I-15, I-16, H-13, G-13, or Westridge Rawalpindi can visit House No. 1460, Street 76, I-14/3 via WhatsApp +92 344 0555262.
              </p>
            </article>
          </section>

          {/* 7. SCANNABLE PLAIN-HTML PROGRAMS & VALUE COMPARISON TABLE */}
          <section
            aria-label="Little Nest Montessori programs and comparison overview"
            className="mt-5 bg-white/95 rounded-3xl p-5 sm:p-6 border border-sky-200 shadow-xs text-left space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h2 className="font-child text-lg sm:text-xl font-black text-[#1E3A8A]">
                  How Our Montessori School Compares: Programs &amp; Value (Ages 2–6)
                </h2>
                <p className="text-xs text-stone-600 font-medium mt-0.5">
                  What Islamabad parents check when shortlisting Montessori schools across Playgroup, Nursery, and Kindergarten.
                </p>
              </div>
              <a
                href="/montessori-vs-nursery-islamabad"
                onClick={(e) => {
                  e.preventDefault();
                  onScrollTo('montessori-vs-nursery-islamabad');
                }}
                className="text-xs font-extrabold text-[#BE123C] hover:underline shrink-0"
              >
                Full Montessori vs Nursery &amp; Chain Comparison →
              </a>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-stone-200">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-sky-50 text-[#1E3A8A] border-b border-stone-200">
                    <th scope="col" className="px-3.5 py-2.5 font-extrabold">Program</th>
                    <th scope="col" className="px-3.5 py-2.5 font-extrabold">Ages</th>
                    <th scope="col" className="px-3.5 py-2.5 font-extrabold">Hands-On Montessori &amp; Oxford Focus</th>
                    <th scope="col" className="px-3.5 py-2.5 font-extrabold">Included &amp; Schedule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  <tr className="bg-white">
                    <td className="px-3.5 py-2.5 font-bold text-stone-900">Playgroup</td>
                    <td className="px-3.5 py-2.5 text-stone-700 font-medium">2–3 Years</td>
                    <td className="px-3.5 py-2.5 text-stone-700 font-medium">Pouring trays, Pink Tower, sensory motor play &amp; bilingual spoken vocabulary</td>
                    <td className="px-3.5 py-2.5 text-stone-700 font-medium">8:30–12:00 (Mon–Fri) · Class apparatus, art &amp; daily WhatsApp updates</td>
                  </tr>
                  <tr className="bg-[#FFFDF9]">
                    <td className="px-3.5 py-2.5 font-bold text-stone-900">Nursery</td>
                    <td className="px-3.5 py-2.5 text-stone-700 font-medium">3–4 Years</td>
                    <td className="px-3.5 py-2.5 text-stone-700 font-medium">Children’s House Sandpaper Letters, Number Rods, Oxford early phonics &amp; practical life</td>
                    <td className="px-3.5 py-2.5 text-stone-700 font-medium">8:30–12:00 (Mon–Fri) · Class apparatus, art &amp; daily WhatsApp updates</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-3.5 py-2.5 font-bold text-stone-900">Kindergarten</td>
                    <td className="px-3.5 py-2.5 text-stone-700 font-medium">4–6 Years</td>
                    <td className="px-3.5 py-2.5 text-stone-700 font-medium">Oxford reading &amp; sentences, Golden Beads math (+/-), Urdu, science &amp; Grade 1 prep</td>
                    <td className="px-3.5 py-2.5 text-stone-700 font-medium">8:30–12:00 (Mon–Fri) · Class apparatus, art &amp; daily WhatsApp updates</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
};
