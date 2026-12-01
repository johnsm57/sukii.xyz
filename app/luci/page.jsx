import React, { Suspense } from "react";
import EmojiTrail from "./EmojiTrail";
import ReferralInvite from "./ReferralInvite";

/* ─── Data Constants ─── */
const STAR_PATH = "M12 0C12 6.627 17.373 12 24 12C17.373 12 12 17.373 12 24C12 17.373 6.627 12 0 12C6.627 12 12 6.627 12 0Z";

const BG_STARS = [
  { top: 15, left: 10, delay: 0.2, duration: 4, size: 24 },
  { top: 35, left: 25, delay: 1.5, duration: 5, size: 16 },
  { top: 10, left: 80, delay: 2.1, duration: 3.5, size: 30 },
  { top: 60, left: 15, delay: 0.8, duration: 4.5, size: 20 },
  { top: 75, left: 40, delay: 3.2, duration: 6, size: 14 },
  { top: 85, left: 85, delay: 1.1, duration: 4, size: 28 },
  { top: 40, left: 75, delay: 2.8, duration: 5.5, size: 18 },
  { top: 50, left: 50, delay: 0.5, duration: 3.8, size: 22 },
  { top: 90, left: 20, delay: 1.9, duration: 4.2, size: 16 },
  { top: 25, left: 60, delay: 2.5, duration: 5, size: 26 },
  { top: 5, left: 45, delay: 0.9, duration: 4.8, size: 15 },
  { top: 70, left: 65, delay: 3.5, duration: 6.5, size: 20 },
];

const FEATURES = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Discover Nearby",
    desc: "Find top-rated salons, spas, and freelance stylists just around the corner.",
    emoji: ["💅", "✨"],
    floatDelay: [0, 1],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Instant Booking",
    desc: "Say goodbye to phone calls. See availability and book appointments in seconds.",
    emoji: ["💇‍♀️", "✂️"],
    floatDelay: [0.5, 1.5],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Verified Stylists",
    desc: "Every professional is thoroughly vetted and reviewed by the community.",
    emoji: ["🌟", "🎀"],
    floatDelay: [0.2, 1.2],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    title: "Real Reviews",
    desc: "Read genuine, detailed reviews from community members before you book.",
    emoji: ["💆‍♀️", "💖"],
    floatDelay: [0.8, 1.8],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
      </svg>
    ),
    title: "Exclusive Offers",
    desc: "Unlock special discounts and VIP beauty packages only available on Luci.",
    emoji: ["💄", "🧴"],
    floatDelay: [0.4, 1.4],
  },
];

const SOCIAL_USERS = [
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/women/68.jpg",
  "https://randomuser.me/api/portraits/women/65.jpg",
  "https://randomuser.me/api/portraits/women/43.jpg",
];

/* ─── Reusable Star SVG Component ─── */
function Star({ className, style }) {
  return (
    <svg className={className} style={style} fill="currentColor" viewBox="0 0 24 24">
      <path d={STAR_PATH} />
    </svg>
  );
}

/* ─── Social Icons ─── */
const InstagramIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
);
const TikTokIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104z"/></svg>
);
const FacebookIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
);
const StarRatingIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
);

/* ─── SEO Metadata ─── */
export const metadata = {
  title: "Luci - Your All-in-One Beauty App | Discover, Book & Glow",
  description: "Find top salons, talented beauty professionals, and personalized recommendations. Download Luci on iOS and Android.",
  // Referral links (/luci?ref=CODE) all point search engines to this one page.
  alternates: { canonical: "https://www.sukii.xyz/luci" },
};

