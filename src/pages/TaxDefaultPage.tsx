import { useRef } from 'react'

export default function TaxDefaultPage() {
  const videoRef = useRef<HTMLVideoElement>(null)

  return (
    <div
      style={{ fontFamily: "'Raleway', sans-serif" }}
      className="relative overflow-hidden bg-white rounded-3xl shadow-xl"
    >
      <div className="pointer-events-none absolute top-[-80px] right-[-80px] w-[520px] h-[520px] rounded-full opacity-[0.06] blur-[120px]" style={{ background: '#8B1A1A' }} />
      <div className="pointer-events-none absolute bottom-[-80px] left-[-80px] w-[360px] h-[360px] rounded-full opacity-[0.06] blur-[100px]" style={{ background: '#8B1A1A' }} />

      <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10 py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="flex flex-col justify-center gap-6">
          <div>
            <h1
              className="welcome-fade-in delay-200 text-4xl lg:text-5xl xl:text-[3.2rem] leading-tight tracking-tight"
              style={{ color: '#1a1a1a', fontWeight: 600 }}
            >
              Manage your <br />
              <span style={{ color: '#8B1A1A' }}>taxes</span> with confidence
            </h1>
            <p
              className="welcome-fade-in delay-300 mt-4 text-base lg:text-lg leading-relaxed max-w-[520px]"
              style={{ color: '#555555', fontWeight: 500 }}
            >
              File, track, and optimise your tax returns in one secure place.
              Built for individuals and businesses who want clarity at every step.
            </p>
          </div>

          <div className="animate-fade-up delay-500 grid grid-cols-3 gap-x-3 gap-y-3 mt-4">
            {[
              {
                label: 'File Tax Return',
                style: 'linear-gradient(145deg, #d63031, #8B1A1A)',
                icon: (
                  <svg width="36" height="36" viewBox="0 0 44 44" fill="none">
                    <rect x="12" y="8" width="20" height="28" rx="3.5" fill="white" fillOpacity="0.95" />
                    <path d="M16 14h12M16 19h12M16 24h7" stroke="#d63031" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="32" cy="32" r="6" fill="rgba(255,210,210,0.88)" />
                    <path d="M32 29v6M29 32h6" stroke="#d63031" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                ),
              },
              {
                label: 'Track Refund',
                style: 'linear-gradient(145deg, #e55039, #8B1A1A)',
                icon: (
                  <svg width="36" height="36" viewBox="0 0 44 44" fill="none">
                    <circle cx="22" cy="22" r="13" stroke="white" strokeOpacity="0.9" strokeWidth="2.5" />
                    <path d="M22 14v8l5 3" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="33" cy="13" r="5" fill="rgba(255,210,190,0.88)" />
                    <path d="M31 13h4M33 11v4" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                ),
              },
              {
                label: 'Tax Calculator',
                style: 'linear-gradient(145deg, #a93226, #5c1414)',
                icon: (
                  <svg width="36" height="36" viewBox="0 0 44 44" fill="none">
                    <rect x="10" y="8" width="24" height="28" rx="4" fill="white" fillOpacity="0.92" />
                    <rect x="13" y="11" width="18" height="7" rx="2" fill="#d63031" fillOpacity="0.9" />
                    <circle cx="16" cy="24" r="2" fill="#a93226" />
                    <circle cx="22" cy="24" r="2" fill="#a93226" />
                    <circle cx="28" cy="24" r="2" fill="#a93226" />
                    <circle cx="16" cy="30" r="2" fill="#a93226" />
                    <circle cx="22" cy="30" r="2" fill="#a93226" />
                    <circle cx="28" cy="30" r="2" fill="#a93226" />
                  </svg>
                ),
              },
              {
                label: 'Documents',
                style: 'linear-gradient(145deg, #c0392b, #7b241c)',
                icon: (
                  <svg width="36" height="36" viewBox="0 0 44 44" fill="none">
                    <rect x="12" y="10" width="18" height="24" rx="3" fill="white" fillOpacity="0.85" />
                    <rect x="14" y="8" width="18" height="24" rx="3" fill="white" fillOpacity="0.95" />
                    <path d="M18 15h10M18 20h10M18 25h6" stroke="#c0392b" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                ),
              },
              {
                label: 'E-Filing',
                style: 'linear-gradient(145deg, #e74c3c, #a93226)',
                icon: (
                  <svg width="36" height="36" viewBox="0 0 44 44" fill="none">
                    <path d="M22 30V14M15 21l7-7 7 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    <rect x="11" y="31" width="22" height="4" rx="2" fill="white" fillOpacity="0.85" />
                  </svg>
                ),
              },
              {
                label: 'Tax Guide',
                style: 'linear-gradient(145deg, #8B1A1A, #4e0c0c)',
                icon: (
                  <svg width="36" height="36" viewBox="0 0 44 44" fill="none">
                    <path d="M10 34V12a2 2 0 012-2h18a2 2 0 012 2v22" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
                    <path d="M10 34h22" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
                    <path d="M21 16v2" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M21 21v7" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx="34" cy="12" r="6" fill="rgba(255,200,200,0.85)" />
                    <path d="M34 9.5v2.5l1.5 1.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
              },
            ].map((item) => (
              <button
                key={item.label}
                className="group flex flex-col items-center gap-1 border-none bg-transparent p-1 rounded-2xl transition-transform duration-200 hover:scale-[1.02]"
                type="button"
                aria-label={item.label}
              >
                <div className="relative w-[72px] h-[72px]">
                  <div className="absolute inset-0 rounded-[20px] translate-x-[4px] translate-y-[4px]"
                    style={{ background: 'rgba(214,48,49,0.24)' }}
                  />
                  <div
                    className="relative w-full h-full rounded-[20px] flex items-center justify-center shadow-md"
                    style={{ background: item.style }}
                  >
                    {item.icon}
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-center leading-tight" style={{ color: '#1a1a1a', fontFamily: "'Raleway', sans-serif", fontWeight: 600 }}>
                  {item.label}
                </span>
              </button>
            ))}
          </div>

          <p className="animate-fade-up delay-600 text-xs mt-3" style={{ color: '#999999', fontWeight: 500 }}>
            Trusted by <strong style={{ color: '#8B1A1A' }}>120,000+</strong> taxpayers · 256-bit SSL Encrypted · HMRC Recognised
          </p>
        </div>

        <div className="flex items-center justify-center">
          <div className="w-full max-w-[520px] rounded-3xl overflow-hidden shadow-xl">
            <video
              ref={videoRef}
              role="application"
              className="w-full h-full block object-cover"
              style={{ minHeight: '280px', maxHeight: '440px' }}
              autoPlay
              muted
              loop
              playsInline
              preload="none"
              poster="https://tflteams.public.onecdn.static.microsoft/evergreen-assets/communities/communities-empty-state-animation.png"
              src="https://tflteams.public.onecdn.static.microsoft/evergreen-assets/communities/communities-empty-state-animation-new.webm"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </div>
  )
}
