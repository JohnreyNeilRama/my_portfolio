// Site-wide settings: your basic info. Change any value here and it updates
// everywhere it appears (navbar, hero, about, contact, footer, browser tab).

export const site = {
  name: "Johnrey Neil M. Rama",
  // The letters shown in the small square logo at the top-left
  initials: "JR",
  role: "Full Stack Developer",
  // Shown under your name in Google search results
  description:
    "Portfolio of Johnrey Neil M. Rama, a full stack developer based in Cebu City.",
  // Short introduction under your name in the hero
  intro:
    "I'm a full stack developer who builds web apps with Laravel and mobile apps with Flutter. I use AI tools to speed up my work, so I can spend more time on what matters: solving real problems for real users.",
  email: "johnreyneil.rama@gmail.com",
  // Leave empty ("") to hide the phone row in Contact
  phone: "",
  location: "Cebu City, Philippines",
  github: "https://github.com/JohnreyNeilRama",
  // Leave empty ("") to hide the LinkedIn button
  linkedin: "",
  // Hero portrait. Put the file in /public/images and set e.g. "/images/me.png".
  // A cut-out PNG (transparent background), at least 1000px tall, looks best.
  photo: "/images/Me.png",
  // How much to enlarge the photo inside its frame (1 = normal size).
  // Bigger numbers trim the empty space above your head.
  photoZoom: 1.2,
};

// The top section (hero) of the page
export const hero = {
  // The giant outlined word behind your photo
  backgroundWord: "Developer",
  // The short line on the right, next to the sparkle icon
  tagline: "Turning ideas into web and mobile apps.",
  availability: "Open to remote work",
  // Your résumé: save it as public/resume.pdf
  resume: "/resume.pdf",
  stats: [
    { value: "3+", label: "Years coding" }, // since 2023
    { value: "2", label: "Projects built" },
    { value: "16", label: "Technologies" },
  ],
  // Shown in the scrolling band at the bottom of the hero
  technologies: ["PHP", "Laravel", "Dart", "Flutter", "HTML", "CSS", "JavaScript", "MySQL", "Git", "GitHub", "VS Code", "Blade", "Chart.js", "PHPUnit", "GitHub Actions", "Hostinger"],
};

// The About me section
export const about = {
  story:
    "I'm a full stack developer from Cebu City who started coding in 2023 during college. What began as school projects quickly became something I genuinely enjoy: turning ideas into apps people can actually use. I work mostly with Laravel for the web and Flutter for mobile, and I use AI tools to learn faster and build smarter. I'm always looking for my next challenge and a chance to grow.",
  // Second photo, shown next to your story. Put the file in /public/images.
  photo: "/images/Secondary_me.png",
  // The four fact cards. Leave a value empty ("") to show "—".
  focus: "Web and mobile apps",
  education: "BS Information Technology, University of Cebu – Main Campus",
  languages: "English, Filipino, Cebuano",
};

// The Skills section: one card per group
export const skills = [
  { title: "Frontend", items: ["HTML", "CSS", "JavaScript", "Blade", "Chart.js"] },
  { title: "Backend", items: ["PHP", "Laravel", "MySQL", "PHPUnit"] },
  { title: "Mobile", items: ["Dart", "Flutter"] },
  { title: "Tools & others", items: ["Git", "GitHub", "GitHub Actions", "VS Code", "Hostinger"] },
];

// AI tools card in the Skills section: the tool and what you use it for
export const aiTools = [
  { name: "ChatGPT", use: "Planning" },
  { name: "Claude Code", use: "Building features & debugging" },
  { name: "Figma AI", use: "UI/UX design" },
];

// The "How I build" steps. `ai` is the AI tool tag; leave it "" for no tag.
export const processSteps = [
  { title: "Plan", description: "Break the idea into features, screens and a clear task list.", ai: "ChatGPT" },
  { title: "Design", description: "Design the screens and user flow before writing any code.", ai: "Figma AI" },
  { title: "Build", description: "Build features with an AI pair programmer, reviewing every change before it's kept.", ai: "Claude Code" },
  { title: "Test", description: "Test on real devices, track down bugs and fix them.", ai: "Claude Code" },
  { title: "Ship", description: "Deploy, gather feedback and keep improving.", ai: "" },
];

// Featured projects (up to 3 cards). Empty slots show a placeholder card.
// images: screenshots in /public/images, e.g. ["/images/tkd-1.png"] ([] = placeholder).
//         The first one shows on the card; visitors can flip through the rest.
// demo: a live link if there is one ("" = hidden)
export const projects = [
  {
    title: "TKD Records",
    category: "Mobile app · Android",
    description:
      "An offline student management system for a Taekwondo club. It manages student records, belt promotions, achievements, and attendance tracking through QR codes. It also generates PDF reports, with all data stored on the device and protected by a password.",
    tech: ["Flutter", "Dart", "SQLite", "QR scanning", "PDF reports"],
    // Code link hidden on purpose; paste the repo URL here to show "View code"
    github: "",
    demo: "",
    images: [],
  },
  {
    title: "EquipTrack",
    category: "Web-based platform",
    description:
      "A laboratory equipment borrowing system for a school. Students and teachers reserve equipment online, the owning department approves and hands it over, and the system follows each item until it is returned — with reminders, penalties and a full audit trail.",
    tech: ["Laravel", "PHP", "MySQL", "JavaScript", "Chart.js", "PHPUnit"],
    // Code is private: no GitHub link on purpose
    github: "",
    demo: "https://equiptrack.site",
    images: ["/images/equiptrack1.png", "/images/equiptrack2.png", "/images/equiptrack3.png"],
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];
