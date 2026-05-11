import { useState, useEffect } from "react";

const COLORS = {
  cream: "#F5F0E8",
  darkWine: "#4A1028",
  wine: "#722F37",
  gold: "#C9A96E",
  warmWhite: "#FAF7F2",
  terracotta: "#C75B39",
  olive: "#5A6B3C",
  text: "#2D2018",
  lightText: "#8A7E72",
};

const GRAPES = ["sangiovese", "canaiolo", "colorino", "fogliaTonda", "ciliegiolo", "vermentinoNero"];

const QUESTIONS = [
  {
    question: "Sei a una cena toscana. Cosa fai?",
    options: [
      { text: "Ordino il piatto della tradizione, senza pensarci", scores: { sangiovese: 3, canaiolo: 1, colorino: 0, fogliaTonda: 0, ciliegiolo: 1, vermentinoNero: 0 } },
      { text: "Mi adatto a quello che prendono gli altri, sto bene così", scores: { sangiovese: 0, canaiolo: 3, colorino: 0, fogliaTonda: 1, ciliegiolo: 1, vermentinoNero: 1 } },
      { text: "Chiedo il piatto più strano del menu", scores: { sangiovese: 0, canaiolo: 0, colorino: 3, fogliaTonda: 2, ciliegiolo: 0, vermentinoNero: 1 } },
      { text: "Porto io qualcosa — magari una bottiglia che nessuno conosce", scores: { sangiovese: 0, canaiolo: 1, colorino: 1, fogliaTonda: 3, ciliegiolo: 0, vermentinoNero: 1 } },
    ],
  },
  {
    question: "Come ti descrivono gli amici?",
    options: [
      { text: "Affidabile, sempre presente, un punto fermo", scores: { sangiovese: 3, canaiolo: 2, colorino: 0, fogliaTonda: 0, ciliegiolo: 0, vermentinoNero: 0 } },
      { text: "Solare, facile da stare insieme, allegro", scores: { sangiovese: 0, canaiolo: 1, colorino: 0, fogliaTonda: 0, ciliegiolo: 3, vermentinoNero: 1 } },
      { text: "Un po' misterioso, difficile da capire ma affascinante", scores: { sangiovese: 0, canaiolo: 0, colorino: 3, fogliaTonda: 1, ciliegiolo: 0, vermentinoNero: 2 } },
      { text: "Uno che va controcorrente, fuori dagli schemi", scores: { sangiovese: 0, canaiolo: 0, colorino: 1, fogliaTonda: 2, ciliegiolo: 0, vermentinoNero: 3 } },
    ],
  },
  {
    question: "La tua domenica toscana ideale?",
    options: [
      { text: "Pranzo lungo in famiglia, vino della casa, nessuna fretta", scores: { sangiovese: 3, canaiolo: 2, colorino: 0, fogliaTonda: 0, ciliegiolo: 1, vermentinoNero: 0 } },
      { text: "Perdermi per strade bianche fino a un posto che non conosco", scores: { sangiovese: 0, canaiolo: 0, colorino: 2, fogliaTonda: 3, ciliegiolo: 0, vermentinoNero: 1 } },
      { text: "Aperitivo in piazza, chiacchiere, leggerezza", scores: { sangiovese: 0, canaiolo: 1, colorino: 0, fogliaTonda: 0, ciliegiolo: 3, vermentinoNero: 1 } },
      { text: "Costa, vento, un bicchiere guardando il mare", scores: { sangiovese: 0, canaiolo: 0, colorino: 1, fogliaTonda: 0, ciliegiolo: 1, vermentinoNero: 3 } },
    ],
  },
  {
    question: "In un gruppo, qual è il tuo ruolo?",
    options: [
      { text: "Quello su cui tutti contano, il pilastro", scores: { sangiovese: 3, canaiolo: 1, colorino: 0, fogliaTonda: 0, ciliegiolo: 0, vermentinoNero: 0 } },
      { text: "Quello che tiene insieme gli altri senza farsene accorgere", scores: { sangiovese: 1, canaiolo: 3, colorino: 0, fogliaTonda: 1, ciliegiolo: 1, vermentinoNero: 0 } },
      { text: "Quello che porta energia e buonumore", scores: { sangiovese: 0, canaiolo: 1, colorino: 0, fogliaTonda: 0, ciliegiolo: 3, vermentinoNero: 1 } },
      { text: "Quello che arriva tardi ma lascia il segno", scores: { sangiovese: 0, canaiolo: 0, colorino: 3, fogliaTonda: 1, ciliegiolo: 0, vermentinoNero: 2 } },
    ],
  },
  {
    question: "Ti regalano una vigna. Dove la vuoi?",
    options: [
      { text: "Sulle colline del Chianti, dove il Sangiovese è di casa", scores: { sangiovese: 3, canaiolo: 2, colorino: 1, fogliaTonda: 0, ciliegiolo: 0, vermentinoNero: 0 } },
      { text: "In Maremma, terra selvaggia e libera", scores: { sangiovese: 0, canaiolo: 0, colorino: 2, fogliaTonda: 1, ciliegiolo: 2, vermentinoNero: 2 } },
      { text: "In un angolo dimenticato, dove nessuno pianta più niente", scores: { sangiovese: 0, canaiolo: 0, colorino: 1, fogliaTonda: 3, ciliegiolo: 0, vermentinoNero: 1 } },
      { text: "Vicino alla costa toscana, tra sale e sole", scores: { sangiovese: 0, canaiolo: 0, colorino: 0, fogliaTonda: 0, ciliegiolo: 1, vermentinoNero: 3 } },
    ],
  },
  {
    question: "Come affronti i momenti difficili?",
    options: [
      { text: "Tengo duro, so che il tempo sistema tutto", scores: { sangiovese: 3, canaiolo: 1, colorino: 1, fogliaTonda: 1, ciliegiolo: 0, vermentinoNero: 0 } },
      { text: "Mi appoggio agli altri, non ho paura di chiedere aiuto", scores: { sangiovese: 0, canaiolo: 3, colorino: 0, fogliaTonda: 0, ciliegiolo: 2, vermentinoNero: 0 } },
      { text: "Mi chiudo, elaboro, poi esco più forte", scores: { sangiovese: 0, canaiolo: 0, colorino: 3, fogliaTonda: 1, ciliegiolo: 0, vermentinoNero: 2 } },
      { text: "Cambio strada — se non funziona, provo un'altra via", scores: { sangiovese: 0, canaiolo: 0, colorino: 0, fogliaTonda: 3, ciliegiolo: 1, vermentinoNero: 2 } },
    ],
  },
  {
    question: "Il vino perfetto per te è...",
    options: [
      { text: "Quello che non sbaglia mai, che riconosci al primo sorso", scores: { sangiovese: 3, canaiolo: 1, colorino: 0, fogliaTonda: 0, ciliegiolo: 1, vermentinoNero: 0 } },
      { text: "Quello che da solo non dice molto, ma a tavola diventa magico", scores: { sangiovese: 0, canaiolo: 3, colorino: 0, fogliaTonda: 1, ciliegiolo: 1, vermentinoNero: 0 } },
      { text: "Quello scuro, profondo, che ti costringe a fermarti", scores: { sangiovese: 0, canaiolo: 0, colorino: 3, fogliaTonda: 0, ciliegiolo: 0, vermentinoNero: 2 } },
      { text: "Quello che nessuno ti sa consigliare perché nessuno lo conosce", scores: { sangiovese: 0, canaiolo: 0, colorino: 1, fogliaTonda: 3, ciliegiolo: 0, vermentinoNero: 2 } },
    ],
  },
];

