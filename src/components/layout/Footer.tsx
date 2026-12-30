export default function Footer() {
  return (
    <>
      <footer className="site-footer" role="contentinfo">
        <div className="container">
          <div className="footer-content">
            <div className="footer-left">
              <div className="footer-brand">PARTH ARORA</div>
              <div className="footer-copy">
                First-Year Computer Science Undergraduate · J.C. Bose UST, YMCA · Faridabad, India
              </div>
            </div>

            <div className="footer-links">
              <a href="https://github.com/ParthAroraDev/" target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
              <a href="https://www.linkedin.com/in/parth-arora-151295429/" target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
              <button className="btn-scroll-top" aria-label="Scroll back to top">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="18 15 12 9 6 15"></polyline></svg>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
