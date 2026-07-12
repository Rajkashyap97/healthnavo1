const blogs = [
  {
    slug: "manage-diabetes-daily-life",
    title: "10 Simple Habits to Manage Diabetes in Daily Life",
    category: "Endocrinology",
    author: "Dr. Anjali Sharma",
    date: "2026-06-18",
    color: "#B98900",
    excerpt:
      "Small, consistent habits can make a big difference in keeping blood sugar levels steady. Here are ten changes worth making this month.",
    content: [
      "Living well with diabetes is less about big overhauls and more about small, repeatable habits. A consistent wake-up time, a short walk after meals, and mindful portioning of carbohydrates all add up over weeks and months.",
      "Home glucose monitoring, paired with a doctor's periodic review, helps catch patterns early — a spike after a particular meal, or a dip during a busy work day. Bringing this log to your endocrinologist makes each consultation far more useful.",
      "Sleep and stress are often overlooked levers. Poor sleep and chronic stress both push blood sugar upward, so a wind-down routine in the evening is as much a part of diabetes care as diet.",
      "Finally, don't wait for a yearly checkup to raise concerns. A quick video consult when something feels off — unusual fatigue, blurred vision, slow-healing cuts — can catch complications while they're still easy to manage.",
    ],
  },
  {
    slug: "when-to-see-dermatologist-acne",
    title: "When Should You See a Dermatologist for Acne?",
    category: "Dermatology",
    author: "Dr. Rohan Iyer",
    date: "2026-06-10",
    color: "#F2994A",
    excerpt:
      "Most breakouts settle with basic care, but some patterns are a sign it's time to bring in a specialist.",
    content: [
      "Occasional breakouts are normal, but persistent acne that doesn't improve after a few weeks of basic skincare is worth a specialist's attention, especially if it's leaving marks or scars.",
      "Cystic, painful acne under the skin behaves differently from surface-level pimples and usually needs a prescribed routine rather than over-the-counter products.",
      "Sudden changes in an established pattern — new acne after your twenties, or acne that comes with other symptoms like irregular periods — can point to an underlying hormonal cause worth investigating.",
      "A dermatology video consult is often enough for a first assessment: photos of the affected area, a discussion of your routine, and a plan you can start the same day.",
    ],
  },
  {
    slug: "first-trimester-checklist",
    title: "Your First Trimester Checklist: What to Expect",
    category: "Obstetrics & Gynaecology",
    author: "Dr. Meera Nair",
    date: "2026-05-29",
    color: "#C65D42",
    excerpt:
      "From the first missed period to your twelfth week, here's what your care team will typically watch for.",
    content: [
      "The first trimester is when the most rapid development happens, and also when many parents-to-be have the most questions. An early consult confirms the pregnancy, estimates the due date, and flags any immediate concerns.",
      "Routine blood work, a folic acid supplement, and a discussion of foods or activities to moderate are typical parts of an early visit.",
      "Morning sickness, fatigue, and mood shifts are common and usually manageable with simple adjustments — but persistent vomiting or bleeding should always prompt a same-day consult.",
      "Keeping a simple log of symptoms between appointments helps your Ob-Gyn spot patterns quickly during each follow-up.",
    ],
  },
  {
    slug: "migraine-triggers-you-can-control",
    title: "Migraine Triggers You Can Actually Control",
    category: "Neurology",
    author: "Dr. Vikram Rao",
    date: "2026-05-14",
    color: "#3E6FBF",
    excerpt:
      "Not every trigger is avoidable, but a few common ones respond well to small lifestyle changes.",
    content: [
      "Migraines are shaped by a mix of genetics and triggers, and while you can't change the former, several common triggers respond well to attention.",
      "Irregular meals and dehydration are two of the most under-recognised triggers. A consistent eating schedule and steady water intake reduce frequency for many people.",
      "Screen glare, poor sleep, and skipped caffeine (for regular consumers) are worth tracking in a simple diary alongside each episode.",
      "If migraines are increasing in frequency or severity despite these changes, a neurology consult can review whether a preventive medication makes sense.",
    ],
  },
  {
    slug: "heart-healthy-diet-indian-kitchen",
    title: "A Heart-Healthy Diet, Straight From an Indian Kitchen",
    category: "Cardiology",
    author: "Dr. Sanjay Verma",
    date: "2026-04-30",
    color: "#C6404A",
    excerpt:
      "You don't need to give up your favourite dishes — a few swaps go a long way for heart health.",
    content: [
      "Heart-healthy eating doesn't have to mean bland food. Swapping refined oil for smaller quantities of cold-pressed alternatives, and reducing added sugar in tea or sweets, are both manageable first steps.",
      "Dals and legumes, already a staple in most Indian kitchens, are excellent sources of fibre and plant protein that support healthy cholesterol levels.",
      "Reducing sodium is often the hardest change, since it's baked into pickles, papads, and packaged snacks. Gradually cutting back rather than an abrupt switch tends to stick better.",
      "A cardiologist can help translate general advice into numbers that matter for you — target blood pressure, cholesterol, and how often to recheck them.",
    ],
  },
  {
    slug: "child-vaccination-schedule-guide",
    title: "A Parent's Guide to the Child Vaccination Schedule",
    category: "Paediatrics",
    author: "Dr. Kavita Menon",
    date: "2026-04-12",
    color: "#5CA79C",
    excerpt:
      "Keeping track of vaccination timing can feel overwhelming for new parents — here's a simple way to stay on top of it.",
    content: [
      "The first two years carry the bulk of a child's vaccination schedule, with several visits closely spaced together. Keeping a written or digital record makes it far easier to track what's due.",
      "Mild fever or fussiness after a vaccine is common and usually settles within a day. Persistent high fever or unusual symptoms are worth a quick check-in with your paediatrician.",
      "Combination vaccines have reduced the number of individual injections needed, but your paediatrician can walk you through exactly what each visit covers.",
      "If a dose is delayed for any reason, most schedules can be safely resumed without starting over — your paediatrician will guide the catch-up plan.",
    ],
  },
];

export default blogs;

export function getBlogBySlug(slug) {
  return blogs.find((b) => b.slug === slug);
}
