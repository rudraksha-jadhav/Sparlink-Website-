export const siteConfig = {
  name: "SparLink",
  title: "SparLink — Find Your Next Round",
  tagline: "FIND. TRAIN. TRUST.",
  description:
    "SparLink connects combat-sports athletes with compatible sparring partners beyond their usual gym.",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://sparlink.com",
  ogImage: "/images/hero-fighter.jpg",
  hero: {
    headlineLine1: "FIND YOUR",
    headlineLine2: "NEXT ROUND.",
    supportingText:
      "SparLink connects combat athletes with compatible training partners beyond their gym.",
    inputPlaceholder: "Enter your email",
    buttonText: "JOIN THE WAITLIST →",
    buttonLoadingText: "JOINING...",
    successHeadline: "YOU'RE IN.",
    successMessage: "We'll let you know when SparLink opens in your area.",
    errorMessage: "Something went wrong. Please try again.",
    microcopy: "Be first to find your next training partner.",
  },
  metadata: {
    category: "COMBAT ATHLETE NETWORK",
    counter: "01 / 01",
    principles: "FIND · TRAIN · TRUST",
    athlete: {
      sport: "BOXING",
      weight: "72 KG",
      level: "INTERMEDIATE",
      status: "VERIFIED ATHLETE",
    },
  },
};
