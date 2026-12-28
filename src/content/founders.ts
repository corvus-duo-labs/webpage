import type { StaticImageData } from "next/image";

export type Founder = {
  name: string;
  /** Shown under the name, for example "Co-Founder, Engineering & Technology". */
  role: string;
  experience: string;
  expertise: string[];
  location: string;
  email: string;
  /** Real photographs only. Without one the card has no picture. */
  photo?: StaticImageData;
};

export const founders: Founder[] = [
  {
    name: "Santhosh",
    role: "Co-Founder, Engineering & Technology",
    // Do not name the employer.
    experience: "4 years at a multinational company",
    expertise: ["Enterprise Software Engineering", "Identity & Access Management", "Systems Integration"],
    location: "Chennai, India",
    email: "santhosh@corvusduo.com",
  },
  {
    name: "Yogesh Karnan",
    role: "Co-Founder",
    experience: "4+ years of professional technical experience",
    expertise: ["Software Engineering", "Business Automation", "Cloud Engineering"],
    location: "Chemnitz, Germany",
    email: "yogesh.karnan@corvusduo.com",
  },
];