/* ─── Main Component ─── */
export default function Luci() {
  return (
    <div className="animated-bg text-gray-900 overflow-x-hidden font-sans">
      <EmojiTrail />

      {/* Glitter Page Background */}
      <div className="glitter-overlay">
        {BG_STARS.map((star, i) => (
          <Star
            key={i}
            className="bg-star text-pink-200"
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.duration}s`,
            }}
          />
        ))}
      </div>

      <main className="pt-4 md:pt-8">
        {/* ─── Hero Section ─── */}
        <section className="px-4 pt-4 pb-8 md:pt-8 md:pb-20 max-w-7xl mx-auto relative" data-purpose="hero-banner">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Hero Text */}
            <div className="flex flex-col relative z-10 text-center lg:text-left" data-purpose="hero-content">
              <div className="flex items-center mb-6 justify-center lg:justify-start">
                <img src="/luci/luci-logo.png" alt="Luci Logo" className="w-12 h-12 object-contain" />
              </div>
              {/* Shown only for referral links (?ref=CODE); the rest of the page stays static */}
              <Suspense fallback={null}>
                <ReferralInvite />
              </Suspense>
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-semibold text-gray-900 leading-[1.1] tracking-tight mb-6">
                Find your glow <br />
                with{" "}
                <span className="relative inline-block animate-glitter-text">
                  Luci.
                  <Star className="absolute -top-2 -right-2 w-6 h-6 md:w-8 md:h-8 text-yellow-400 pointer-events-none" style={{ animation: "twinkle 2s ease-in-out infinite" }} />
                  <Star className="absolute -bottom-1 -left-5 w-4 h-4 md:w-5 md:h-5 text-pink-400 pointer-events-none" style={{ animation: "twinkle 2.5s ease-in-out infinite 1s" }} />
                </span>
              </h1>
              <p className="text-base md:text-lg text-gray-400 font-light leading-relaxed max-w-md mb-10 mx-auto lg:mx-0">
                Discover top salons, talented professionals, and personalized beauty recommendations.
              </p>

              {/* Hero Actions */}
              <div className="flex flex-col sm:flex-row items-center lg:items-start sm:items-center gap-4 mb-8" data-purpose="hero-actions">
                <a href="#download-section" className="bg-brand-pink hover:opacity-90 text-white font-bold py-4 px-8 rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_10px_25px_rgba(240,98,146,0.4)] flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  Download
                </a>
              </div>

              {/* Social Proof */}
              <div className="flex items-center gap-4 justify-center lg:justify-start" data-purpose="social-proof">
                <div className="flex -space-x-3">
                  {SOCIAL_USERS.map((src, i) => (
                    <img key={i} alt="User" className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm" src={src} />
                  ))}
                </div>
                <div className="flex flex-col">
                  <div className="flex text-yellow-400 text-sm">★★★★★</div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mt-0.5">10K+ Loved</p>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative flex justify-center lg:justify-start lg:pl-12" data-purpose="mockup-display">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] md:w-[150%] h-[120%] md:h-[150%] bg-[radial-gradient(circle,rgba(240,98,146,0.15)_0%,transparent_70%)] -z-10 pointer-events-none" />
              <div className="relative w-full max-w-2xl">
                <div className="relative z-20 w-[280px] sm:w-[350px] md:w-[450px] lg:w-[550px] mx-auto lg:mx-0" style={{ animation: "float 6s ease-in-out infinite" }}>
                  <img alt="Luci Home Screen" className="block w-full h-auto object-contain drop-shadow-2xl" src="/luci/cover-phone-1.svg" />

                  {/* Phone Twinkling Stars */}
                  <Star className="absolute -top-8 right-10 w-8 h-8 md:w-10 md:h-10 text-pink-300 z-30" style={{ animation: "twinkle 2.5s ease-in-out infinite 0.2s" }} />
                  <Star className="absolute top-1/4 -right-4 md:-right-6 w-5 h-5 md:w-6 md:h-6 text-pink-400 z-30" style={{ animation: "twinkle 3s ease-in-out infinite 1.5s" }} />
                  <Star className="absolute bottom-1/4 -left-4 md:-left-8 w-6 h-6 md:w-8 md:h-8 text-pink-200 z-30" style={{ animation: "twinkle 2.8s ease-in-out infinite 0.8s" }} />
                  <Star className="absolute -bottom-4 md:-bottom-6 right-20 w-8 h-8 md:w-12 md:h-12 text-brand-pink opacity-80 z-30" style={{ animation: "twinkle 2.2s ease-in-out infinite 2.1s" }} />

                  {/* Floating Pills */}
                  <div className="absolute top-12 sm:top-24 -left-2 sm:-left-12 md:-left-20 bg-white/40 backdrop-blur-xl px-3 sm:px-6 py-1.5 sm:py-3 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/60 flex items-center gap-2 z-30" style={{ animation: "float 4s ease-in-out infinite 1s" }}>
                    <span className="text-xs sm:text-base text-brand-pink">✨</span>
                    <span className="text-[9px] sm:text-xs font-bold text-gray-800 uppercase tracking-widest whitespace-nowrap drop-shadow-sm">Beauty, near you.</span>
                  </div>
                  <div className="absolute top-[40%] sm:top-1/2 -right-2 sm:-right-8 md:-right-12 bg-white/40 backdrop-blur-xl px-3 sm:px-6 py-1.5 sm:py-3 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/60 flex items-center gap-2 z-30" style={{ animation: "float 5s ease-in-out infinite 2s" }}>
                    <span className="text-xs sm:text-base text-brand-pink">✨</span>
                    <span className="text-[9px] sm:text-xs font-bold text-gray-800 uppercase tracking-widest whitespace-nowrap drop-shadow-sm">Top Salons</span>
                  </div>
                  <div className="absolute bottom-16 sm:bottom-32 -left-1 sm:-left-8 md:-left-12 bg-white/40 backdrop-blur-xl px-3 sm:px-6 py-1.5 sm:py-3 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/60 flex items-center gap-2 z-30" style={{ animation: "float 4.5s ease-in-out infinite 0.5s" }}>
                    <span className="text-xs sm:text-base text-brand-pink">💅</span>
                    <span className="text-[9px] sm:text-xs font-bold text-gray-800 uppercase tracking-widest whitespace-nowrap drop-shadow-sm">Expert Stylists</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Features Section ─── */}
        <section className="bg-transparent py-16 md:py-20" data-purpose="features-grid">
          <div className="text-center mb-6 px-4 relative z-10">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-gray-900">
              All-in-one <span className="text-brand-pink">beauty</span> app.
            </h2>
          </div>
          <div className="relative w-full overflow-hidden flex py-16 md:py-20 -mx-4 px-4">
            <div className="flex w-max animate-marquee">
              {[...Array(2)].map((_, setIndex) => (
                <div key={setIndex} className="flex gap-6 md:gap-8 px-4 md:px-6 w-max flex-shrink-0">
                  {FEATURES.map((feature, i) => (
                    <div key={`${setIndex}-${i}`} className="relative bg-white/40 backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.1)] hover:shadow-2xl hover:-translate-y-3 hover:border-pink-200 transition-all duration-300 border border-white/60 group w-[260px] md:w-[350px] flex-shrink-0 cursor-pointer">
                      <div className="absolute -top-6 -left-4 text-3xl md:text-4xl transform -rotate-12 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 z-10 drop-shadow-md" style={{ animation: `float ${4 + i * 0.3}s ease-in-out infinite ${feature.floatDelay[0]}s` }}>{feature.emoji[0]}</div>
                      <div className="absolute -bottom-4 -right-2 text-2xl md:text-3xl transform rotate-12 group-hover:scale-125 group-hover:-rotate-12 transition-all duration-500 z-10 drop-shadow-md" style={{ animation: `float ${5 + i * 0.3}s ease-in-out infinite ${feature.floatDelay[1]}s` }}>{feature.emoji[1]}</div>
                      <div className="w-12 h-12 md:w-14 md:h-14 bg-pink-50 rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300 relative z-20 text-gray-700 group-hover:text-brand-pink">
                        {feature.icon}
                      </div>
                      <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3 relative z-20">{feature.title}</h3>
                      <p className="text-gray-500 leading-relaxed font-medium text-sm md:text-base relative z-20">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CTA Banner Section ─── */}
        <section id="download-section" className="px-4 pb-16 md:pb-20 pt-12 md:pt-24 lg:pt-[160px] mt-8 md:mt-12 scroll-mt-12">
          <div className="max-w-7xl mx-auto bg-brand-pink rounded-[32px] md:rounded-[40px] p-6 sm:p-8 md:p-16 flex flex-col lg:flex-row items-center gap-8 md:gap-12 relative" data-purpose="cta-banner">
            {/* Decorative background */}
            <div className="absolute inset-0 overflow-hidden rounded-[32px] md:rounded-[40px] pointer-events-none z-0">
              <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[radial-gradient(circle,rgba(255,255,255,0.15)_0%,transparent_70%)]" />
            </div>

            {/* Phone Mockup */}
            <div className="w-full lg:w-1/2 flex justify-center relative z-20">
              <div className="w-[200px] sm:w-[220px] md:w-[280px] lg:w-[320px] relative z-10 -mt-[80px] sm:-mt-[100px] md:-mt-[140px] lg:-mt-[180px] transition-transform duration-500 hover:-translate-y-4">
                {/* Floating Stars around phone */}
                <Star className="absolute -top-6 md:-top-8 -right-6 md:-right-8 w-8 h-8 md:w-14 md:h-14 text-yellow-400 pointer-events-none z-20" style={{ animation: "twinkle 2.5s ease-in-out infinite" }} />
                <Star className="absolute top-1/4 -left-4 md:-left-12 w-5 h-5 md:w-8 md:h-8 text-pink-300 pointer-events-none z-20" style={{ animation: "twinkle 3s ease-in-out infinite 1s" }} />
                <Star className="absolute bottom-1/3 -right-3 md:-right-8 w-6 h-6 md:w-10 md:h-10 text-pink-400 pointer-events-none z-20" style={{ animation: "twinkle 2.2s ease-in-out infinite 0.5s" }} />
                <Star className="absolute -top-1 md:-top-2 -left-1 md:-left-4 w-4 h-4 md:w-7 md:h-7 text-pink-200 pointer-events-none z-20" style={{ animation: "twinkle 2.8s ease-in-out infinite 0.8s" }} />
                <Star className="absolute top-[45%] -right-8 md:-right-14 w-4 h-4 md:w-6 md:h-6 text-yellow-300 pointer-events-none z-20" style={{ animation: "twinkle 3.2s ease-in-out infinite 1.2s" }} />
                <Star className="absolute top-[60%] -left-4 md:-left-10 w-5 h-5 md:w-9 md:h-9 text-white pointer-events-none z-20 opacity-80" style={{ animation: "twinkle 2.6s ease-in-out infinite 0.3s" }} />
                <Star className="absolute bottom-10 right-2 md:right-8 w-3 h-3 md:w-6 md:h-6 text-pink-300 pointer-events-none z-20" style={{ animation: "twinkle 2.1s ease-in-out infinite 1.5s" }} />

                <img alt="Luci Profile View" className="w-full h-auto object-contain drop-shadow-2xl" src="/luci/cover-phone-2.svg" />

                {/* Happy Customers Card */}
                <div className="absolute bottom-4 md:bottom-6 -left-8 lg:-left-20 bg-white/90 backdrop-blur-md p-3 md:p-4 rounded-[20px] md:rounded-[28px] shadow-[0_20px_40px_rgba(0,0,0,0.12)] hidden md:flex items-center gap-3 md:gap-4 border border-white/50 z-30" style={{ animation: "float 5s ease-in-out infinite" }}>
                  <div className="flex -space-x-3 relative">
                    <img alt="User" className="w-10 h-10 md:w-12 md:h-12 rounded-full border-[3px] border-white object-cover shadow-sm relative z-30" src="https://randomuser.me/api/portraits/women/33.jpg" />
                    <img alt="User" className="w-10 h-10 md:w-12 md:h-12 rounded-full border-[3px] border-white object-cover shadow-sm relative z-20" src="https://randomuser.me/api/portraits/women/12.jpg" />
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-[3px] border-white bg-brand-pink text-white flex items-center justify-center text-xs font-bold shadow-sm relative z-10">99+</div>
                  </div>
                  <div className="pr-2">
                    <div className="flex text-yellow-400 text-sm mb-1">
                      {[...Array(5)].map((_, i) => <StarRatingIcon key={i} />)}
                    </div>
                    <p className="text-sm md:text-[15px] font-extrabold text-gray-900 leading-none">50K+</p>
                    <p className="text-[10px] md:text-[11px] text-gray-500 font-bold tracking-wide uppercase mt-1">Happy Users</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Text */}
            <div className="w-full lg:w-1/2 text-white space-y-4 md:space-y-6 text-center lg:text-left z-10 relative">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight">
                Beauty that fits <br className="hidden lg:block" /> your life.
              </h2>
              <p className="text-base md:text-xl text-pink-50 max-w-md mx-auto lg:mx-0 font-light leading-relaxed mb-4">
                Luci helps you look and feel your best — anytime, anywhere. Join thousands of happy users today.
              </p>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4 md:pt-6">
                {/* App Store Button */}
                <a href="https://apps.apple.com/us/app/luci-social-beauty-app/id6761656305" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center sm:justify-start gap-3 bg-white hover:bg-gray-50 text-gray-900 px-6 md:px-7 py-3 md:py-3.5 rounded-full transition-all hover:-translate-y-1 hover:shadow-xl shadow-[0_10px_25px_rgba(0,0,0,0.1)]">
                  <svg className="w-7 h-7 md:w-8 md:h-8" fill="#000000" viewBox="0 0 24 24"><path d="M16.365 14.363c-.02-.82.355-1.58.985-2.065-.46-.665-1.185-1.075-2.02-1.12-1.285-.13-2.525.75-3.18.75-.655 0-1.68-.73-2.73-.71-1.37.02-2.635.8-3.34 2.03-1.42 2.47-.365 6.13 1.025 8.14.68.98 1.48 2.07 2.545 2.03 1.02-.04 1.42-.66 2.65-.66 1.23 0 1.59.66 2.67.64 1.115-.02 1.82-1.01 2.49-1.99.775-1.13 1.095-2.22 1.115-2.28-.025-.01-2.125-.82-2.145-3.235zM14.92 6.64c.59-.72 1.01-1.74.88-2.74-1.025.04-2.225.68-2.845 1.43-.55.655-.99 1.69-.85 2.67 1.14.09 2.225-.625 2.815-1.36z"/></svg>
                  <div className="text-left">
                    <p className="text-[10px] uppercase tracking-widest font-bold leading-none mb-1 opacity-70">Download on the</p>
                    <p className="text-lg md:text-xl font-extrabold leading-none tracking-tight">App Store</p>
                  </div>
                </a>
                {/* Google Play Button */}
                <a href="https://play.google.com/store/apps/details?id=com.thaimassageapp" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center sm:justify-start gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/40 text-white px-6 md:px-7 py-3 md:py-3.5 rounded-full transition-all hover:-translate-y-1 hover:shadow-xl shadow-lg">
                  <svg className="w-7 h-7 md:w-8 md:h-8" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M3.609 1.814L13.792 12 3.609 22.186a1.5 1.5 0 01-.54-.925V2.739a1.5 1.5 0 01.54-.925z" />
                    <path fill="#FBBC05" d="M13.792 12l3.417-3.417 4.145 2.378a1.5 1.5 0 010 2.078l-4.145 2.378L13.792 12z" />
                    <path fill="#34A853" d="M3.609 1.814l10.183 10.186 3.417-3.417-10.4-5.966a1.5 1.5 0 00-2.078 0l-1.122 1.122z" />
                    <path fill="#EA4335" d="M3.609 22.186l10.183-10.186 3.417 3.417-10.4 5.966a1.5 1.5 0 01-2.078 0l-1.122-1.122z" />
                  </svg>
                  <div className="text-left">
                    <p className="text-[10px] uppercase tracking-widest font-bold leading-none mb-1 opacity-80">Get it on</p>
                    <p className="text-lg md:text-xl font-extrabold leading-none tracking-tight">Google Play</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ─── Footer ─── */}
      <footer className="bg-transparent border-t border-gray-200/60 py-10 px-4 mt-16 md:mt-20 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <img src="/luci/luci-logo.png" alt="Luci Logo" className="h-8 w-auto flex-shrink-0" />
            <div className="flex items-center gap-6 md:gap-8">
              <a className="text-sm text-gray-500 hover:text-brand-pink font-medium transition-colors" href="/">Sukii</a>
              <a className="text-sm text-gray-500 hover:text-brand-pink font-medium transition-colors" href="/luci/privacy">Privacy Policy</a>
              <a className="text-sm text-gray-500 hover:text-brand-pink font-medium transition-colors" href="/luci/terms">Terms & Conditions</a>
            </div>
            <div className="flex items-center gap-5 flex-shrink-0">
              <a className="group relative text-gray-400 hover:text-brand-pink transition-colors" href="#" aria-label="Instagram">
                <InstagramIcon />
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Coming soon</span>
              </a>
              <a className="group relative text-gray-400 hover:text-brand-pink transition-colors" href="#" aria-label="TikTok">
                <TikTokIcon />
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Coming soon</span>
              </a>
              <a className="group relative text-gray-400 hover:text-brand-pink transition-colors" href="#" aria-label="Facebook">
                <FacebookIcon />
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Coming soon</span>
              </a>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-gray-200/50 flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-xs text-gray-400">© 2026 Luci App. All rights reserved.</p>
            <p className="text-xs text-gray-400 flex items-center gap-1">Made with <span className="text-brand-pink">💖</span></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
