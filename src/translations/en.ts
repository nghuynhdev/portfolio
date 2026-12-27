export const en = {
  nav: {
    home: "Home",
    overview: "Overview",
    experience: "Experience",
    skills: "Skills",
    portfolio: "Portfolio",
    education: "Education",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    changeLanguage: "Change language"
  },
  hero: {
    name: "Nguyen Huynh",
    title: "Senior Full-stack Developer",
    description: "I deliver software solutions and build custom tools for clients.\n5 years of experience: web apps, browser extensions, chatbots, automation.\nI also write a blog about programming, especially AI.",
    email: "nghuynh.dev@gmail.com",
    location: "Ho Chi Minh, Vietnam",
    ctaContact: "Get in touch",
    ctaExperience: "See my experience"
  },
  experience: {
    title: "Work Experience",
    hyperpush: {
      company: "Accenture",
      position: "Senior Full-stack Developer",
      duration: "05/2025 – Present",
      description: [
        "Designed a distributed scanning system on Kubernetes: KEDA ScaledJob workers scale with Redis queue length, and system-wide concurrency limits in Redis keep it within third-party rate limits",
        "Built a live chat widget that third-party sites embed with a single script tag, isolated with Shadow DOM, with real-time messaging over Socket.IO and a Redis adapter for multi-instance scaling",
        "Built a notification hub (NestJS, PostgreSQL) that runs scheduled tracking-link and domain checks, routes alerts to the right team via chat bot, and exposes a push API for other projects",
        "Developed a real-time GraphQL backend for a livestreaming platform (NestJS, Redis Pub/Sub, Bull queues, S3)",
        "Developed a live data platform in Next.js with real-time results, statistics, rankings, and AI-powered predictions",
        "Built SEO- and PageSpeed-optimized Next.js frontends with HLS playback, plus React + Vite admin CMSs"
      ]
    },
    okvip: {
      company: "Growza",
      position: "Full-stack Developer",
      duration: "04/2024 – 05/2025",
      description: [
        "Developed a live data platform in Next.js with real-time results, statistics, rankings, and AI-powered predictions",
        "Developed a Node.js backend that syncs data from third-party APIs through dozens of scheduled jobs, with Redis caching, MySQL storage, and Firebase push notifications",
        "Built a livestreaming frontend in React + Vite with HLS video playback",
        "Contributed to a video-on-demand (VOD) platform and automated chatbots",
        "Regularly contributed as a key member of project teams"
      ]
    },
    nashtech: {
      company: "Nashtech Vietnam",
      position: "Full-stack Developer",
      duration: "03/2022 – 04/2024",
      description: [
        "Developed and maintained products for international clients in an outsourcing model, working directly with client-side teams",
        "Built web applications with React.js and Laravel; customized and extended the Moodle learning management system to fit each client's business needs",
        "Improved system performance and scalability so products stayed stable as user numbers grew"
      ]
    }
  },
  skills: {
    title: "Skills & Technologies",
    frontend: "Frontend Technologies",
    backend: "Backend Technologies",
    database: "Databases & Tools",
    mobile: "Automation, Mobile & Others",
    coreStrengths: "Core Strengths",
    performance: {
      title: "Performance Optimization",
      description: "Making web apps faster and able to handle more users"
    },
    cleanCode: {
      title: "Clean Code",
      description: "Writing code the next person can read and change without fear"
    },
    teamwork: {
      title: "Team Collaboration",
      description: "Works well in a team and settles into new projects quickly"
    }
  },
  education: {
    title: "Education & Awards",
    educationTitle: "Education",
    awardsTitle: "Awards & Recognition",
    accomplishmentsTitle: "Key Accomplishments",
    degree: "Bachelor of Software Technology",
    university: "Post and Telecommunication Institute of Technology University",
    degreeDescription: "Major in Software Technology, with coursework in web development, database systems and software engineering.",
    hackathon: {
      title: "HACKATHON - In Devs We Trust",
      company: "Nashtech Vietnam",
      description: "A team algorithm contest. Teams were ranked by total points scored.",
      tags: ["Algorithm contest", "Teamwork", "Problem solving"]
    },
    accomplishments: {
      quickLearner: {
        title: "Quick Learner",
        description: "Picks up new technologies and frameworks quickly"
      },
      timeManagement: {
        title: "Time Management",
        description: "Estimates work realistically and delivers on schedule"
      },
      international: {
        title: "International Experience",
        description: "Worked on outsourcing projects for international clients across different time zones"
      },
      performance: {
        title: "Performance Focus",
        description: "Cares about readable code and fast software"
      }
    }
  },
  contact: {
    locationLabel: "Location",
    title: "Get In Touch",
    subtitle: "Let's Connect",
    description: "I'm open to new roles and collaborations. If you have a project in mind, or just want to say hello, send me a message.",
    form: {
      title: "Send a Message",
      name: "Your Name",
      namePlaceholder: "Enter your name",
      email: "Your Email",
      emailPlaceholder: "Enter your email",
      message: "Your Message",
      messagePlaceholder: "Tell me about your project or just say hello!",
      submit: "Send Message",
      sending: "Sending...",
      successMessage: "Thank you for your message! I will get back to you soon.",
      errorMessage: "Failed to send message. Please try again."
    },
    availability: {
      title: "Currently Available",
      description: "Open to full-time roles, freelance projects, consulting and custom tools: web apps, browser extensions, chatbots and automation."
    },
    footer: "<b>© 2026</b> Website designed and developed by <b>Huynh.</b>"
  },
  overview: {
    keyNumbers: "Key Numbers",
    yearsExperience: "Years Experience",
    projectsCompleted: "Projects Completed",
    technologies: "Technologies",
    title: "Overview",
    subtitle: "A short introduction to who I am and how I work",
    aboutTitle: "About Me",
    aboutDescription: "I'm Nguyễn Huỳnh, also written Nguyen Huynh or Huynh Nguyen, a senior full stack developer. I deliver solutions for clients and build custom tools to their requirements: web apps, browser extensions, chatbots and automation. I pick the technology to fit the problem and handle everything from the interface down to the APIs and infrastructure. Alongside that, I write a blog to share what I know about programming, especially AI.",
    missionTitle: "My Mission",
    missionDescription: "To solve real problems with software, using code that stays clean and fast as the product grows.",
    approachTitle: "My Approach",
    approachDescription: "I keep learning and pay attention to details. When a problem is hard, I would rather work it out with the team."
  },
  latestPosts: {
    eyebrow: "Blog",
    title: "Latest articles",
    subtitle: "Practical notes on web development and building products with AI: React, Next.js, LLMs, RAG and Claude Code.",
    viewAll: "View all articles",
    readMore: "Read"
  },
  portfolio: {
    title: "Portfolio & Projects",
    subtitle: "Recent work and personal projects",
    addProject: "Add New Project",
    featured: "Featured Projects",
    otherProjects: "Other Projects",
    addNewProject: "Add New Project",
    projectTitle: "Project Title",
    projectDescription: "Description",
    technologies: "Technologies (comma separated)",
    createProject: "Create Project",
    cancel: "Cancel",
    manageImages: "Manage Images",
    hideImages: "Hide Images",
    uploadTitle: "Upload Project Images",
    uploadDescription: "Drag & drop images here or click to browse",
    uploading: "Uploading...",
    maxImagesReached: "Maximum images reached",
    previewTitle: "Project Images"
  }
}