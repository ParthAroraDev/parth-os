import { useState } from 'react';
import ProjectArt from '../components/projects/ProjectArt';
import ProjectModal from '../components/projects/ProjectModal';
import { PROJECT_DATA, type ProjectId } from '../data/projects';
import '../components/projects/projects.css';

const filters = { all: 'All projects', development: 'Development', games: 'Games', experiments: 'Experiments' };
const ids = Object.keys(PROJECT_DATA) as ProjectId[];

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [selected, select] = useState<ProjectId | null>(null);

  return (
    <section id="projects" className="section-wrapper">
      <div className="container">
        <div className="projects-header-row">
          <div>
            <div className="section-kicker">03. Projects</div>
            <h2 className="section-heading">Selected work.</h2>
            <p className="section-subtitle" style={{ marginBottom: 0 }}>Explore a working demo, play a game or read the source.</p>
          </div>
          <div className="project-filters" role="group" aria-label="Project categories">
            {Object.entries(filters).map(([id, name]) => (
              <button key={id} className={filter === id ? 'filter-btn active' : 'filter-btn'}
                data-filter={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{name}</button>
            ))}
          </div>
        </div>
        <div className="projects-bento-grid">
          {ids.map((id, index) => {
            const project = PROJECT_DATA[id];
            return (
              <article key={id} className={'project-card ' + (id === 'avani' ? 'featured-wide' : 'standard-card')}
                data-category={project.filter} hidden={filter !== 'all' && filter !== project.filter}>
                <div className="project-thumbnail-area">
                  <span className="preview-badge-status">{project.badge}</span>
                  <ProjectArt project={id} />
                  <button className="project-preview" data-project-trigger={id} aria-haspopup="dialog"
                    aria-label={'Open ' + project.title} onClick={() => select(id)}>
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>
                <div className="project-content-body">
                  <div className="project-meta-line"><span className="project-index">0{index + 1}</span> / {project.label}</div>
                  <h3 className="project-card-title">{project.title}</h3>
                  <p className="project-card-desc">{project.summary}</p>
                  <div className="project-tech-tags">
                    {project.tech.map(tag => <span className="tech-tag" key={tag}>{tag}</span>)}
                  </div>
                  <div className="project-card-footer">
                    <button className="btn-project-action" data-project-trigger={id} aria-haspopup="dialog"
                      onClick={() => select(id)}>{project.action} <span aria-hidden="true">→</span></button>
                    <a className="project-sublink" href={project.github} target="_blank" rel="noopener noreferrer"
                      aria-label={project.title + ' on GitHub'}>GitHub ↗</a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <ProjectModal id={selected} onClose={() => select(null)} />
    </section>
  );
}
