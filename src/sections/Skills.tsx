export default function Skills() {
  return (
    <>
        <section id="stack" className="section-wrapper">
          <div className="container">
            <div className="section-kicker">02. Tech stack</div>
            <h2 className="section-heading">What I’m learning.</h2>
            <p className="section-subtitle">
              These are the tools and skills I’m using in my first year. Select one to see what I’ve been working on.
            </p>

            <div className="tech-grid">

              <div className="tech-column">
                <div className="tech-column-header">
                  <div className="tech-category-title">Programming & Web</div>
                  <div className="tech-category-subtitle">Python and web basics</div>
                </div>
                <ul className="tech-items-list">
                  <li>
                    <button className="tech-item-btn" data-tech="python">
                      <span className="tech-item-left">
                        <span className="tech-icon-dot"></span>
                        <span>Python</span>
                      </span>
                      <span className="tech-status-tag">Scripts & Pygame</span>
                    </button>
                  </li>
                  <li>
                    <button className="tech-item-btn" data-tech="htmlcss">
                      <span className="tech-item-left">
                        <span className="tech-icon-dot"></span>
                        <span>HTML5 & CSS3</span>
                      </span>
                      <span className="tech-status-tag">Grid & Flexbox</span>
                    </button>
                  </li>
                </ul>
              </div>

              <div className="tech-column">
                <div className="tech-column-header">
                  <div className="tech-category-title">Tools & Platforms</div>
                  <div className="tech-category-subtitle">Version control and prototypes</div>
                </div>
                <ul className="tech-items-list">
                  <li>
                    <button className="tech-item-btn" data-tech="git">
                      <span className="tech-item-left">
                        <span className="tech-icon-dot"></span>
                        <span>Git & GitHub</span>
                      </span>
                      <span className="tech-status-tag">Version Control</span>
                    </button>
                  </li>
                  <li>
                    <button className="tech-item-btn" data-tech="streamlit">
                      <span className="tech-item-left">
                        <span className="tech-icon-dot"></span>
                        <span>Streamlit</span>
                      </span>
                      <span className="tech-status-tag">Data apps</span>
                    </button>
                  </li>
                </ul>
              </div>

              <div className="tech-column">
                <div className="tech-column-header">
                  <div className="tech-category-title">Games & Creative Tech</div>
                  <div className="tech-category-subtitle">Gameplay and visual experiments</div>
                </div>
                <ul className="tech-items-list">
                  <li>
                    <button className="tech-item-btn" data-tech="gamedev">
                      <span className="tech-item-left">
                        <span className="tech-icon-dot"></span>
                        <span>Game Development</span>
                      </span>
                      <span className="tech-status-tag">Loops & Mechanics</span>
                    </button>
                  </li>
                  <li>
                    <button className="tech-item-btn" data-tech="creative">
                      <span className="tech-item-left">
                        <span className="tech-icon-dot"></span>
                        <span>Creative Tech</span>
                      </span>
                      <span className="tech-status-tag">Canvas & Audio</span>
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div role="region" aria-labelledby="tech-detail-title" tabIndex={-1} id="tech-detail-drawer" className="tech-detail-drawer">
              <div className="tech-drawer-header">
                <div id="tech-detail-title" className="tech-drawer-title">Select a technology</div>
                <button className="tech-drawer-close" aria-label="Close tech details">&times;</button>
              </div>
              <div className="tech-drawer-body">
                Click on any technology button above to see what I'm currently building with it and how it fits into my first-year curriculum.
              </div>
            </div>
          </div>
        </section>
    </>
  );
}
