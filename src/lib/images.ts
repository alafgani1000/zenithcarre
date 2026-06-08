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
    main: "https://placehold.co/1200x600?text=Photo",
    doctorCard: "https://placehold.co/200x200?text=Photo",
  },

  whyUs: {
    interior: "https://placehold.co/1000x1000?text=Photo",
  },

  doctors: {
    "amelia-hartono": "https://placehold.co/800x800?text=Photo",
    "surya-wibawa": "https://placehold.co/800x800?text=Photo",
    "salsa-pradipta": "https://placehold.co/800x800?text=Photo",
    "putri-anjani": "https://placehold.co/800x800?text=Photo",
    "nadira-larasati": "https://placehold.co/800x800?text=Photo",
    "marco-tanu": "https://placehold.co/800x800?text=Photo",
  } as Record<string, string>,

  blog: {
    "heart-health-30s": "https://placehold.co/1200x600?text=Photo",
    "kids-immunity": "https://placehold.co/1200x600?text=Photo",
    "mindful-mornings": "https://placehold.co/1200x600?text=Photo",
    "smile-confidence": "https://placehold.co/1200x600?text=Photo",
    "screen-eyes": "https://placehold.co/1200x600?text=Photo",
    "back-pain-desk": "https://placehold.co/1200x600?text=Photo",
  } as Record<string, string>,

  testimonials: {
    "diana-kusuma": "https://placehold.co/400x400?text=Photo",
    "aditya-pranata": "https://placehold.co/400x400?text=Photo",
    "rina-marlina": "https://placehold.co/400x400?text=Photo",
  } as Record<string, string>,
} as const;
