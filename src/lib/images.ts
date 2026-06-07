/**
 * Centralized image configuration for ZenithCare Prime theme.
 *
 * Replace these URLs with your own clinic photography for production.
 * All images are organized by section for easy customization.
 *
 * Recommended sizes:
 * - Hero images: 1200×1500px (portrait) or 1200×800px (landscape)
 * - Doctor photos: 800×1000px (portrait, 4:5)
 * - Blog thumbnails: 1200×750px (16:10)
 * - Testimonial avatars: 400×400px (square)
 */

export const images = {
  hero: {
    main: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&q=80",
    doctorCard: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&q=80",
  },

  whyUs: {
    interior: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=1000&q=80",
  },

  doctors: {
    "amelia-hartono": "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80",
    "surya-wibawa": "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80",
    "salsa-pradipta": "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&q=80",
    "putri-anjani": "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&q=80",
    "nadira-larasati": "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&q=80",
    "marco-tanu": "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=800&q=80",
  } as Record<string, string>,

  blog: {
    "heart-health-30s": "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=1200&q=80",
    "kids-immunity": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=1200&q=80",
    "mindful-mornings": "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=1200&q=80",
    "smile-confidence": "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1200&q=80",
    "screen-eyes": "https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?w=1200&q=80",
    "back-pain-desk": "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&q=80",
  } as Record<string, string>,

  testimonials: {
    "diana-kusuma": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
    "aditya-pranata": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    "rina-marlina": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
  } as Record<string, string>,
} as const;
