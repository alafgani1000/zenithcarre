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
    photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80",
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
    photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80",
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
    photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&q=80",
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
    photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&q=80",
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
    photo: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&q=80",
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
    photo: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=800&q=80",
    category: "Specialist",
  },
];

export const posts = [
  {
    slug: "heart-health-30s",
    title: "Heart health checks you should not skip in your 30s",
    excerpt: "Five simple screenings that quietly protect decades of life ahead.",
    category: "Cardiology",
    date: "May 18, 2026",
    readTime: "6 min",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=1200&q=80",
  },
  {
    slug: "kids-immunity",
    title: "Building kids' immunity through the seasons",
    excerpt: "What pediatricians actually recommend — beyond the vitamin aisle.",
    category: "Pediatrics",
    date: "May 12, 2026",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=1200&q=80",
  },
  {
    slug: "mindful-mornings",
    title: "Mindful mornings: a 10-minute routine that lowers stress",
    excerpt: "A psychologist-designed micro-ritual that fits before your first coffee.",
    category: "Mental Health",
    date: "May 04, 2026",
    readTime: "4 min",
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=1200&q=80",
  },
  {
    slug: "smile-confidence",
    title: "The new science of confident smiles",
    excerpt: "What cosmetic dentistry can — and shouldn't — try to fix.",
    category: "Dental",
    date: "Apr 27, 2026",
    readTime: "7 min",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1200&q=80",
  },
  {
    slug: "screen-eyes",
    title: "Screen time and your eyes: a doctor's honest guide",
    excerpt: "The 20-20-20 rule, blue light myths, and what actually helps.",
    category: "Ophthalmology",
    date: "Apr 18, 2026",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?w=1200&q=80",
  },
  {
    slug: "back-pain-desk",
    title: "Back pain from desk work? Start with these 4 moves",
    excerpt: "Orthopedic-approved exercises you can do during a coffee break.",
    category: "Orthopedics",
    date: "Apr 09, 2026",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&q=80",
  },
];

export const testimonials = [
  {
    name: "Diana Kusuma",
    role: "Patient · 2 years",
    rating: 5,
    text: "The team at MediCare Prime made me feel genuinely cared for. The space is beautiful and the doctors actually listen.",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
  },
  {
    name: "Aditya Pranata",
    role: "Patient · 5 years",
    rating: 5,
    text: "Booking online took less than a minute and they followed up by WhatsApp. Best healthcare experience I've had in Jakarta.",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
  },
  {
    name: "Rina Marlina",
    role: "Mother of two",
    rating: 5,
    text: "Dr. Nadira is incredible with my kids. The pediatric waiting area is calm, warm, and feels like a cozy living room.",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
  },
];

export const stats = [
  { label: "Happy patients", value: "10,000+" },
  { label: "Board-certified doctors", value: "25+" },
  { label: "Years of care", value: "15" },
  { label: "Google rating", value: "4.9" },
];
