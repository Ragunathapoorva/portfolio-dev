import { IconHome, IconBrandGithub, IconBrush, IconBriefcase2, IconBrandLinkedin, IconPhone, IconPencil, IconExternalLink, IconWorld } from "@tabler/icons-react"
export const data = {
  // Internships. Dates / role / description / location are intentionally left empty:
  // fill them in when you have the verified details (empty fields are simply not shown).
  // Optional: add `image: "/experience/<logo>.png"` to show a company logo; otherwise a letter tile is used.
  experience: [
    {
      company: "Edunet Foundation",
      role: "Intern",
      date: "August - October 2025",
      description: "Completed a Full Stack Development Internship at Edunet Foundation, gaining practical experience in building responsive web applications and understanding end-to-end web development. Worked with HTML, CSS, JavaScript, React.js, Node.js, Express.js, and MongoDB. Gained hands-on experience in frontend development, REST API integration, database management, and version control using Git and GitHub.",
      location: "Remote",
      skills: [] as string[],
    },
    {
      company: "VaultofCode",
      role: "Internship",
      date: "January - March 2025",
      description: "Completed a Web Development Internship at VaultofCode, focusing on designing and developing responsive, user-friendly web interfaces. Worked with HTML5, CSS3, JavaScript, and Bootstrap to build interactive web pages. Strengthened practical skills in frontend development, responsive design, UI implementation, and Git-based version control through hands-on assignments and projects.",
      location: "Chennai",
      skills: [] as string[],
    },
  ] as {
    image?: string; company: string; role: string; date: string;
    description: string; location: string; skills: string[]; href?: string;
  }[],

  education: {
    school: "Kalasalingam Academy of Research and Education ( Kalasalingam University )",
    degree: "B Tech Information technology", // add your degree / branch here when you want it shown, e.g. "B.Tech in ..., CGPA: 7.8"
    date: "2022 - 2026",
    location: "Tamil Nadu, India",
    description: "",
    skills: [] as string[],
    image: undefined as string | undefined, // e.g. "/experience/kalasalingam_logo.png"
  },

  // Order matters: this is the order shown on the site.
  // To add media later: put files in /public/projects/ and set
  //   video: "/projects/<name>.mp4", thumbnail: "/projects/<name>-img.png"   (video + thumbnail), or
  //   image: "/projects/<name>.png"                                            (static screenshot).
  // Projects without media show the standard empty preview area.
  projects :[
    {
      title: "JourneyDoc – Personal Blog & Journey Documentation",
      href: "https://ragu-journeydoc.netlify.app/",
      dates: "2026",
      active: true,
      type: "Web Application",
      technologies: ["React", "Vite", "JavaScript", "CSS"],
      // Card caption (edit freely).
      description: "A personal digital journal documenting my journey from campus life to professional growth, software development, technology, and real-world experiences.",
      video: "/projects/journeydoc.mp4",
      thumbnail: "/projects/journeydoc-img.jpg",
      links: [
        { type: "GitHub", href: "https://github.com/Ragunathapoorva/personal-blog", icon: <IconBrandGithub className="size-4" /> },
        { type: "Live Demo", href: "https://ragu-journeydoc.netlify.app/", icon: <IconExternalLink className="size-4" /> },
      ],
    },
    {
      title: "Smart Garden Advisor – Intelligent Gardening Assistant",
      href: "https://smartgardenadvisor9.netlify.app/",
      dates: "2026",
      active: true,
      type: "Web Application",
      technologies: ["Gardening", "Plant Care"]  /* TODO: replace with the real stack from the repo */,
      // Card caption (edit freely).
      description: "An intelligent gardening assistance platform designed to help users understand plant care, gardening requirements, and make better decisions for maintaining healthy plants.",
      video: "/projects/seedplanter.mp4",
      thumbnail: "/projects/seedplanter-img.png",
      links: [
        { type: "GitHub", href: "https://github.com/Ragunathapoorva/SmartGardenAdvisor", icon: <IconBrandGithub className="size-4" /> },
        { type: "Live Demo", href: "https://smartgardenadvisor9.netlify.app/", icon: <IconExternalLink className="size-4" /> },
      ],
    },
    {
      title: "Book Shopify – Online Bookstore",
      href: "https://ragunathapoorva.github.io/Book-shopify/",
      dates: "2026",
      active: true,
      type: "Web Application",
      technologies: ["Web Application", "Client Project"]  /* TODO: replace with the real stack from the repo */,
      // Card caption (edit freely).
      description: "A client-oriented online bookstore project designed to provide a convenient and organized digital book-shopping experience.",
      video: "/projects/bookshopify.mp4",
      thumbnail: "/projects/bookshopify-img.jpg",
      links: [
        { type: "GitHub", href: "https://github.com/Ragunathapoorva/Book-shopify", icon: <IconBrandGithub className="size-4" /> },
        { type: "Live Demo", href: "https://ragunathapoorva.github.io/Book-shopify/", icon: <IconExternalLink className="size-4" /> },
      ],
    },
    {
      title: "SOP of Attacks – Cybersecurity Documentation Platform",
      href: "https://ragunathapoorva.github.io/SOPofAttacks/",
      dates: "2026",
      active: true,
      type: "Web Application",
      technologies: ["Cybersecurity", "Documentation"]  /* TODO: replace with the real stack from the repo */,
      // Card caption (edit freely).
      description: "A structured cybersecurity documentation platform that explains different attack concepts and classifications through an organized SOP-based approach.",
      image: "/projects/cyfra.png",
      links: [
        { type: "GitHub", href: "https://github.com/Ragunathapoorva/SOPofAttacks", icon: <IconBrandGithub className="size-4" /> },
        { type: "Live Demo", href: "https://ragunathapoorva.github.io/SOPofAttacks/", icon: <IconExternalLink className="size-4" /> },
      ],
    },
    {
      title: "Ransomware Protection and Detection",
      href: "https://github.com/Ragunathapoorva/RansomwareProtectionAndDetection",
      dates: "2026",
      active: true,
      type: "Cybersecurity Project",
      technologies: ["Cybersecurity", "Ransomware Detection"]  /* TODO: replace with the real stack from the repo */,
      // Card caption (edit freely).
      description: "A cybersecurity project focused on exploring ransomware detection and protection approaches.",
      video: "/projects/ransomware-dashboard.mp4",
      thumbnail: "/projects/ransomware.webp",
      links: [
        { type: "GitHub", href: "https://github.com/Ragunathapoorva/RansomwareProtectionAndDetection", icon: <IconBrandGithub className="size-4" /> },
      ],
    },
    {
      title: "Inventory Reorder Alert – Python Automation",
      href: "https://github.com/Ragunathapoorva/inventory-reorder-alert",
      dates: "2026",
      active: true,
      type: "Automation Script",
      technologies: ["Python", "CSV", "Automation"],
      // Card caption (edit freely).
      description: "A Python automation system that monitors inventory levels, identifies low-stock products, prioritizes restocking requirements, and generates inventory reports.",
      image: "/projects/inventory.webp",
      links: [
        { type: "GitHub", href: "https://github.com/Ragunathapoorva/inventory-reorder-alert", icon: <IconBrandGithub className="size-4" /> },
      ],
    },
    {
      title: "Online Food Ordering – Frontend Web Application",
      href: "https://ragunathapoorva.github.io/FoodOrderWebPageFrontend/",
      dates: "2026",
      active: true,
      type: "Web Application",
      technologies: ["Frontend", "Responsive Design"]  /* TODO: replace with the real stack from the repo */,
      // Card caption (edit freely).
      description: "A responsive frontend food-ordering website designed to provide an organized and user-friendly online food browsing experience.",
      video: "/projects/food-ordering.mp4",
      thumbnail: "/projects/food-ordering-img.jpg",
      links: [
        { type: "GitHub", href: "https://github.com/Ragunathapoorva/FoodOrderWebPageFrontend", icon: <IconBrandGithub className="size-4" /> },
        { type: "Live Demo", href: "https://ragunathapoorva.github.io/FoodOrderWebPageFrontend/", icon: <IconExternalLink className="size-4" /> },
      ],
    },
    {
      title: "Restaurant Rating Prediction Using Machine Learning",
      href: "https://github.com/Ragunathapoorva/restaurant-rating-prediction",
      dates: "2026",
      active: true,
      type: "Machine Learning Project",
      technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Random Forest Regression"],
      description: "An end-to-end supervised learning workflow that cleans restaurant data, handles missing values, encodes categorical features, trains a Random Forest Regression model, evaluates prediction performance, and analyzes feature importance.",
      image: "/projects/restaurant-rating.png",
      links: [
        { type: "GitHub", href: "https://github.com/Ragunathapoorva/restaurant-rating-prediction", icon: <IconBrandGithub className="size-4" /> },
      ],
    },
  ],

  contact : [
    {
      href: "tel:+918220440171",
      label: "Phone",
      icon: <IconPhone className="h-5 w-5" />,
      aria: "Phone",
    },
    {
      href: "https://www.linkedin.com/in/ragunath-suresh-8b586b268/",
      label: "LinkedIn",
      icon: <IconBrandLinkedin className="h-5 w-5" />,
      aria: "LinkedIn",
    },
    {
      href: "https://ragu-journeydoc.netlify.app/",
      label: "Blog",
      icon: <IconWorld className="h-5 w-5" />,
      aria: "Personal Blog",
    },
    {
      href: "https://github.com/Ragunathapoorva",
      label: "GitHub",
      icon: <IconBrandGithub className="h-5 w-5" />,
      aria: "GitHub",
    },
  ],

  nav : [
    {
      name: "Home",
      link: "hero",
      icon: <IconHome className="subpixel-antialiased h-5 w-5 text-zinc-500 hover:text-zinc-950 dark:text-zinc-300 hover:dark:text-zinc-50 hover:animate-wiggle animate-wiggle transition-colors duration-100" />,
    },
    {
      name: "Projects",
      link: "projects",
      icon: <IconBrush className="subpixel-antialiased h-5 w-5 text-zinc-500 hover:text-zinc-950 dark:text-zinc-300 hover:dark:text-zinc-50 hover:animate-wiggle animate-wiggle transition-colors duration-100" />
    },
    {
      name: "Experience",
      link: "experience",
      icon: <IconBriefcase2 className="subpixel-antialiased h-5 w-5 text-zinc-500 hover:text-zinc-950 dark:text-zinc-300 hover:dark:text-zinc-50 hover:animate-wiggle animate-wiggle transition-colors duration-100" />,
    },
    {
      name: "Blog",
      link: "/blog",
      icon: <IconPencil className="subpixel-antialiased h-5 w-5 text-zinc-500 hover:text-zinc-950 dark:text-zinc-300 hover:dark:text-zinc-50 hover:animate-wiggle animate-wiggle transition-colors duration-100" />,
    },
    // {
    //   name: "Dashboard",
    //   link: "dashboard",
    //   icon: <IconLayoutDashboard className="subpixel-antialiased h-5 w-5 text-zinc-500 dark:text-zinc-300 hover:text-zinc-950 hover:dark:text-zinc-50 hover:animate-wiggle animate-wiggle transition-colors duration-100" />,
    // },
  ],

  favoriteLanguage : [
    {
      name: "React",
      icon: "react",
      themeDependent: false,
    }
  ],

  scratchGifs: [
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3YXJld3JyYXo1Z3d1Nnh1ZzFxbXU3ZzV5N3JiamNsa3ByMHBvam1vaiZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/eOjuCYIGqXSqfBy0MX/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3aGh0YmFybmt1d3d4ZGY0c2lyMDhmcTlnMTBkanozNGxuangydjluaSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/AEDD6xjlOxNMgFsUmA/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOWdnMDcycTF1ejAyNm1yamVuMTZpZTcxd3UwemhxbzcweGVsMDl5aSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/LqgrTA39s77U8JKhJd/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOTY3c293N2VhdDFsMmFkdG85MGpjcnRrd2xybHUwZnI2dGdwdnpzYSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/xYPdnwsRPZDhCxXvOi/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3YXZjdjljYzM0NzhoOHNjajZldDQ2ZzU5YTF5MTExOXQxbGdpdjAxZSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/20JY76TfKAhR20SfJu/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3YXZjdjljYzM0NzhoOHNjajZldDQ2ZzU5YTF5MTExOXQxbGdpdjAxZSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/MxZKME5mbgeXckKp14/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ2Y2N2FvYTl6bTkxeGlzanpxNmJrOXh1bXBuY3gyY2ljeHpweWVlMSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/d9UAwX6gd6d3zYrTF5/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3amtteDRyNWx4OHpmODVlMXo3YnBlczd3dGRoMWVlcWE5MzJxMjA2cyZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/kimWBtJDjWcwFH2nRB/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaTNtcmFyajY4MzNldzVkanU5dHNzdTBnaWJibmo0d2wycm5xOWRzZCZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/GPWKoHhTMmjTYqOTVG/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3NzAwZmVqd2tyM2t4c28xZHprem00dzR3bW9vZDZ2d2FzZDV5dTkxNiZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/wMQTobBKTpmg5TLuZ5/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZmdtbDAxdjY3b2I2cm1naXRraGhpMm95MzA1dXkzank3dXg0MGcybSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/yrYcBBMG9F9tLwSDrM/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3dXIxaXR2dzFhenZieXo1N2F0c2NpZmNza2ZwbnZpbm5vNHZ4ZWFwbyZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/LIcwKtctRdCtPaaaNO/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3dXIxaXR2dzFhenZieXo1N2F0c2NpZmNza2ZwbnZpbm5vNHZ4ZWFwbyZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/LIcwKtctRdCtPaaaNO/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExb3FqaHAwa2d1ZHB4ZTIwMXlka2FrNGNrbHRlamJxZ3AzbXVzdHpqMCZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/UmbybxMJ3sRvKBV5qw/giphy.gif",
  ],

  tools : [
    {
      name: "React",
      icon: "react",
      themeDependent: false,
    },
    {
      name: "React Native",
      icon: "reactnative",
      themeDependent: false,
    },
    {
      name: "Expo",
      icon: "expo",
      themeDependent: true,
    },
    {
      name: "NextJS",
      icon: "nextjs",
      themeDependent: true,
    },
    {
      name: "Vue",
      icon: "vue",
      themeDependent: false,
    },
    {
      name: "Angular",
      icon: "angular",
      themeDependent: false,
    },
    {
      name: "NodeJS",
      icon: "nodejs",
      themeDependent: false,
    },
    {
      name: "Javascript",
      icon: "javascript",
      themeDependent: false,
    },
    {
      name: "Typescript",
      icon: "typescript",
      themeDependent: false,
    },
    {
      name: "Express",
      icon: "express",
      themeDependent: false,
    },
    {
      name: "C",
      icon: "c",
      themeDependent: false,
    },
    {
      name: "C++",
      icon: "cpp",
      themeDependent: false,
    },
    {
      name: "Python",
      icon: "python",
      themeDependent: false,
    },
    {
      name: "Rust",
      icon: "rust",
      themeDependent: true,
    },
    {
      name: "HTML",
      icon: "html",
      themeDependent: false,
    },
    {
      name: "CSS",
      icon: "css",
      themeDependent: false,
    },
    {
      name: "TailwindCSS",
      icon: "tailwind",
      themeDependent: false,
    },
    {
      name: "MongoDB",
      icon: "mongodb",
      themeDependent: false,
    },
    {
      name: "SQL",
      icon: "sql",
      themeDependent: false,
    },
    {
      name: "Azure",
      icon: "azure",
      themeDependent: false,
    },
      {
      name: "Docker",
      icon: "docker",
      themeDependent: false,
    },
    {
      name: "Powershell",
      icon: "powershell",
      themeDependent: false,
    },
    {
      name: "Git",
      icon: "git",
      themeDependent: false,
    },
    {
      name: "Github",
      icon: "github",
      themeDependent: true,
    },
    {
      name: "Figma",
      icon: "figma",
      themeDependent: false,
    },
    {
      name: "VSCode",
      icon: "vscode",
      themeDependent: false,
    },
  ],
  sunsets: [
    {
      src: "/sunsets/sunset-01.webp",
      alt: "View from a rocky summit over a forested valley under a hazy evening sky",
    },
    {
      src: "/sunsets/sunset-02.webp",
      alt: "Golden grassy hillside at dusk beneath a pink and orange gradient sky",
    },
    {
      src: "/sunsets/sunset-03.webp",
      alt: "Dirt trail crossing a grassy hilltop toward rolling hills at sunset",
    },
    {
      src: "/sunsets/sunset-04.webp",
      alt: "Sun setting behind a treeline beyond a field of tall golden grass",
    },
    {
      src: "/sunsets/sunset-05.webp",
      alt: "Lone pine standing against fog-covered green hills",
    },
    {
      src: "/sunsets/sunset-06.webp",
      alt: "Highway curving through green coastal hills shrouded in fog",
    },
    {
      src: "/sunsets/sunset-07.webp",
      alt: "Sun setting over hazy hills beyond a sunlit grassy meadow",
    },
    {
      src: "/sunsets/sunset-08.webp",
      alt: "Hilltop view over a turquoise bay and small islands under a bright blue sky",
    },
    {
      src: "/sunsets/sunset-09.webp",
      alt: "Sun setting behind island hills beside roadside palm trees",
    },
    {
      src: "/sunsets/sunset-10.webp",
      alt: "Wading into a calm turquoise bay toward a sailboat at golden hour",
    },
  ]
};