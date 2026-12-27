import type { StaticImageData } from "next/image";
import { todo } from "./placeholders";

export type Founder = {
  name: string;
  position: string;
  role: string;
  experience: string;
  organization: string;
  expertise: string[];
  location: string;
  linkedin: string;
  bio: string;
  /** Real photographs only. Without one the card has no picture. */
  photo?: StaticImageData;
};

const founder = (n: 1 | 2): Founder => {
  const name = todo(`CO-FOUNDER ${n} NAME`);
  const org = todo("ORGANIZATION / MNC NAME, IF PERMITTED");
  const city = todo(`CO-FOUNDER ${n} CITY, COUNTRY`);
  return {
    name,
    position: "Co-Founder",
    role: todo(`CO-FOUNDER ${n} ROLE`),
    experience: "4+ years of professional technical experience",
    organization: org,
    expertise: [todo("AREA 1"), todo("AREA 2"), todo("AREA 3")],
    location: city,
    linkedin: todo("FOUNDER LINKEDIN URL"),
    bio: `${name} is a technology professional with over four years of technical experience, including experience at ${org}. Their areas of expertise include ${todo("SPECIALIZATIONS")}. Based in ${city}, they focus on ${todo("ENGINEERING INTERESTS OR RESPONSIBILITIES")}.`,
  };
};

export const founders: Founder[] = [founder(1), founder(2)];
