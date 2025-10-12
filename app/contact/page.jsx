'use client';

import React, { useState } from 'react';
import { Download, MapPin, Send, Mail } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useTheme } from '../components/ThemeProvider';

export default function ContactPage() {
  const { isDark } = useTheme();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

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
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Contact Info */}
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-8 playfair-font">Contact Me</h1>
            
            <p className="text-lg mb-8 leading-relaxed">
              I'm interested in freelance opportunities and collaborations. If you have a project that could use my help, please get in touch.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Mail className="mt-1 flex-shrink-0" size={20} />
                <div>
                  <a href="mailto:example@gmail.com" className="hover:text-blue-500 transition-colors">
                    example@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="mt-1 flex-shrink-0" size={20} />
                <div>Gujarat, India</div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="lg:pt-16">
            <div className="flex justify-end mb-6">
              <button className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all hover:scale-105 ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-100 shadow-sm border border-gray-200'}`}>
                <Download size={16} />
                Resume
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block mb-2 font-medium">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                    isDark 
                      ? 'bg-gray-800 border-gray-700 focus:border-blue-500 focus:outline-none' 
                      : 'bg-white border-gray-300 focus:border-blue-500 focus:outline-none'
                  }`}
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                    isDark 
                      ? 'bg-gray-800 border-gray-700 focus:border-blue-500 focus:outline-none' 
                      : 'bg-white border-gray-300 focus:border-blue-500 focus:outline-none'
                  }`}
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                    isDark 
                      ? 'bg-gray-800 border-gray-700 focus:border-blue-500 focus:outline-none' 
                      : 'bg-white border-gray-300 focus:border-blue-500 focus:outline-none'
                  }`}
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  className={`w-full px-4 py-3 rounded-lg border transition-colors resize-none ${
                    isDark 
                      ? 'bg-gray-800 border-gray-700 focus:border-blue-500 focus:outline-none' 
                      : 'bg-white border-gray-300 focus:border-blue-500 focus:outline-none'
                  }`}
                ></textarea>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleSubmit}
                  className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all transform hover:scale-105"
                >
                  <Send size={18} />
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}