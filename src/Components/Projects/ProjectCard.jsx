import { Link, useNavigate } from 'react-router-dom';
import './Projects.css';

// One project card. Shared by the projects grid and the freelance section so
// both render exactly the same card.
const ProjectCard = ({ project, index, language, moreDetailsLabel }) => {
  const navigate = useNavigate();

  const handleProjectDetails = () => navigate(`/projects/${project.slug || project.id}`);

  return (
    <div className="pf-card project-item" data-aos="fade-up" data-aos-delay={(index % 3) * 120}>
      <div className="pf-card-img">
        {project.image ? (
          <img src={project.image} alt={project.title} loading="lazy" />
        ) : (
          <div className="pf-card-img-empty">
            <i className="fas fa-diagram-project"></i>
            <span>{project.shortTitle}</span>
            {project.status && <small>{project.status}</small>}
          </div>
        )}
        <div className="pf-card-hover">
          <a onClick={handleProjectDetails} className="pf-hover-btn primary" style={{ cursor: 'pointer' }}>
            <i className="fas fa-eye"></i> {language === 'en' ? 'View Details' : 'عرض التفاصيل'}
          </a>
          {project.demoLink && (
            <a
              href={project.demoLink}
              target="_blank"
              rel="noreferrer"
              className="pf-hover-btn secondary"
              aria-label={project.demoCta}
            >
              <i className="fas fa-external-link-alt"></i>
            </a>
          )}
          {project.screens && (
            <Link
              to={`/projects/${project.slug || project.id}/screens`}
              className="pf-hover-btn secondary"
              aria-label={project.demoLabel}
            >
              <i className="fas fa-images"></i>
            </Link>
          )}
          {project.codeLink && (
            <a
              href={project.codeLink}
              target="_blank"
              rel="noreferrer"
              className="pf-hover-btn secondary"
              aria-label={language === 'en' ? 'Code' : 'الكود'}
            >
              <i className="fab fa-github"></i>
            </a>
          )}
        </div>
        <div className="pf-card-badge">{project.category}</div>
        {project.status && project.image && (
          <div className="pf-card-status">{project.status}</div>
        )}
        <div className="pf-card-num">{String(index + 1).padStart(2, '0')}</div>
      </div>
      <div className="pf-card-body">
        <h3>{project.shortTitle}</h3>
        <p>{project.shortDescription}</p>
        <div className="pf-card-links">
          <a onClick={handleProjectDetails} className="pf-card-link" style={{ cursor: 'pointer' }}>
            {moreDetailsLabel} <i className="fas fa-arrow-right"></i>
          </a>
          {(project.cardDemo && project.demoLink) || project.codeLink ? (
            <span className="pf-card-actions">
              {project.cardDemo && project.demoLink && (
                <a
                  href={project.demoLink}
                  target="_blank"
                  rel="noreferrer"
                  className="pf-card-demo"
                >
                  <i className="fas fa-external-link-alt"></i> {project.demoCta}
                </a>
              )}
              {project.codeLink && (
                <a
                  href={project.codeLink}
                  target="_blank"
                  rel="noreferrer"
                  className="pf-card-code"
                >
                  <i className="fab fa-github"></i> {language === 'en' ? 'Code' : 'الكود'}
                </a>
              )}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
