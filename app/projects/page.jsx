'use client';

import React, { useState } from 'react';
import { ExternalLink, ChevronDown, Download, Mail } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useTheme } from '../components/ThemeProvider';

export default function ProjectsPage() {
  const { isDark } = useTheme();
  const [openFaq, setOpenFaq] = useState(null);


  const featuredProjects = [
    {
      title: "MedTrack - Healthcare CRM & Delivery System",
      description: "A full-stack platform integrating CRM, pharmacy management, and logistics for hospitals and patients with real-time delivery and payment flow.",
      technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Stripe API", "Socket.io", "Docker"],
      role: "Full-Stack Developer",
      link: "#"
    },
    {
      title: "OCRU CRM System",
      description: "Enterprise-grade CRM handling frontend/backend workflows, real-time updates, and multi-role interactions.",
      technologies: ["React", "Node.js", "NestJS", "PostgreSQL", "Prisma"],
      role: "Full-Stack Developer",
      link: "#"
    },
    {
      title: "Career Portal",
      description: "Admin dashboard for job listings, candidate tracking, and role-based access control.",
      technologies: ["NestJS", "PostgreSQL", "Prisma"],
      role: "Backend Developer",
      link: "#"
    }
  ];

  const faqs = [
    {
      question: "How do you ensure high-quality code?",
      answer: "I follow industry best practices including code reviews, comprehensive testing (unit, integration, and e2e), using linters and formatters (ESLint, Prettier), implementing CI/CD pipelines, following SOLID principles, and maintaining clear documentation. I also prioritize code readability and maintainability."
    },
    {
      question: "Do you provide post-launch support?",
      answer: "Yes, I provide comprehensive post-launch support including bug fixes, performance monitoring, security updates, feature enhancements, and technical consultation. I ensure smooth operation and quick response times for any issues that arise."
    },
    {
      question: "How do you handle project deadlines and priorities?",
      answer: "I use Agile/Scrum methodologies, break projects into manageable sprints, maintain transparent communication with stakeholders, prioritize tasks based on business impact and dependencies, and regularly update progress. I also build buffer time for unexpected challenges."
    },
    {
      question: "What is your approach to problem-solving?",
      answer: "I start by thoroughly understanding the problem and its context, research potential solutions and their trade-offs, consult with team members when needed, implement the most suitable solution, test rigorously, and document the approach for future reference. I believe in iterative improvement."
    },
    {
      question: "What is your experience with performance optimization?",
      answer: "I have extensive experience with performance optimization including database query optimization, implementing caching strategies (Redis), code splitting and lazy loading, optimizing bundle sizes, using CDNs, implementing server-side rendering where appropriate, and monitoring application performance with tools like Lighthouse and New Relic."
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

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Page Title */}
        <h1 className="text-5xl md:text-6xl font-bold mb-16 playfair-font">Projects</h1>

        {/* Featured Projects Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-10 lora-font">Featured Projects</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredProjects.map((project, idx) => (
              <div key={idx} className={`rounded-xl p-6 transition-all hover:shadow-xl ${isDark ? 'bg-gray-800 hover:bg-gray-750' : 'bg-white hover:shadow-2xl'}`}>
                <h3 className="text-xl font-bold mb-3 lora-font">{project.title}</h3>
                <p className={`mb-4 text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className={`px-3 py-1 rounded-md text-xs ${isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mb-4">
                  <span className="text-blue-500 font-medium text-sm">Role:</span>
                  <span className={`ml-2 text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{project.role}</span>
                </div>

                <a href={project.link} className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-600 transition-colors text-sm font-medium">
                  View Project <ExternalLink size={14} />
                </a>
              </div>
            ))}
          </div>

          {/* Scroll to explore */}
          <div className="text-center mb-8">
            <div className={`inline-flex flex-col items-center gap-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              <span className="text-sm">Scroll to explore</span>
              <ChevronDown size={20} className="animate-bounce" />
            </div>
          </div>

          {/* Show All Projects Button */}
          <div className="text-center">
            <button className={`px-6 py-3 rounded-lg font-medium transition-all hover:scale-105 ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50 shadow-md'}`}>
              Show All 7 Projects
            </button>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-10 lora-font">Frequently Asked Questions</h2>
          
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div key={idx} className={`rounded-lg overflow-hidden border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-opacity-80 transition-all"
                >
                  <span className="font-medium lora-font">{faq.question}</span>
                  <ChevronDown className={`transition-transform flex-shrink-0 ml-4 ${openFaq === idx ? 'rotate-180' : ''}`} size={20} />
                </button>
                {openFaq === idx && (
                  <div className={`px-6 pb-4 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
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
          <button className="flex items-center gap-2 px-6 py-3 hover:bg-blue-600 text-white rounded-lg transition-all transform hover:scale-105">
            <Mail size={18} />
            Contact Me
          </button>
        </section>
      </div>
    </div>
  );
}