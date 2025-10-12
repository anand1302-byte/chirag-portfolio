"use client";

import React, { useState, useEffect } from 'react';
import { Download, Github, Linkedin } from 'lucide-react';
import Navbar from './components/Navbar';
import { useTheme } from './components/ThemeProvider';

export default function Portfolio() {
  const { isDark } = useTheme();
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with payment integration, inventory management, and real-time analytics.",
      tech: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
      link: "#"
    },
    {
      title: "Task Management App",
      description: "Collaborative task management tool with real-time updates, team collaboration, and progress tracking.",
      tech: ["React", "Firebase", "Material-UI"],
      link: "#"
    },
    {
      title: "AI Content Generator",
      description: "AI-powered content generation tool using GPT-4 API for marketing copy, blogs, and social media posts.",
      tech: ["Python", "FastAPI", "React", "OpenAI"],
      link: "#"
    }
  ];

  const skills = [
    { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js"] },
    { category: "Backend", items: ["Node.js", "Express", "Python", "Django", "PostgreSQL"] },
    { category: "Tools", items: ["Git", "Docker", "AWS", "Figma", "Jenkins"] }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Playfair+Display:wght@400;500;600;700&display=swap');
        .lora-font {
          font-family: 'Lora', serif;
        }
        .lora-italic {
          font-family: 'Lora', serif;
          font-style: italic;
        }
        .playfair-font {
          font-family: 'Playfair Display', serif;
        }
      `}</style>
      
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-7xl w-full">
          <div className="max-w-3xl">
            <div className="mb-6 animate-fade-in">
              <h1 className="text-5xl sm:text-7xl mb-4 font-bold playfair-font">
                Hi, I'm<br />
                <span className="bg-clip-text playfair-font">
                  Chirag Bhaskar
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-400 mb-2">Nice to meet you.</p>
            </div>
            
            <p className="text-lg sm:text-xl lora-italic text-gray-500 mb-8">
              Full-stack Developer • UI/UX Enthusiast • Open Source Contributor
            </p>
            
            <button className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all transform hover:scale-105 ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-100 shadow-md'}`}>
              <Download size={18} />
              Download Resume
            </button>
            
            <div className="flex gap-4 mt-8">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={`p-3 rounded-full transition-all transform hover:scale-110 ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-100 shadow-md'}`}>
                <Github size={24} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={`p-3 rounded-full transition-all transform hover:scale-110 ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-100 shadow-md'}`}>
                <Linkedin size={24} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}