"use client";

import React, { useState } from 'react';
import { Download, ChevronDown, Mail, Code, Palette, Server, TestTube, Database, Globe, Layers, Container, Zap, FileCode, Cpu, Wrench, Terminal, GitBranch } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useTheme } from '../components/ThemeProvider';

export default function AboutPage() {
  const { isDark } = useTheme();
  const [openFaq, setOpenFaq] = useState(null);


  const experiences = [
    {
      title: "MERN Stack Developer",
      company: "Ananta Labs",
      period: "Jun 2025 - Present",
      description: "Leading scalable MERN applications using MVC architecture, DevOps best practices, and real-time data integration. Responsible for code quality, deployments, and mentoring juniors."
    },
    {
      title: "Junior MERN Stack Backend Developer",
      company: "Convergent Technologies",
      period: "Aug 2022 - Jun 2025",
      description: "Contributed to backend systems using Node.js and NestJS, focusing on API performance, secure data flow, and scalable enterprise solutions."
    }
  ];

  const coreStack = [
    { name: "JavaScript", icon: FileCode, color: "#F7DF1E" },
    { name: "TypeScript", icon: FileCode, color: "#3178C6" },
    { name: "React", icon: Layers, color: "#61DAFB" },
    { name: "Next.js", icon: Globe, color: "#000000" },
    { name: "Node.js", icon: Server, color: "#339933" },
    { name: "NestJS", icon: Cpu, color: "#E0234E" },
    { name: "MongoDB", icon: Database, color: "#47A248" },
    { name: "PostgreSQL", icon: Database, color: "#4169E1" },
    { name: "Express.js", icon: Zap, color: "#000000" },
    { name: "GraphQL", icon: Code, color: "#E10098" },
    { name: "Docker", icon: Container, color: "#2496ED" }
  ];

  const frontend = [
    { name: "Angular", icon: Layers, color: "#DD0031" },
    { name: "Tailwind CSS", icon: Palette, color: "#06B6D4" },
    { name: "Material UI", icon: Palette, color: "#007FFF" }
  ];

  const backend = [
    { name: "FastAPI", icon: Zap, color: "#009688" },
    { name: "Prisma", icon: Database, color: "#2D3748" },
    { name: "Mongoose", icon: Database, color: "#880000" },
    { name: "Git", icon: GitBranch, color: "#F05032" },
    { name: "Linux", icon: Terminal, color: "#FCC624" }
  ];

  const testing = [
    { name: "Jest", icon: TestTube, color: "#C21325" },
    { name: "Mocha", icon: TestTube, color: "#8D6748" }
  ];

  const softSkills = [
    { name: "Agile/Scrum Mentorship", icon: "👥" },
    { name: "Client Communication", icon: "💬" },
    { name: "Problem Solving", icon: "🧩" },
    { name: "Time Management & Prioritization", icon: "🎯" },
    { name: "Collaboration", icon: "🤝" },
    { name: "Adaptability", icon: "🔄" },
    { name: "Ownership of Accountability", icon: "📋" },
    { name: "Documentation & KT", icon: "📚" },
    { name: "DevOps Collaboration", icon: "🔧" },
    { name: "MV Architecture Mastery", icon: "🏗️" },
    { name: "Team Leadership & Mentorship", icon: "👨‍🏫" }
  ];

  const faqs = [
    {
      question: "What is your experience with performance optimization?",
      answer: "I have extensive experience optimizing applications through code splitting, lazy loading, database query optimization, caching strategies, and CDN implementation. I've improved load times by up to 60% in production applications."
    },
    {
      question: "How do you ensure high-quality code?",
      answer: "I follow best practices including code reviews, writing unit and integration tests, using ESLint and Prettier for consistency, implementing CI/CD pipelines, and following SOLID principles and design patterns."
    },
    {
      question: "Do you provide post-launch support?",
      answer: "Yes, I provide comprehensive post-launch support including bug fixes, performance monitoring, feature updates, and technical consultation to ensure your application runs smoothly."
    },
    {
      question: "How do you handle project deadlines and priorities?",
      answer: "I use Agile methodologies, break projects into manageable sprints, maintain clear communication with stakeholders, and prioritize tasks based on business impact and dependencies."
    },
    {
      question: "What is your approach to problem-solving?",
      answer: "I start by thoroughly understanding the problem, research potential solutions, evaluate trade-offs, implement the best approach, and test rigorously. I also document solutions for future reference."
    }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Playfair+Display:wght@400;500;600;700&display=swap');
        .lora-font {
          font-family: 'Lora', serif;
        }
        .playfair-font {
          font-family: 'Playfair Display', serif;
        }
      `}</style>

      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* About Me Section */}
        <section className="mb-20">
          <h1 className="text-5xl font-bold mb-8 playfair-font">About Me</h1>
          
          <div className="space-y-4 text-lg leading-relaxed">
            <p>
              I'm a passionate full-stack developer with a focus on creating beautiful, performant, and accessible web applications.
            </p>
            <p>
              With expertise in modern JavaScript frameworks and libraries, I build responsive interfaces that provide excellent user experiences across all devices.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or enjoying outdoor activities.
            </p>
          </div>
        </section>

        {/* Experience Section */}
        <section className="mb-20">
          <h2 className="text-4xl font-bold mb-8 lora-font">Experience</h2>
          
          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <div key={idx} className={`pb-8 ${idx !== experiences.length - 1 ? 'border-b' : ''} ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
                <h3 className="text-2xl font-semibold mb-2 lora-font">{exp.title}</h3>
                <div className="text-gray-500 mb-1">{exp.company}</div>
                <div className="text-sm text-gray-400 mb-4">{exp.period}</div>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section className="mb-20">
          <h2 className="text-4xl font-bold mb-8 lora-font">Skills</h2>
          
          {/* Technical Skills */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold mb-6 lora-font">Technical Skills</h3>
            
            {/* Core Stack */}
            <div className="mb-8">
              <h4 className="flex items-center gap-2 text-lg font-medium mb-4 text-gray-600 dark:text-gray-400">
                <Code size={20} />
                Core Stack
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {coreStack.map((tech, idx) => (
                  <div key={idx} className={`p-4 rounded-lg text-center transition-all hover:scale-105 ${isDark ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
                    <div className="w-12 h-12 mx-auto mb-2 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${tech.color}20` }}>
                      <tech.icon size={24} style={{ color: tech.color }} />
                    </div>
                    <div className="text-sm font-medium">{tech.name}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Frontend Frameworks */}
            <div className="mb-8">
              <h4 className="flex items-center gap-2 text-lg font-medium mb-4 text-gray-600 dark:text-gray-400">
                <Palette size={20} />
                Frontend Frameworks & UI Libraries
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {frontend.map((tech, idx) => (
                  <div key={idx} className={`p-4 rounded-lg text-center transition-all hover:scale-105 ${isDark ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
                    <div className="w-12 h-12 mx-auto mb-2 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${tech.color}20` }}>
                      <tech.icon size={24} style={{ color: tech.color }} />
                    </div>
                    <div className="text-sm font-medium">{tech.name}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Backend & DevOps */}
            <div className="mb-8">
              <h4 className="flex items-center gap-2 text-lg font-medium mb-4 text-gray-600 dark:text-gray-400">
                <Server size={20} />
                Backend & DevOps
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {backend.map((tech, idx) => (
                  <div key={idx} className={`p-4 rounded-lg text-center transition-all hover:scale-105 ${isDark ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
                    <div className="w-12 h-12 mx-auto mb-2 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${tech.color}20` }}>
                      <tech.icon size={24} style={{ color: tech.color }} />
                    </div>
                    <div className="text-sm font-medium">{tech.name}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Testing Frameworks */}
            <div className="mb-8">
              <h4 className="flex items-center gap-2 text-lg font-medium mb-4 text-gray-600 dark:text-gray-400">
                <TestTube size={20} />
                Testing Frameworks
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {testing.map((tech, idx) => (
                  <div key={idx} className={`p-4 rounded-lg text-center transition-all hover:scale-105 ${isDark ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
                    <div className="w-12 h-12 mx-auto mb-2 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${tech.color}20` }}>
                      <tech.icon size={24} style={{ color: tech.color }} />
                    </div>
                    <div className="text-sm font-medium">{tech.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Soft Skills */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 lora-font">Soft Skills</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {softSkills.map((skill, idx) => (
                <div key={idx} className={`p-4 rounded-lg text-center transition-all hover:scale-105 ${isDark ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
                  <div className="text-3xl mb-2">{skill.icon}</div>
                  <div className="text-sm font-medium">{skill.name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-20">
          <h2 className="text-4xl font-bold mb-8 lora-font">Frequently Asked Questions</h2>
          
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className={`rounded-lg overflow-hidden ${isDark ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-opacity-80 transition-all"
                >
                  <span className="font-medium lora-font">{faq.question}</span>
                  <ChevronDown className={`transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} size={20} />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-4 text-gray-600 dark:text-gray-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CTA Buttons */}
        <section className="flex flex-wrap gap-4 justify-center">
          <button className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all transform hover:scale-105 ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-100 shadow-md'}`}>
            <Download size={18} />
            Download Resume
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-all transform hover:scale-105">
            <Mail size={18} />
            Contact Me
          </button>
        </section>
      </div>
    </div>
  );
}