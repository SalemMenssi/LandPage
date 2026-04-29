export const defaultQuestions = [
  {
    key: "budget_mensuel",
    type: "select",
    label: {
      fr: "Combien depensez-vous actuellement par mois pour le soutien scolaire de votre enfant (cours particuliers, livres, transports) ?",
      en: "How much do you spend monthly on tutoring for your child?",
      ar: "كم تنفق شهريا على الدعم المدرسي لطفلك؟",
    },
    options: {
      fr: ["0-50 DT", "50-100 DT", "100+ DT"],
      en: ["0-50 DT", "50-100 DT", "100+ DT"],
      ar: ["0-50 د.ت", "50-100 د.ت", "100+ د.ت"],
    },
    order: 1,
  },
  {
    key: "difficulte_motivation",
    type: "range",
    label: {
      fr: "Sur une echelle de 1 a 10, a quel point est-il difficile de motiver votre enfant a reviser sans conflit ?",
      en: "On a scale of 1-10, how hard is it to motivate your child to study?",
      ar: "على مقياس 1-10، ما مدى صعوبة تحفيز طفلك دون نزاع؟",
    },
    min: 1,
    max: 10,
    defaultValue: 5,
    order: 2,
  },
  {
    key: "importance_expertise",
    type: "select",
    label: {
      fr: "Le fait que nos scenarios soient concus par des professeurs experts pour garantir le succes est pour vous :",
      en: "Expertly designed scenarios for success are for you:",
      ar: "سيناريوهات مصممة من قبل خبراء، هل يهمك ذلك:",
    },
    options: {
      fr: ["Essentiel", "Rassurant", "Secondaire"],
      en: ["Essential", "Reassuring", "Secondary"],
      ar: ["اساسي", "مطمئن", "ثانوي"],
    },
    order: 3,
  },
  {
    key: "type_acces_prefere",
    type: "select",
    label: {
      fr: "Prefereriez-vous payer pour 1h de cours classique ou un acces illimite 24h/24 a une aventure pedagogique ?",
      en: "Prefer 1h classic lesson or 24/7 unlimited access to an adventure?",
      ar: "هل تفضل حصة كلاسيكية ام وصولا غير محدود للمغامرة؟",
    },
    options: {
      fr: ["Cours classique", "Acces illimite"],
      en: ["Classic lesson", "Unlimited access"],
      ar: ["حصة كلاسيكية", "وصول غير محدود"],
    },
    order: 4,
  },
  {
    key: "perception_tarif",
    type: "select",
    label: {
      fr: "Pour un acces complet a Maieutica, un tarif de 45 DT/mois vous semble-t-il :",
      en: "Is 45 DT/month for full access:",
      ar: "سعر 45 د.ت/شهر يبدو لك:",
    },
    options: {
      fr: ["Tres avantageux", "Equitable", "Trop eleve"],
      en: ["Very advantageous", "Fair", "Too high"],
      ar: ["مناسب جدا", "عادل", "مرتفع"],
    },
    order: 5,
  },
  {
    key: "pret_carte_apres_essai",
    type: "select",
    label: {
      fr: "Si les 15 premiers jours sont gratuits, seriez-vous pret a enregistrer votre carte pour l'abonnement ?",
      en: "Would you register your card after 15 free days?",
      ar: "هل انت مستعد لتسجيل بطاقتك بعد تجربة مجانية؟",
    },
    options: { fr: ["Oui", "Non"], en: ["Yes", "No"], ar: ["نعم", "لا"] },
    order: 6,
  },
  {
    key: "pret_early_bird",
    type: "select",
    label: {
      fr: "Seriez-vous pret a pre-payer un trimestre a 100 DT pour le tarif Early Bird ?",
      en: "Ready to pre-pay 100 DT for Early Bird offer?",
      ar: "هل انت مستعد للدفع المسبق بـ 100 د.ت؟",
    },
    options: { fr: ["Oui", "Non"], en: ["Yes", "No"], ar: ["نعم", "لا"] },
    order: 7,
  },
];
