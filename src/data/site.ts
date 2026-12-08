// ✏️ كل المحتوى اللي محتاج يتغيّر موجود هنا بس
export const SITE = {
  name: "Tract",
  email: "hello@tract.agency",
  socials: [
    { label: "Dribbble", href: "https://dribbble.com/" },
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "Facebook", href: "https://facebook.com/" },
    { label: "Clutch", href: "https://clutch.co/" },
  ],
  videoUrl: "", // رابط embed (مثلاً https://www.youtube.com/embed/ID) — فاضي = الزرار يقول "Coming soon"
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT ?? "", // مثلاً https://formspree.io/f/xxxx
};

export type Case = { id: string; client: string; title: string; summary: string; cover?: string; brief: string; problem: string; solution: string; role: string[]; stats: { n: string; t: string }[] };

const lorem = "It's the 10th anniversary of our annual survey and while the pandemic may have complicated life, our annual survey still continues.";
export const CASES: Case[] = ["Brand One", "Brand Two", "Brand Three", "Brand Four", "Brand Five", "Brand Six"].map((client, i) => ({
  id: String(i + 1), client,
  title: "How Youtube found freedom, Flexibility, and Success.",
  summary: lorem, brief: lorem, problem: lorem, solution: lorem,
  role: ["Brand Strategy", "Web Design", "Mobile App"],
  stats: [{ n: "28M", t: lorem }, { n: "5x", t: lorem }],
}));

export const PAGES: Record<string, { title: string; description: string }> = {
  "/": { title: "Tract — We create remarkable digital products", description: "Design and development agency for startups and Fortune 500 teams." },
  "/about": { title: "About — Tract", description: "Who we are, our mission and our vision." },
  "/case-studies": { title: "Case studies — Tract", description: "Selected work for clients around the world." },
  "/team": { title: "Our team — Tract", description: "Meet the people behind Tract." },
  "/contact": { title: "Contact — Tract", description: "Schedule an appointment with our team." },
};
