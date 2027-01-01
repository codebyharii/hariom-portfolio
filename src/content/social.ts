export const social = [
  { url: "mailto:hariom.info07@gmail.com", name: "mail" },
  { url: "https://github.com/codebyharii", name: "github" },
  { url: "https://www.linkedin.com/in/mrhari009/", name: "linkedin" },
  { url: "https://x.com/HariomS41254755", name: "x" },
] as const satisfies { url: string; name: "mail" | "github" | "instagram" | "linkedin" | "x" }[];

// Replace the file in Google Drive ("Manage versions") to update the resume without changing this link
export const resumeUrl = "https://drive.google.com/uc?export=download&id=1GrRdS9h8u0fKVgisjQ1zDWuIfjaFkAMC";