const PROFILES = {
  sangiovese: {
    name: "Sangiovese",
    emoji: "🏛️",
    tagline: "Il pilastro della Toscana",
    description: "Sei il Sangiovese: il vitigno che tiene in piedi tutto. Affidabile, riconoscibile, radicato. Non hai bisogno di seguire le mode perché sei tu la misura. Come il Sangiovese, ti adatti a ogni terroir senza perdere la tua identità. Che sia Chianti, Brunello o Morellino — sei sempre tu, e si sente.",
    funFact: "Il Sangiovese copre oltre il 60% dei vigneti toscani. Senza di lui, la Toscana del vino non esisterebbe.",
    color: "#8B1A2B",
    gradient: "linear-gradient(170deg, #4A1028 0%, #8B1A2B 40%, #C9A96E 100%)",
    share: "Sono il Sangiovese 🏛️🍷 — il pilastro della Toscana!",
  },
  canaiolo: {
    name: "Canaiolo",
    emoji: "🤝",
    tagline: "Il compagno che fa la differenza",
    description: "Sei il Canaiolo: non cerchi i riflettori, ma senza di te il blend non funziona. Sei quello che tiene insieme le persone, che ammorbidisce gli spigoli, che rende tutto più armonioso. Sottovalutato? Forse. Indispensabile? Sempre.",
    funFact: "Per secoli il Canaiolo è stato inseparabile dal Sangiovese nel Chianti. Bettino Ricasoli lo considerava essenziale nella sua formula originale.",
    color: "#7A4B3A",
    gradient: "linear-gradient(170deg, #3D2418 0%, #7A4B3A 40%, #C9A96E 100%)",
    share: "Sono il Canaiolo 🤝🍷 — il compagno che fa la differenza!",
  },
  colorino: {
    name: "Colorino",
    emoji: "🌑",
    tagline: "Profondità e mistero in ogni sorso",
    description: "Sei il Colorino: scuro, intenso, impossibile da ignorare. Non parli tanto ma quando lo fai, tutti ascoltano. Dai profondità a tutto quello che tocchi. Come il Colorino nel blend, la tua presenza si sente anche quando non si vede — un'impronta inconfondibile.",
    funFact: "Il Colorino deve il nome al colore quasi nero dei suoi acini. Veniva usato tradizionalmente per dare struttura e colore ai vini toscani.",
    color: "#2A1B3D",
    gradient: "linear-gradient(170deg, #1A0F2E 0%, #2A1B3D 35%, #722F37 70%, #C9A96E 100%)",
    share: "Sono il Colorino 🌑🍷 — profondità e mistero!",
  },
  fogliaTonda: {
    name: "Foglia Tonda",
    emoji: "🌿",
    tagline: "Riscoperto dopo l'oblio",
    description: "Sei la Foglia Tonda: eri quasi scomparso, dato per perso, e invece eccoti qua — più vivo che mai. Vai dove gli altri non vanno, recuperi quello che il mondo ha dimenticato. Sei la prova che le cose migliori a volte si nascondono, e che la diversità è una ricchezza.",
    funFact: "La Foglia Tonda era considerata praticamente estinta fino a pochi anni fa. Oggi alcuni produttori coraggiosi l'hanno riportata in vita, vinificandola in purezza.",
    color: "#5A6B3C",
    gradient: "linear-gradient(170deg, #2D3A1E 0%, #5A6B3C 40%, #C9A96E 100%)",
    share: "Sono la Foglia Tonda 🌿🍷 — riscoperto dopo l'oblio!",
  },
  ciliegiolo: {
    name: "Ciliegiolo",
    emoji: "🍒",
    tagline: "Fresco, diretto, irresistibile",
    description: "Sei il Ciliegiolo: frutta, energia, solarità. Non ti prendi troppo sul serio e per questo piaci a tutti. Sei il vino che si apre e conquista subito, senza bisogno di decantare. Leggero non vuol dire superficiale — vuol dire che sai goderti la vita.",
    funFact: "Il Ciliegiolo è uno dei vitigni più antichi della Toscana. Il nome viene dal profumo inconfondibile di ciliegia che sprigiona nel bicchiere.",
    color: "#B5363A",
    gradient: "linear-gradient(170deg, #6B1D1F 0%, #B5363A 40%, #E8A87C 100%)",
    share: "Sono il Ciliegiolo 🍒🍷 — fresco, diretto, irresistibile!",
  },
  vermentinoNero: {
    name: "Vermentino Nero",
    emoji: "🌊",
    tagline: "Spirito libero tra terra e mare",
    description: "Sei il Vermentino Nero: raro, imprevedibile, con il sale sulla pelle. Mentre tutti guardano verso le colline, tu guardi il mare. Non segui le regole della Toscana classica — ne scrivi di nuove. Sei il vitigno che nessuno si aspetta, e che nessuno dimentica.",
    funFact: "Il Vermentino Nero è rarissimo — lo trovi quasi solo sulla costa toscana e in Corsica. Non ha niente a che fare col Vermentino bianco: è un vitigno tutto suo.",
    color: "#2C4A5A",
    gradient: "linear-gradient(170deg, #1A2E3A 0%, #2C4A5A 35%, #5A6B3C 70%, #C9A96E 100%)",
    share: "Sono il Vermentino Nero 🌊🍷 — spirito libero tra terra e mare!",
  },
};

