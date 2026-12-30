import { heroSizes, imageSet, originals } from '../data/images';

function OrbitPortrait() {
  return (
    <div className="portrait">
      <div className="portrait-core">
        <img
          src={import.meta.env.BASE_URL + 'assets/aistudio/' + originals.hero}
          srcSet={import.meta.env.PROD ? imageSet('hero', import.meta.env.BASE_URL) : undefined}
          sizes={heroSizes}
          alt="Parth Arora smiling at a computer workstation"
          fetchPriority="high"
          width={1200}
          height={1600}
        />
      </div>
      <svg className="orbits" viewBox="-300 -300 600 600" aria-hidden="true" fill="none">
        <defs>
          <linearGradient id="orbit" x2="1" y2="0.6">
            <stop stopColor="#70f3ff" />
            <stop offset="0.51" stopColor="#c4eaff" stopOpacity=".4" />
            <stop offset="1" stopColor="#aa78ff" />
          </linearGradient>
        </defs>
        <g stroke="url(#orbit)">
          <circle r="226" opacity=".5" />
          <circle r="232" strokeWidth="6" strokeDasharray="1 10" opacity=".6" />
          <circle r="265" opacity=".28" />
          <circle r="265" strokeDasharray="150 580 60 875" strokeWidth="2" />
          <g transform="rotate(-29)">
            <path d="M-198 -63 A302 84 0 1 0 198 -63" strokeWidth="1.5" />
            <circle cx="-281" cy="31" r="6" className="satellite" />
            <circle cx="266" cy="40" r="4" className="satellite" />
          </g>
          <circle cx="-159" cy="-212" r="5" className="satellite" />
          <circle cx="159" cy="212" r="7" className="satellite violet" />
        </g>
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="starfield" aria-hidden="true" />
      <div className="horizon" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-status"><span className="status-dot-pulse" />Computer Science Student</div>
          <h1>Parth <span>Arora</span></h1>
          <p className="hero-tagline">Curious by nature. Building by instinct.</p>
          <p className="hero-description">I’m a first-year CS student at J.C. Bose UST, YMCA, exploring C++, Python and the web through projects and games.</p>
          <div className="hero-actions">
            <a href="#projects" className="btn-primary">
              <span>Explore Projects</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </a>
            <a href="#about" className="btn-secondary">About Me</a>

            <div className="hero-socials">
              <a href="https://github.com/ParthAroraDev/" target="_blank" rel="noopener noreferrer" className="btn-icon-link" aria-label="Parth Arora GitHub Profile">
                <svg viewBox="0 0 24 24">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"></path>
                </svg>
              </a>

              <a href="https://www.linkedin.com/in/parth-arora-151295429/" target="_blank" rel="noopener noreferrer" className="btn-icon-link" aria-label="Parth Arora LinkedIn Profile">
                <svg viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
        <OrbitPortrait />
      </div>
      <div className="container hero-base">
        <a href="#about"><svg aria-hidden="true" width="14" height="16" viewBox="0 0 14 16" fill="none" stroke="var(--accent-cyan)" strokeWidth="1.5"><path d="M7 1v13m-5-5 5 5 5-5" /></svg> Scroll to explore</a>
        <span>Faridabad, India</span>
      </div>
    </section>
  );
}
