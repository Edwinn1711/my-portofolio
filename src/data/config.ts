export const config = {
  fullName: "Devin Edwin Frederico Siahaan",
  brand: "DEVIN.SIAHAAN",
  title: "Devin Edwin Frederico Siahaan | Portofolio",
  description:
    "Portfolio of Devin Edwin Frederico Siahaan, a Diploma III Computer Technology student at Del Institute of Technology, Indonesia.",
  availability: "Open to internships in 2027",
  site: "https://devin-siahaan-portofolio.vercel.app",
  email: "devinedwinsiahaan171105@gmail.com",
  resume: "/devinsiahaancv.pdf",
  resumeFileName: "Devin-Siahaan-Resume.pdf",
  social: {
    linkedin: "https://www.linkedin.com/in/devin-siahaan-603493382",
    github: "https://github.com/Edwinn1711",
  },
} as const;

export const navigation = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Journey", href: "/#journey", id: "journey" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;
