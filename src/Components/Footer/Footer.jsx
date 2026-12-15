import React from "react";
import { useLanguage } from "../../Utils/Context/LanguageContext";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  const { language } = useLanguage();

  const translations = {
    en: {
      brand: "MyPortfolio",
      tagline: "Practical web systems",
      tagline2: "for small businesses and teams.",
      quick: "Quick Links",
      solutions: "What I build",
      contactTitle: "Contact",
      location: "Beheira, Egypt",
      copyright: `© ${new Date().getFullYear()} Osama Kamal. All rights reserved.`,
      built: "Built with",
      by: "by Osama",
      links: { home: "Home", about: "About", projects: "Projects", contact: "Contact" },
      services: ["MERN Stack", "SaaS Platforms", "E-Commerce", "Management Systems"],
    },
    ar: {
      brand: "معرض أعمالي",
      tagline: "أنظمة ويب عملية",
      tagline2: "للشركات الصغيرة والفرق.",
      quick: "روابط سريعة",
      solutions: "بشتغل إيه",
      contactTitle: "التواصل",
      location: "البحيرة، مصر",
      copyright: `© ${new Date().getFullYear()} أسامة كمال. جميع الحقوق محفوظة.`,
      built: "صُنع بـ",
      by: "بواسطة أسامة",
      links: { home: "الرئيسية", about: "عنّي", projects: "المشاريع", contact: "تواصل" },
      services: ["MERN Stack", "منصات SaaS", "متاجر إلكترونية", "أنظمة إدارة"],
    },
  };
  const t = translations[language];

  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="footer-logo" style={{fontWeight:900, fontSize:'1.5rem', color:'var(--white)', textDecoration:'none', fontFamily:'Tajawal'}}>
              {t.brand}
            </Link>
            <p className="footer-tagline">{t.tagline}<br />{t.tagline2}</p>
            <div className="social-links">
              <a href="https://github.com/osama-kamal" target="_blank" rel="noopener" aria-label="GitHub"><i className="fab fa-github"></i></a>
              <a href="https://www.linkedin.com/in/osama-hamroush/" target="_blank" rel="noopener" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
              <a href="mailto:osamahamroush9@gmail.com" aria-label="Email"><i className="fas fa-envelope"></i></a>
              <a href="https://wa.me/201033928114" target="_blank" rel="noopener" aria-label="WhatsApp"><i className="fab fa-whatsapp"></i></a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">{t.quick}</h4>
            <ul className="footer-links">
              <li><Link to="/"><i className="fas fa-chevron-right"></i> {t.links.home}</Link></li>
              <li><Link to="/about"><i className="fas fa-chevron-right"></i> {t.links.about}</Link></li>
              <li><Link to="/projects"><i className="fas fa-chevron-right"></i> {t.links.projects}</Link></li>
              <li><Link to="/contact"><i className="fas fa-chevron-right"></i> {t.links.contact}</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">{t.solutions}</h4>
            <ul className="footer-links">
              {t.services.map((service) => (
                <li key={service}><a href="#portfolio"><i className="fas fa-chevron-right"></i> {service}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">{t.contactTitle}</h4>
            <ul className="footer-links footer-contact">
              <li><a href="mailto:osamahamroush9@gmail.com"><i className="fas fa-envelope"></i> osamahamroush9@gmail.com</a></li>
              <li><a href="https://wa.me/201033928114" target="_blank" rel="noopener"><i className="fab fa-whatsapp"></i> <span dir="ltr">+20 103 392 8114</span></a></li>
              <li><a href="#contact"><i className="fas fa-map-marker-alt"></i> {t.location}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t.copyright}</span>
          <span className="footer-bottom-right">
            {t.built} <i className="fas fa-heart" style={{color:'var(--primary)', fontSize:'0.75rem'}}></i> {t.by}
          </span>
        </div>
      </div>
    </footer>
  );
}
