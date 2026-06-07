import {
  Heart,
  Brain,
  Bone,
  Stethoscope,
  Smile,
  Baby,
  Eye,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { images } from "./images";

export type Service = {
  slug: string;
  name: string;
  icon: LucideIcon;
  short: string;
  description: string;
  duration: string;
  priceRange: string;
  doctors: string[];
  category: "Specialist" | "General" | "Dental";
};

export const services: Service[] = [
  {
    slug: "cardiology",
    name: "Cardiology",
    icon: Heart,
    short: "Comprehensive heart care, screenings & rehabilitation.",
    description:
      "ECG, echocardiography, stress tests and ongoing cardiovascular care led by board-certified cardiologists.",
    duration: "45–60 min",
    priceRange: "$80 – $220",
    doctors: ["Dr. Amelia Hartono", "Dr. Reza Pratama"],
    category: "Specialist",
  },
  {
    slug: "neurology",
    name: "Neurology",
    icon: Brain,
    short: "Care for the brain, spine and nervous system.",
    description:
      "Diagnosis and treatment of migraines, epilepsy, stroke recovery, and neurodegenerative conditions.",
    duration: "45 min",
    priceRange: "$90 – $240",
    doctors: ["Dr. Surya Wibawa"],
    category: "Specialist",
  },
  {
    slug: "orthopedics",
    name: "Orthopedics",
    icon: Bone,
    short: "Bones, joints and sports recovery.",
    description:
      "Sports injuries, fracture care, joint replacement consultation and rehabilitation planning.",
    duration: "45 min",
    priceRange: "$85 – $260",
    doctors: ["Dr. Marco Tanu"],
    category: "Specialist",
  },
  {
    slug: "internal-medicine",
    name: "Internal Medicine",
    icon: Stethoscope,
    short: "Whole-body general care for adults.",
    description:
      "Annual physicals, chronic disease management, preventive care and lab work-ups.",
    duration: "30 min",
    priceRange: "$50 – $140",
    doctors: ["Dr. Putri Anjani", "Dr. Hadi Mulia"],
    category: "General",
  },
  {
    slug: "dental",
    name: "Dental & Oral",
    icon: Smile,
    short: "Cleaning, cosmetic dentistry & orthodontics.",
    description:
      "Routine cleanings, whitening, veneers, root canals and Invisalign-style aligners.",
    duration: "30–90 min",
    priceRange: "$40 – $1,200",
    doctors: ["Dr. Salsa Pradipta"],
    category: "Dental",
  },
  {
    slug: "pediatrics",
    name: "Pediatrics",
    icon: Baby,
    short: "Gentle care for newborns, children & teens.",
    description:
      "Well-child visits, vaccinations, growth tracking and supportive parental guidance.",
    duration: "30 min",
    priceRange: "$45 – $130",
    doctors: ["Dr. Nadira Larasati"],
    category: "Specialist",
  },
  {
    slug: "ophthalmology",
    name: "Ophthalmology",
    icon: Eye,
    short: "Vision exams, screenings and surgery referrals.",
    description:
      "Comprehensive eye exams, glaucoma & diabetic retinopathy screening, contact lens fitting.",
    duration: "30 min",
    priceRange: "$60 – $180",
    doctors: ["Dr. Yusuf Akmal"],
    category: "Specialist",
  },
  {
    slug: "mental-health",
    name: "Psychology & Mental Health",
    icon: Sparkles,
    short: "Therapy, counselling and stress management.",
    description:
      "Individual counselling, cognitive behavioural therapy and corporate wellness consultations.",
    duration: "60 min",
    priceRange: "$70 – $180",
    doctors: ["Dr. Larissa Damayanti"],
    category: "Specialist",
  },
];

export type Doctor = {
  id: string;
  name: string;
  title: string;
  specialty: string;
  subSpecialty?: string;
  rating: number;
  reviews: number;
  days: string[];
  hours: string;
  available: boolean;
  bio: string;
  education: string[];
  experience: string;
  photo: string;
  category: "General" | "Specialist" | "Dental";
};

export const doctors: Doctor[] = [
  {
    id: "amelia-hartono",
    name: "Dr. Amelia Hartono",
    title: "MD, FACC",
    specialty: "Cardiology",
    subSpecialty: "Interventional Cardiology",
    rating: 4.9,
    reviews: 312,
    days: ["Mon", "Wed", "Fri"],
    hours: "09:00 – 15:00",
    available: true,
    bio: "Dr. Amelia is a senior interventional cardiologist with a special interest in women's heart health and post-operative rehabilitation. Patients describe her as warm, attentive and remarkably thorough.",
    education: [
      "MD — University of Indonesia, 2008",
      "Cardiology Fellowship — Singapore General Hospital",
      "Interventional Cardiology — Cleveland Clinic",
    ],
    experience: "15+ years",
    photo: images.doctors["amelia-hartono"],
    category: "Specialist",
  },
  {
    id: "surya-wibawa",
    name: "Dr. Surya Wibawa",
    title: "MD, PhD",
    specialty: "Neurology",
    rating: 4.8,
    reviews: 188,
    days: ["Tue", "Thu", "Sat"],
    hours: "10:00 – 17:00",
    available: true,
    bio: "Specialist in stroke recovery and movement disorders, Dr. Surya combines deep diagnostic precision with a calm, reassuring manner.",
    education: [
      "MD — Universitas Gadjah Mada",
      "PhD Neuroscience — Kyoto University",
    ],
    experience: "12 years",
    photo: images.doctors["surya-wibawa"],
    category: "Specialist",
  },
  {
    id: "salsa-pradipta",
    name: "Dr. Salsa Pradipta",
    title: "DDS",
    specialty: "Dental & Oral",
    subSpecialty: "Cosmetic Dentistry",
    rating: 5.0,
    reviews: 421,
    days: ["Mon", "Tue", "Thu", "Fri"],
    hours: "08:00 – 16:00",
    available: true,
    bio: "Dr. Salsa is known for delivering picture-perfect smiles with virtually painless procedures. Her practice emphasises minimally invasive cosmetic work.",
    education: ["DDS — University of Melbourne", "Invisalign Certified Provider"],
    experience: "10 years",
    photo: images.doctors["salsa-pradipta"],
    category: "Dental",
  },
  {
    id: "putri-anjani",
    name: "Dr. Putri Anjani",
    title: "MD",
    specialty: "Internal Medicine",
    rating: 4.9,
    reviews: 256,
    days: ["Mon", "Wed", "Fri", "Sat"],
    hours: "07:30 – 14:00",
    available: false,
    bio: "Dr. Putri is a trusted family physician focused on preventive care, chronic disease management and lifestyle medicine.",
    education: ["MD — Universitas Indonesia, 2013"],
    experience: "11 years",
    photo: images.doctors["putri-anjani"],
    category: "General",
  },
  {
    id: "nadira-larasati",
    name: "Dr. Nadira Larasati",
    title: "MD",
    specialty: "Pediatrics",
    rating: 4.9,
    reviews: 367,
    days: ["Tue", "Wed", "Thu", "Sat"],
    hours: "09:00 – 16:00",
    available: true,
    bio: "Beloved by parents across Jakarta, Dr. Nadira pairs gentle bedside manner with evidence-based pediatric care.",
    education: ["MD — Padjadjaran University", "Pediatric Residency — RSCM"],
    experience: "9 years",
    photo: images.doctors["nadira-larasati"],
    category: "Specialist",
  },
  {
    id: "marco-tanu",
    name: "Dr. Marco Tanu",
    title: "MD, FRCS",
    specialty: "Orthopedics",
    subSpecialty: "Sports Medicine",
    rating: 4.7,
    reviews: 142,
    days: ["Mon", "Thu", "Fri"],
    hours: "11:00 – 18:00",
    available: true,
    bio: "Dr. Marco serves recreational athletes and weekend warriors with a return-to-play philosophy grounded in modern rehab science.",
    education: ["MD — University of New South Wales", "FRCS — Royal College of Surgeons"],
    experience: "13 years",
    photo: images.doctors["marco-tanu"],
    category: "Specialist",
  },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
  content: string;
};

export const posts: Post[] = [
  {
    slug: "heart-health-30s",
    title: "Heart health checks you should not skip in your 30s",
    excerpt: "Five simple screenings that quietly protect decades of life ahead.",
    category: "Cardiology",
    date: "May 18, 2026",
    readTime: "6 min",
    image: images.blog["heart-health-30s"],
    author: "Dr. Amelia Hartono",
    content: `Your 30s might feel early for cardiac check-ups, but silent risk factors—elevated cholesterol, borderline blood pressure, early insulin resistance—often take root in this decade.\n\n## Why your 30s matter\n\nHeart disease remains the #1 cause of death globally. By the time symptoms appear, arterial damage may already be significant. The good news: early detection through routine screening changes outcomes dramatically.\n\n## The five checks\n\n### 1. Lipid Panel\nA simple blood test measures your total cholesterol, LDL ("bad"), HDL ("good"), and triglycerides. Ideally done fasting, every 4–6 years starting at age 20—but annually if you have risk factors.\n\n### 2. Blood Pressure Measurement\nHypertension is often called the "silent killer." A reading above 130/80 mmHg warrants lifestyle changes and follow-up. Get measured at every clinic visit.\n\n### 3. Fasting Blood Glucose\nPre-diabetes affects millions without their knowledge. A fasting glucose above 100 mg/dL or HbA1c above 5.7% signals the need for intervention.\n\n### 4. Body Composition Assessment\nBMI alone can be misleading. Waist circumference and body fat percentage give a more accurate picture of cardiovascular risk.\n\n### 5. Resting ECG\nA baseline electrocardiogram in your 30s provides a reference for future comparison. Quick, painless, and invaluable.\n\n## Take action\n\nBook your annual health screening at ZenithCare Prime. Our cardiology team will guide you through a personalised prevention plan based on your results.`,
  },
  {
    slug: "kids-immunity",
    title: "Building kids' immunity through the seasons",
    excerpt: "What pediatricians actually recommend — beyond the vitamin aisle.",
    category: "Pediatrics",
    date: "May 12, 2026",
    readTime: "5 min",
    image: images.blog["kids-immunity"],
    author: "Dr. Nadira Larasati",
    content: `Every parent worries about their child catching yet another cold. While supplements line pharmacy shelves with bold immunity claims, the evidence points to simpler, more sustainable strategies.\n\n## Sleep is the foundation\n\nChildren aged 3–5 need 10–13 hours of sleep; ages 6–12 need 9–12 hours. Sleep deprivation directly suppresses immune function. Establish a consistent bedtime routine — this is the single most impactful change you can make.\n\n## Nutrition over supplements\n\nA varied diet rich in fruits, vegetables, whole grains, and lean protein provides everything a healthy child's immune system needs. Key nutrients include:\n\n- **Vitamin C**: Citrus, strawberries, bell peppers\n- **Zinc**: Lean meats, legumes, seeds\n- **Vitamin D**: Sunlight exposure, fortified foods, oily fish\n- **Probiotics**: Yogurt, kefir, tempeh\n\n## Outdoor play matters\n\nRegular physical activity — ideally 60 minutes daily — boosts immune cell circulation. Outdoor play adds the benefit of sunlight for vitamin D synthesis and exposure to diverse microorganisms that train the immune system.\n\n## Vaccinations\n\nStaying up to date with the recommended vaccination schedule remains the single most effective immune intervention available. Talk to your pediatrician if you have questions about timing or catch-up schedules.\n\n## When to see a doctor\n\nFrequent infections (more than 8 ear infections per year, recurrent pneumonia, or infections requiring IV antibiotics) may warrant an immune evaluation.`,
  },
  {
    slug: "mindful-mornings",
    title: "Mindful mornings: a 10-minute routine that lowers stress",
    excerpt: "A psychologist-designed micro-ritual that fits before your first coffee.",
    category: "Mental Health",
    date: "May 04, 2026",
    readTime: "4 min",
    image: images.blog["mindful-mornings"],
    author: "Dr. Larissa Damayanti",
    content: `The way you start your morning sets the neurochemical tone for the entire day. Research shows that even 10 minutes of intentional morning practice reduces cortisol levels, improves focus, and enhances emotional regulation.\n\n## The 10-minute framework\n\n### Minutes 1–3: Body scan breathing\n\nSit comfortably. Close your eyes. Take three slow breaths, then scan from the crown of your head to your toes, noticing sensations without judgment. This activates the parasympathetic nervous system.\n\n### Minutes 4–6: Gratitude journaling\n\nWrite three specific things you're grateful for. Be concrete: "The warm sunlight through my window" rather than "my family." Specificity activates stronger positive neural pathways.\n\n### Minutes 7–9: Intention setting\n\nChoose one word or phrase for the day. Not a to-do list item, but a quality you want to embody: "patience," "curiosity," "presence." Research shows that intention priming affects behaviour throughout the day.\n\n### Minute 10: Mindful sipping\n\nPrepare your morning drink — coffee, tea, warm water — and drink the first few sips with full attention. Notice temperature, flavour, sensation. This bridges your practice into everyday activity.\n\n## Why it works\n\nThis sequence targets three systems: the body (breathing), the mind (journaling), and behaviour (intention). Together, they create a buffer against the stress response that typically activates the moment we reach for our phones.\n\n## Getting started\n\nStart with just the breathing portion if 10 minutes feels like too much. Consistency matters more than duration.`,
  },
  {
    slug: "smile-confidence",
    title: "The new science of confident smiles",
    excerpt: "What cosmetic dentistry can — and shouldn't — try to fix.",
    category: "Dental",
    date: "Apr 27, 2026",
    readTime: "7 min",
    image: images.blog["smile-confidence"],
    author: "Dr. Salsa Pradipta",
    content: `Cosmetic dentistry has advanced dramatically, but not every smile needs to look like a Hollywood veneer set. The best outcomes balance aesthetics with natural harmony.\n\n## Understanding your smile\n\nYour smile involves more than teeth. Lip line, gum display, facial symmetry, and tooth proportions all contribute to how your smile is perceived. A good cosmetic dentist evaluates all of these.\n\n## Popular procedures\n\n### Teeth whitening\nProfessional whitening can brighten teeth by 2–8 shades in a single session. It's safe, effective, and the most requested cosmetic dental procedure worldwide.\n\n### Porcelain veneers\nThin shells bonded to the front of teeth can correct colour, shape, and minor alignment issues. Modern veneers are ultra-thin (0.3mm) and require minimal tooth preparation.\n\n### Clear aligners\nInvisalign-style aligners can correct mild to moderate crowding and spacing in 6–18 months without traditional braces.\n\n### Gum contouring\nExcessive gum display ("gummy smile") can be corrected with laser gum reshaping — a quick, minimally invasive procedure.\n\n## What to think twice about\n\n- **Over-whitening**: Teeth that are too white look artificial and can cause sensitivity\n- **Unnecessary veneers**: Healthy teeth should be preserved when possible\n- **Instagram-driven expectations**: Social media filters create unrealistic standards\n- **Instagram-driven expectations**: Social media filters create unrealistic standards\n\n## Our philosophy\n\nAt ZenithCare Prime Dental, we believe in enhancement, not transformation. Your smile should look like the best version of *you*.`,
  },
  {
    slug: "screen-eyes",
    title: "Screen time and your eyes: a doctor's honest guide",
    excerpt: "The 20-20-20 rule, blue light myths, and what actually helps.",
    category: "Ophthalmology",
    date: "Apr 18, 2026",
    readTime: "5 min",
    image: images.blog["screen-eyes"],
    author: "Dr. Yusuf Akmal",
    content: `We spend an average of 7+ hours daily looking at screens. While this won't make you blind, it does cause real, treatable discomfort — and some preventable long-term effects.\n\n## Digital eye strain is real\n\nSymptoms include dry eyes, headaches, blurred vision, and neck pain. The cause isn't radiation — it's reduced blinking (we blink 66% less while staring at screens) and sustained near-focus.\n\n## The 20-20-20 rule\n\nEvery 20 minutes, look at something 20 feet away for 20 seconds. This relaxes the ciliary muscle and encourages blinking. It's simple, free, and evidence-backed.\n\n## Blue light: separating fact from fiction\n\n### The myth\nBlue light from screens causes permanent eye damage and macular degeneration.\n\n### The reality\nScreens emit far less blue light than sunlight. There's no strong evidence linking screen blue light to retinal damage. However, blue light exposure before bed *does* suppress melatonin and disrupt sleep.\n\n### The recommendation\n- Blue light glasses: optional for comfort, not medically necessary\n- Night mode on devices: helpful for sleep, not for eye health\n- Sunglasses outdoors: far more important than blue light filters\n\n## What actually protects your eyes\n\n1. **Regular eye exams** — annually if you're over 40 or wear corrective lenses\n2. **Proper lighting** — match screen brightness to ambient light\n3. **Ergonomic positioning** — screen at arm's length, slightly below eye level\n4. **Artificial tears** — preservative-free drops for dry eye relief\n5. **Outdoor time** — natural light exposure reduces myopia progression in children`,
  },
  {
    slug: "back-pain-desk",
    title: "Back pain from desk work? Start with these 4 moves",
    excerpt: "Orthopedic-approved exercises you can do during a coffee break.",
    category: "Orthopedics",
    date: "Apr 09, 2026",
    readTime: "5 min",
    image: images.blog["back-pain-desk"],
    author: "Dr. Marco Tanu",
    content: `Prolonged sitting is the new smoking for your spine. But you don't need a gym membership or an hour of yoga to fight back. These four moves take 5 minutes and can be done at your desk.\n\n## Why desk work hurts\n\nSitting for 8+ hours compresses spinal discs, tightens hip flexors, weakens glutes, and rounds the upper back. Over time, this creates a predictable pattern of pain: lower back, between the shoulder blades, and neck.\n\n## The 4-move reset\n\n### 1. Cat-cow stretch (60 seconds)\nStand behind your chair, hands on the backrest. Alternate between arching your back (cow) and rounding it (cat). This mobilises the entire spine.\n\n### 2. Hip flexor stretch (60 seconds per side)\nStep one foot forward into a lunge, keeping your back knee straight. Push your hips forward until you feel a stretch in the front of your back thigh. Tight hip flexors are the #1 contributor to desk-related back pain.\n\n### 3. Thoracic rotation (60 seconds per side)\nSit sideways on your chair. Hold the backrest with both hands and gently rotate your upper body toward it. Hold for 5 breaths, then switch sides.\n\n### 4. Glute bridges (60 seconds)\nLie on the floor (or use a yoga mat). Knees bent, feet flat. Lift your hips toward the ceiling, squeeze your glutes at the top, and lower slowly. This reactivates the muscles that sitting shuts off.\n\n## Prevention checklist\n\n- Stand or walk for 5 minutes every hour\n- Set your monitor at eye level\n- Use a chair with lumbar support\n- Consider a standing desk for part of the day\n- Strengthen your core 2–3 times per week\n\n## When to see a specialist\n\nIf pain persists beyond 2 weeks, radiates down your leg, or is accompanied by numbness or tingling, book an appointment with our orthopedic team.`,
  },
];

export const testimonials = [
  {
    name: "Diana Kusuma",
    role: "Patient · 2 years",
    rating: 5,
    text: "The team at ZenithCare Prime made me feel genuinely cared for. The space is beautiful and the doctors actually listen.",
    photo: images.testimonials["diana-kusuma"],
  },
  {
    name: "Aditya Pranata",
    role: "Patient · 5 years",
    rating: 5,
    text: "Booking online took less than a minute and they followed up by WhatsApp. Best healthcare experience I've had in Jakarta.",
    photo: images.testimonials["aditya-pranata"],
  },
  {
    name: "Rina Marlina",
    role: "Mother of two",
    rating: 5,
    text: "Dr. Nadira is incredible with my kids. The pediatric waiting area is calm, warm, and feels like a cozy living room.",
    photo: images.testimonials["rina-marlina"],
  },
];

export const stats = [
  { label: "Happy patients", value: "10,000+" },
  { label: "Board-certified doctors", value: "25+" },
  { label: "Years of care", value: "15" },
  { label: "Google rating", value: "4.9" },
];
