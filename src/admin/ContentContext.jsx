import React, { createContext, useContext, useState, useEffect } from "react";

const STORAGE_KEY = "bajuun_home_content_v1";

const defaultContent = {
  hero: {
    bgText: "BAJUUN",
    titleLine1: "TURNING COMPLEX",
    titleLine2: "INTO CLEAN",
    titleLine3: "CODE",
    description:
      "I design and build high-performance websites and applications that help businesses grow.",
    button: "SEE PROJECTS",
  },
  resume: {
    bgText: "BAJUUN",
    label: "My Resume",
    titleHighlight: "Problem Solutions",
    titlePrefix: "Real",
    titleSuffix: "Experience",
    experiences: [
      {
        icon: "↗",
        date: "2021 - Present",
        title: "Lead Product Designer",
        company: "Google",
      },
      {
        icon: "↗",
        date: "2018 - 2021",
        title: "Senior Product Designer",
        company: "Webflow",
      },
      {
        icon: "↗",
        date: "2016 - 2018",
        title: "Junior UX/UI Designer",
        company: "LinkedIn",
      },
      {
        icon: "↗",
        date: "2014 - 2016",
        title: "Graphics Designer",
        company: "Apple",
      },
    ],
  },
  services: {
    label: "Popular Services",
    titleHighlight: "Special Service",
    titlePrefix: "My",
    titleSuffix: "For your Business Development",
    services: [
      {
        number: "01.",
        title: "Website Development",
        description: "Modern, responsive and high-performance websites.",
      },
      {
        number: "02.",
        title: "Web Application Development",
        description: "Scalable web applications built with modern technologies.",
      },
      {
        number: "03.",
        title: "Mobile Application Development",
        description: "Beautiful and functional mobile applications.",
      },
      {
        number: "04.",
        title: "UI/UX Design",
        description: "Clean and user-friendly digital experiences.",
      },
      {
        number: "05.",
        title: "System Development",
        description: "Custom business systems designed for your workflow.",
      },
      {
        number: "06.",
        title: "API & Database Development",
        description: "Secure APIs and reliable database solutions.",
      },
    ],
  },
  skills: {
    bgText: "BAJUUN",
    label: "My Skills",
    titleHighlight: "Skills & Experience",
    titlePrefix: "Let's Explore Popular",
    description:
      "I build modern, responsive and scalable digital solutions using modern technologies and clean development practices.",
    button: "Learn More",
    skills: [
      { name: "React", level: "95%", icon: "⚛" },
      { name: "JavaScript", level: "90%", icon: "JS" },
      { name: "Laravel", level: "93%", icon: "L" },
      { name: "PHP", level: "90%", icon: "PHP" },
      { name: "MySQL", level: "86%", icon: "◆" },
      { name: "Flutter", level: "82%", icon: "F" },
      { name: "Python", level: "80%", icon: "🐍" },
      { name: "Git", level: "94%", icon: "◆" },
    ],
  },
  company: {
    clients: [
      {
        name: "BWMHS",
        fullName: "Benjamin William Mkapa High School",
      },
      {
        name: "MBUNIETECH",
        fullName: "MBUNIETECH",
      },
    ],
  },
};

const ContentContext = createContext(null);

export function ContentProvider({ children }) {
  const [content, setContent] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...defaultContent, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.error("Failed to load content", e);
    }
    return defaultContent;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch (e) {
      console.error("Failed to save content", e);
    }
  }, [content]);

  const updateSection = (section, data) => {
    setContent((prev) => ({
      ...prev,
      [section]: data,
    }));
  };

  const resetContent = () => {
    setContent(defaultContent);
  };

  return (
    <ContentContext.Provider
      value={{ content, updateSection, resetContent }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error("useContent must be used within ContentProvider");
  }
  return ctx;
}