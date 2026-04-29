import { useEffect, useMemo, useState } from "react";
import { api } from "../api";
import logoImg from "../assets/logo.jpg";
import avatarImg from "../assets/avatar.jpg";
import coverOneImg from "../assets/couverture1.png";
import coverTwoImg from "../assets/couverture2.png";

const fixedTranslations = {
  fr: {
    h1: "MAIEUTICA",
    slogan: "Apprenez en jouant, grandissez en apprenant",
    cta: "Commencer l'aventure",
    formP: "Remplissez ce formulaire pour recevoir votre test de niveau gratuit.",
    submit: "Reserver mon essai gratuit",
    success: "Votre inscription est enregistree.",
    firstName: "Prenom",
    email: "Email professionnel",
    level: "Niveau d'etude",
    levels: ["college - 7eme annee", "college - 8eme annee", "college - 9eme annee", "Lycee - 1ere annee", "Lycee - 2eme annee", "Lycee - 3eme annee", "Lycee - 4eme annee"],
  },
  en: {
    h1: "MAIEUTICA",
    slogan: "Play to learn, grow by learning",
    cta: "Start Adventure",
    formP: "Fill out this form to receive your free level test.",
    submit: "Book my free trial",
    success: "Registration saved.",
    firstName: "First Name",
    email: "Email",
    level: "Study Level",
    levels: ["7th grade", "8th grade", "9th grade", "1st year High school", "2nd year High school", "3rd year High school", "4th year High school"],
  },
  ar: {
    h1: "مايوتيكا",
    slogan: "العب لتتعلم، وتعلم لتكبر",
    cta: "ابدا المغامرة",
    formP: "املا هذا النموذج لتلقي اختبار مستواك المجاني.",
    submit: "احجز تجربتي المجانية",
    success: "تم تسجيلك بنجاح.",
    firstName: "الاسم",
    email: "البريد",
    level: "المستوى",
    levels: ["السنة السابعة", "السنة الثامنة", "السنة التاسعة", "الاولى ثانوي", "الثانية ثانوي", "الثالثة ثانوي", "الرابعة ثانوي"],
  },
};

export function LandingPage() {
  const [lang, setLang] = useState("fr");
  const [questions, setQuestions] = useState([]);
  const [sent, setSent] = useState(false);
  const [slide, setSlide] = useState(0);
  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    level: "",
    answers: {},
  });

  const text = fixedTranslations[lang];

  useEffect(() => {
    api.get("/questions").then((res) => setQuestions(res.data)).catch(() => setQuestions([]));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setSlide((prev) => (prev + 1) % 2), 4000);
    return () => clearInterval(timer);
  }, []);

  const orderedQuestions = useMemo(
    () => [...questions].sort((a, b) => a.order - b.order),
    [questions]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/answers", {
      firstName: formData.firstName,
      email: formData.email,
      level: formData.level,
      language: lang,
      answers: formData.answers,
    });
    setSent(true);
  };

  return (
    <div className="page" lang={lang}>
      <header>
        <div className="brand-wrap">
          <img src={logoImg} alt="Logo" className="logo-img" />
          <div className="brand-name">MAIEUTICA ACADEMY</div>
        </div>
        <div className="lang-selector">
          {["fr", "en", "ar"].map((l) => (
            <button key={l} className={`lang-btn ${lang === l ? "active" : ""}`} onClick={() => setLang(l)}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h1>{text.h1}</h1>
          <p className="slogan">{text.slogan}</p>
          <a href="#survey-form" className="cta-btn-orange">{text.cta}</a>
        </div>
        <div className="hero-image-carousel">
          <div className="carousel" style={{ transform: `translateX(-${slide * 100}%)` }}>
            <img src={coverOneImg} alt="slide1" />
            <img src={coverTwoImg} alt="slide2" />
          </div>
        </div>
      </section>

      <section className="conversion-zone" id="survey-form">
        <div className="conversion-wrapper">
          <img src={avatarImg} alt="Coach" className="avatar-guide" />
          <div className="form-container">
            {!sent ? (
              <form onSubmit={handleSubmit}>
                <p className="intro">{text.formP}</p>
                <input placeholder={text.firstName} required onChange={(e) => setFormData((p) => ({ ...p, firstName: e.target.value }))} />
                <input type="email" placeholder={text.email} required onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))} />
                <select required onChange={(e) => setFormData((p) => ({ ...p, level: e.target.value }))}>
                  <option value="">{text.level}</option>
                  {text.levels.map((l) => <option key={l}>{l}</option>)}
                </select>
                {orderedQuestions.map((q) => (
                  <div className="q-group" key={q._id}>
                    <label>{q.label?.[lang] || q.label?.fr}</label>
                    {q.type === "range" ? (
                      <input
                        type="range"
                        min={q.min ?? 1}
                        max={q.max ?? 10}
                        defaultValue={q.defaultValue ?? 5}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, answers: { ...p.answers, [q.key]: e.target.value } }))
                        }
                      />
                    ) : (
                      <select
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, answers: { ...p.answers, [q.key]: e.target.value } }))
                        }
                      >
                        <option value="">Select</option>
                        {(q.options?.[lang] || q.options?.fr || []).map((opt) => (
                          <option key={opt}>{opt}</option>
                        ))}
                      </select>
                    )}
                  </div>
                ))}
                <button type="submit" className="cta-btn-orange submit-btn">{text.submit}</button>
              </form>
            ) : (
              <div className="success">{text.success}</div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
