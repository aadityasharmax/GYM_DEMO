/**
 * All page content lives here — edit text/images without touching components.
 */

export const STATS = [
  { count: 500, suffix: "+", label: "Happy Members" },
  { count: 8, suffix: "+", label: "Expert Trainers" },
  { count: 50, suffix: "+", label: "Machines & Racks" },
  { count: 6, suffix: "", label: "Training Programs" },
];

export const ABOUT_POINTS = [
  {
    num: "01",
    title: "World-Class Equipment",
    desc: "Imported machines, Olympic platforms, free-weight zones and dedicated cardio decks.",
  },
  {
    num: "02",
    title: "Certified Coaches",
    desc: "Every trainer is certified and assigned to you personally — form first, ego never.",
  },
  {
    num: "03",
    title: "Nutrition Guidance",
    desc: "Custom diet plans built around your goal — fat loss, muscle gain or athletic performance.",
  },
];

export const PROGRAMS = [
  {
    num: "01",
    title: "Strength Training",
    desc: "Build raw power with progressive overload — squats, deadlifts, presses and more.",
    img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=80",
    alt: "Deadlift strength training",
  },
  {
    num: "02",
    title: "Cardio & Conditioning",
    desc: "Treadmills, cycles, rowers and HIIT circuits that torch fat and build stamina.",
    img: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=800&q=80",
    alt: "Cardio running",
  },
  {
    num: "03",
    title: "CrossFit / Functional",
    desc: "Ropes, boxes, sleds and kettlebells — functional fitness for real-world strength.",
    img: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=800&q=80",
    alt: "CrossFit workout",
  },
  {
    num: "04",
    title: "Zumba & Aerobics",
    desc: "High-energy group sessions that make burning 600 calories feel like a party.",
    img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
    alt: "Zumba dance fitness",
  },
  {
    num: "05",
    title: "Yoga & Mobility",
    desc: "Flexibility, breath-work and recovery sessions to balance the heavy lifting.",
    img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
    alt: "Yoga session",
  },
  {
    num: "06",
    title: "Personal Training",
    desc: "1-on-1 coaching with custom workout & diet plans. Your goal becomes our mission.",
    img: "https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?auto=format&fit=crop&w=800&q=80",
    alt: "Personal training session",
  },
];

export const TRAINERS = [
  {
    name: "Shubham Verma",
    role: "Founder & Head Coach — Strength",
    img: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Rahul Singh",
    role: "Bodybuilding & Hypertrophy",
    img: "https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Priya Sharma",
    role: "Functional & HIIT Specialist",
    img: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Anjali Patel",
    role: "Yoga & Mobility Coach",
    img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=700&q=80",
  },
];

export const PLANS = [
  {
    name: "Monthly",
    price: "1,000",
    period: "/month",
    hot: false,
    features: [
      { text: "Full gym access", included: true },
      { text: "All cardio & strength zones", included: true },
      { text: "Locker facility", included: true },
      { text: "1 free trial day", included: true },
      { text: "Personal training", included: false },
      { text: "Diet plan", included: false },
    ],
  },
  {
    name: "Half-Yearly",
    price: "4,500",
    period: "/6 months",
    hot: true,
    features: [
      { text: "Full gym access", included: true },
      { text: "All group classes included", included: true },
      { text: "Custom diet plan", included: true },
      { text: "Monthly body analysis", included: true },
      { text: "Priority trainer support", included: true },
      { text: "1-on-1 personal training", included: false },
    ],
  },
  {
    name: "Yearly",
    price: "8,000",
    period: "/year",
    hot: false,
    features: [
      { text: "Everything in Half-Yearly", included: true },
      { text: "4 personal training sessions", included: true },
      { text: "Quarterly diet revisions", included: true },
      { text: "Free SHUBH FIT t-shirt", included: true },
      { text: "Freeze option (30 days)", included: true },
      { text: "Best value — save 33%", included: true },
    ],
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Lost 14 kg in 6 months. The trainers here genuinely care — they corrected my form on day one and built my diet chart for free. Best gym in the area, hands down.",
    name: "Amit K.",
    since: "Member since 2024",
  },
  {
    quote:
      "As a woman I was nervous about lifting, but the coaches made me feel completely at home. I deadlift 80 kg now. This place changed my life.",
    name: "Sneha R.",
    since: "Member since 2023",
  },
  {
    quote:
      "Clean equipment, great music, zero ego culture. The evening CrossFit batch is addictive — I haven't missed a session in 4 months.",
    name: "Rohan M.",
    since: "Member since 2025",
  },
  {
    quote:
      "Joined for weight gain — put on 8 kg of solid muscle in one year. The personal training package is worth every rupee.",
    name: "Vikas T.",
    since: "Member since 2024",
  },
];

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "programs", label: "Programs" },
  { id: "trainers", label: "Trainers" },
  { id: "pricing", label: "Pricing" },
  { id: "contact", label: "Contact" },
];
