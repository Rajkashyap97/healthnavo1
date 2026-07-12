// Master specialty list. tab = folder-tab color used across cards (the site's signature element).
const specialties = [
  {
    slug: "general-physician",
    name: "General Physician",
    short: "GP",
    icon: "🩺",
    tab: "#1D8A82",
    blurb: "Round-the-clock care for fever, infections, checkups and everyday health concerns.",
    long:
      "General Physicians are your first stop for most health concerns — fevers, infections, fatigue, allergies, and routine checkups. They diagnose, treat, and refer you onward when a specialist is needed, making them the fastest way to get a clear next step.",
    subSpecialties: ["Internal Medicine", "Preventive Health", "Travel Medicine", "Chronic Disease Care"],
    treats: ["Fever & flu", "Body ache", "Allergies", "Annual health checkups", "Weakness & fatigue"],
  },
  {
    slug: "obstetrics-gynaecology",
    name: "Obstetrics & Gynaecology",
    short: "Ob-Gyn",
    icon: "🤰",
    tab: "#C65D42",
    blurb: "Pregnancy care, women's health and fertility guidance from experienced Ob-Gyns.",
    long:
      "Our Obstetricians and Gynaecologists support women through every life stage — periods and PCOS, fertility planning, pregnancy trimester by trimester, and post-delivery recovery. Many also run our Momverse pregnancy-tracking content.",
    subSpecialties: ["High-risk Pregnancy", "Infertility", "PCOS/PCOD", "Menopause Care"],
    treats: ["Irregular periods", "Pregnancy care", "PCOS/PCOD", "Menopause", "Fertility concerns"],
  },
  {
    slug: "dermatology",
    name: "Dermatology",
    short: "Dermatologist",
    icon: "🧴",
    tab: "#F2994A",
    blurb: "Skin, hair and nail care for acne, pigmentation, hair fall and more.",
    long:
      "Dermatologists diagnose and treat skin, hair, and nail conditions — from acne and pigmentation to hair fall and chronic skin disorders like eczema and psoriasis. Many concerns can be assessed over video with photos of the affected area.",
    subSpecialties: ["Cosmetic Dermatology", "Trichology (Hair)", "Paediatric Dermatology", "Allergy & Eczema"],
    treats: ["Acne & scars", "Hair fall", "Pigmentation", "Eczema & psoriasis", "Skin allergies"],
  },
  {
    slug: "paediatrics",
    name: "Paediatrics",
    short: "Paediatrician",
    icon: "🧸",
    tab: "#5CA79C",
    blurb: "Complete child healthcare from newborn care to teenage growth concerns.",
    long:
      "Paediatricians care for infants, children, and teens — vaccinations, growth tracking, nutrition, and common childhood illnesses. Video consults work especially well for follow-ups and minor concerns, saving families a clinic visit.",
    subSpecialties: ["Neonatal Care", "Vaccination", "Growth & Nutrition", "Paediatric Allergy"],
    treats: ["Vaccination schedules", "Growth concerns", "Cold & cough", "Nutrition advice", "Newborn care"],
  },
  {
    slug: "psychiatry",
    name: "Psychiatry",
    short: "Psychiatrist",
    icon: "🧠",
    tab: "#8E6BC7",
    blurb: "Confidential support for anxiety, depression, sleep and mental wellbeing.",
    long:
      "Psychiatrists help with anxiety, depression, sleep disorders, and stress-related concerns, offering both therapy guidance and medication management where needed. Online consults offer added privacy for a first conversation.",
    subSpecialties: ["Anxiety & Depression", "Sleep Disorders", "De-addiction", "Adolescent Mental Health"],
    treats: ["Anxiety", "Depression", "Insomnia", "Stress management", "Panic attacks"],
  },
  {
    slug: "neurology",
    name: "Neurology",
    short: "Neurologist",
    icon: "⚡",
    tab: "#3E6FBF",
    blurb: "Specialist care for migraines, seizures, nerve pain and memory concerns.",
    long:
      "Neurologists diagnose and manage disorders of the brain, spine, and nerves — chronic migraines, seizures, nerve pain, tremors, and memory concerns. Many follow-ups and medication reviews are well suited to video consultation.",
    subSpecialties: ["Headache & Migraine Clinic", "Epilepsy Care", "Stroke Follow-up", "Movement Disorders"],
    treats: ["Migraines", "Seizures", "Nerve pain", "Memory loss", "Tremors"],
  },
  {
    slug: "endocrinology",
    name: "Endocrinology",
    short: "Endocrinologist",
    icon: "🩸",
    tab: "#B98900",
    blurb: "Diabetes, thyroid and hormonal health managed by specialist endocrinologists.",
    long:
      "Endocrinologists manage hormonal conditions such as diabetes, thyroid disorders, PCOS, and vitamin deficiencies. Regular remote check-ins pair well with our Diabetes Management Tool for ongoing tracking between visits.",
    subSpecialties: ["Diabetes Care", "Thyroid Disorders", "PCOS", "Vitamin D & B12 Deficiency"],
    treats: ["Diabetes", "Thyroid imbalance", "Weight-related hormone issues", "Vitamin deficiency"],
  },
  {
    slug: "cardiology",
    name: "Cardiology",
    short: "Cardiologist",
    icon: "❤️",
    tab: "#C6404A",
    blurb: "Heart health checkups, BP management and post-cardiac care.",
    long:
      "Cardiologists manage heart health — blood pressure, cholesterol, chest discomfort, and post-cardiac-event follow-up. Video consults are ideal for medication reviews and reading reports together.",
    subSpecialties: ["Hypertension Clinic", "Preventive Cardiology", "Post-Cardiac Care", "Cholesterol Management"],
    treats: ["High blood pressure", "Chest pain", "Palpitations", "Cholesterol", "Post-surgery follow-up"],
  },
  {
    slug: "gastroenterology",
    name: "Gastroenterology",
    short: "Gastroenterologist",
    icon: "🫃",
    tab: "#7A8B3F",
    blurb: "Digestive health experts for acidity, IBS, liver and stomach concerns.",
    long:
      "Gastroenterologists treat digestive concerns — acidity, bloating, IBS, liver conditions, and stomach pain. Diet counselling and report reviews are especially convenient over video.",
    subSpecialties: ["Liver Clinic", "IBS & IBD", "Acid Reflux Clinic", "Nutrition & Diet Counselling"],
    treats: ["Acidity & reflux", "Bloating", "IBS", "Liver concerns", "Stomach pain"],
  },
  {
    slug: "covid-consult",
    name: "COVID Consult",
    short: "COVID Care",
    icon: "😷",
    tab: "#5A5A5A",
    blurb: "Quick teleconsultation for COVID symptoms, testing guidance and home care.",
    long:
      "Our COVID Consult connects you with a doctor for symptom assessment, testing guidance, and a home-care plan — without stepping outside when you may be infectious.",
    subSpecialties: ["Symptom Triage", "Home Isolation Guidance", "Post-COVID Care"],
    treats: ["Fever & cough", "Loss of smell/taste", "Testing guidance", "Home isolation plan", "Post-COVID fatigue"],
  },
  {
    slug: "orthopaedics",
    name: "Orthopaedics",
    short: "Orthopaedician",
    icon: "🦴",
    tab: "#4C7A8C",
    blurb: "Bone, joint and muscle care for pain, injuries and mobility issues.",
    long:
      "Orthopaedicians treat bones, joints, and muscles — back pain, arthritis, sports injuries, and post-fracture follow-up. Many review X-rays and plan physiotherapy over a video consult.",
    subSpecialties: ["Joint & Knee Clinic", "Sports Injury", "Spine Care", "Fracture Follow-up"],
    treats: ["Back pain", "Joint pain", "Arthritis", "Sports injuries", "Fracture follow-up"],
  },
  {
    slug: "family-physician",
    name: "Family Physician",
    short: "Family Physician",
    icon: "👨‍👩‍👧",
    tab: "#2F8F6B",
    blurb: "One doctor for the whole family — from kids to grandparents.",
    long:
      "Family Physicians take care of every generation under one roof — children's coughs, a parent's blood pressure, and a grandparent's diabetes — building continuity of care over time.",
    subSpecialties: ["Whole-family Care", "Chronic Condition Management", "Preventive Screening"],
    treats: ["General illness", "Chronic disease follow-up", "Preventive screening", "Family health planning"],
  },
  {
    slug: "ent",
    name: "ENT",
    short: "ENT Specialist",
    icon: "👂",
    tab: "#A0522D",
    blurb: "Ear, nose and throat care for infections, sinus and hearing concerns.",
    long:
      "ENT Specialists treat ear, nose, and throat conditions — sinus infections, tonsillitis, hearing concerns, and chronic cold. Many issues can be triaged on video before deciding if an in-person exam is needed.",
    subSpecialties: ["Sinus Clinic", "Hearing Care", "Throat & Voice", "Allergy (ENT)"],
    treats: ["Sinusitis", "Sore throat", "Ear pain", "Hearing loss", "Chronic cold"],
  },
];

export default specialties;

export function getSpecialtyBySlug(slug) {
  return specialties.find((s) => s.slug === slug);
}
