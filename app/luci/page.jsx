import React from "react";
import Link from "next/link";

export default function Luci() {
  return (
    <div className="animated-bg text-gray-900 overflow-x-hidden font-sans">
      <style dangerouslySetInnerHTML={{__html: `
        .animated-bg {
          background-color: #ffffff;
          position: relative;
          z-index: 0;
        }
        .animated-bg::before, .animated-bg::after {
          content: "";
          position: fixed;
          border-radius: 50%;
          filter: blur(120px);
          z-index: -1;
          animation: breathe 8s ease-in-out infinite alternate;
        }
        .animated-bg::before {
          width: 60vw;
          height: 60vh;
          background: rgba(240, 98, 146, 0.15);
          top: -10%;
          left: -10%;
        }
        .animated-bg::after {
          width: 70vw;
          height: 70vh;
          background: rgba(251, 207, 232, 0.3);
          bottom: -10%;
          right: -10%;
          animation-delay: -4s;
        }
        @keyframes breathe {
          0% {
            transform: scale(0.8);
            opacity: 0.6;
          }
          100% {
            transform: scale(1.2);
            opacity: 1;
          }
        }
        .text-brand-pink { color: #F06292; }
        .bg-brand-pink { background-color: #F06292; }
        .bg-brand-soft-pink { background-color: #FFF0F3; }
      `}} />

      {/* MainHeader */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between" data-purpose="navigation-bar">
          {/* Logo */}
          <div className="flex items-center gap-4" data-purpose="logo-container">
            <Link href="/" className="text-gray-400 hover:text-brand-pink transition-colors flex items-center gap-1 text-sm font-medium" title="Back to main site">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span className="hidden sm:inline">Main</span>
            </Link>
            <img src="/luci/luci-logo.png" alt="Luci Logo" className="h-8 w-auto" />
          </div>
          {/* Desktop Navigation removed */}
          {/* CTA Button removed */}
        </nav>
      </header>

      <main className="pt-24">
        {/* HeroSection */}
        <section className="px-4 py-8 md:py-20 max-w-7xl mx-auto overflow-hidden" data-purpose="hero-banner">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Hero Text Content */}
            <div className="space-y-6 lg:max-w-xl">
              <div className="inline-flex items-center gap-2 bg-pink-50 border border-pink-100 px-3 py-1 rounded-full">
                <span className="text-brand-pink">✨</span>
                <span className="text-xs font-semibold text-brand-pink uppercase tracking-wider">Beauty, near you.</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-[1.1]">
                Your beauty journey starts <span className="text-brand-pink">with luci.</span>
              </h1>
              <p className="text-lg text-gray-500 max-w-md">
                Discover top salons, talented professionals, and personalized beauty recommendations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4" data-purpose="hero-actions">
                <button className="bg-brand-pink text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:scale-105 transition-transform">
                  Download the App
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path clipRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" fillRule="evenodd"></path>
                  </svg>
                </button>
                <button className="border-2 border-gray-100 text-gray-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition-colors">
                  Explore Nearby
                </button>
              </div>
              {/* Social Proof */}
              <div className="flex items-center gap-4 pt-6" data-purpose="social-proof">
                <div className="flex -space-x-3">
                  <img alt="User" className="w-10 h-10 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOug3r4Ev7F8JrfTHMmyjjwXRSbxx-XG3WPZS989ZfHasnjoubb3bSlTwcI9gyNsrazt7jYFQwD652uxvXGcKvSrBvu_izTI64j3SUROLUhoyw8htDkCE6O1sDhWd0CFhx564czyYQJnLP5_fQRuLiIsNeHy_EvPhZe_yfn_bzJ60jBFyHMx7PAW1IlCR78qPJAxtuh2NXlyNdLy5BIs4KX5xKgtdO94xAi5hV8GwLeFP39fXqfJCGcdODwJWxypNOkSUS40hKtoyI" />
                  <img alt="User" className="w-10 h-10 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqb0cpV3RDuWazHC_qohyev0OxBECd2LwZIkLxjahYhybRZcxeQEozPSdcMMmqQYo2PGngBdhvx6vFZZP8CzFPLrmHNXvEessWHy8KaY0yRPo2CTID6gHVGgP0OZ70y3fKf_nmlI1xpYFW0zsfq3NW4TDVmmDXYh438cbBE2p55x5Ye3qWTUzzk0yGQ6j4E3g8K_7xvRGxPUI12rWUkWDbWhj-2DJkyZEL5yqF5KyJktEVKqIR-uPDg4Wdx9xlw9kglqWi5Broq5Ec" />
                  <img alt="User" className="w-10 h-10 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuASID5WgNq7j6tI9wnrRsWHLfyLzHTPbgAegVIuGI7uwtoTcLq-Levwz1wXIWmvLe63U_dl9nXROolmqWiWJ37m65Mf9PUpYS2X9R3E2ESf2qXyamII5y2S2vkziUBZItpLN272cApwRPjjkLNILalfS7G8P3QS53AGhGcoy5PeZ5ioFWxNPSOdvsMtSvsmqZgwCyp5m2zRkTlpWA6CY9pWfBeiQHcouRTBNJNFkgTVvoGZOw_4PV0AiUvb2VITpne3Exd9IxyKWL0q" />
                  <img alt="User" className="w-10 h-10 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLc4Qg6IET67SLmMqyHPmVizV2r64sS7rVYOTHtr7ZwO-aX9QMqCqjTwfpAfbmnqOHXWRo7JzyQN-vbHPYT2qR5rf2pLAATXqfnbm3mn0wNt_xr3UeWKdbsNqQ9EUDISetuMRnzE5PPdEHWcKZL1_C9KlsCNdpDFxjRzOTXBR6WnFulsT8yto8qfdD8ZZv7pjBAqBGvccIb5_LmL1Q6aaFOOgkWmjpMKJpXsPQ5mxKqodKB75RSrCexwcdyiiYHmRNcrEdcDyzyOJn" />
                </div>
                <div className="flex flex-col">
                  <div className="flex text-yellow-400 text-sm">★★★★★</div>
                  <p className="text-xs text-gray-500 font-medium">Loved by 10,000+ users</p>
                </div>
              </div>
            </div>
            {/* Hero Visual */}
            <div className="relative flex justify-center lg:justify-end" data-purpose="mockup-display">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-brand-soft-pink rounded-full blur-[100px] opacity-60 -z-10"></div>
              <div className="relative w-full max-w-md">
                <div className="absolute -right-4 top-12 w-64 md:w-80 transform rotate-6 z-10 hidden sm:block">
                  <img alt="Luci Map Screen" className="rounded-[3rem] shadow-2xl border-8 border-gray-900 object-cover aspect-[9/19] object-[65%_top]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaQG-nRCxTXW_bMVaFV6UlmXzDWO_iRXw7sJEcd2XAPnfS4JCWkq371N-wISXpatG1l_KnsPmhnI82hM8cyxfmrqq3CqDTD73j3z9Mpfw8xIDJrKXnQQ_k97rul_kF4QzWZAr-b4WoHeK_Yt7l-aK9JcVfB5t1dboSLzBoOVcruVY-i_LqCUo2GY6lZEc6ZvPZq_sPlot62bZWDE6aZ6pW3Ce9l4DlosBdTzX7lATA4ZX2ki9L9X-t-lR9nsC4FxQ1T2PP5UA8hqzL" />
                </div>
                <div className="relative z-20 w-72 md:w-80 mx-auto transform -rotate-3">
                  <img alt="Luci Home Screen" className="rounded-[3rem] shadow-2xl border-8 border-gray-900 object-cover aspect-[9/19] object-[20%_top]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaQG-nRCxTXW_bMVaFV6UlmXzDWO_iRXw7sJEcd2XAPnfS4JCWkq371N-wISXpatG1l_KnsPmhnI82hM8cyxfmrqq3CqDTD73j3z9Mpfw8xIDJrKXnQQ_k97rul_kF4QzWZAr-b4WoHeK_Yt7l-aK9JcVfB5t1dboSLzBoOVcruVY-i_LqCUo2GY6lZEc6ZvPZq_sPlot62bZWDE6aZ6pW3Ce9l4DlosBdTzX7lATA4ZX2ki9L9X-t-lR9nsC4FxQ1T2PP5UA8hqzL" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FeaturesSection */}
        <section className="bg-transparent py-20 px-4" data-purpose="features-grid">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
                Everything you need <br/> in one <span className="text-brand-pink">beautiful</span> app.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Feature 1 */}
              <div className="bg-white p-8 rounded-3xl border border-gray-100 hover:shadow-xl hover:shadow-pink-100 transition-all text-center group">
                <div className="w-16 h-16 bg-brand-soft-pink rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <span className="text-brand-pink text-2xl">📍</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Discover Nearby</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Find highly-rated salons and beauty professionals near you.
                </p>
              </div>
              {/* Feature 2 */}
              <div className="bg-white p-8 rounded-3xl border border-gray-100 hover:shadow-xl hover:shadow-pink-100 transition-all text-center group">
                <div className="w-16 h-16 bg-brand-soft-pink rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <span className="text-brand-pink text-2xl">💬</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Message Instantly</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Chat with professionals before you book.
                </p>
              </div>
              {/* Feature 3 */}
              <div className="bg-white p-8 rounded-3xl border border-gray-100 hover:shadow-xl hover:shadow-pink-100 transition-all text-center group">
                <div className="w-16 h-16 bg-brand-soft-pink rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <span className="text-brand-pink text-2xl">📅</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Easy Booking</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Book appointments in just a few taps.
                </p>
              </div>
              {/* Feature 4 */}
              <div className="bg-white p-8 rounded-3xl border border-gray-100 hover:shadow-xl hover:shadow-pink-100 transition-all text-center group">
                <div className="w-16 h-16 bg-brand-soft-pink rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <span className="text-brand-pink text-2xl">✨</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">AI Recommendations</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Get personalized beauty recommendations just for you.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BannerSection */}
        <section className="px-4 pb-20">
          <div className="max-w-7xl mx-auto bg-brand-pink rounded-[3rem] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-12 overflow-hidden relative" data-purpose="cta-banner">
            <div className="w-full lg:w-1/2 flex justify-center relative">
              <div className="w-64 md:w-80 relative z-10">
                <img alt="Luci Profile View" className="rounded-[2.5rem] border-[6px] border-white/20 shadow-2xl object-cover aspect-[9/19] object-[20%_bottom]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaQG-nRCxTXW_bMVaFV6UlmXzDWO_iRXw7sJEcd2XAPnfS4JCWkq371N-wISXpatG1l_KnsPmhnI82hM8cyxfmrqq3CqDTD73j3z9Mpfw8xIDJrKXnQQ_k97rul_kF4QzWZAr-b4WoHeK_Yt7l-aK9JcVfB5t1dboSLzBoOVcruVY-i_LqCUo2GY6lZEc6ZvPZq_sPlot62bZWDE6aZ6pW3Ce9l4DlosBdTzX7lATA4ZX2ki9L9X-t-lR9nsC4FxQ1T2PP5UA8hqzL" />
                <div className="absolute bottom-10 -left-10 bg-white p-4 rounded-2xl shadow-xl hidden md:block">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      <img className="w-8 h-8 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDd4MF-dkkMbchr1ehGhQ8jEj0pJ_FlJ4U4lfFON-m2DQjbHOkqi3cbZzSJvt8k8C6qtoVo9yrziUuGlXOEsNHbSukXcR6swiJt9NNS3_XqWPgJTxI7YQbwCY8HSEOdmEbKYhdo1UQezWpKDXhDecse7layXr_9_CsyfLefp6yrZfa4w-KtqvF5m4lQtTmQ44RcMgUDWR4JEsvaa0gsVuHMyeh_W-22CzDDKzeeiGsbaE6sp7yLIn1Uq83F_FHjbBFaPZMLIjMAa3uV" />
                      <img className="w-8 h-8 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6WvuxoJwO1SHiPm5uoBNpQIiHYLjGeDtjrAIuYZr9BTPqi2r1aROoQD4WR16PfDZdnYPS4GFUlwV7pb4V3U4syEwJEIIxExwtxwukAbhJMSlTBLLSPT4yeEUFQEzYXxVbe83Bw0fVhSz3SnQ2uAfT1IxVpETkDfxrPtzR_MiKMKZEGg2SMsfof3w8nGzV_wotZHSKFQDZogZhCFpeL7TJa-4_kI_uSX3k3jdsAWSRu3fzHcsIwMyPYaKas0tP1eRqCW_Z8J6ETQ-X" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900 leading-none">50K+</p>
                      <p className="text-[10px] text-gray-500">Happy Customers</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2 text-white space-y-8 text-center lg:text-left z-10 relative">
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">Beauty that fits your life.</h2>
              <p className="text-lg text-pink-100 max-w-md mx-auto lg:mx-0">Luci helps you look and feel your best — anytime, anywhere.</p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <a className="inline-block transition-transform hover:scale-105" href="#">
                  <img alt="App Store" className="h-14 rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCACcWYL_7ktHcwtrMUDXSfffOwMW0kkyVNz-_02QfanJtIX99aXJNZ5TYuUQz7ztn2GQ-xX0OHdm9v_073Q-wd4bUVZSk5ThfgsMDKKWh_ux7Q-kdTjfiyXLBW6eFDdOocQeo-5HdStTYF8nyAomJzMxFK-u5QDAyUQPkTC6sfYD6lSH8G_szPyYSvEmpyRG9dzM-enEVOSbUCdTtgtI0p8Ny2ylZ8hSdrf94AiksubyBbN5tZlTGCCjoDzSqR9pbVAdqk91hZaGj1" />
                </a>
                <a className="inline-block transition-transform hover:scale-105" href="#">
                  <img alt="Google Play" className="h-14 rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKjv1Hjsv_99bfda-tbZFqg14qUvxUV4UtBbKG9jqbKC614-wC7GO4TmhTi7Aa0B5tGoJRudwKmAyafKeNOfg6jkfZP-N59yXNQ5RsSWgsDrTX9bmIuGN3hahHlhdWMhRhFFgnhJJGvQOt-pqmWCFsJ9yPNW2uGSy7lgu5GR2_5oLzyB0SgAUxg_4sg38-vOxMsHUV711htd8U31T9Nfp18npwfWw7ONMqQqfzhAdLYl9CtVLrIjaN1YQpcXjWgD7hQ1J18zFP55SC" />
                </a>
              </div>
            </div>
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl z-0"></div>
          </div>
        </section>
      </main>

      {/* FooterSection */}
      <footer className="bg-transparent border-t border-gray-100 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-1">
              <img src="/luci/luci-logo.png" alt="Luci Logo" className="h-8 w-auto" />
            </div>
            <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-sm font-medium text-gray-500">
              <a className="hover:text-brand-pink transition-colors" href="#">Privacy Policy</a>
              <a className="hover:text-brand-pink transition-colors" href="#">Terms of Service</a>
              <a className="hover:text-brand-pink transition-colors" href="#">Support</a>
            </div>
            <div className="flex items-center gap-6">
              <a className="text-gray-400 hover:text-brand-pink transition-colors" href="#">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>
              </a>
              <a className="text-gray-400 hover:text-brand-pink transition-colors" href="#">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104z"></path></svg>
              </a>
              <a className="text-gray-400 hover:text-brand-pink transition-colors" href="#">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"></path></svg>
              </a>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-400">© 2024 Luci. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
