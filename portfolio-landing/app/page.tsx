"use client";

import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitStatus, setSubmitStatus] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus("Thank you! Your message has been received.");
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitStatus(""), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Portfolio
            </h1>
            <div className="flex gap-8">
              <a href="#expertise" className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">
                Expertise
              </a>
              <a href="#about" className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">
                About
              </a>
              <a href="#contact" className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-6xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            Welcome to My Portfolio
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Passionate professional dedicated to delivering exceptional results through innovation and expertise
          </p>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-16 text-slate-900 dark:text-white">
            My Expertise
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl mb-6 flex items-center justify-center">
                <span className="text-3xl text-white">💻</span>
              </div>
              <h4 className="text-2xl font-semibold mb-4 text-slate-900 dark:text-white">
                Web Development
              </h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Building modern, responsive, and performant web applications using cutting-edge technologies and best practices.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl mb-6 flex items-center justify-center">
                <span className="text-3xl text-white">🎨</span>
              </div>
              <h4 className="text-2xl font-semibold mb-4 text-slate-900 dark:text-white">
                UI/UX Design
              </h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Creating intuitive and beautiful user interfaces that provide exceptional user experiences across all devices.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl mb-6 flex items-center justify-center">
                <span className="text-3xl text-white">⚡</span>
              </div>
              <h4 className="text-2xl font-semibold mb-4 text-slate-900 dark:text-white">
                Performance Optimization
              </h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Optimizing applications for speed, efficiency, and scalability to deliver the best possible performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-20 px-6 bg-white/50 dark:bg-slate-800/50">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-12 text-slate-900 dark:text-white">
            About Me
          </h3>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-10 shadow-lg border border-slate-200 dark:border-slate-700">
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
              I am a dedicated professional with a passion for creating innovative solutions that make a difference. 
              With years of experience in the industry, I have developed a comprehensive skill set that allows me to 
              tackle complex challenges with creativity and precision.
            </p>
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
              My approach combines technical expertise with a deep understanding of user needs, ensuring that every 
              project I work on not only meets but exceeds expectations. I believe in continuous learning and staying 
              up-to-date with the latest industry trends and technologies.
            </p>
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              When I'm not working on projects, I enjoy contributing to open-source communities, mentoring aspiring 
              developers, and exploring new technologies that can help solve real-world problems.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-12 text-slate-900 dark:text-white">
            Get In Touch
          </h3>
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
                <h4 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">Email</h4>
                <a href="mailto:contact@example.com" className="text-blue-600 dark:text-blue-400 hover:underline text-lg">
                  contact@example.com
                </a>
              </div>
              
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
                <h4 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">Phone</h4>
                <a href="tel:+1234567890" className="text-blue-600 dark:text-blue-400 hover:underline text-lg">
                  +1 (234) 567-890
                </a>
              </div>
              
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
                <h4 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">Location</h4>
                <p className="text-slate-700 dark:text-slate-300 text-lg">
                  San Francisco, CA
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Your name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                    placeholder="Your message..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Send Message
                </button>
                
                {submitStatus && (
                  <p className="text-green-600 dark:text-green-400 text-center font-medium">
                    {submitStatus}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slate-600 dark:text-slate-400">
            © 2025 Portfolio. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
