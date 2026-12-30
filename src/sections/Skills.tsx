export default function Skills() {
  return (
    <>
        <section id="stack" className="section-wrapper">
          <div className="container">
            <div className="section-kicker">02. Tech stack</div>
            <h2 className="section-heading">What I’m learning.</h2>
            <p className="section-subtitle">
              No fake 99% proficiency bars. Here is the actual toolkit I am actively using, learning, and experimenting with in my first year. Click any tool to see my journey with it.
            </p>

            <div className="tech-grid">

              <div className="tech-column">
                <div className="tech-column-header">
                  <div className="tech-category-title">Programming</div>
                  <div className="tech-category-subtitle">Core Logic & Algorithms</div>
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
                    <button className="tech-item-btn" data-tech="cpp">
                      <span className="tech-item-left">
                        <span className="tech-icon-dot"></span>
                        <span>C++</span>
                      </span>
                      <span className="tech-status-tag">DSA & STL</span>
                    </button>
                  </li>
                </ul>
              </div>

              <div className="tech-column">
                <div className="tech-column-header">
                  <div className="tech-category-title">Web Development</div>
                  <div className="tech-category-subtitle">Native Web Standards</div>
                </div>
                <ul className="tech-items-list">
                  <li>
                    <button className="tech-item-btn" data-tech="htmlcss">
                      <span className="tech-item-left">
                        <span className="tech-icon-dot"></span>
                        <span>HTML5 & CSS3</span>
                      </span>
                      <span className="tech-status-tag">Modern Grid/Flex</span>
                    </button>
                  </li>
                  <li>
                    <button className="tech-item-btn" data-tech="javascript">
                      <span className="tech-item-left">
                        <span className="tech-icon-dot"></span>
                        <span>JavaScript (ES6+)</span>
                      </span>
                      <span className="tech-status-tag">DOM & APIs</span>
                    </button>
                  </li>
                </ul>
              </div>

              <div className="tech-column">
                <div className="tech-column-header">
                  <div className="tech-category-title">Tools & Platforms</div>
                  <div className="tech-category-subtitle">Workflow & Prototyping</div>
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
                      <span className="tech-status-tag">Rapid Data UI</span>
                    </button>
                  </li>
                </ul>
              </div>

              <div className="tech-column">
                <div className="tech-column-header">
                  <div className="tech-category-title">Frontier Fields</div>
                  <div className="tech-category-subtitle">Active Horizons</div>
                </div>
                <ul className="tech-items-list">
                  <li>
                    <button className="tech-item-btn" data-tech="aiml">
                      <span className="tech-item-left">
                        <span className="tech-icon-dot"></span>
                        <span>AI & LLM APIs</span>
                      </span>
                      <span className="tech-status-tag">Prompting & Integrations</span>
                    </button>
                  </li>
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
