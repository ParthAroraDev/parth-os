import { JourneyPhoto } from '../components/PhotoGallery';

export default function About() {
  return (
    <>
        <section id="about" className="section-wrapper">
          <div className="container">
            <div className="section-kicker">01. About me</div>
            <h2 className="section-heading">Just getting started.</h2>
            <p className="section-subtitle">
              A glimpse into who I am behind the code, what drives my curiosity, and how I approach this learning adventure.
            </p>

            <div className="about-grid">

              <div className="about-visual-column">
                <JourneyPhoto id="google" />
              </div>

              <div className="about-content-column">
                <div className="about-bio-text">
                  <p>
                    I'm a first-year Computer Science student at <strong className="about-bio-highlight">J.C. Bose University of Science and Technology, YMCA, Faridabad</strong>.
                  </p>
                  <p>
                    Currently exploring programming, software development, DSA and creative technology. I enjoy experimenting with new ideas, participating in hackathons, building small projects and learning how things actually work.
                  </p>
                  <p>
                    <em style={{ color: "var(--accent-cyan)" }}>I'm still figuring out my direction, and that's probably the most exciting part.</em> Rather than pretending to have all the answers, I treat every new challenge as an opportunity to understand the foundational mechanics under the hood.
                  </p>
                </div>

                <div className="about-info-cards">
                  <div className="info-card">
                    <div className="info-card-header">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
                      <span>Education</span>
                    </div>
                    <div className="info-card-title">B.Tech Computer Science</div>
                    <div className="info-card-desc">J.C. Bose UST, YMCA · 1st Year Undergraduate (Faridabad)</div>
                  </div>

                  <div className="info-card">
                    <div className="info-card-header">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                      <span>Focus Area</span>
                    </div>
                    <div className="info-card-title">DSA & Problem Solving</div>
                    <div className="info-card-desc">Algorithmic complexity, C++ data structures, and foundational logic.</div>
                  </div>
                </div>

                <div className="interests-container">
                  <div className="interests-title">Beyond The Compiler // What Fuels Me</div>
                  <div className="interests-list">
                    <span className="interest-tag">Superhero Movies & Cinematic Universes</span>
                    <span className="interest-tag">Eclectic Music & Ambient Soundscapes</span>
                    <span className="interest-tag">PC & Arcade Gaming</span>
                    <span className="interest-tag">Creative Web Experiments</span>
                    <span className="interest-tag">Filmmaking & Visual Storytelling</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
    </>
  );
}
