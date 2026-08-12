import type { CafeInfo } from "@/types";

export const cafeInfo: CafeInfo = {
  name: "Saruwwe",
  tagline: "Breakfast, done beautifully.",
  description:
    "Saruwwe is a neighborhood breakfast cafe built around one idea: mornings deserve better. Every dish is made fresh, every day, from real ingredients — no shortcuts. Whether you're stopping in for a quick espresso or settling in for a full stack of pancakes, we want it to be the best part of your morning.",
  address: "128 Sunrise Avenue, Riverside District",
  phone: "+1 (555) 019-2837",
  email: "hello@saruwwe.com",
  hours: [
    { day: "Monday", hours: "7:00 AM – 2:00 PM" },
    { day: "Tuesday", hours: "7:00 AM – 2:00 PM" },
    { day: "Wednesday", hours: "7:00 AM – 2:00 PM" },
    { day: "Thursday", hours: "7:00 AM – 2:00 PM" },
    { day: "Friday", hours: "7:00 AM – 3:00 PM" },
    { day: "Saturday", hours: "8:00 AM – 3:00 PM" },
    { day: "Sunday", hours: "8:00 AM – 2:00 PM" },
  ],
  socials: {
    instagram: "https://instagram.com/saruwwe",
    facebook: "https://facebook.com/saruwwe",
  },
};
