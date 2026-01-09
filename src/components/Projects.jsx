import React, { useEffect, useRef, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { Github, Activity, Cpu, Cloud, Database, BarChart, Terminal, Zap, Code, Layers, CheckCircle2, X, Maximize2 } from "lucide-react";

const projects = [
  // --- EXISTING PROJECTS ---
  {
    title: "Hospital Readmission Prediction",
    description: "Risk assessment for lifestyle disease patients using advanced machine learning techniques. We utilized XGBoost and SMOTE to handle data imbalance effectively. The model was optimized to achieve an F1-score of 0.64, providing healthcare professionals with actionable insights to reduce readmission rates. The system also includes a user-friendly interface for easy data entry and real-time prediction visualization.",
    tags: ["XGBoost", "Streamlit", "Python", "Pandas", "Scikit-learn", "Matplotlib"], 
    workDone: ["Data Cleaning", "Feature Engineering", "SMOTE Balancing", "Model Tuning"],
    icon: <Activity size={24} />,
    link: "https://github.com/O-NS23/Hospital-Readmission-Prediction-Impact-of-Medication-on-Lifestyle-Disease-Patients",
    color: "from-emerald-500 to-teal-500",
  },
  {
    title: "AI Powered Conversational Chat Platform",
    description: "Context-aware chatbot using Google Gemini API with session state memory. It allows users to have continuous conversations where the AI remembers previous context, making interactions feel natural and human-like. The platform supports markdown rendering and code highlighting.",
    tags: ["GenAI", "Streamlit", "Python", "Gemini API"],
    workDone: ["API Integration", "Session Management", "Prompt Engineering", "UI Design"],
    icon: <Cpu size={24} />,
    link: "https://github.com/O-NS23/AI-Powered-Conversational-Chat-Platform-Built-with-Streamlit-and-Gemini",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "AWS Cloud Infrastructure",
    description: "Deployed fault-tolerant web architecture using VPC, EC2, ALB, and RDS. This project demonstrates Infrastructure as Code principles, ensuring that the environment is reproducible, secure, and capable of handling high traffic loads without downtime. Includes auto-scaling groups and CloudWatch monitoring.",
    tags: ["AWS VPC", "EC2", "ALB", "RDS", "CloudWatch", "IAM"],
    workDone: ["IaC (Infrastructure as Code)", "Load Balancing", "Security Groups", "Database Setup"],
    icon: <Cloud size={24} />,
    link: "https://drive.google.com/file/d/1I31upTFI0eE3P9DuWHaCPOgrNdCbDhGq/view",
    color: "from-orange-500 to-amber-500",
  },
  {
    title: "Garbage Classification",
    description: "Computer vision model to categorize waste for smart recycling systems. The model was trained on thousands of images to accurately distinguish between organic, recyclable, and hazardous waste, achieving high accuracy in real-world tests.",
    tags: ["TensorFlow", "Keras", "OpenCV"],
    workDone: ["Image Preprocessing", "CNN Architecture", "Model Training", "Validation"],
    icon: <Database size={24} />,
    link: "https://github.com/O-NS23/Garbage-Classification",
    color: "from-green-500 to-lime-500",
  },

  // --- NEW ADDED PROJECTS ---
  {
    title: "AI Developer Performance Analysis",
    description: "Analyzing developer productivity metrics using machine learning techniques to identify bottlenecks and improve team efficiency. By clustering performance data, we provided actionable insights to engineering managers.",
    tags: ["Scikit-learn", "Pandas", "Matplotlib"],
    workDone: ["Data Visualization", "Statistical Analysis", "Clustering"],
    icon: <BarChart size={24} />,
    link: "https://github.com/O-NS23/AI-Developer-Performance-Analysis",
    color: "from-purple-500 to-indigo-500",
  },
  {
    title: "Smart Irrigation Prediction",
    description: "Predicting water requirements for crops using environmental data collected from IoT sensors. This system optimizes water usage in agriculture, reducing waste while maintaining crop health.",
    tags: ["IoT Sensors", "Random Forest", "Python"],
    workDone: ["Sensor Data Processing", "Predictive Modeling", "Real-time Alerts"],
    icon: <Zap size={24} />,
    link: "https://github.com/O-NS23/Smart-Irrigation-Requirement-Prediction-using-Machine-Learning",
    color: "from-blue-400 to-teal-400",
  },
  {
    title: "ToDo App",
    description: "A clean, efficient task management application built with React and Tailwind CSS. It features local storage persistence, drag-and-drop ordering, and a dark mode interface for better usability.",
    tags: ["React", "Tailwind CSS", "LocalStorage"],
    workDone: ["State Management", "Component Design", "Responsive Layout"],
    icon: <Code size={24} />,
    link: "https://github.com/O-NS23/ToDo",
    color: "from-pink-500 to-rose-500",
  },
  {
    title: "Amazon Sales Data Analysis",
    description: "Exploratory data analysis on e-commerce sales trends. We cleaned and visualized a large dataset to uncover seasonal buying patterns and customer preferences.",
    tags: ["Python", "Seaborn", "Jupyter"],
    workDone: ["EDA", "Data Cleaning", "Trend Analysis", "Reporting"],
    icon: <BarChart size={24} />,
    link: "https://github.com/O-NS23/Amazon-Sales-Data-Analysis",
    color: "from-yellow-500 to-orange-500",
  },
  {
    title: "Social Network Ads (KNN)",
    description: "Targeted advertising prediction using K-Nearest Neighbors algorithm. The model categorizes users based on age and estimated salary to predict the likelihood of purchasing a product.",
    tags: ["KNN Algorithm", "Python", "Scikit-learn"],
    workDone: ["Classification", "Hyperparameter Tuning", "Accuracy Testing"],
    icon: <Terminal size={24} />,
    link: "https://github.com/O-NS23/Social-Network-Ads-using-K-Nearest-Neighbors",
    color: "from-red-500 to-orange-500",
  },
  {
    title: "Car Purchase Prediction",
    description: "Forecasting vehicle purchase intent using Linear Regression models. By analyzing customer demographics, we established a correlation between salary levels and purchase probability.",
    tags: ["Linear Regression", "Pandas"],
    workDone: ["Regression Analysis", "Feature Selection", "Data Splitting"],
    icon: <Activity size={24} />,
    link: "https://github.com/O-NS23/Car-Purchase-Prediction-using-LinearRegression",
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "Data Analysis Basics",
    description: "Fundamental statistical analysis and data visualization concepts applied to real-world datasets. This project serves as a comprehensive guide to basic data wrangling techniques.",
    tags: ["Excel", "Python", "Stats"],
    workDone: ["Pivot Tables", "Hypothesis Testing", "Data Wrangling"],
    icon: <Database size={24} />,
    link: "https://github.com/O-NS23/Data-Analysis-Basics",
    color: "from-gray-500 to-slate-500",
  },
  {
    title: "Employee Salary Prediction",
    description: "Predicting salary based on experience and role using predictive modeling techniques. The model helps HR departments estimate fair compensation packages.",
    tags: ["Polynomial Regression", "Python"],
    workDone: ["Model Fitting", "Error Analysis", "Prediction Deployment"],
    icon: <BarChart size={24} />,
    link: "https://github.com/O-NS23/Employee-Salary-Prediction",
    color: "from-emerald-400 to-green-600",
  },
];

export default function Projects({ setIsModalOpen }) {
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // --- SAFE SCROLL LOCKING ---
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden"; 
    } else {
      document.body.style.overflow = "auto"; 
    }
    return () => { document.body.style.overflow = "auto"; };
  }, [selectedProject]);

  const openModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
    setIsPaused(true); 
  };

  const closeModal = () => {
    setSelectedProject(null);
    setIsModalOpen(false);
    setIsPaused(false); 
  };

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    
    // Auto Scroll Logic (Every 3 Seconds)
    const interval = setInterval(() => {
      // Only scroll if NOT paused and NO modal is open
      if (scrollContainer && !isPaused && !selectedProject) {
        const firstCard = scrollContainer.firstElementChild;
        // Adjusted auto-scroll step to match fixed width + gap
        const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 524; 
        
        if (scrollContainer.scrollLeft + scrollContainer.clientWidth >= scrollContainer.scrollWidth - 10) {
          scrollContainer.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          scrollContainer.scrollBy({ left: cardWidth, behavior: "smooth" });
        }
      }
    }, 3000); 

    return () => clearInterval(interval);
  }, [isPaused, selectedProject]);

  return (
    <section id="projects" className="w-full relative">
      <div className="flex justify-between items-end mb-8 px-2">
        <div>
          <h2 className="text-3xl font-bold mb-2">Featured <span className="text-[#00ff9d]">Projects</span></h2>
          <p className="opacity-70 text-sm">
            {isPaused || selectedProject ? "Paused" : "Auto-Switching"} 
            <span className="opacity-50 mx-2">|</span> 
            Hover to Pause
          </p>
        </div>
      </div>

      {/* --- CAROUSEL --- */}
      <div 
        ref={scrollRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => !selectedProject && setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => !selectedProject && setIsPaused(false)}
        className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide cursor-grab active:cursor-grabbing items-stretch"
        style={{ scrollBehavior: "smooth" }} 
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            onClick={() => openModal(project)} 
            className="w-[350px] md:w-[500px] snap-center flex-shrink-0 relative p-6 rounded-2xl bg-white dark:bg-white/5 border border-purple-500/20 hover:border-[#00ff9d]/50 transition-all group select-none flex flex-col cursor-pointer hover:scale-[1.02]"
          >
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 bg-gradient-to-br ${project.color} transition-opacity duration-500`} />

            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-xl bg-gray-100 dark:bg-white/10">
                  {project.icon}
                </div>
                <div className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition text-gray-500 hover:text-[#00ff9d]">
                  <Maximize2 size={20} />
                </div>
              </div>

              <h3 className="text-xl font-bold mb-2 group-hover:text-[#00ff9d] transition-colors whitespace-normal">
                {project.title}
              </h3>
              
              {/* --- DESCRIPTION WITH LINE CLAMP (...) --- */}
              {/* line-clamp-5 will show 5 lines and put "..." at the end */}
              <div className="mb-6">
                <p className="text-sm opacity-70 leading-relaxed whitespace-normal break-words line-clamp-5">
                    {project.description}
                </p>
              </div>

              {/* --- TAGS (Showing 5 items) --- */}
              <div className="flex flex-wrap gap-2 mt-auto">
                 {/* Slice 0 to 5 */}
                 {project.tags.slice(0, 5).map((tag, i) => (
                    <span key={i} className="text-[10px] font-medium px-2 py-1 rounded-md bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10">
                      {tag}
                    </span>
                  ))}
                  
                  {/* Show +N only if tags > 5 */}
                  {project.tags.length > 5 && (
                    <span className="text-[10px] font-medium px-2 py-1 rounded-md opacity-50 border border-transparent">
                        +{project.tags.length - 5}
                    </span>
                  )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* --- MODAL POPUP --- */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
            onClick={closeModal} 
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white dark:bg-[#0a0a0a] rounded-3xl p-6 md:p-8 border border-white/10 shadow-2xl scrollbar-hide"
              onClick={(e) => e.stopPropagation()} 
            >
              <button 
                onClick={closeModal}
                className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-red-500 hover:text-white transition"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${selectedProject.color} text-white shadow-lg`}>
                  {selectedProject.icon}
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold leading-tight">{selectedProject.title}</h3>
                  <a 
                    href={selectedProject.link} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#00ff9d] hover:underline mt-1"
                  >
                    <Github size={14} /> View Source Code
                  </a>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-lg font-bold mb-2">Project Overview</h4>
                <p className="opacity-80 leading-relaxed text-lg whitespace-pre-wrap">
                  {selectedProject.description}
                </p>
              </div>

              <div className="mb-8 p-6 rounded-2xl bg-[#00ff9d]/5 border border-[#00ff9d]/20">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 size={20} className="text-[#00ff9d]" />
                  <h4 className="text-lg font-bold text-[#008f5d] dark:text-[#00ff9d]">Key Work & Contributions</h4>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedProject.workDone.map((work, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#00ff9d]" />
                      <span className="text-sm font-medium opacity-90">{work}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <Layers size={20} className="text-purple-400" />
                  <h4 className="text-lg font-bold">Technology Stack</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm font-semibold">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-white/10 flex justify-end">
                <a 
                  href={selectedProject.link} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00ff9d] text-black font-bold hover:brightness-110 transition shadow-[0_0_20px_rgba(0,255,157,0.3)]"
                >
                  <Github size={20} />
                  Open GitHub Repository
                </a>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}