export default function App() {
  const [screen, setScreen] = useState("start");
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState(Object.fromEntries(GRAPES.map(g => [g, 0])));
  const [selectedOption, setSelectedOption] = useState(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [result, setResult] = useState(null);
  const [fadeIn, setFadeIn] = useState(true);
  const [emailError, setEmailError] = useState("");

  useEffect(() => { setFadeIn(true); }, [screen, currentQ]);

  const transition = (callback) => {
    setFadeIn(false);
    setTimeout(() => { callback(); setFadeIn(true); }, 300);
  };

  const handleAnswer = (option) => {
    setSelectedOption(option);
    const newScores = { ...scores };
    Object.keys(option.scores).forEach((key) => { newScores[key] += option.scores[key]; });
    setScores(newScores);
    setTimeout(() => {
      transition(() => {
        setSelectedOption(null);
        if (currentQ < QUESTIONS.length - 1) setCurrentQ(currentQ + 1);
        else setScreen("email");
      });
    }, 400);
  };

  const calculateResult = () => {
    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    return PROFILES[sorted[0][0]];
  };

  const saveLead = (profile) => {
    const leadData = { name, email, profile: profile.name, scores, date: new Date().toISOString() };
    try {
      const existing = JSON.parse(localStorage.getItem("bevotoscano-leads") || "[]");
      existing.push(leadData);
      localStorage.setItem("bevotoscano-leads", JSON.stringify(existing));
    } catch (e) {
      console.log("Lead:", leadData);
    }
  };

  const handleEmailSubmit = () => {
    if (!email || !email.includes("@")) { setEmailError("Inserisci un'email valida"); return; }
    setEmailError("");
    const profile = calculateResult();
    setResult(profile);
    saveLead(profile);
    transition(() => setScreen("result"));
  };

  const handleShare = () => {
    const text = `${result.share}\n\nScopri quale vitigno toscano sei tu 👉 bevotoscano.com`;
    if (navigator.share) {
      navigator.share({ title: "Quale vitigno toscano sei?", text, url: "https://bevotoscano.com" }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text).then(() => alert("Copiato! Incollalo nelle tue stories 🍷")).catch(() => {});
    }
  };

  const handleRestart = () => {
    transition(() => {
      setScreen("start"); setCurrentQ(0); setSelectedOption(null);
      setScores(Object.fromEntries(GRAPES.map(g => [g, 0])));
      setEmail(""); setName(""); setResult(null);
    });
  };

  const progress = ((currentQ + 1) / QUESTIONS.length) * 100;
  const isResult = screen === "result";

  return (
    <div style={{
      minHeight: "100vh",
      background: isResult ? (result?.gradient || COLORS.cream) : `linear-gradient(170deg, ${COLORS.cream} 0%, ${COLORS.warmWhite} 60%, ${COLORS.gold}22 100%)`,
      fontFamily: "'Georgia', serif",
      color: COLORS.text,
      transition: "background 0.8s ease",
      overflowX: "hidden",
    }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        
        .quiz-container {
          max-width: 480px;
          margin: 0 auto;
          padding: 24px 20px;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .fade-in { opacity: 1; transform: translateY(0); transition: opacity 0.4s ease, transform 0.4s ease; }
        .fade-out { opacity: 0; transform: translateY(12px); transition: opacity 0.25s ease, transform 0.25s ease; }

        .brand-header {
          text-align: center;
          padding: 8px 0;
          font-family: 'Playfair Display', serif;
          font-weight: 800;
          font-size: 18px;
          color: ${COLORS.darkWine};
          letter-spacing: 1px;
        }
        .brand-header.light { color: ${COLORS.cream}; }

        /* Start Screen */
        .start-screen {
          flex: 1; display: flex; flex-direction: column;
          justify-content: center; align-items: center; text-align: center; gap: 28px;
        }
        .start-emoji { font-size: 52px; line-height: 1; }
        .start-title {
          font-family: 'Playfair Display', serif; font-size: 34px; font-weight: 800;
          color: ${COLORS.darkWine}; line-height: 1.15; max-width: 340px;
        }
        .start-title em { font-style: italic; color: ${COLORS.wine}; }
        .start-subtitle {
          font-family: 'DM Sans', sans-serif; font-size: 15px;
          color: ${COLORS.lightText}; line-height: 1.6; max-width: 300px;
        }
        .start-btn {
          font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 16px;
          background: ${COLORS.darkWine}; color: ${COLORS.cream};
          border: none; padding: 16px 48px; border-radius: 50px; cursor: pointer;
          letter-spacing: 0.5px; transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 4px 24px ${COLORS.darkWine}33;
        }
        .start-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 32px ${COLORS.darkWine}44; }
        .start-btn:active { transform: translateY(0); }
        .start-note { font-family: 'DM Sans', sans-serif; font-size: 12px; color: ${COLORS.lightText}; opacity: 0.7; }

        /* Progress */
        .progress-bar { width: 100%; height: 3px; background: ${COLORS.darkWine}15; border-radius: 4px; margin: 16px 0 8px; overflow: hidden; }
        .progress-fill { height: 100%; background: linear-gradient(90deg, ${COLORS.wine}, ${COLORS.gold}); border-radius: 4px; transition: width 0.5s ease; }
        .q-counter { font-family: 'DM Sans', sans-serif; font-size: 13px; color: ${COLORS.lightText}; text-align: right; margin-bottom: 24px; }

        /* Question */
        .q-text {
          font-family: 'Playfair Display', serif; font-size: 26px; font-weight: 700;
          color: ${COLORS.darkWine}; line-height: 1.3; margin-bottom: 32px;
        }
        .options { display: flex; flex-direction: column; gap: 12px; flex: 1; }
        .option-btn {
          font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 400;
          text-align: left; padding: 18px 20px; background: white;
          border: 1.5px solid ${COLORS.darkWine}18; border-radius: 14px; cursor: pointer;
          color: ${COLORS.text}; line-height: 1.4; transition: all 0.2s ease;
          box-shadow: 0 2px 8px ${COLORS.darkWine}08;
        }
        .option-btn:hover { border-color: ${COLORS.wine}; background: ${COLORS.wine}08; transform: translateX(4px); }
        .option-btn:active, .option-btn.selected { border-color: ${COLORS.wine}; background: ${COLORS.wine}15; box-shadow: 0 2px 12px ${COLORS.wine}20; }
        .option-btn:disabled { cursor: default; }

        /* Email Screen */
        .email-screen { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 24px; }
        .email-title { font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 700; color: ${COLORS.darkWine}; line-height: 1.3; }
        .email-subtitle { font-family: 'DM Sans', sans-serif; font-size: 15px; color: ${COLORS.lightText}; line-height: 1.5; margin-top: 12px; }
        .input-field {
          font-family: 'DM Sans', sans-serif; font-size: 16px; padding: 16px 18px;
          border: 1.5px solid ${COLORS.darkWine}20; border-radius: 12px;
          background: white; color: ${COLORS.text}; outline: none;
          transition: border-color 0.2s; width: 100%;
        }
        .input-field:focus { border-color: ${COLORS.wine}; }
        .input-field::placeholder { color: ${COLORS.lightText}; opacity: 0.6; }
        .error-text { font-family: 'DM Sans', sans-serif; font-size: 13px; color: ${COLORS.terracotta}; }
        .submit-btn {
          font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 16px;
          background: ${COLORS.darkWine}; color: ${COLORS.cream};
          border: none; padding: 16px; border-radius: 50px; cursor: pointer;
          transition: transform 0.2s; width: 100%;
        }
        .submit-btn:hover { transform: translateY(-1px); }
        .skip-btn {
          font-family: 'DM Sans', sans-serif; font-size: 13px; color: ${COLORS.lightText};
          background: none; border: none; cursor: pointer; text-decoration: underline;
          text-underline-offset: 3px; padding: 8px; align-self: center;
        }

        /* Result Screen */
        .result-screen {
          flex: 1; display: flex; flex-direction: column;
          justify-content: center; align-items: center; text-align: center;
          gap: 20px; padding-top: 40px;
        }
        .result-label {
          font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 500;
          color: ${COLORS.gold}; text-transform: uppercase; letter-spacing: 3px;
        }
        .result-emoji { font-size: 64px; line-height: 1; }
        .result-name { font-family: 'Playfair Display', serif; font-size: 36px; font-weight: 800; color: ${COLORS.cream}; line-height: 1.15; }
        .result-tagline { font-family: 'Playfair Display', serif; font-size: 17px; font-style: italic; color: ${COLORS.gold}; }
        .result-divider { width: 60px; height: 1px; background: ${COLORS.gold}66; }
        .result-desc { font-family: 'DM Sans', sans-serif; font-size: 15px; color: ${COLORS.cream}dd; line-height: 1.7; max-width: 360px; }
        .result-fact {
          font-family: 'DM Sans', sans-serif; font-size: 13px; color: ${COLORS.cream}99;
          line-height: 1.6; max-width: 340px; font-style: italic;
          background: ${COLORS.cream}10; padding: 16px 20px; border-radius: 12px;
          border-left: 3px solid ${COLORS.gold}66;
        }
        .share-btn {
          font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 15px;
          background: ${COLORS.gold}; color: ${COLORS.darkWine};
          border: none; padding: 14px 40px; border-radius: 50px; cursor: pointer;
          transition: transform 0.2s; box-shadow: 0 4px 20px ${COLORS.gold}44;
        }
        .share-btn:hover { transform: translateY(-2px); }
        .restart-btn {
          font-family: 'DM Sans', sans-serif; font-size: 13px; color: ${COLORS.cream}99;
          background: none; border: none; cursor: pointer; text-decoration: underline;
          text-underline-offset: 3px; padding: 8px;
        }
        .result-footer {
          margin-top: 12px; padding: 20px; background: ${COLORS.cream}12; border-radius: 16px;
        }
        .result-footer-text { font-family: 'DM Sans', sans-serif; font-size: 13px; color: ${COLORS.cream}bb; line-height: 1.5; }
        .result-footer-link { color: ${COLORS.gold}; font-weight: 600; text-decoration: none; }
      `}</style>

      <div className="quiz-container">
        <div className={`brand-header ${isResult ? "light" : ""}`}>Bevotoscano</div>

        {/* START */}
        {screen === "start" && (
          <div className={`start-screen ${fadeIn ? "fade-in" : "fade-out"}`}>
            <div className="start-emoji">🍇</div>
            <h1 className="start-title">Quale <em>vitigno toscano</em> sei?</h1>
            <p className="start-subtitle">7 domande per scoprire quale uva autoctona ti rappresenta. Nessuna risposta giusta — solo la tua.</p>
            <button className="start-btn" onClick={() => transition(() => setScreen("quiz"))}>Scoprilo adesso</button>
            <span className="start-note">Tempo: 2 minuti · 6 vitigni possibili</span>
          </div>
        )}

        {/* QUIZ */}
        {screen === "quiz" && (
          <div className={fadeIn ? "fade-in" : "fade-out"} style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            <div className="progress-bar"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
            <div className="q-counter">{currentQ + 1} / {QUESTIONS.length}</div>
            <h2 className="q-text">{QUESTIONS[currentQ].question}</h2>
            <div className="options">
              {QUESTIONS[currentQ].options.map((opt, i) => (
                <button
                  key={`${currentQ}-${i}`}
                  className={`option-btn ${selectedOption === opt ? "selected" : ""}`}
                  onClick={() => !selectedOption && handleAnswer(opt)}
                  disabled={selectedOption !== null}
                >{opt.text}</button>
              ))}
            </div>
          </div>
        )}

        {/* EMAIL */}
        {screen === "email" && (
          <div className={`email-screen ${fadeIn ? "fade-in" : "fade-out"}`}>
            <div>
              <h2 className="email-title">Il tuo vitigno è pronto 🍇</h2>
              <p className="email-subtitle">Lasciaci la tua email per scoprire quale vitigno toscano sei — e per ricevere storie di cantine e vini che non trovi altrove.</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <input type="text" className="input-field" placeholder="Il tuo nome (facoltativo)" value={name} onChange={(e) => setName(e.target.value)} />
              <input type="email" className="input-field" placeholder="La tua email" value={email} onChange={(e) => { setEmail(e.target.value); setEmailError(""); }} />
              {emailError && <span className="error-text">{emailError}</span>}
            </div>
            <button className="submit-btn" onClick={handleEmailSubmit}>Scopri il tuo vitigno</button>
            <button className="skip-btn" onClick={() => { setResult(calculateResult()); transition(() => setScreen("result")); }}>Salta e vedi il risultato</button>
          </div>
        )}

        {/* RESULT */}
        {screen === "result" && result && (
          <div className={`result-screen ${fadeIn ? "fade-in" : "fade-out"}`}>
            <span className="result-label">Il tuo vitigno</span>
            <div className="result-emoji">{result.emoji}</div>
            <h2 className="result-name">{result.name}</h2>
            <p className="result-tagline">{result.tagline}</p>
            <div className="result-divider" />
            <p className="result-desc">{result.description}</p>
            <p className="result-fact">💡 {result.funFact}</p>
            <button className="share-btn" onClick={handleShare}>Condividi nelle stories ✨</button>
            <button className="restart-btn" onClick={handleRestart}>Rifai il quiz</button>
            <div className="result-footer">
              <p className="result-footer-text">
                Bevotoscano racconta i vitigni e le cantine toscane che non trovi su Google.<br />
                <a href="https://bevotoscano.com" className="result-footer-link" target="_blank" rel="noopener">Scopri di più →</a>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
