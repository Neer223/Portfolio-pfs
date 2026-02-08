import React, { useState, useEffect, useRef } from 'react';
import { Code, Terminal, Smartphone, Brain, Database, Mail, Phone, MapPin, Linkedin, Github, Calendar, Building2, Send, CheckCircle2, ExternalLink, Layers, Zap, Globe, Download, BookOpen, Sparkles, Award, TrendingUp, Lightbulb } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState(false);
  const [visibleBars, setVisibleBars] = useState([]);
  const [formStatus, setFormStatus] = useState('');
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [lampPulling, setLampPulling] = useState(false);
  const proficiencyRef = useRef(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setVisibleBars(['frontend', 'backend', 'app', 'ai']), 300);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (proficiencyRef.current) {
      observer.observe(proficiencyRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setLampPulling(true);
    setTimeout(() => {
      setIsDarkTheme(!isDarkTheme);
      setLampPulling(false);
    }, 600);
  };

  const experiences = [
    {
      title: "Full Stack Developer",
      organization: "Pollyanna Consultancy Services",
      period: "April 2025 - September 2025",
      location: "Remote",
      icon: Code,
      highlights: [
        "Developed and maintained full-stack web and Android applications using React.js, React Native, and Django",
        "Implemented responsive UI components and optimized backend APIs for enhanced performance",
        "Collaborated with cross-functional teams to deliver scalable solutions aligned with client requirements"
      ],
      tags: ["React.js", "React Native", "Django", "Full Stack"]
    },
    {
      title: "Intern",
      organization: "Shanti Anand Wellness Pvt Ltd",
      period: "Jan 2025 - Feb 2025",
      location: "Bilaspur, India",
      icon: Building2,
      highlights: [
        "Contributed to website design and development projects impacting community wellness initiatives",
        "Assisted in conducting online and offline technical and soft-skills training programs",
        "Collaborated on digital solutions to improve patient engagement and service delivery"
      ],
      tags: ["Web Development", "Training", "Digital Solutions"]
    }
  ];

  const projects = [
    {
      icon: Brain,
      title: "Social Media Analysis and AI Content Generator",
      description: "AI-powered platform for analyzing social media trends and generating SEO-optimized content",
      detail: "94% accuracy in sentiment analysis using OpenAI API, Selenium, and TensorFlow. Built chatbot generating SEO-optimized video titles, tags, and scripts"
    },
    {
      icon: Smartphone,
      title: "OrgPay - Android Finance Application",
      description: "Comprehensive Android finance app with secure authentication and transaction system",
      detail: "Implemented OTP verification, MPIN setup, and robust financial transactions. Improved user experience by 85% and transaction security by 99%"
    },
    {
      icon: Brain,
      title: "Mental Health Companion Web App",
      description: "Secure full-stack mental health application with ML-powered features",
      detail: "Built using MERN stack with JWT authentication, mood tracking, and self-assessment quizzes. Focus on user privacy and smooth experience"
    }
  ];

  const proficiencyData = [
    { category: "Frontend Development", percentage: 95, icon: Code },
    { category: "Backend Development", percentage: 90, icon: Database },
    { category: "App Development", percentage: 88, icon: Smartphone },
    { category: "AI/ML", percentage: 82, icon: Brain }
  ];

  const skills = {
    languages: ["JavaScript", "TypeScript", "Python", "C++", "Java", "SQL", "Solidity"],
    frameworks: ["React.js", "Next.js", "React Native", "Express.js", "Node.js", "TailwindCSS", "Redux"],
    databases: ["MongoDB", "PostgreSQL", "Firebase", "MySQL"],
    tools: ["Git", "GitHub", "Vercel", "Postman", "OpenAI API", "Selenium", "Stripe API"]
  };

  const handleDownloadCV = () => {
    window.open('/Neeraj_Kumar_Dubey_Resume.pdf', '_blank');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');

    const formData = new FormData(e.target);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: '43062d9a-a4bb-44aa-88de-6118433b02c3',
          name: formData.get('name'),
          email: formData.get('email'),
          subject: formData.get('subject'),
          message: formData.get('message')
        })
      });

      const result = await response.json();

      if (result.success) {
        setFormStatus('success');
        e.target.reset();
        setTimeout(() => setFormStatus(''), 5000);
      } else {
        setFormStatus('error');
        setTimeout(() => setFormStatus(''), 5000);
      }
    } catch (error) {
      setFormStatus('error');
      setTimeout(() => setFormStatus(''), 5000);
    }
  };

  return (
    <div className={`min-h-screen ${isDarkTheme ? 'bg-navy-950' : 'bg-orange-50'} relative overflow-hidden transition-colors duration-500`}>
      <style>{`
        @keyframes lampPull {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(20px) rotate(-5deg); }
          75% { transform: translateY(15px) rotate(5deg); }
        }
        
        .lamp-pulling {
          animation: lampPull 0.6s ease-in-out;
        }
        
        .lamp-glow {
          filter: drop-shadow(0 0 20px ${isDarkTheme ? '#60a5fa' : '#ea580c'});
        }
        
        @keyframes swing {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(3deg); }
          75% { transform: rotate(-3deg); }
        }
        
        .lamp-cord:hover {
          animation: swing 1s ease-in-out infinite;
        }

        /* Custom Navy Colors */
        .bg-navy-50 { background-color: #f0f4f8; }
        .bg-navy-100 { background-color: #d9e2ec; }
        .bg-navy-200 { background-color: #bcccdc; }
        .bg-navy-300 { background-color: #9fb3c8; }
        .bg-navy-400 { background-color: #829ab1; }
        .bg-navy-500 { background-color: #627d98; }
        .bg-navy-600 { background-color: #486581; }
        .bg-navy-700 { background-color: #334e68; }
        .bg-navy-800 { background-color: #243b53; }
        .bg-navy-900 { background-color: #102a43; }
        .bg-navy-950 { background-color: #0a1929; }
        
        .text-navy-600 { color: #486581; }
        .text-navy-700 { color: #334e68; }
        .text-navy-800 { color: #243b53; }
        .text-navy-900 { color: #102a43; }
        
        .border-navy-200 { border-color: #bcccdc; }
        .border-navy-400 { border-color: #829ab1; }
        .border-navy-600 { border-color: #486581; }
        .border-navy-700 { border-color: #334e68; }
        .border-navy-800 { border-color: #243b53; }
        
        .from-navy-400 { --tw-gradient-from: #829ab1; }
        .from-navy-500 { --tw-gradient-from: #627d98; }
        .from-navy-600 { --tw-gradient-from: #486581; }
        .to-navy-500 { --tw-gradient-to: #627d98; }
        .to-navy-600 { --tw-gradient-to: #486581; }
        .to-navy-700 { --tw-gradient-to: #334e68; }
        .to-navy-800 { --tw-gradient-to: #243b53; }
      `}</style>

      {/* Clean Minimalist Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${isDarkTheme ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-8 py-5">
          <div className="flex justify-between items-center">
            {/* Simple Text Logo */}
            <div className="flex items-center gap-2">
              <span className={`text-2xl font-bold transition-colors duration-500 ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                Neeraj Kumar
              </span>
            </div>

            {/* Navigation Links */}
            <div className="flex items-center gap-12">
              <div className="flex gap-8">
                {['Home', 'About', 'Experience', 'Proficiency', 'Skills', 'Education', 'Contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      setActiveSection(item.toLowerCase());
                      document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`text-sm font-medium transition-all duration-300 bg-transparent border-0 p-0 ${
                      activeSection === item.toLowerCase() 
                        ? isDarkTheme ? 'text-orange-500' : 'text-orange-600'
                        : isDarkTheme ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              {/* Simple Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-full transition-all duration-300 bg-transparent border-0 ${
                  isDarkTheme 
                    ? 'hover:bg-gray-800' 
                    : 'hover:bg-gray-100'
                }`}
                aria-label="Toggle theme"
              >
                <Lightbulb 
                  className={`w-5 h-5 transition-all duration-500 ${
                    isDarkTheme 
                      ? 'text-yellow-400' 
                      : 'text-gray-700'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className={`relative pt-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="flex min-h-screen">
          {/* Left Side - Profile Image */}
          <div className={`w-1/2 ${isDarkTheme ? 'bg-gradient-to-br from-blue-600 via-blue-500 to-blue-700' : 'bg-gradient-to-br from-orange-600 via-orange-500 to-amber-700'} flex flex-col justify-center items-center p-12 relative overflow-hidden transition-all duration-500`}>
            {/* Animated Grid Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
                backgroundSize: '50px 50px'
              }}></div>
            </div>

            {/* Decorative Circles */}
            <div className="absolute top-20 left-20 w-32 h-32 bg-white/20 rounded-full blur-2xl animate-pulse"></div>
            <div className={`absolute bottom-32 right-20 w-48 h-48 ${isDarkTheme ? 'bg-blue-300/30' : 'bg-orange-300/30'} rounded-full blur-3xl animate-pulse`} style={{animationDelay: '1s'}}></div>

            {/* Profile Photo */}
            <div className="relative w-full max-w-md flex items-center justify-center z-10">
              <div className="w-96 h-96 rounded-full overflow-hidden border-8 border-white/40 shadow-2xl shadow-navy-600/50">
                <img
                  src="/neerr.jpeg"
                  alt="Neeraj Kumar Dubey"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Social Links */}
            <div className="absolute bottom-12 left-12 flex gap-6 z-10">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors border border-white/30">
                <Linkedin className="w-6 h-6 text-white" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors border border-white/30">
                <Github className="w-6 h-6 text-white" />
              </a>
              <a href="https://portfolio.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors border border-white/30">
                <Globe className="w-6 h-6 text-white" />
              </a>
            </div>
          </div>

          {/* Right Side */}
          <div className={`w-1/2 ${isDarkTheme ? 'bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950' : 'bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100'} flex flex-col justify-center items-start p-16 transition-all duration-500`}>
            <div className={`text-sm ${isDarkTheme ? 'text-blue-400' : 'text-orange-700'} mb-4 tracking-wider font-mono transition-colors duration-500`}>// Full Stack Developer</div>
            <h1 className={`text-7xl font-bold mb-6 leading-tight ${isDarkTheme ? 'text-white' : 'text-gray-900'} transition-colors duration-500`}>
              Neeraj Kumar<br />Dubey
            </h1>
            <p className={`text-xl ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} mb-10 leading-relaxed max-w-xl transition-colors duration-500`}>
              Building scalable, user-centric applications that solve real-world problems. Specializing in full-stack development with React, Node.js, and AI/ML integration.
            </p>
            <div className="flex gap-4">
              <button
                onClick={handleDownloadCV}
                className={`px-10 py-4 ${isDarkTheme ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-blue-500/50' : 'bg-gradient-to-r from-orange-600 to-amber-700 hover:from-orange-700 hover:to-amber-800 shadow-orange-500/50'} text-white rounded-lg font-medium transition-all duration-300 shadow-lg flex items-center gap-2`}
              >
                <Download className="w-5 h-5" />
                Download Resume
              </button>
              <button
                onClick={() => {
                  setActiveSection('contact');
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className={`px-10 py-4 border-2 ${isDarkTheme ? 'border-blue-400 text-blue-400 hover:bg-blue-400' : 'border-orange-600 text-orange-600 hover:bg-orange-600'} hover:text-white rounded-lg font-medium transition-all duration-300`}
              >
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`min-h-screen flex items-center px-6 ${isDarkTheme ? 'bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950' : 'bg-white'} transition-all duration-500`}>
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className={`text-7xl font-bold mb-12 bg-gradient-to-r ${isDarkTheme ? 'from-blue-400 to-blue-500' : 'from-orange-600 to-amber-700'} bg-clip-text text-transparent transition-all duration-500`}>About Me</h2>
              <p className={`text-2xl ${isDarkTheme ? 'text-gray-200' : 'text-gray-900'} mb-8 leading-relaxed transition-colors duration-500`}>
                I'm Neeraj, a full-stack developer from Delhi, India.
              </p>
              <p className={`text-lg ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} mb-6 leading-relaxed transition-colors duration-500`}>
                I specialize in building modern web and mobile applications using cutting-edge technologies. My expertise spans across frontend frameworks like React and React Native, backend development with Node.js and Express, and integrating AI/ML capabilities to create intelligent solutions.
              </p>
              <p className={`text-lg ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} leading-relaxed transition-colors duration-500`}>
                Currently pursuing B.Tech in Computer Science at Guru Ghasidas University (CGPA: 8.38/10), I've delivered projects ranging from finance applications to AI-powered content generators, always focusing on scalability and user experience.
              </p>
            </div>

            {/* Animated Tech Stack Visualization */}
            <div className="flex justify-center items-center">
              <svg className="w-full max-w-lg h-auto" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="150" y="250" width="200" height="140" fill={isDarkTheme ? "#1e3a8a" : "#c2410c"} rx="8" />
                <rect x="100" y="380" width="300" height="15" fill={isDarkTheme ? "#1e40af" : "#ea580c"} rx="4" />
                <rect x="165" y="265" width="170" height="110" fill={isDarkTheme ? "#0f172a" : "#451a03"} rx="4" />
                
                <g className="animate-pulse">
                  <rect x="180" y="280" width="60" height="6" fill={isDarkTheme ? "#60a5fa" : "#fb923c"} rx="2" opacity="0.9" />
                  <rect x="180" y="295" width="90" height="6" fill={isDarkTheme ? "#60a5fa" : "#fb923c"} rx="2" opacity="0.7" />
                  <rect x="180" y="310" width="50" height="6" fill={isDarkTheme ? "#60a5fa" : "#fb923c"} rx="2" opacity="0.8" />
                  <rect x="180" y="325" width="100" height="6" fill={isDarkTheme ? "#93c5fd" : "#fdba74"} rx="2" opacity="0.6" />
                  <rect x="180" y="340" width="70" height="6" fill={isDarkTheme ? "#93c5fd" : "#fdba74"} rx="2" opacity="0.9" />
                </g>

                <g className="animate-pulse" opacity="0.8">
                  <circle cx="80" cy="150" r="25" fill={isDarkTheme ? "#3b82f6" : "#ea580c"} opacity="0.2" />
                  <text x="80" y="160" textAnchor="middle" fill={isDarkTheme ? "#3b82f6" : "#ea580c"} fontSize="20" fontWeight="bold">R</text>
                  
                  <circle cx="420" cy="180" r="25" fill={isDarkTheme ? "#60a5fa" : "#fb923c"} opacity="0.2" />
                  <text x="420" y="190" textAnchor="middle" fill={isDarkTheme ? "#60a5fa" : "#fb923c"} fontSize="20" fontWeight="bold">N</text>
                  
                  <circle cx="100" cy="380" r="20" fill={isDarkTheme ? "#93c5fd" : "#fdba74"} opacity="0.2" />
                  <text x="100" y="388" textAnchor="middle" fill={isDarkTheme ? "#93c5fd" : "#fdba74"} fontSize="18" fontWeight="bold">AI</text>
                  
                  <circle cx="400" cy="350" r="20" fill={isDarkTheme ? "#3b82f6" : "#ea580c"} opacity="0.2" />
                  <text x="400" y="358" textAnchor="middle" fill={isDarkTheme ? "#3b82f6" : "#ea580c"} fontSize="16" fontWeight="bold">DB</text>
                </g>

                <ellipse cx="380" cy="300" rx="20" ry="6" fill="#78350f" />
                <rect x="360" y="300" width="40" height="50" fill={isDarkTheme ? "#3b82f6" : "#ea580c"} rx="4" />
                <ellipse cx="380" cy="300" rx="20" ry="6" fill={isDarkTheme ? "#3b82f6" : "#ea580c"} />
                
                <g className="animate-pulse" opacity="0.6">
                  <path d="M372 285 Q372 270, 368 260" stroke={isDarkTheme ? "#93c5fd" : "#fdba74"} strokeWidth="2" fill="none" strokeLinecap="round" />
                  <path d="M380 280 Q380 265, 384 255" stroke={isDarkTheme ? "#93c5fd" : "#fdba74"} strokeWidth="2" fill="none" strokeLinecap="round" />
                  <path d="M388 285 Q388 270, 392 260" stroke={isDarkTheme ? "#93c5fd" : "#fdba74"} strokeWidth="2" fill="none" strokeLinecap="round" />
                </g>

                <text x="50" y="100" fill={isDarkTheme ? "#3b82f6" : "#ea580c"} fontSize="80" opacity="0.1" fontFamily="monospace">{'{'}</text>
                <text x="430" y="450" fill={isDarkTheme ? "#93c5fd" : "#fdba74"} fontSize="80" opacity="0.1" fontFamily="monospace">{'}'}</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className={`py-20 px-6 ${isDarkTheme ? 'bg-navy-950' : 'bg-orange-50'} min-h-screen flex items-center transition-all duration-500`}>
        <div className="max-w-7xl mx-auto w-full">
          <div className="mb-20 text-center">
            <h2 className={`text-7xl font-bold bg-gradient-to-r ${isDarkTheme ? 'from-blue-400 to-blue-600' : 'from-orange-600 to-amber-700'} bg-clip-text text-transparent mb-4 transition-all duration-500`}>EXPERIENCE</h2>
            <div className={`w-24 h-1 bg-gradient-to-r ${isDarkTheme ? 'from-blue-500 to-blue-600' : 'from-orange-600 to-amber-700'} mx-auto transition-all duration-500`}></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {experiences.map((exp, idx) => {
              const IconComponent = exp.icon;
              return (
                <div
                  key={idx}
                  className={`group ${isDarkTheme ? 'bg-navy-900 border-navy-700 hover:border-blue-400/50 hover:shadow-blue-500/20' : 'bg-white border-orange-200 hover:border-orange-400/50 hover:shadow-orange-500/20'} rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border hover:-translate-y-2`}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-start gap-4">
                      <div className={`w-16 h-16 rounded-xl ${isDarkTheme ? 'bg-blue-600' : 'bg-orange-600'} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className={`text-2xl font-bold ${isDarkTheme ? 'text-white group-hover:text-blue-400' : 'text-gray-900 group-hover:text-orange-600'} mb-2 transition-colors`}>
                          {exp.title}
                        </h3>
                        <p className={`${isDarkTheme ? 'text-blue-400' : 'text-orange-600'} font-semibold flex items-center gap-2 transition-colors duration-500`}>
                          <Building2 className="w-4 h-4" />
                          {exp.organization}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className={`flex items-center gap-4 mb-6 ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'} text-sm transition-colors duration-500`}>
                    <div className="flex items-center gap-2">
                      <Calendar className={`w-4 h-4 ${isDarkTheme ? 'text-blue-400' : 'text-orange-600'} transition-colors duration-500`} />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className={`w-4 h-4 ${isDarkTheme ? 'text-blue-400' : 'text-orange-600'} transition-colors duration-500`} />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  <div className={`w-full h-px bg-gradient-to-r from-transparent ${isDarkTheme ? 'via-navy-700' : 'via-orange-300'} to-transparent mb-6 transition-colors duration-500`}></div>

                  <div className="mb-6">
                    <div className="space-y-2">
                      {exp.highlights.map((highlight, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-3">
                          <div className={`w-1.5 h-1.5 rounded-full ${isDarkTheme ? 'bg-blue-400' : 'bg-orange-600'} flex-shrink-0 mt-2 transition-colors duration-500`}></div>
                          <span className={`${isDarkTheme ? 'text-gray-300' : 'text-gray-600'} text-sm leading-relaxed transition-colors duration-500`}>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className={`px-3 py-1.5 ${isDarkTheme ? 'bg-blue-500/10 text-blue-400 border-blue-500/30 hover:border-blue-400 hover:bg-blue-500/20' : 'bg-orange-50 text-orange-700 border-orange-200 hover:border-orange-400 hover:bg-orange-100'} rounded-full text-xs font-medium border transition-colors duration-500`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`py-20 px-6 ${isDarkTheme ? 'bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950' : 'bg-white'} transition-all duration-500`}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className={`text-7xl font-bold bg-gradient-to-r ${isDarkTheme ? 'from-blue-400 to-blue-500' : 'from-orange-600 to-amber-700'} bg-clip-text text-transparent mb-4 transition-all duration-500`}>FEATURED PROJECTS</h2>
            <div className={`w-24 h-1 bg-gradient-to-r ${isDarkTheme ? 'from-blue-500 to-blue-600' : 'from-orange-600 to-amber-700'} mx-auto mt-6 transition-all duration-500`}></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project, idx) => {
              const IconComponent = project.icon;
              return (
                <div
                  key={idx}
                  className={`group ${isDarkTheme ? 'bg-navy-900/50 border-navy-700 hover:border-blue-400/50 hover:shadow-blue-500/20' : 'bg-orange-50/50 border-orange-200 hover:border-orange-400/50 hover:shadow-orange-500/20'} backdrop-blur-sm rounded-2xl p-8 border transition-all duration-300 hover:shadow-lg`}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-14 h-14 ${isDarkTheme ? 'bg-blue-600' : 'bg-orange-600'} rounded-xl flex items-center justify-center flex-shrink-0 shadow-md`}>
                      <IconComponent className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className={`text-xl font-bold ${isDarkTheme ? 'text-white group-hover:text-blue-400' : 'text-gray-900 group-hover:text-orange-600'} transition-colors`}>
                          {project.title}
                        </h3>
                        <ExternalLink className={`w-4 h-4 ${isDarkTheme ? 'text-blue-400' : 'text-orange-600'} transition-colors duration-500`} />
                      </div>
                    </div>
                  </div>
                  <p className={`${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} leading-relaxed mb-3 text-sm transition-colors duration-500`}>
                    {project.description}
                  </p>
                  <p className={`${isDarkTheme ? 'text-gray-500' : 'text-gray-500'} text-xs italic leading-relaxed transition-colors duration-500`}>
                    {project.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Proficiency Section */}
      <section
        id="proficiency"
        ref={proficiencyRef}
        className={`min-h-screen flex items-center py-20 px-6 ${isDarkTheme ? 'bg-navy-950' : 'bg-orange-50'} transition-all duration-500`}
      >
        <div className="max-w-7xl mx-auto w-full">
          <div className="mb-16 text-center">
            <h2 className={`text-7xl font-bold bg-gradient-to-r ${isDarkTheme ? 'from-blue-400 to-blue-600' : 'from-orange-600 to-amber-700'} bg-clip-text text-transparent mb-4 transition-all duration-500`}>PROFICIENCY</h2>
            <div className={`w-24 h-1 bg-gradient-to-r ${isDarkTheme ? 'from-blue-500 to-blue-600' : 'from-orange-600 to-amber-700'} mx-auto transition-all duration-500`}></div>
            <p className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} mt-6 text-lg transition-colors duration-500`}>My expertise across different technology domains</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {proficiencyData.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div key={idx} className={`group ${isDarkTheme ? 'bg-navy-900 border-navy-700 hover:border-blue-400/50 hover:shadow-blue-500/20' : 'bg-white border-orange-200 hover:border-orange-400/50 hover:shadow-orange-500/20'} rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border hover:-translate-y-2`}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 ${isDarkTheme ? 'bg-gradient-to-br from-blue-500 to-blue-600' : 'bg-gradient-to-br from-orange-500 to-amber-600'} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className={`text-xl font-bold ${isDarkTheme ? 'text-white group-hover:text-blue-400' : 'text-gray-900 group-hover:text-orange-600'} transition-colors`}>{item.category}</h3>
                        <span className={`text-3xl font-bold bg-gradient-to-r ${isDarkTheme ? 'from-blue-400 to-blue-600' : 'from-orange-600 to-amber-700'} bg-clip-text text-transparent transition-all duration-500`}>{item.percentage}%</span>
                      </div>
                      <div className={`h-4 ${isDarkTheme ? 'bg-navy-800' : 'bg-orange-100'} rounded-full overflow-hidden shadow-inner transition-colors duration-500`}>
                        <div
                          className={`h-full ${isDarkTheme ? 'bg-gradient-to-r from-blue-500 to-blue-600' : 'bg-gradient-to-r from-orange-500 to-amber-600'} rounded-full transition-all duration-1000 ease-out relative`}
                          style={{
                            width: visibleBars.length > 0 ? `${item.percentage}%` : '0%'
                          }}
                        >
                          <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className={`flex items-center justify-between text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} mt-4 transition-colors duration-500`}>
                    <span className="flex items-center gap-2">
                      <TrendingUp className={`w-4 h-4 ${isDarkTheme ? 'text-blue-400' : 'text-orange-600'} transition-colors duration-500`} />
                      {item.percentage >= 90 ? 'Expert' : item.percentage >= 85 ? 'Advanced' : 'Proficient'}
                    </span>
                    <span className={isDarkTheme ? 'text-gray-500' : 'text-gray-400'}>Based on project experience</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skills Section - Single Row Layout */}
      <section id="skills" className={`min-h-screen flex items-center py-20 px-6 ${isDarkTheme ? 'bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950' : 'bg-white'} relative overflow-hidden transition-all duration-500`}>
        <div className="absolute inset-0 opacity-5">
          <div className={`absolute top-20 left-10 w-64 h-64 ${isDarkTheme ? 'bg-blue-500' : 'bg-orange-500'} rounded-full filter blur-3xl animate-pulse transition-colors duration-500`}></div>
          <div className={`absolute bottom-20 right-10 w-96 h-96 ${isDarkTheme ? 'bg-blue-400' : 'bg-orange-400'} rounded-full filter blur-3xl animate-pulse transition-colors duration-500`} style={{animationDelay: '1s'}}></div>
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="mb-16 text-center">
            <h2 className={`text-7xl font-bold bg-gradient-to-r ${isDarkTheme ? 'from-blue-400 to-blue-500' : 'from-orange-600 to-amber-700'} bg-clip-text text-transparent mb-4 transition-all duration-500`}>TECHNICAL SKILLS</h2>
            <div className={`w-24 h-1 bg-gradient-to-r ${isDarkTheme ? 'from-blue-500 to-blue-600' : 'from-orange-600 to-amber-700'} mx-auto transition-all duration-500`}></div>
            <p className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} mt-6 text-lg transition-colors duration-500`}>Technologies I work with to build exceptional products</p>
          </div>

          {/* Single Row Grid */}
          <div className="grid grid-cols-4 gap-6">
            {/* Languages */}
            <div className={`group ${isDarkTheme ? 'bg-gradient-to-br from-navy-800/90 to-navy-900/90 border-navy-700 hover:border-blue-400/50 hover:shadow-blue-500/20' : 'bg-gradient-to-br from-white to-orange-50 border-orange-200 hover:border-orange-400/50 hover:shadow-orange-500/20'} backdrop-blur-sm rounded-2xl p-8 shadow-2xl border transition-all duration-500 hover:-translate-y-2`}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-14 h-14 bg-gradient-to-br ${isDarkTheme ? 'from-blue-500 to-blue-600' : 'from-orange-600 to-amber-700'} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Code className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className={`text-2xl font-bold ${isDarkTheme ? 'text-white group-hover:text-blue-400' : 'text-gray-900 group-hover:text-orange-600'} transition-colors`}>Languages</h3>
                  <div className={`w-12 h-1 ${isDarkTheme ? 'bg-blue-400' : 'bg-orange-600'} mt-1 transition-colors duration-500`}></div>
                </div>
              </div>
              
              <div className="space-y-3">
                {skills.languages.map((skill, idx) => (
                  <div key={idx} className={`group/item ${isDarkTheme ? 'bg-navy-800/50 border-navy-700 hover:border-blue-400/50 hover:bg-navy-700/50' : 'bg-orange-50/50 border-orange-300 hover:border-orange-400/50 hover:bg-orange-100/50'} rounded-lg p-3 border transition-all duration-300`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 ${isDarkTheme ? 'bg-blue-400' : 'bg-orange-600'} rounded-full group-hover/item:scale-150 transition-transform`}></div>
                      <span className={`${isDarkTheme ? 'text-gray-300 group-hover/item:text-white' : 'text-gray-700 group-hover/item:text-gray-900'} font-medium transition-colors`}>{skill}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Frameworks */}
            <div className={`group ${isDarkTheme ? 'bg-gradient-to-br from-navy-800/90 to-navy-900/90 border-navy-700 hover:border-blue-500/50 hover:shadow-blue-500/20' : 'bg-gradient-to-br from-white to-orange-50 border-orange-200 hover:border-orange-500/50 hover:shadow-orange-500/20'} backdrop-blur-sm rounded-2xl p-8 shadow-2xl border transition-all duration-500 hover:-translate-y-2`}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-14 h-14 bg-gradient-to-br ${isDarkTheme ? 'from-blue-400 to-blue-500' : 'from-orange-500 to-amber-600'} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Layers className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className={`text-2xl font-bold ${isDarkTheme ? 'text-white group-hover:text-blue-400' : 'text-gray-900 group-hover:text-orange-600'} transition-colors`}>Frameworks</h3>
                  <div className={`w-12 h-1 ${isDarkTheme ? 'bg-blue-400' : 'bg-orange-600'} mt-1 transition-colors duration-500`}></div>
                </div>
              </div>
              
              <div className="space-y-3">
                {skills.frameworks.map((skill, idx) => (
                  <div key={idx} className={`group/item ${isDarkTheme ? 'bg-navy-800/50 border-navy-700 hover:border-blue-400/50 hover:bg-navy-700/50' : 'bg-orange-50/50 border-orange-300 hover:border-orange-400/50 hover:bg-orange-100/50'} rounded-lg p-3 border transition-all duration-300`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 ${isDarkTheme ? 'bg-blue-400' : 'bg-orange-600'} rounded-full group-hover/item:scale-150 transition-transform`}></div>
                      <span className={`${isDarkTheme ? 'text-gray-300 group-hover/item:text-white' : 'text-gray-700 group-hover/item:text-gray-900'} font-medium transition-colors`}>{skill}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Databases */}
            <div className={`group ${isDarkTheme ? 'bg-gradient-to-br from-navy-800/90 to-navy-900/90 border-navy-700 hover:border-blue-500/50 hover:shadow-blue-500/20' : 'bg-gradient-to-br from-white to-orange-50 border-orange-200 hover:border-orange-500/50 hover:shadow-orange-500/20'} backdrop-blur-sm rounded-2xl p-8 shadow-2xl border transition-all duration-500 hover:-translate-y-2`}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-14 h-14 bg-gradient-to-br ${isDarkTheme ? 'from-blue-600 to-blue-700' : 'from-orange-600 to-amber-700'} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Database className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className={`text-2xl font-bold ${isDarkTheme ? 'text-white group-hover:text-blue-400' : 'text-gray-900 group-hover:text-orange-600'} transition-colors`}>Databases</h3>
                  <div className={`w-12 h-1 ${isDarkTheme ? 'bg-blue-500' : 'bg-orange-600'} mt-1 transition-colors duration-500`}></div>
                </div>
              </div>
              
              <div className="space-y-3">
                {skills.databases.map((skill, idx) => (
                  <div key={idx} className={`group/item ${isDarkTheme ? 'bg-navy-800/50 border-navy-700 hover:border-blue-500/50 hover:bg-navy-700/50' : 'bg-orange-50/50 border-orange-300 hover:border-orange-500/50 hover:bg-orange-100/50'} rounded-lg p-3 border transition-all duration-300`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 ${isDarkTheme ? 'bg-blue-500' : 'bg-orange-600'} rounded-full group-hover/item:scale-150 transition-transform`}></div>
                      <span className={`${isDarkTheme ? 'text-gray-300 group-hover/item:text-white' : 'text-gray-700 group-hover/item:text-gray-900'} font-medium transition-colors`}>{skill}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className={`group ${isDarkTheme ? 'bg-gradient-to-br from-navy-800/90 to-navy-900/90 border-navy-700 hover:border-blue-400/50 hover:shadow-blue-500/20' : 'bg-gradient-to-br from-white to-orange-50 border-orange-200 hover:border-orange-400/50 hover:shadow-orange-500/20'} backdrop-blur-sm rounded-2xl p-8 shadow-2xl border transition-all duration-500 hover:-translate-y-2`}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-14 h-14 bg-gradient-to-br ${isDarkTheme ? 'from-blue-500 to-blue-600' : 'from-orange-500 to-amber-600'} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className={`text-2xl font-bold ${isDarkTheme ? 'text-white group-hover:text-blue-400' : 'text-gray-900 group-hover:text-orange-600'} transition-colors`}>Tools</h3>
                  <div className={`w-12 h-1 ${isDarkTheme ? 'bg-blue-500' : 'bg-orange-600'} mt-1 transition-colors duration-500`}></div>
                </div>
              </div>
              
              <div className="space-y-3">
                {skills.tools.map((skill, idx) => (
                  <div key={idx} className={`group/item ${isDarkTheme ? 'bg-navy-800/50 border-navy-700 hover:border-blue-500/50 hover:bg-navy-700/50' : 'bg-orange-50/50 border-orange-300 hover:border-orange-500/50 hover:bg-orange-100/50'} rounded-lg p-3 border transition-all duration-300`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 ${isDarkTheme ? 'bg-blue-500' : 'bg-orange-600'} rounded-full group-hover/item:scale-150 transition-transform`}></div>
                      <span className={`${isDarkTheme ? 'text-gray-300 group-hover/item:text-white' : 'text-gray-700 group-hover/item:text-gray-900'} font-medium transition-colors`}>{skill}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className={`py-20 px-6 ${isDarkTheme ? 'bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950' : 'bg-orange-50'} min-h-screen flex items-center transition-all duration-500`}>
        <div className="max-w-6xl mx-auto w-full">
          <div className="mb-16 text-center">
            <h2 className={`text-7xl font-bold bg-gradient-to-r ${isDarkTheme ? 'from-blue-400 to-blue-500' : 'from-orange-600 to-amber-700'} bg-clip-text text-transparent mb-4 transition-all duration-500`}>EDUCATION</h2>
            <div className={`w-24 h-1 bg-gradient-to-r ${isDarkTheme ? 'from-blue-500 to-blue-600' : 'from-orange-600 to-amber-700'} mx-auto transition-all duration-500`}></div>
          </div>

          <div className={`${isDarkTheme ? 'bg-gradient-to-br from-navy-800/80 to-navy-900/80 border-navy-700 hover:border-blue-400/50 hover:shadow-blue-500/20' : 'bg-gradient-to-br from-white to-orange-50 border-orange-200 hover:border-orange-400/50 hover:shadow-orange-500/20'} backdrop-blur-sm rounded-3xl p-10 shadow-2xl border transition-all duration-500`}>
            <div className="flex items-start justify-between mb-8">
              <div className="flex items-start gap-6">
                <div className={`w-20 h-20 bg-gradient-to-br ${isDarkTheme ? 'from-blue-500 to-blue-600' : 'from-orange-600 to-amber-700'} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg transition-all duration-500`}>
                  <BookOpen className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className={`text-3xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'} mb-3 transition-colors duration-500`}>
                    Bachelor of Technology - Computer Science
                  </h3>
                  <p className={`text-xl ${isDarkTheme ? 'text-blue-400' : 'text-orange-600'} font-semibold transition-colors duration-500`}>
                    Institute of Technology, Guru Ghasidas University
                  </p>
                </div>
              </div>
              <div className={`flex items-center gap-2 ${isDarkTheme ? 'text-gray-400 bg-navy-800/50 border-navy-700' : 'text-gray-600 bg-orange-100 border-orange-300'} px-4 py-2 rounded-lg border transition-all duration-500`}>
                <Calendar className={`w-5 h-5 ${isDarkTheme ? 'text-blue-400' : 'text-orange-600'} transition-colors duration-500`} />
                <span className="text-sm font-medium">October 2023 - June 2027</span>
              </div>
            </div>

            <div className="mb-8 flex items-center gap-4">
              <div className="flex items-center gap-3">
                <Award className={`w-6 h-6 ${isDarkTheme ? 'text-blue-400' : 'text-orange-600'} transition-colors duration-500`} />
                <span className={`${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} font-semibold text-lg transition-colors duration-500`}>Current GPA:</span>
              </div>
              <div className={`px-6 py-3 bg-gradient-to-r ${isDarkTheme ? 'from-blue-500 to-blue-600' : 'from-orange-600 to-amber-700'} text-white rounded-xl font-bold text-2xl shadow-lg transition-all duration-500`}>
                8.38 / 10.0
              </div>
              <div className={`flex-1 h-3 ${isDarkTheme ? 'bg-navy-700' : 'bg-orange-200'} rounded-full overflow-hidden ml-4 transition-colors duration-500`}>
                <div className={`h-full bg-gradient-to-r ${isDarkTheme ? 'from-blue-500 to-blue-600' : 'from-orange-600 to-amber-700'} rounded-full transition-all duration-500`} style={{width: '83.8%'}}></div>
              </div>
            </div>

            <div className="mb-8">
              <h4 className={`text-xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'} mb-6 flex items-center gap-3 transition-colors duration-500`}>
                <Sparkles className={`w-6 h-6 ${isDarkTheme ? 'text-blue-400' : 'text-orange-600'} transition-colors duration-500`} />
                Key Coursework
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {['Operating Systems', 'Data Structures', 'Analysis Of Algorithms', 'OOPS in C++', 'Computer Network', 'IoT'].map((course, idx) => (
                  <div
                    key={idx}
                    className={`group px-5 py-4 ${isDarkTheme ? 'bg-navy-800/50 border-navy-700 hover:border-blue-400/50 hover:bg-navy-700/50' : 'bg-orange-50/50 border-orange-300 hover:border-orange-400/50 hover:bg-orange-100/50'} rounded-xl border transition-all duration-300 flex items-center gap-3`}
                  >
                    <div className={`w-2 h-2 ${isDarkTheme ? 'bg-blue-400' : 'bg-orange-600'} rounded-full group-hover:scale-150 transition-transform`}></div>
                    <span className={`${isDarkTheme ? 'text-gray-300 group-hover:text-white' : 'text-gray-700 group-hover:text-gray-900'} font-medium transition-colors`}>{course}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className={`text-xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'} mb-6 flex items-center gap-3 transition-colors duration-500`}>
                <Award className={`w-6 h-6 ${isDarkTheme ? 'text-blue-400' : 'text-orange-600'} transition-colors duration-500`} />
                Academic Achievements & Leadership
              </h4>
              <div className="space-y-4">
                {[
                  'Participated in NASA Space Apps Challenge 2025, developing a solution for stellar stories – October 2025',
                  'Completed a cybersecurity internship with E-cell IIT Roorkee, enhancing network security protocols – January 2024',
                  'Selected for internal Smart India Hackathon 2025, for a project on AI-driven traffic management solutions – December 2025',
                ].map((achievement, idx) => (
                  <div key={idx} className={`flex items-start gap-4 p-4 ${isDarkTheme ? 'bg-navy-800/30 border-navy-700/50 hover:border-blue-400/30' : 'bg-orange-50/30 border-orange-300/50 hover:border-orange-400/30'} rounded-xl border transition-all duration-300 group`}>
                    <div className={`w-8 h-8 bg-gradient-to-br ${isDarkTheme ? 'from-blue-500/20 to-blue-600/20 border-blue-400/30' : 'from-orange-500/20 to-amber-600/20 border-orange-400/30'} rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 border group-hover:scale-110 transition-transform`}>
                      <svg className={`w-5 h-5 ${isDarkTheme ? 'text-blue-400' : 'text-orange-600'} transition-colors duration-500`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className={`${isDarkTheme ? 'text-gray-300 group-hover:text-white' : 'text-gray-700 group-hover:text-gray-900'} leading-relaxed text-lg transition-colors`}>{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-20 px-6 ${isDarkTheme ? 'bg-navy-950' : 'bg-white'} min-h-screen flex items-center transition-all duration-500`}>
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-16">
            <h2 className={`text-7xl font-bold bg-gradient-to-r ${isDarkTheme ? 'from-blue-400 to-blue-600' : 'from-orange-600 to-amber-700'} bg-clip-text text-transparent mb-4 transition-all duration-500`}>GET IN TOUCH</h2>
            <div className={`w-24 h-1 bg-gradient-to-r ${isDarkTheme ? 'from-blue-500 to-blue-600' : 'from-orange-600 to-amber-700'} mx-auto transition-all duration-500`}></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className={`text-3xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'} mb-8 transition-colors duration-500`}>Contact Information</h3>

              <div className="space-y-6 mb-12">
                <div className={`flex items-start gap-4 p-6 ${isDarkTheme ? 'bg-navy-900 border-navy-700 hover:border-blue-400/50' : 'bg-white border-orange-200 hover:border-orange-400/50'} rounded-2xl shadow-lg border transition-all duration-300 hover:shadow-xl`}>
                  <div className={`w-14 h-14 bg-gradient-to-br ${isDarkTheme ? 'from-blue-500 to-blue-600' : 'from-orange-600 to-amber-700'} rounded-xl flex items-center justify-center flex-shrink-0 shadow-md transition-all duration-500`}>
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className={`text-lg font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'} mb-1 transition-colors duration-500`}>Email</h4>
                    <p className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} transition-colors duration-500`}>nirajdubey2305@gmail.com</p>
                  </div>
                </div>

                <div className={`flex items-start gap-4 p-6 ${isDarkTheme ? 'bg-navy-900 border-navy-700 hover:border-blue-400/50' : 'bg-white border-orange-200 hover:border-orange-400/50'} rounded-2xl shadow-lg border transition-all duration-300 hover:shadow-xl`}>
                  <div className={`w-14 h-14 bg-gradient-to-br ${isDarkTheme ? 'from-blue-500 to-blue-600' : 'from-orange-600 to-amber-700'} rounded-xl flex items-center justify-center flex-shrink-0 shadow-md transition-all duration-500`}>
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className={`text-lg font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'} mb-1 transition-colors duration-500`}>Phone</h4>
                    <p className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} transition-colors duration-500`}>+91 9911584750</p>
                  </div>
                </div>

                <div className={`flex items-start gap-4 p-6 ${isDarkTheme ? 'bg-navy-900 border-navy-700 hover:border-blue-400/50' : 'bg-white border-orange-200 hover:border-orange-400/50'} rounded-2xl shadow-lg border transition-all duration-300 hover:shadow-xl`}>
                  <div className={`w-14 h-14 bg-gradient-to-br ${isDarkTheme ? 'from-blue-500 to-blue-600' : 'from-orange-600 to-amber-700'} rounded-xl flex items-center justify-center flex-shrink-0 shadow-md transition-all duration-500`}>
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className={`text-lg font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'} mb-1 transition-colors duration-500`}>Location</h4>
                    <p className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} transition-colors duration-500`}>Delhi, India</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'} mb-6 transition-colors duration-500`}>Connect With Me</h3>
                <div className="flex gap-4">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={`w-14 h-14 ${isDarkTheme ? 'bg-navy-900 hover:bg-blue-500 border-navy-700' : 'bg-white hover:bg-orange-600 border-orange-200'} rounded-xl flex items-center justify-center transition-all duration-300 border-2 shadow-md group`}>
                    <Github className={`w-6 h-6 ${isDarkTheme ? 'text-gray-300 group-hover:text-white' : 'text-gray-700 group-hover:text-white'} transition-colors`} />
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={`w-14 h-14 ${isDarkTheme ? 'bg-navy-900 hover:bg-blue-500 border-navy-700' : 'bg-white hover:bg-orange-600 border-orange-200'} rounded-xl flex items-center justify-center transition-all duration-300 border-2 shadow-md group`}>
                    <Linkedin className={`w-6 h-6 ${isDarkTheme ? 'text-gray-300 group-hover:text-white' : 'text-gray-700 group-hover:text-white'} transition-colors`} />
                  </a>
                  <a href="https://portfolio.com" target="_blank" rel="noopener noreferrer" className={`w-14 h-14 ${isDarkTheme ? 'bg-navy-900 hover:bg-blue-500 border-navy-700' : 'bg-white hover:bg-orange-600 border-orange-200'} rounded-xl flex items-center justify-center transition-all duration-300 border-2 shadow-md group`}>
                    <Globe className={`w-6 h-6 ${isDarkTheme ? 'text-gray-300 group-hover:text-white' : 'text-gray-700 group-hover:text-white'} transition-colors`} />
                  </a>
                  <a href="mailto:nirajdubey2305@gmail.com" className={`w-14 h-14 ${isDarkTheme ? 'bg-navy-900 hover:bg-blue-500 border-navy-700' : 'bg-white hover:bg-orange-600 border-orange-200'} rounded-xl flex items-center justify-center transition-all duration-300 border-2 shadow-md group`}>
                    <Mail className={`w-6 h-6 ${isDarkTheme ? 'text-gray-300 group-hover:text-white' : 'text-gray-700 group-hover:text-white'} transition-colors`} />
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h3 className={`text-3xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'} mb-8 transition-colors duration-500`}>Send a Message</h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className={`block ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} text-sm font-medium mb-2 transition-colors duration-500`}>Your Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="John Doe"
                    className={`w-full px-4 py-3 ${isDarkTheme ? 'bg-navy-900 border-navy-700 text-white placeholder-gray-500 focus:border-blue-500' : 'bg-white border-orange-200 text-gray-900 placeholder-gray-400 focus:border-orange-600'} border-2 rounded-lg focus:outline-none transition-all duration-300`}
                  />
                </div>

                <div>
                  <label className={`block ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} text-sm font-medium mb-2 transition-colors duration-500`}>Your Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="john@example.com"
                    className={`w-full px-4 py-3 ${isDarkTheme ? 'bg-navy-900 border-navy-700 text-white placeholder-gray-500 focus:border-blue-500' : 'bg-white border-orange-200 text-gray-900 placeholder-gray-400 focus:border-orange-600'} border-2 rounded-lg focus:outline-none transition-all duration-300`}
                  />
                </div>

                <div>
                  <label className={`block ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} text-sm font-medium mb-2 transition-colors duration-500`}>Subject</label>
                  <input
                    type="text"
                    name="subject"
                    required
                    placeholder="Project Collaboration"
                    className={`w-full px-4 py-3 ${isDarkTheme ? 'bg-navy-900 border-navy-700 text-white placeholder-gray-500 focus:border-blue-500' : 'bg-white border-orange-200 text-gray-900 placeholder-gray-400 focus:border-orange-600'} border-2 rounded-lg focus:outline-none transition-all duration-300`}
                  />
                </div>

                <div>
                  <label className={`block ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'} text-sm font-medium mb-2 transition-colors duration-500`}>Message</label>
                  <textarea
                    name="message"
                    required
                    rows="5"
                    placeholder="Your message here..."
                    className={`w-full px-4 py-3 ${isDarkTheme ? 'bg-navy-900 border-navy-700 text-white placeholder-gray-500 focus:border-blue-500' : 'bg-white border-orange-200 text-gray-900 placeholder-gray-400 focus:border-orange-600'} border-2 rounded-lg focus:outline-none transition-all duration-300 resize-none`}
                  ></textarea>
                </div>

                {formStatus === 'success' && (
                  <div className="p-4 bg-green-50 border border-green-500 rounded-lg text-green-700 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Message sent successfully!</span>
                  </div>
                )}

                {formStatus === 'error' && (
                  <div className="p-4 bg-red-50 border border-red-500 rounded-lg text-red-700">
                    Failed to send message. Please try again or email directly.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className={`w-full px-8 py-4 bg-gradient-to-r ${isDarkTheme ? 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-blue-500/30' : 'from-orange-600 to-amber-700 hover:from-orange-700 hover:to-amber-800 shadow-orange-500/30'} text-white rounded-lg font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  <Send className="w-5 h-5" />
                  {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className={`inline-block ${isDarkTheme ? 'bg-navy-900 border-navy-700' : 'bg-white border-orange-200'} rounded-2xl px-8 py-4 border-2 shadow-lg transition-all duration-500`}>
              <p className={`${isDarkTheme ? 'text-white' : 'text-gray-900'} text-sm font-medium transition-colors duration-500`}>
                Currently studying at <span className={`font-bold ${isDarkTheme ? 'text-blue-400' : 'text-orange-600'} transition-colors duration-500`}>Guru Ghasidas University</span>
              </p>
              <p className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} text-sm mt-1 transition-colors duration-500`}>
                B.Tech Computer Science & Engineering • CGPA: 8.38/10
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 px-6 ${isDarkTheme ? 'bg-navy-950 border-navy-800' : 'bg-orange-100 border-orange-200'} text-center border-t transition-all duration-500`}>
        <div className="max-w-7xl mx-auto">
          <p className={`${isDarkTheme ? 'text-gray-400' : 'text-gray-600'} transition-colors duration-500`}>
            © 2026 Neeraj Kumar Dubey. All rights reserved.
          </p>
          <p className={`${isDarkTheme ? 'text-gray-500' : 'text-gray-500'} text-sm mt-2 transition-colors duration-500`}>
            Building scalable solutions, one line of code at a time
          </p>
        </div>
      </footer>
    </div>
  );
}