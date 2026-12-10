import { Container } from 'react-bootstrap';
import './Projects.css';
import { useLanguage } from '../../Utils/Context/LanguageContext';
import projectsData from '../../data/projectsData';
import ProjectCard from './ProjectCard';

// group="own"  -> the projects he built for himself (the home page section)
// group="all"  -> own projects first, then the client/freelance ones (the /projects page)
const Projects = ({ group = 'own' }) => {
  const { language } = useLanguage();

  const data = projectsData[language];
  const ownProjects = data.projects.filter((p) => !p.freelance);
  const freelanceProjects = data.projects.filter((p) => p.freelance);
  const shown = group === 'all' ? [...ownProjects, ...freelanceProjects] : ownProjects;

  return (
    <section id="portfolio" className="pf-section">
      <Container>
        <div className="pf-section-head" data-aos="fade-up">
          <div className="section-label"><i className="fas fa-layer-group"></i> {language === 'en' ? 'Our Work' : 'أعمالنا'}</div>
          <h2>{data.title.split(' ')[0]} <span className="gradient-text">{data.title.split(' ').slice(1).join(' ')}</span></h2>
          <p className="section-sub">{data.subtitle}</p>
          <div className="accent-line"></div>
        </div>

        <div className="pf-grid">
          {shown.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              language={language}
              moreDetailsLabel={data.moreDetails}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Projects;
