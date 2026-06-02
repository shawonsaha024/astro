export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const services: Service[] = [
  {
    id: "palmistry",
    title: "Palmistry",
    description: "Unlock the secrets of your palms to gain insights into your personality, relationships, and future possibilities.",
    icon: "👐"
  },
  {
    id: "astrology",
    title: "Astrology",
    description: "Discover your life's path through detailed astrological readings and birth chart analysis.",
    icon: "✨"
  },
  {
    id: "chakra-healing",
    title: "Chakra Healing",
    description: "Balance and align your energy centers for improved physical, emotional, and spiritual well-being.",
    icon: "🌀"
  },
  {
    id: "stone-healing",
    title: "Stone Healing",
    description: "Harness the natural energy of crystals and gemstones for healing and spiritual growth.",
    icon: "💎"
  },
  {
    id: "astro-energy-vastu",
    title: "Astro Energy Vastu",
    description: "Harmonize your living space with cosmic energies for prosperity and positive vibrations.",
    icon: "🏡"
  },
  {
    id: "pendulum-healing",
    title: "Pendulum Healing",
    description: "Utilize the power of pendulum dowsing for healing, chakra balancing, and energy work.",
    icon: "⏳"
  }
];
