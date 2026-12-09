import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useLanguage } from "../../Utils/Context/LanguageContext";
import "./Freelance.css";

const content = {
  en: {
    label: "Freelance",
    title1: "Freelance",
    title2: "& Clients",
    subtitle:
      "Client work I take on end to end, from the first requirements call to a product running in production.",
    servicesTitle: "What I do for clients",
    services: [
      {
        icon: "fa-code",
        title: "Full-stack web apps",
        text: "React and Next.js front ends with Node, Express or NestJS APIs, and the database behind them.",
      },
      {
        icon: "fa-gauge-high",
        title: "Dashboards and admin panels",
        text: "The internal screens a product needs from day one: users, orders, payments, reports and permissions.",
      },
      {
        icon: "fa-credit-card",
        title: "Payments and subscriptions",
        text: "Plans, checkout, webhooks and receipts, including local gateways such as Paymob and InstaPay transfers.",
      },
      {
        icon: "fa-language",
        title: "Arabic-first interfaces",
        text: "RTL layouts and Arabic typography treated as a requirement, not an afterthought, with English where it helps.",
      },
    ],
    clientsTitle: "Client work",
    clients: [
      {
        name: "Fahem",
        role: "Full-stack developer",
        period: "07/2026 – present",
        text: "An AI-powered educational platform, built for a client end to end: requirements, architecture and 10+ REST APIs, with OpenAI for quiz generation, lesson summaries and a student Q&A assistant.",
      },
      {
        name: "Academy platform",
        role: "Build and run",
        period: "2026 – present",
        text: "A live Arabic-first LMS for the Baccalaureate programming curriculum: courses, lectures, exams, subscriptions, payments and an admin panel.",
      },
    ],
    note: "More of the client work is in the projects below.",
    cta: "Need something built?",
    ctaBtn: "Get in touch",
  },
  ar: {
    label: "شغل حر",
    title1: "شغل حر",
    title2: "وعملاء",
    subtitle:
      "شغل للعملاء من أول اجتماع المتطلبات لحد منتج شغال على الإنترنت.",
    servicesTitle: "بعمل إيه للعملاء",
    services: [
      {
        icon: "fa-code",
        title: "تطبيقات ويب كاملة",
        text: "واجهات React وNext.js مع API بـNode أو Express أو NestJS، وقاعدة البيانات وراها.",
      },
      {
        icon: "fa-gauge-high",
        title: "لوحات تحكم وأدمن",
        text: "الشاشات الداخلية اللي أي منتج محتاجها من أول يوم: مستخدمين وطلبات ومدفوعات وتقارير وصلاحيات.",
      },
      {
        icon: "fa-credit-card",
        title: "مدفوعات واشتراكات",
        text: "باقات ودفع وwebhooks وإيصالات، بما فيها بوابات محلية زي Paymob وتحويلات InstaPay.",
      },
      {
        icon: "fa-language",
        title: "واجهات عربية أولًا",
        text: "تصميم RTL وخطوط عربية كجزء أساسي مش حاجة على الهامش، وإنجليزي لما يفيد.",
      },
    ],
    clientsTitle: "شغل مع عملاء",
    clients: [
      {
        name: "فاهم",
        role: "مطور فل ستاك",
        period: "07/2026 – حتى الآن",
        text: "منصة تعليمية بالذكاء الاصطناعي اتبنت لعميل من أول المتطلبات: معمارية و10+ REST API، وOpenAI لتوليد الاختبارات وتلخيص الدروس ومساعد أسئلة للطلبة.",
      },
      {
        name: "منصة أكاديمية",
        role: "بناء وتشغيل",
        period: "2026 – حتى الآن",
        text: "منصة LMS عربية شغالة لمنهج البرمجة للبكالوريا: كورسات ومحاضرات وامتحانات واشتراكات ومدفوعات ولوحة إدارة.",
      },
    ],
    note: "باقي شغل العملاء موجود في المشاريع تحت.",
    cta: "محتاج حاجة تتبني؟",
    ctaBtn: "كلمني",
  },
};

const Freelance = () => {
  const { language } = useLanguage();
  const t = content[language] || content.en;

  return (
    <section id="freelance" className="fl-section">
      <Container>
        <div className="fl-head" data-aos="fade-up">
          <div className="section-label">
            <i className="fas fa-handshake"></i> {t.label}
          </div>
          <h2>
            {t.title1} <span className="gradient-text">{t.title2}</span>
          </h2>
          <p className="section-sub">{t.subtitle}</p>
          <div className="accent-line"></div>
        </div>

        <h3 className="fl-subhead" data-aos="fade-up">{t.servicesTitle}</h3>
        <div className="fl-services">
          {t.services.map((s, i) => (
            <div key={s.title} className="fl-service" data-aos="fade-up" data-aos-delay={i * 90}>
              <div className="fl-service-icon">
                <i className={`fas ${s.icon}`}></i>
              </div>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </div>
          ))}
        </div>

        <h3 className="fl-subhead" data-aos="fade-up">{t.clientsTitle}</h3>
        <div className="fl-clients">
          {t.clients.map((c, i) => (
            <div key={c.name} className="fl-client" data-aos="fade-up" data-aos-delay={i * 100}>
              <div className="fl-client-top">
                <span className="fl-client-name">{c.name}</span>
                <span className="fl-client-period">{c.period}</span>
              </div>
              <span className="fl-client-role">{c.role}</span>
              <p>{c.text}</p>
            </div>
          ))}
        </div>

        <div className="fl-note" data-aos="fade-up">
          <p>{t.note}</p>
          <div className="fl-cta">
            <span>{t.cta}</span>
            <Link to="/contact" className="fl-cta-btn">
              {t.ctaBtn} <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Freelance;
