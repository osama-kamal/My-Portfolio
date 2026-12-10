import React, { useState, useEffect, useRef } from "react";
import "./Hero.css";
import scrollToAnchor from "../../Utils/scrollToAnchor";
import { useLanguage } from "../../Utils/Context/LanguageContext";
import { useMode } from "../../Utils/Context/ModeContext";
import orcaHeroImg from "../../assets/orca-hero.jpg";
import personalImg from "../../assets/Personal.jpg";

export default function Hero() {
  const { language } = useLanguage();
  const { mode } = useMode();
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => setIsVisible(true), []);

  const texts = {
    en: {
      eyebrow: "Osama Kamal — MERN Stack Developer",
      title1: "I Build",
      title2: "Practical Web",
      title3: "Applications",
      desc: "Full-stack web apps and management systems built with the MERN stack, with live demos and honest notes on what works.",
      cta1: "Explore My Work",
      ctaFreelance: "Freelance Work",
      cta2: "View My Work",
      name: "Osama Kamal",
      role: "MERN Stack Developer",
      stat1: "Projects",
      stat2: "Users Served",
      stat3: "Years Experience",
    },
    ar: {
      eyebrow: "أسامة كمال — مطور MERN",
      title1: "أبني",
      title2: "تطبيقات ويب",
      title3: "عملية",
      desc: "تطبيقات ويب متكاملة وأنظمة إدارة باستخدام MERN Stack، مع عروض حية وملاحظات صريحة عما يعمل.",
      cta1: "استكشف أعمالي",
      ctaFreelance: "شغل حر",
      cta2: "عرض أعمالي",
      name: "أسامة كمال",
      role: "مطور MERN",
      stat1: "مشروع",
      stat2: "مستخدم",
      stat3: "سنوات خبرة",
    },
  };
  const t = texts[language];

  // The tap is handled on touchend as well as click. On a phone the click is
  // sometimes spent on the first tap (a tap that stops a still-scrolling page,
  // or a tap the browser uses to apply hover), and touchend always arrives.
  const touchStart = useRef(null);
  const lastTouchJump = useRef(0);

  const scrollToSection = (id) => (event) => {
    event.preventDefault();
    if (Date.now() - lastTouchJump.current < 700) return; // already handled on touchend
    scrollToAnchor(id);
  };

  const tapProps = (id) => ({
    onTouchStart: (event) => {
      const touch = event.touches[0];
      touchStart.current = { x: touch.clientX, y: touch.clientY, at: Date.now() };
    },
    onTouchEnd: (event) => {
      const start = touchStart.current;
      touchStart.current = null;
      if (!start) return;
      const touch = event.changedTouches[0];
      const moved = Math.hypot(touch.clientX - start.x, touch.clientY - start.y);
      if (moved > 12 || Date.now() - start.at > 700) return; // that was a scroll, not a tap
      lastTouchJump.current = Date.now();
      scrollToAnchor(id);
    },
    onClick: scrollToSection(id),
  });


  return (
    <section className="pf-hero" id="home">
      <div className="pf-hero-bg">
        <div className="pf-hero-orb pf-orb-1"></div>
        <div className="pf-hero-orb pf-orb-2"></div>
        <div className="pf-hero-grid"></div>
      </div>

      <div className="container pf-hero-inner">
        <div className="pf-hero-text" data-aos="fade-right">
          <div className="pf-eyebrow">
            <span className="pf-eyebrow-dot"></span>
            <span>{language === "en" ? "Available for new projects" : "متاح لمشاريع جديدة"}</span>
            <span className="pf-eyebrow-dot"></span>
          </div>

          <h1>
            {t.title1} <br />
            <span className="pf-gradient">{t.title2}</span>
            <br />
            {t.title3}
          </h1>

          <p>{t.desc}</p>

          <div className="pf-hero-actions">
            <a href="#freelance" className="btn-main" {...tapProps("freelance")}>
              <i className="fas fa-briefcase"></i>
              {t.ctaFreelance}
            </a>
            <a href="#portfolio" className="btn-main" {...tapProps("portfolio")}>
              <i className="fas fa-rocket"></i>
              {t.cta1}
            </a>
            <a href="/cv.pdf" download="Osama_Kamal_CV.pdf" className="pf-btn-ghost">
              <i className="fas fa-file-arrow-down"></i>
              {language === "en" ? "Download CV" : "تحميل السيرة"}
            </a>
          </div>

          <div className="pf-stats-row">
            <div className="pf-stat">
              <strong>3</strong><span>{language === "en" ? "Live Demos" : "عروض حية"}</span>
            </div>
            <div className="pf-stat-divider"></div>
            <div className="pf-stat">
              <strong>2+</strong><span>{language === "en" ? "Years Experience" : "سنوات خبرة"}</span>
            </div>
            <div className="pf-stat-divider"></div>
            <div className="pf-stat">
              <strong>12</strong><span>{language === "en" ? "Technologies" : "تقنية"}</span>
            </div>
          </div>

          {/* Small human touch - your photo */}
          <div className="pf-creator">
            <img src={personalImg} alt="Osama Kamal" className="pf-creator-img" />
            <div className="pf-creator-text">
              <strong>{language === "en" ? "Built by Osama Kamal" : "تنفيذ أسامة كمال"}</strong>
              <span>{language === "en" ? "MERN Stack Developer • Menoufia University" : "مطور MERN • جامعة المنوفية الأهلية"}</span>
            </div>
          </div>
        </div>

        <div className="pf-hero-visual" data-aos="fade-left" data-aos-delay="200">
          <div className="pf-img-frame">
            <div className="pf-img-glow"></div>
            <img src={orcaHeroImg} alt="Premium Digital Experiences" className="pf-hero-img" />
            <div className="pf-img-badge pf-badge-tl">
              <i className="fas fa-code"></i>
              <span>Clean Code</span>
            </div>
            <div className="pf-img-badge pf-badge-br">
              <i className="fas fa-shield-halved"></i>
              <span>Secure & Fast</span>
            </div>
          </div>
        </div>
      </div>

      <a href="#portfolio" className="pf-scroll-cue" {...tapProps("portfolio")}>
        <i className="fas fa-chevron-down"></i>
      </a>
    </section>
  );
}
