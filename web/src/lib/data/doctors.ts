export type Doctor = {
  id: string;
  name: string;
  qualifications: string;
  regNumber: string;
  languages: string[];
  experienceYears: number;
  bio: string;
};

export const DOCTORS: Doctor[] = [
  {
    id: "mehta",
    name: "Dr. A. Mehta",
    qualifications: "BAMS, MD (Ayurveda)",
    regNumber: "NMC-XXXXX-XXXXX",
    languages: ["English", "Hindi", "Marathi"],
    experienceYears: 12,
    bio: "Practising MD focused on Ayurvedic men's health. Trained on our diagnostic protocol; bound by the Telemedicine Practice Guidelines 2020.",
  },
  {
    id: "iyer",
    name: "Dr. R. Iyer",
    qualifications: "MBBS, MD (Internal Medicine)",
    regNumber: "NMC-XXXXX-XXXXX",
    languages: ["English", "Hindi", "Tamil"],
    experienceYears: 15,
    bio: "Internal medicine and integrative care; first job is screening for the underlying causes most men's-wellness brands skip.",
  },
  {
    id: "chatterjee",
    name: "Dr. S. Chatterjee",
    qualifications: "MBBS, MD (Internal Medicine)",
    regNumber: "NMC-XXXXX-XXXXX",
    languages: ["English", "Hindi", "Bengali"],
    experienceYears: 18,
    bio: "Treats sexual health as cardiometabolic health. Will tell you to skip the supplement if your BP, A1c, or sleep need attention first.",
  },
];
