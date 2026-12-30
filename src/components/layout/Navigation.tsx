export default function Navigation() {
  return (
    <>

      <a className="skip-content" href="#main-content">Skip to content</a>
      <div className="custom-cursor" aria-hidden="true"></div>
      <div className="custom-cursor-follower" aria-hidden="true"></div>

      <header className="site-header" role="banner">
        <div className="container">
          <div className="nav-wrapper">

            <a href="#hero" className="brand-wordmark" aria-label="PARTH.OS home">
              <svg aria-hidden="true" viewBox="0 0 36 36" width="34" height="34" fill="none" stroke="var(--accent-cyan)" strokeWidth="2"><circle cx="18" cy="18" r="11"/><ellipse cx="18" cy="18" rx="18" ry="6" transform="rotate(-38 18 18)"/><circle cx="26" cy="10" r="2" fill="white"/></svg>
              <span>PARTH<span className="brand-name-accent">.OS</span></span>
            </a>

            <nav className="nav-menu" role="navigation" aria-label="Main Navigation">
              <a href="#about" className="nav-link">About</a>
              <a href="#stack" className="nav-link">Stack</a>
              <a href="#projects" className="nav-link">Projects</a>
              <a href="#journey" className="nav-link">Journey</a>
              <a href="#contact" className="nav-link">Contact</a>
            </nav>

            <div className="nav-actions">
              <a href="#contact" className="btn-header-cta">Get in touch ↗</a>
              <button className="mobile-menu-toggle" aria-label="Toggle navigation menu" aria-expanded="false" aria-haspopup="dialog" aria-controls="mobile-navigation">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <dialog className="mobile-drawer" id="mobile-navigation" aria-label="Mobile navigation">
        <button type="button" className="close-menu" aria-label="Close menu">×</button>
        <a href="#about" className="mobile-nav-link">About</a>
        <a href="#stack" className="mobile-nav-link">Tech Stack</a>
        <a href="#projects" className="mobile-nav-link">Projects</a>
        <a href="#journey" className="mobile-nav-link">My Journey</a>
        <a href="#contact" className="mobile-nav-link">Contact</a>
        <div style={{ marginTop: "auto", display: "flex", gap: "1rem" }}>
          <a href="https://github.com/ParthAroraDev/" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ flex: "1", textAlign: "center" }}>GitHub</a>
          <a href="https://www.linkedin.com/in/parth-arora-151295429/" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ flex: "1", textAlign: "center" }}>LinkedIn</a>
        </div>
      </dialog>
    </>
  );
}
