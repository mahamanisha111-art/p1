import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  Globe,
  Database,
  BarChart3,
  Calculator,
  Cpu,
  PieChart,
  Layers,
  GitMerge,
  FileCheck,
  ClipboardCheck,
  Mail,
  Phone,
  MapPin,
  Sun,
  Moon,
  Download,
  Send,
  CheckCircle,
  Menu,
  X,
  Award,
  Briefcase,
  GraduationCap,
  Star,
  BookOpen,
  Clock,
  Users,
  ArrowUpRight,
  Heart,
  Brain,
  Search,
  Target
} from 'lucide-react';

const Linkedin = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const roles = [
  "Software Developer",
  "Software Testing Engineer",
  "Data Scientist",
  "Full Stack Developer",
  "Data Analyst"
];

function TypingEffect() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(120);

  useEffect(() => {
    let timer;
    const currentWord = roles[currentWordIndex];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(prev => prev.slice(0, -1));
        setTypingSpeed(60);
      }, typingSpeed);
    } else {
      timer = setTimeout(() => {
        setCurrentText(currentWord.slice(0, currentText.length + 1));
        setTypingSpeed(120);
      }, typingSpeed);
    }

    if (!isDeleting && currentText === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentWordIndex((prevIndex) => (prevIndex + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex]);

  return (
    <span style={{ color: 'var(--accent-primary)' }}>
      {currentText}
      <span className="cursor-blink">|</span>
    </span>
  );
}

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // Handle Theme Toggle
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  // Intersection Observer for Active Nav link
  useEffect(() => {
    const sections = document.querySelectorAll('section, header');
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px', // Trigger when section occupies center of viewport
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id || 'hero');
        }
      });
    }, observerOptions);

    sections.forEach((section) => observer.observe(section));
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  // Form Handling
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email address is invalid';
    }
    if (!formData.subject.trim()) errors.subject = 'Subject is required';
    if (!formData.message.trim()) errors.message = 'Message is required';
    return errors;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
    } else {
      setFormSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Scroll Reveal Configuration
  const revealProps = {
    initial: { opacity: 0, y: 35 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const skillsData = [
    {
      category: "Programming Languages",
      icon: <Terminal className="skill-category-icon" size={24} />,
      skills: ["Python", "SQL", "Java"]
    },
    {
      category: "Web Technologies",
      icon: <Globe className="skill-category-icon" size={24} />,
      skills: ["HTML5", "CSS3", "JavaScript"]
    },
    {
      category: "Databases",
      icon: <Database className="skill-category-icon" size={24} />,
      skills: ["MySQL"]
    },
    {
      category: "Data Analysis",
      icon: <BarChart3 className="skill-category-icon" size={24} />,
      skills: ["Exploratory Data Analysis (EDA)", "Data Cleaning", "Feature Engineering"]
    },
    {
      category: "Statistics",
      icon: <Calculator className="skill-category-icon" size={24} />,
      skills: ["Probability", "Hypothesis Testing", "Statistical Modeling"]
    },
    {
      category: "Machine Learning",
      icon: <Cpu className="skill-category-icon" size={24} />,
      skills: ["Supervised Learning", "Unsupervised Learning", "Model Optimization", "Hyperparameter Tuning"]
    },
    {
      category: "Data Visualization",
      icon: <PieChart className="skill-category-icon" size={24} />,
      skills: ["Tableau", "Excel", "Matplotlib", "Seaborn"]
    },
    {
      category: "ETL & Data Engineering",
      icon: <Layers className="skill-category-icon" size={24} />,
      skills: ["ETL (Extract, Transform, Load)"]
    },
    {
      category: "Development Concepts",
      icon: <GitMerge className="skill-category-icon" size={24} />,
      skills: ["Full Stack Development", "REST APIs", "OOP Concepts"]
    },
    {
      category: "Software Testing",
      icon: <FileCheck className="skill-category-icon" size={24} />,
      skills: ["Manual Testing", "Functional Testing", "Regression Testing", "Test Case Design", "Test Execution"]
    },
    {
      category: "Testing Frameworks",
      icon: <ClipboardCheck className="skill-category-icon" size={24} />,
      skills: ["Software Testing Life Cycle (STLC)", "Quality Assurance (QA)"]
    }
  ];

  const experienceData = [
    {
      role: "Software Testing Engineer",
      company: "Revol Software Pvt. Ltd., Tamil Nadu",
      duration: "APR 2025 – JAN 2026",
      bullets: [
        "Executed 50+ test cases for web-based applications and collaborated with developers to validate software functionality and reliability.",
        "Identified and reported 20+ critical and high-priority defects, enabling developers to improve application stability and user experience.",
        "Performed functional and regression testing across multiple modules, ensuring consistent performance after new feature deployments.",
        "Collaborated with frontend and backend developers to troubleshoot application issues and accelerate bug resolution by 25%.",
        "Documented test scenarios, defect reports, and quality metrics, improving testing transparency and traceability.",
        "Supported product team in maintaining high application quality standards by validating feature requirements and verifying fixes before deployment.",
        "Performed testing and validation of web applications, APIs, and database-driven functionalities."
      ]
    },
    {
      role: "Graduate Apprentice Trainee",
      company: "GRID-INDIA – Southern Regional Load Dispatch Centre (SRLDC), Bangalore",
      duration: "FEB 2023 - DEC 2023",
      bullets: [
        "Assisted in real-time monitoring of the Southern Regional power grid, supporting operational decision-making and grid stability.",
        "Retrieved and analyzed SCADA historian data to evaluate grid performance and conduct post-disturbance analysis.",
        "Monitored automated SCADA data pipelines, ensuring uninterrupted data flow from remote grid monitoring devices.",
        "Supported engineers in analyzing power grid operational data, improving situational awareness during grid disturbances.",
        "Contributed to operational reporting by analyzing real-time telemetry data and system performance metrics."
      ]
    }
  ];

  const projectsData = [
    {
      title: "Flight Ticket Price Prediction",
      type: "Machine Learning Project",
      objective: "Develop a predictive model to support strategic airline pricing and optimize flight occupancy levels.",
      image: "/flight_prediction.png",
      techs: ["Python", "XGBoost", "Linear Regression", "EDA", "Machine Learning"],
      features: [
        "Developed Python-based predictive solutions for airline pricing using data processing.",
        "Performed data cleaning, feature engineering, and EDA to identify pricing factors.",
        "Implemented multiple regression algorithms including Linear Regression and XGBoost.",
        "Achieved 98.73% prediction accuracy using XGBoost, improving performance by 15.73% over the baseline model."
      ]
    },
    {
      title: "House Price Prediction",
      type: "Machine Learning Project",
      objective: "Build a predictive model to estimate housing prices based on property attributes.",
      image: "/house_prediction.png",
      techs: ["Python", "Regression Models", "EDA", "Feature Engineering", "Hyperparameter Tuning"],
      features: [
        "Developed regression models using 79 housing variables including location, area, and property features.",
        "Conducted data preprocessing, EDA, and feature engineering to improve prediction accuracy.",
        "Applied machine learning algorithms and hyperparameter tuning to enhance model performance.",
        "Evaluated model results using statistical metrics to ensure accurate price estimation."
      ]
    },
    {
      title: "Telecom Customer Churn Analysis",
      type: "Tableau Dashboard & Analytics",
      objective: "Analyze telecom customer data to identify churn drivers and retention strategies.",
      image: "/telecom_churn.png",
      techs: ["Tableau", "Clustering", "Data Cleaning", "Demographics Analysis", "Data Visualization"],
      features: [
        "Processed and cleaned historical telecom customer datasets, including demographics and billing data.",
        "Built interactive Tableau dashboards to visualize churn trends and customer segments.",
        "Applied customer clustering techniques to identify high-risk churn groups.",
        "Identified key churn drivers including service usage patterns, tenure, and customer demographics.",
        "Delivered data-driven recommendations to improve customer retention strategies."
      ]
    }
  ];

  return (
    <>
      {/* Background Graphic Orbs */}
      <div className="ambient-bg">
        <div className="ambient-orb orb-1"></div>
        <div className="ambient-orb orb-2"></div>
      </div>

      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo" onClick={() => window.scrollTo(0, 0)}>
            ANTRO PRAVIN L
          </div>

          <div className="nav-links">
            <a href="#about" className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}>About</a>
            <a href="#skills" className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`}>Skills</a>
            <a href="#experience" className={`nav-link ${activeSection === 'experience' ? 'active' : ''}`}>Experience</a>
            <a href="#projects" className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}>Projects</a>
            <a href="#education" className={`nav-link ${activeSection === 'education' ? 'active' : ''}`}>Education</a>
            <a href="#contact" className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}>Contact</a>
          </div>

          <div className="nav-actions">
            <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle Theme">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(true)} aria-label="Open Menu">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="mobile-nav-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              className="mobile-nav-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <button
                className="theme-toggle-btn"
                onClick={() => setMobileMenuOpen(false)}
                style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }}
                aria-label="Close Menu"
              >
                <X size={20} />
              </button>

              <a
                href="#about"
                className="mobile-drawer-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </a>
              <a
                href="#skills"
                className="mobile-drawer-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Skills
              </a>
              <a
                href="#experience"
                className="mobile-drawer-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Experience
              </a>
              <a
                href="#projects"
                className="mobile-drawer-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Projects
              </a>
              <a
                href="#education"
                className="mobile-drawer-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Education
              </a>
              <a
                href="#contact"
                className="mobile-drawer-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="container">
        {/* Hero Section */}
        <header id="hero">
          <div className="hero-grid">
            <motion.div
              className="hero-content"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="hero-tagline">Aspiring Developer Portfolio</span>
              <h1 className="hero-name">
                Hi, I'm <span>Antro Pravin L</span>
              </h1>
              <div className="hero-title-wrapper">
                <span>I'm a </span>
                <TypingEffect />
              </div>
              <p className="hero-description">
                Aspiring Software Developer with solid foundations in Python, Java, SQL, HTML, CSS, and JavaScript.
                Experienced in software testing, automated data pipelines, and machine learning analytics. Skilled in developing efficient solutions, working with databases, and collaborating to build robust applications.
              </p>
              <div className="hero-cta">
                <a href="#contact" className="btn btn-primary">
                  Get In Touch <Mail size={18} />
                </a>
                <button onClick={handlePrint} className="btn btn-secondary">
                  Print / Download CV <Download size={18} />
                </button>
                <a
                  href="https://www.linkedin.com/in/antropravin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-icon"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </motion.div>

            <motion.div
              className="hero-graphic"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            >
              <div className="avatar-wrapper">
                <div className="avatar-inner">
                  <div className="avatar-initials">AP</div>
                  <div className="avatar-subtitle">Software Developer</div>
                </div>
              </div>
            </motion.div>
          </div>
        </header>

        {/* About Me Section */}
        <motion.section id="about" {...revealProps}>
          <div className="section-header">
            <h2 className="section-title">About Me</h2>
            <p className="section-subtitle">A brief introduction to my background, strengths, and professional objective</p>
          </div>

          <div className="about-grid">
            <div className="about-info">
              <h3>Professional Profile</h3>
              <p className="about-intro-p">
                I am an aspiring Software Developer and Graduate Apprentice Trainee with a Bachelor's in Electrical and Electronics Engineering and a Post Graduate Program in Data Science and Engineering.
              </p>
              <p className="about-intro-p" style={{ color: 'var(--text-muted)' }}>
                I have hands-on experience in software testing at Revol Software, where I collaborated with developers to validate software, reported critical defects, and accelerated bug resolution by 25%. Additionally, I worked at GRID-INDIA analyzing SCADA data pipelines and grid telemetry to support regional stability.
              </p>
              <div className="about-highlights">
                <div className="highlight-card">
                  <div className="icon-wrapper">
                    <Briefcase size={20} />
                  </div>
                  <h4>Software Testing</h4>
                  <p>Defect tracking, Functional & Regression Testing, STLC/QA frameworks</p>
                </div>
                <div className="highlight-card">
                  <div className="icon-wrapper">
                    <Cpu size={20} />
                  </div>
                  <h4>Data Science</h4>
                  <p>Machine Learning, ETL processing, Statistical Modeling, and Python analytics</p>
                </div>
              </div>
            </div>

            <div className="strengths-container">
              <h3>My Core Strengths</h3>
              <div className="strength-item">
                <Star className="strength-icon" size={20} />
                <div className="strength-details">
                  <h4>Analytical Thinking & Detail-Oriented</h4>
                  <p>Excel at parsing complex requirements, testing web APIs, and identifying high-priority application defects.</p>
                </div>
              </div>
              <div className="strength-item">
                <Star className="strength-icon" size={20} />
                <div className="strength-details">
                  <h4>Collaborative Team Player</h4>
                  <p>Proven track record of working with cross-functional product and engineering teams to accelerate bug fixes.</p>
                </div>
              </div>
              <div className="strength-item">
                <Star className="strength-icon" size={20} />
                <div className="strength-details">
                  <h4>Dynamic Continuous Learner</h4>
                  <p>Equipped with broad software development knowledge spanning Python, Java, SQL, Full Stack concepts, and Tableau analytics.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Co-Curricular & Social awareness */}
          <motion.div className="glass-card co-curricular-card" whileHover={{ y: -3 }}>
            <Heart className="co-curricular-icon" size={28} />
            <div className="co-curricular-details">
              <h4>Co-Curricular Awareness Activities</h4>
              <p>Participated in the "STOP CHILD LABOUR" awareness program organized by the Tamil Nadu Jawahar Siruvar Manram, Department of Art and Culture, Chennai.</p>
            </div>
          </motion.div>
        </motion.section>

        {/* Technical Skills Section */}
        <motion.section id="skills" {...revealProps}>
          <div className="section-header">
            <h2 className="section-title">Technical Skills</h2>
            <p className="section-subtitle">My software testing, development, and data engineering stack</p>
          </div>

          <div className="skills-grid">
            {skillsData.map((category, idx) => (
              <motion.div
                key={idx}
                className="glass-card skill-category-card"
                whileHover={{ y: -5 }}
              >
                <div className="skill-category-header">
                  {category.icon}
                  <h3>{category.category}</h3>
                </div>
                <div className="skill-tags-list">
                  {category.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Professional Experience Section */}
        <motion.section id="experience" {...revealProps}>
          <div className="section-header">
            <h2 className="section-title">Professional Experience</h2>
            <p className="section-subtitle">My professional work history and technical achievements</p>
          </div>

          <div className="timeline">
            {experienceData.map((exp, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-dot" />
                <div className="glass-card timeline-content">
                  <div className="timeline-header">
                    <div>
                      <h3 className="timeline-role">{exp.role}</h3>
                      <span className="timeline-company">{exp.company}</span>
                    </div>
                    <span className="timeline-duration">{exp.duration}</span>
                  </div>
                  <ul className="timeline-body">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Projects Section */}
        <motion.section id="projects" {...revealProps}>
          <div className="section-header">
            <h2 className="section-title">Projects</h2>
            <p className="section-subtitle">Practical applications of machine learning, regression modeling, and data analytics</p>
          </div>

          <div className="projects-grid">
            {projectsData.map((proj, idx) => (
              <motion.div
                key={idx}
                className="glass-card project-card"
                whileHover={{ y: -6 }}
              >
                <div className="project-card-image" style={{ overflow: 'hidden', height: '200px' }}>
                  {proj.image ? (
                    <img 
                      src={proj.image} 
                      alt={proj.title} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform var(--transition-normal)' }}
                      className="project-image-hover"
                    />
                  ) : (
                    <div className="project-icon-placeholder">
                      {idx === 2 ? <PieChart size={48} style={{ color: 'var(--accent-secondary)' }} /> : <Cpu size={48} style={{ color: 'var(--accent-primary)' }} />}
                    </div>
                  )}
                </div>
                <div className="project-card-body">
                  <span className="project-type-badge">{proj.type}</span>
                  <h3 className="project-title">{proj.title}</h3>
                  <p className="project-objective">
                    <strong>Objective:</strong> {proj.objective}
                  </p>
                  
                  <div className="project-features">
                    <h5>Key Contributions & Features</h5>
                    <ul>
                      {proj.features.map((feat, fIdx) => (
                        <li key={fIdx}>{feat}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-tech-tags">
                    {proj.techs.map((tech, tIdx) => (
                      <span key={tIdx} className="project-tech-tag">{tech}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    <span className="btn btn-secondary" style={{ fontSize: '0.85rem', padding: '0.5rem 1rem', cursor: 'not-allowed' }}>
                      GitHub (Private)
                    </span>
                    <span className="btn btn-secondary" style={{ fontSize: '0.85rem', padding: '0.5rem 1rem', cursor: 'not-allowed' }}>
                      Demo Available
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Education, Internship, and Soft Skills Section */}
        <motion.section id="education" {...revealProps}>
          <div className="dual-section-grid">
            
            {/* Education Timeline */}
            <div>
              <div className="subsection-title-wrapper">
                <GraduationCap className="subsection-icon" size={28} />
                <h3 className="subsection-title">Education</h3>
              </div>

              <div className="timeline" style={{ paddingLeft: '0' }}>
                <div className="timeline-item" style={{ paddingLeft: '4rem', marginBottom: '2.5rem' }}>
                  <div className="timeline-dot" style={{ left: '10px' }} />
                  <div className="glass-card timeline-content" style={{ padding: '1.5rem' }}>
                    <div className="timeline-header" style={{ marginBottom: '0.5rem' }}>
                      <h4 style={{ fontSize: '1.15rem', fontWeight: '700' }}>Post Graduate Program in Data Science and Engineering</h4>
                      <span className="timeline-duration" style={{ fontSize: '0.8rem' }}>2024 – 2025</span>
                    </div>
                    <p style={{ color: 'var(--accent-primary)', fontWeight: '600', marginBottom: '0.5rem', fontSize: '0.95rem' }}>Great Lakes Institute of Management, Chennai</p>
                  </div>
                </div>

                <div className="timeline-item" style={{ paddingLeft: '4rem' }}>
                  <div className="timeline-dot" style={{ left: '10px' }} />
                  <div className="glass-card timeline-content" style={{ padding: '1.5rem' }}>
                    <div className="timeline-header" style={{ marginBottom: '0.5rem' }}>
                      <h4 style={{ fontSize: '1.15rem', fontWeight: '700' }}>Bachelor of Engineering – Electrical & Electronics Engineering</h4>
                      <span className="timeline-duration" style={{ fontSize: '0.8rem' }}>2017 – 2021</span>
                    </div>
                    <p style={{ color: 'var(--accent-primary)', fontWeight: '600', marginBottom: '0.5rem', fontSize: '0.95rem' }}>PET Engineering College</p>
                  </div>
                </div>
              </div>

              {/* Internship details */}
              <div className="subsection-title-wrapper" style={{ marginTop: '4rem', marginBottom: '1.5rem' }}>
                <Briefcase className="subsection-icon" size={28} />
                <h3 className="subsection-title">Internship</h3>
              </div>
              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <h4 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '0.25rem' }}>In-Plant Training</h4>
                <p style={{ color: 'var(--accent-primary)', fontWeight: '600', marginBottom: '0.5rem' }}>Tamil Nadu Electricity Board (TNEB)</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Completed 5-day technical training focused on electricity distribution operations and infrastructure monitoring.</p>
              </div>
            </div>

            {/* Achievements & Soft Skills */}
            <div>
              <div className="subsection-title-wrapper">
                <Award className="subsection-icon" size={28} />
                <h3 className="subsection-title">Achievements</h3>
              </div>

              <div className="achievements-list">
                <div className="glass-card achievement-card">
                  <Award className="achievement-icon" size={24} />
                  <div className="achievement-details">
                    <h4>Tamil Nadu State Level English Proficiency Test</h4>
                    <p>Received Certificate of Merit with Distinction (2015-2016).</p>
                  </div>
                </div>
              </div>

              <div className="subsection-title-wrapper" style={{ marginTop: '4rem', marginBottom: '2rem' }}>
                <Star className="subsection-icon" size={28} />
                <h3 className="subsection-title">Professional Soft Skills</h3>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Brain size={20} style={{ color: 'var(--accent-primary)' }} />
                  <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>Analytical Thinking</span>
                </div>
                <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Target size={20} style={{ color: 'var(--accent-primary)' }} />
                  <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>Decision Making</span>
                </div>
                <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Search size={20} style={{ color: 'var(--accent-primary)' }} />
                  <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>Attention to Detail</span>
                </div>
                <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Clock size={20} style={{ color: 'var(--accent-primary)' }} />
                  <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>Time Management</span>
                </div>
                <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Users size={20} style={{ color: 'var(--accent-primary)' }} />
                  <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>Team Collaboration</span>
                </div>
                <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <BookOpen size={20} style={{ color: 'var(--accent-primary)' }} />
                  <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>Mentoring & Sharing</span>
                </div>
              </div>

              {/* Languages section */}
              <div className="subsection-title-wrapper" style={{ marginTop: '4rem', marginBottom: '1.5rem' }}>
                <Globe className="subsection-icon" size={28} />
                <h3 className="subsection-title">Languages</h3>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <span className="skill-tag" style={{ fontSize: '0.95rem', padding: '0.6rem 1.2rem', borderRadius: '30px' }}>English</span>
                <span className="skill-tag" style={{ fontSize: '0.95rem', padding: '0.6rem 1.2rem', borderRadius: '30px' }}>Tamil</span>
              </div>
            </div>

          </div>
        </motion.section>

        {/* Contact Section */}
        <motion.section id="contact" {...revealProps}>
          <div className="section-header">
            <h2 className="section-title">Contact Me</h2>
            <p className="section-subtitle">Reach out for career opportunities, collaboration, or feedback</p>
          </div>

          <div className="contact-grid">
            <div className="contact-info-panel">
              <h3>Connect Directly</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
                Have an open position or want to collaborate on software testing or data analysis projects? Feel free to contact me directly via email, phone, or LinkedIn.
              </p>

              <div className="contact-method-card">
                <div className="contact-method-icon">
                  <Mail size={22} />
                </div>
                <div className="contact-method-details">
                  <h4>Email</h4>
                  <p><a href="mailto:antropravin0463@gmail.com">antropravin0463@gmail.com</a></p>
                </div>
              </div>

              <div className="contact-method-card">
                <div className="contact-method-icon">
                  <Phone size={22} />
                </div>
                <div className="contact-method-details">
                  <h4>Phone Number</h4>
                  <p><a href="tel:+919894453787">+91 9894453787</a></p>
                </div>
              </div>

              <div className="contact-method-card">
                <div className="contact-method-icon">
                  <MapPin size={22} />
                </div>
                <div className="contact-method-details">
                  <h4>Location</h4>
                  <p>Chennai, India</p>
                </div>
              </div>

              <div className="contact-method-card">
                <div className="contact-method-icon">
                  <Linkedin size={22} />
                </div>
                <div className="contact-method-details">
                  <h4>LinkedIn</h4>
                  <p><a href="https://www.linkedin.com/in/antropravin" target="_blank" rel="noopener noreferrer">linkedin.com/in/antropravin</a></p>
                </div>
              </div>
            </div>

            <div className="glass-card contact-form-panel">
              <h3>Send Message</h3>
              <form onSubmit={handleFormSubmit} style={{ marginTop: '2rem' }}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      className="form-input"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                    />
                    {formErrors.name && <span className="form-error">{formErrors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Your Email</label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      className="form-input"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                    />
                    {formErrors.email && <span className="form-error">{formErrors.email}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    id="subject"
                    className="form-input"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Inquiry about software tester role"
                  />
                  {formErrors.subject && <span className="form-error">{formErrors.subject}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea
                    name="message"
                    id="message"
                    className="form-input"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Hello, I am interested in scheduling an interview..."
                  />
                  {formErrors.message && <span className="form-error">{formErrors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Send Message <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </motion.section>
      </div>

      {/* Footer Section */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <h3>ANTRO PRAVIN L</h3>
              <p>Aspiring Software Developer with a robust background in software testing, data science, and web applications. Eager to create efficient solutions and collaborate with engineering teams.</p>
            </div>

            <div className="footer-links-col">
              <h4>Navigation</h4>
              <ul className="footer-links-list">
                <li><a href="#about" className="footer-link">About Me</a></li>
                <li><a href="#skills" className="footer-link">Technical Skills</a></li>
                <li><a href="#experience" className="footer-link">Experience</a></li>
                <li><a href="#projects" className="footer-link">Projects</a></li>
                <li><a href="#education" className="footer-link">Education</a></li>
              </ul>
            </div>

            <div className="footer-links-col">
              <h4>Direct Contact</h4>
              <ul className="footer-links-list">
                <li className="footer-link">Chennai, India</li>
                <li><a href="mailto:antropravin0463@gmail.com" className="footer-link">antropravin0463@gmail.com</a></li>
                <li><a href="tel:+919894453787" className="footer-link">+91 9894453787</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Antro Pravin L. All rights reserved. Created in pair programming with Antigravity.</p>
            <div className="footer-socials">
              <a
                href="https://www.linkedin.com/in/antropravin"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-icon"
                style={{ width: '2.5rem', height: '2.5rem' }}
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Success Modal Dialogue */}
      <AnimatePresence>
        {formSubmitted && (
          <div className="submit-success-modal">
            <motion.div
              className="glass-card modal-content"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <div className="modal-icon">
                <CheckCircle size={36} />
              </div>
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out, Antro Pravin L. Your contact submission simulator successfully captured the details! We will respond as soon as possible.</p>
              <button className="btn btn-primary" onClick={() => setFormSubmitted(false)}>
                Close Window
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
