import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Code, Briefcase, GraduationCap, Award, ChevronDown, Menu, X } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const skills = {
    "Languages": [
      { name: "Python", logo: "🐍" },
      { name: "JavaScript", logo: "JS" },
      { name: "SQL", logo: "🗃️" }
    ],
    "Frontend": [
      { name: "React", logo: "⚛️" },
      { name: "HTML", logo: "🌐" },
      { name: "CSS", logo: "🎨" },
      { name: "Bootstrap", logo: "🅱️" }
    ],
    "Backend": [
      { name: "Django", logo: "🎸" },
      { name: "FastAPI", logo: "⚡" },
      { name: "REST APIs", logo: "🔌" }
    ],
    "Database": [
      { name: "MySQL", logo: "🐬" },
      { name: "SQLite", logo: "📦" },
      { name: "Elasticsearch", logo: "🔍" }
    ],
    "ML & AI": [
      { name: "TensorFlow", logo: "🧠" },
      { name: "scikit-learn", logo: "📊" },
      { name: "Pandas", logo: "🐼" },
      { name: "NumPy", logo: "🔢" }
    ],
    "Tools": [
      { name: "Git", logo: "📂" },
      { name: "Docker", logo: "🐳" },
      { name: "AWS", logo: "☁️" },
      { name: "UiPath", logo: "🤖" },
      { name: "Webflow", logo: "🌊" }
    ]
  };

  const experience = [
    {
      title: "Frontend & Webflow Intern",
      company: "PROPELLD",
      period: "Apr 2024 - Jul 2024",
      description: [
        "Edited and optimized Web content in Webflow for blog posts and college landing pages",
        "Restructured HTML tables for improved readability and performance",
        "Minimized inline CSS to enhance scalability",
        "Collaborated with teams for responsive, SEO-friendly web pages"
      ]
    },
    {
      title: "RPA Developer Intern",
      company: "BRISKBOLD AI & AUTOMATION",
      period: "Nov 2024 - Jan 2025",
      description: [
        "Developed and automated workflows using UiPath",
        "Built and tested automation scripts for real-world implementations",
        "Identified repetitive processes and designed automation solutions",
        "Enhanced problem-solving through end-to-end RPA project cycles"
      ]
    }
  ];

  const projects = [
    {
      title: "Smart Fatigue Analysis Using Gait Sequences",
      period: "Dec 2023 - Apr 2024",
      description: "Computer vision project analyzing worker gait for fatigue detection with 84% accuracy",
      tech: ["Python", "TensorFlow", "MediaPipe", "RNN", "Django", "Bootstrap"],
      contributions: ["Data collection", "Data cleaning", "Frontend development"]
    },
    {
      title: "Mess Management System",
      period: "Mar 2022 - Apr 2022",
      description: "Web-based system reducing manual processing time by 40% and delays by 35%",
      tech: ["Python", "Django", "JavaScript", "Bootstrap", "HTML", "CSS"],
      contributions: ["Frontend development", "Data collection"]
    }
  ];

  const certifications = [
    { name: "Python with Data Science & Machine Learning", org: "NIELIT", date: "Jun 2022" },
    { name: "Generative AI Mastermind", org: "Outskill", date: "Aug 2024" },
    { name: "Full Stack Development", org: "Red Stag Labs", date: "Jun 2023" },
    { name: "Automation Developer Associate Training", org: "UiPath Academy", date: "Dec 2024" },
    { name: "Automation Business Analyst Associate", org: "UiPath Academy", date: "Dec 2024" }
  ];

  const scrollToSection = (section) => {
    setActiveSection(section);
    setIsMenuOpen(false);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900/80 backdrop-blur-md z-50 border-b border-blue-500/20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-600 bg-clip-text text-transparent">
            Sahil Rafiq
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`hover:text-blue-400 transition-colors ${
                  activeSection === item.toLowerCase() ? 'text-blue-400' : ''
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-800 border-t border-blue-500/20">
            {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="block w-full text-left px-6 py-3 hover:bg-gray-700"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className={`max-w-6xl w-full transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="text-blue-400 text-lg">Hello, I'm</div>
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                Sahil Rafiq
              </h1>
              <h2 className="text-2xl md:text-3xl text-gray-300">Frontend Developer & ML Enthusiast</h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Passionate about creating beautiful, functional web applications and leveraging AI/ML to solve real-world problems. 
                Experienced in React, Django, and automation technologies.
              </p>
              <div className="flex gap-4 pt-4">
                <a href="https://github.com/sahilrafiq" target="_blank" rel="noopener noreferrer"
                   className="p-3 bg-blue-600 hover:bg-blue-700 rounded-full transition-all hover:scale-110">
                  <Github size={24} />
                </a>
                <a href="https://linkedin.com/in/sahil-rafiq" target="_blank" rel="noopener noreferrer"
                   className="p-3 bg-blue-600 hover:bg-blue-700 rounded-full transition-all hover:scale-110">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:sahilrafiq479@gmail.com"
                   className="p-3 bg-blue-600 hover:bg-blue-700 rounded-full transition-all hover:scale-110">
                  <Mail size={24} />
                </a>
              </div>
              <button 
                onClick={() => scrollToSection('contact')}
                className="mt-6 px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all hover:scale-105">
                Get In Touch
              </button>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full blur-2xl opacity-50 animate-pulse"></div>
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-blue-500 shadow-2xl shadow-blue-500/50">
                  <div className="w-full h-full bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center text-6xl font-bold">
                    SR
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center mt-12 animate-bounce">
            <ChevronDown size={32} className="text-blue-400" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-600 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-800/50 backdrop-blur p-6 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition-all hover:scale-105">
              <MapPin className="text-blue-400 mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2">Location</h3>
              <p className="text-gray-400">Srinagar, Jammu and Kashmir, India</p>
            </div>
            <div className="bg-gray-800/50 backdrop-blur p-6 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition-all hover:scale-105">
              <GraduationCap className="text-blue-400 mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2">Education</h3>
              <p className="text-gray-400">B.Tech in Computer Science</p>
              <p className="text-gray-500 text-sm">BGSBU (2020-2024)</p>
            </div>
            <div className="bg-gray-800/50 backdrop-blur p-6 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition-all hover:scale-105">
              <Code className="text-blue-400 mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2">Specialization</h3>
              <p className="text-gray-400">Full Stack Development, ML & Automation</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-gray-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-600 bg-clip-text text-transparent">
            Skills & Technologies
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="bg-gray-800/50 backdrop-blur p-6 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition-all">
                <h3 className="text-xl font-semibold mb-4 text-blue-400">{category}</h3>
                <div className="flex flex-wrap gap-3">
                  {items.map((skill) => (
                    <div key={skill.name} className="px-4 py-2 bg-gray-700/50 rounded-full text-sm hover:bg-blue-600/30 transition-all cursor-pointer hover:scale-105">
                      <span className="mr-2">{skill.logo}</span>
                      {skill.name}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-600 bg-clip-text text-transparent">
            Experience
          </h2>
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <div key={index} className="bg-gray-800/50 backdrop-blur p-8 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition-all hover:scale-[1.02]">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-blue-400">{exp.title}</h3>
                    <p className="text-xl text-gray-300 mt-1">{exp.company}</p>
                  </div>
                  <span className="text-gray-400 mt-2 md:mt-0">{exp.period}</span>
                </div>
                <ul className="space-y-2 mt-4">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-gray-400 flex items-start">
                      <span className="text-blue-400 mr-2">▹</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-gray-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-600 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-gray-800/50 backdrop-blur p-8 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition-all hover:scale-[1.02] group">
                <div className="flex justify-between items-start mb-4">
                  <Code className="text-blue-400" size={32} />
                  <span className="text-gray-400 text-sm">{project.period}</span>
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-400 transition-colors">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="text-sm text-gray-500">
                  <strong>Contributions:</strong> {project.contributions.join(', ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-600 bg-clip-text text-transparent">
            Certifications
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-gray-800/50 backdrop-blur p-6 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition-all hover:scale-105 flex items-start gap-4">
                <Award className="text-blue-400 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold mb-1">{cert.name}</h3>
                  <p className="text-gray-400 text-sm">{cert.org}</p>
                  <p className="text-gray-500 text-sm mt-1">{cert.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-800/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-600 bg-clip-text text-transparent">
            Let's Connect
          </h2>
          <p className="text-gray-400 mb-12 text-lg">
            I'm always open to new opportunities and collaborations. Feel free to reach out!
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <a href="mailto:sahilrafiq479@gmail.com" className="bg-gray-800/50 backdrop-blur p-6 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition-all hover:scale-105">
              <Mail className="mx-auto mb-3 text-blue-400" size={32} />
              <div className="font-semibold">Email</div>
              <div className="text-gray-400 text-sm mt-2">sahilrafiq479@gmail.com</div>
            </a>
            <a href="tel:+917889718108" className="bg-gray-800/50 backdrop-blur p-6 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition-all hover:scale-105">
              <Phone className="mx-auto mb-3 text-blue-400" size={32} />
              <div className="font-semibold">Phone</div>
              <div className="text-gray-400 text-sm mt-2">+91 7889718108</div>
            </a>
            <a href="https://linkedin.com/in/sahil-rafiq" target="_blank" rel="noopener noreferrer" className="bg-gray-800/50 backdrop-blur p-6 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition-all hover:scale-105">
              <Linkedin className="mx-auto mb-3 text-blue-400" size={32} />
              <div className="font-semibold">LinkedIn</div>
              <div className="text-gray-400 text-sm mt-2">linkedin.com/in/sahil-rafiq</div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-blue-500/20">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>© 2025 Sahil Rafiq. Built with React & Tailwind CSS</p>
          <p className="text-sm mt-2">Made with ❤️ from Srinagar, India</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;