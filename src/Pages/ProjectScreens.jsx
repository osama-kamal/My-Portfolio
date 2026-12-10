import { Container } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { useMode } from '../Utils/Context/ModeContext';
import { useLanguage } from '../Utils/Context/LanguageContext';
import projectsData from '../data/projectsData';
import './ProjectScreens.css';

// The screens of an app that has no hosted demo: the project's own screenshots,
// shown full width in the site's style, each one openable at full size.
const ProjectScreens = () => {
  const { mode } = useMode();
  const { language } = useLanguage();
  const { id } = useParams();
  const navigate = useNavigate();

  const data = projectsData[language];
  const project = data.projects.find((p) => p.id === id || p.slug === id);

  const copy = {
    en: { label: 'Screens', back: 'Back', open: 'Open full size' },
    ar: { label: 'الشاشات', back: 'رجوع', open: 'افتحها بالحجم الكامل' },
  };
  const t = copy[language] || copy.en;

  if (!project || !project.screens) {
    return (
      <div className={`ps-page ${mode}-mode`}>
        <Container>
          <button className="ps-back" onClick={() => navigate('/projects')}>
            <i className="fas fa-arrow-left"></i> {t.back}
          </button>
          <p className="ps-sub">{language === 'en' ? 'No screens for this project.' : 'مفيش شاشات للمشروع ده.'}</p>
        </Container>
      </div>
    );
  }

  return (
    <div className={`ps-page ${mode}-mode`}>
      <Container>
        <button className="ps-back" onClick={() => navigate(`/projects/${project.slug || project.id}`)}>
          <i className="fas fa-arrow-left"></i> {t.back}
        </button>

        <div className="ps-head">
          <div className="section-label">
            <i className="fas fa-images"></i> {t.label}
          </div>
          <h1>{project.title}</h1>
          <p className="ps-sub">{project.shortDescription}</p>
          <div className="accent-line"></div>
        </div>

        <div className="ps-list">
          {project.screens.map((screen, index) => (
            <figure className="ps-item" key={screen.title}>
              <a
                className="ps-shot"
                href={screen.image}
                target="_blank"
                rel="noreferrer"
                title={t.open}
                aria-label={`${screen.title} - ${t.open}`}
              >
                <img src={screen.image} alt={screen.title} loading={index === 0 ? 'eager' : 'lazy'} />
              </a>
              <figcaption>
                <span className="ps-num">{String(index + 1).padStart(2, '0')}</span>
                {screen.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default ProjectScreens;
