import React, { useState, useEffect, useCallback, useRef } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useScroll, useSpring } from "framer-motion"; 
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import { Moon, Sun, Github, Linkedin, Mail, FileText, Download } from "lucide-react";

import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Research from "./components/Research";
import Footer from "./components/Footer";

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // --- FORCE SCROLL TO TOP ON REFRESH ---
  useEffect(() => {
    // 1. Disable browser's automatic scroll restoration
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    // 2. Scroll to top immediately
    window.scrollTo(0, 0);
  }, []);

  // --- SCROLL PROGRESS BAR ---
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  
  // --- DYNAMIC DATE ---
  const today = new Date();
  const currentDate = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`; 

  // --- DYNAMIC FIREBALL STATE ---
  const mouse = useRef({ x: -100, y: -100 });
  const [trail, setTrail] = useState(Array(20).fill({ x: -100, y: -100 }));

  useEffect(() => {
    const handleMouseMove = (e) => {
        mouse.current = { x: e.clientX, y: e.clientY };
    };
    if (window.innerWidth > 768) {
        window.addEventListener("mousemove", handleMouseMove);
    }
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (window.innerWidth <= 768) return; 

    const interval = setInterval(() => {
        setTrail(prevTrail => {
            const newTrail = [...prevTrail];
            newTrail[0] = {
                x: newTrail[0].x + (mouse.current.x - newTrail[0].x) * 0.3,
                y: newTrail[0].y + (mouse.current.y - newTrail[0].y) * 0.3,
            };
            for (let i = 1; i < newTrail.length; i++) {
                newTrail[i] = {
                    x: newTrail[i].x + (newTrail[i-1].x - newTrail[i].x) * 0.25, 
                    y: newTrail[i].y + (newTrail[i-1].y - newTrail[i].y) * 0.25,
                };
            }
            return newTrail;
        });
    }, 16); 
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const particleOptions = {
    background: { opacity: 0 },
    particles: {
      color: { value: darkMode ? "#00ff9d" : "#000000" },
      links: { 
        color: darkMode ? "#00ff9d" : "#000000", 
        distance: 150, 
        enable: true, 
        opacity: darkMode ? 0.5 : 0.4, 
        width: 2 
      },
      move: { enable: true, speed: 1.0 }, 
      number: { value: 60 }, 
      opacity: { value: 0.7 },
      size: { value: { min: 1, max: 3 } }, 
    },
    interactivity: {
      events: { onHover: { enable: true, mode: "grab" } },
    },
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans ${darkMode ? 'bg-[#050505] text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      
      {/* --- CURSOR EFFECT (Hidden if Modal is Open) --- */}
      {!isModalOpen && (
        <div className="fixed pointer-events-none z-[60] mix-blend-screen hidden md:block filter blur-[1px]">
          {trail.map((point, index) => {
            const fadeFactor = 1 - index / trail.length; 
            const size = 15 * fadeFactor + 3; 
            let colorClass = '';

            if (darkMode) {
              if (index === 0) colorClass = 'bg-white'; 
              else if (index < 4) colorClass = 'bg-yellow-300';
              else if (index < 10) colorClass = 'bg-orange-500';
              else colorClass = 'bg-red-500';
            } else {
              if (index === 0) colorClass = 'bg-[#2e1065]'; 
              else if (index < 4) colorClass = 'bg-[#581c87]'; 
              else if (index < 10) colorClass = 'bg-[#7e22ce]'; 
              else colorClass = 'bg-[#a855f7]'; 
            }
            const maxOpacity = darkMode ? 0.6 : 0.95; 

            return (
              <div
                key={index}
                className={`absolute rounded-full ${colorClass}`}
                style={{
                  left: point.x,
                  top: point.y,
                  width: `${size}px`,
                  height: `${size}px`,
                  opacity: fadeFactor * (index === 0 ? 1 : maxOpacity), 
                  transform: "translate(-50%, -50%)",
                  zIndex: trail.length - index, 
                }}
              ></div>
            );
          })}
           <div
              className={`absolute w-2 h-2 rounded-full blur-[0px] z-[70] ${darkMode ? 'bg-white' : 'bg-[#2e1065]'}`}
              style={{
                  left: trail[0].x,
                  top: trail[0].y,
                  transform: "translate(-50%, -50%)"
              }}
          />
        </div>
      )}

      {/* Background Particles */}
      <div className="fixed inset-0 z-0 opacity-40 pointer-events-none">
        <Particles key={darkMode ? "dark" : "light"} id="tsparticles" init={particlesInit} options={particleOptions} />
      </div>

      {/* --- NAVBAR --- */}
      <nav className={`fixed w-full z-50 backdrop-blur-xl border-b transition-all duration-300 ${darkMode ? 'bg-black/80 border-white/10' : 'bg-white/80 border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold font-mono tracking-tighter">
            <span className="text-[#00ff9d]">&lt;ONS23&gt;</span>
          </div>

          <div className="flex items-center gap-8">
            <a href="#research" className="text-sm font-medium hover:text-[#00ff9d] transition hidden sm:block">RESEARCH</a>
            <a href="#projects" className="text-sm font-medium hover:text-[#00ff9d] transition hidden sm:block">PROJECTS</a>
            <a href="#skills" className="text-sm font-medium hover:text-[#00ff9d] transition hidden sm:block">SKILLS</a>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2.5 rounded-full transition ${darkMode ? 'bg-white/10 hover:bg-white/20' : 'bg-black/5 hover:bg-black/10'}`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-purple-500 via-pink-500 to-[#00ff9d] origin-left"
          style={{ scaleX }}
        />
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative z-10 min-h-screen flex items-center justify-center pt-20 px-6">
        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-8 text-center md:text-left order-2 md:order-1">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              
              <div className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6 border ${darkMode ? 'bg-[#00ff9d]/10 text-[#00ff9d] border-[#00ff9d]/20' : 'bg-emerald-100 text-emerald-800 border-emerald-200'}`}>
                Welcome to my Portfolio Website
              </div>
              
              {/* FIXED: Name is now nowrap (1 line) and font size adjusts for mobile */}
              <h1 className="text-4xl md:text-7xl font-extrabold leading-tight tracking-tight">
                Hi, I'm<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff9d] to-cyan-500 whitespace-nowrap">
                  O Nithin Sai Balaji
                </span>
              </h1>
              
              <h2 className="text-2xl md:text-3xl font-bold mt-4 text-purple-400">
                Data Scientist | ML Researcher
              </h2>

              <p className={`text-xl mt-6 max-w-lg mx-auto md:mx-0 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Transforming raw data into actionable intelligence. 
                Specializing in Machine Learning, Deep Learning, GenAI, and solving real-world problems.
              </p>
            </motion.div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <a 
                  href="/O-NS23_DS-Resume.pdf" 
                  target="_blank"
                  className={`flex items-center gap-2 px-8 py-4 rounded-xl font-bold transition-all transform hover:-translate-y-1 ${darkMode ? 'bg-white/10 hover:bg-white/20' : 'bg-white border border-gray-200 hover:bg-gray-50 shadow-sm'}`}
                >
                  <FileText size={20} />
                  View Resume
                </a>
                <a 
                  href="/O-NS23_DS-Resume.pdf" 
                  download
                  className="flex items-center gap-2 px-8 py-4 rounded-xl bg-[#00ff9d] text-black font-bold hover:brightness-110 transition-all transform hover:-translate-y-1 shadow-[0_0_20px_rgba(0,255,157,0.4)]"
                >
                  <Download size={20} />
                  Download Resume
                </a>
              </div>
              
              <p className="text-xs opacity-50 font-mono text-center md:text-left pl-1">
                Last updated: <span className="text-[#00ff9d] font-bold">{currentDate}</span>
              </p>

              <div className="flex items-center justify-center md:justify-start gap-6 text-gray-500 mt-4">
                <a href="https://github.com/O-NS23" target="_blank" className="hover:text-[#00ff9d] transition scale-110"><Github size={24} /></a>
                <a href="https://linkedin.com/in/o-ns23" target="_blank" className="hover:text-[#00ff9d] transition scale-110"><Linkedin size={24} /></a>
                <a href="mailto:onithinsaibalaji@gmail.com" className="hover:text-[#00ff9d] transition scale-110"><Mail size={24} /></a>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2 flex justify-center md:justify-end">
            <div className="relative w-72 h-72 md:w-96 md:h-96 group">
              <div className="absolute inset-0 rounded-full border-2 border-[#00ff9d]/30 scale-110 animate-pulse"></div>
              <div className="absolute inset-0 rounded-full border border-[#00ff9d]/20 scale-125"></div>
              <div className="absolute -inset-6 bg-gradient-to-r from-[#00ff9d] to-cyan-500 rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition duration-700"></div>
              <div className={`relative w-full h-full rounded-full overflow-hidden border-4 shadow-2xl ${darkMode ? 'border-gray-800' : 'border-white'}`}>
                <img src="/profile.jpg" alt="O Nithin Sai Balaji" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTIONS --- */}
      <div className={`max-w-7xl mx-auto rounded-3xl p-1 mb-20 border border-purple-500/30 bg-purple-500/5`}>
        <Research />
      </div>

      <section className="px-6 mb-20">
        <div className={`max-w-7xl mx-auto rounded-3xl p-8 md:p-12 border border-purple-500/30 ${darkMode ? 'bg-white/5' : 'bg-white shadow-xl'}`}>
          <Projects setIsModalOpen={setIsModalOpen} />
        </div>
      </section>

      <section className="px-6 mb-20">
        <div className={`max-w-7xl mx-auto rounded-3xl p-8 md:p-12 border border-purple-500/30 ${darkMode ? 'bg-white/5' : 'bg-white shadow-xl'}`}>
          <Skills />
        </div>
      </section>

      <Footer />
      
    </div>
  );
}