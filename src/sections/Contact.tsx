import { contactEmail } from '../data/contact';

export default function Contact() {
  return (
    <>
        <section id="contact" className="section-wrapper">
          <div className="container">
            <div className="contact-grid">

              <div className="contact-info-col">
                <div>
                  <div className="section-kicker">05. Contact</div>
                  <h2 className="contact-main-heading">Let’s build something together.</h2>
                </div>

                <p className="contact-pitch">
                  Whether you want to discuss a hackathon idea, collaborate on a small project, chat about C++ data structures, or just share gaming recommendations — I’m always open to connect.
                </p>

                <div className="contact-channels">

                  <a href="https://www.linkedin.com/in/parth-arora-151295429/" target="_blank" rel="noopener noreferrer" className="channel-card">
                    <div className="channel-left">
                      <div className="channel-icon">
                        <svg viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"></path></svg>
                      </div>
                      <div className="channel-text-group">
                        <span className="channel-name">LinkedIn Profile</span>
                        <span className="channel-val">in/parth-arora-151295429</span>
                      </div>
                    </div>
                    <span className="channel-action-hint">Connect &rarr;</span>
                  </a>

                  <a href="https://github.com/ParthAroraDev/" target="_blank" rel="noopener noreferrer" className="channel-card">
                    <div className="channel-left">
                      <div className="channel-icon violet">
                        <svg viewBox="0 0 24 24"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"></path></svg>
                      </div>
                      <div className="channel-text-group">
                        <span className="channel-name">GitHub Repositories</span>
                        <span className="channel-val">github.com/ParthAroraDev</span>
                      </div>
                    </div>
                    <span className="channel-action-hint">Explore &rarr;</span>
                  </a>

                  <button type="button" className="channel-card" id="copy-email-btn">
                    <span className="channel-left">
                      <span className="channel-icon" style={{ background: "rgba(56, 239, 125, 0.08)", borderColor: "rgba(56, 239, 125, 0.3)", color: "#38ef7d" }}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                      </span>
                      <span className="channel-text-group">
                        <span className="channel-name">Direct Email</span>
                        <span className="channel-val font-mono">{contactEmail}</span>
                      </span>
                    </span>
                    <span className="channel-action-hint" style={{ color: "#38ef7d" }}>1-Click Copy</span>
                  </button>
                </div>

                <div id="copy-toast" className="copy-feedback-toast" role="status" aria-atomic="true"></div>
              </div>

              <div className="contact-composer-card">
                <div className="composer-header">
                  <h3 className="composer-title">Direct Dispatch</h3>
                  <p className="composer-desc">
                    This opens a draft in your email app. Review it there before sending.
                  </p>
                </div>

                <form id="composer-form">
                  <div className="form-group">
                    <label htmlFor="sender-name" className="form-label">Your Name</label>
                    <input type="text" id="sender-name" autoComplete="name" className="form-input" placeholder="e.g. Alex Sharma" required />
                  </div>

                  <div className="form-group">
                    <label htmlFor="sender-email" className="form-label">Your Email Address</label>
                    <input type="email" id="sender-email" autoComplete="email" className="form-input" placeholder="name@domain.com" required />
                  </div>

                  <div className="form-group">
                    <label htmlFor="sender-topic" className="form-label">Subject / Topic</label>
                    <input type="text" id="sender-topic" className="form-input" placeholder="Hackathon collaboration / Tech chat" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="sender-msg" className="form-label">Message</label>
                    <textarea id="sender-msg" className="form-textarea" placeholder="Tell me what you're building, thinking, or want to discuss..." required></textarea>
                  </div>

                  <div className="composer-actions-row">
                    <button type="submit" className="btn-primary" style={{ width: "100%" }}>
                      <span>Open email draft</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
    </>
  );
}
