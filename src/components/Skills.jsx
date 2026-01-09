import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Code2, Brain, Cloud, Terminal, LineChart, Cpu } from "lucide-react"; // Added Cpu here

const skillCategories = [
  {
    title: "Languages & Databases",
    icon: <Code2 className="text-[#00ff9d]" />,
    skills: ["Python", "SQL (MySQL)"]
  },
  {
    title: "Data Science & Analysis",
    icon: <LineChart className="text-[#00ff9d]" />,
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Power BI", "Excel", "Hypothesis Testing", "EDA"]
  },
  {
    title: "Machine Learning & AI",
    icon: <Brain className="text-[#00ff9d]" />,
    skills: ["Scikit-learn", "TensorFlow", "NLP", "LLMs & RAG", "Google Gemini API"]
  },
  {
    title: "Cloud & DevOps",
    icon: <Cloud className="text-[#00ff9d]" />,
    skills: ["AWS (IAM, EC2, S3, RDS, Lambda, VPC, Route53)", "Docker", "Databricks"]
  },
  {
    title: "Tools & Frameworks",
    icon: <Terminal className="text-[#00ff9d]" />,
    skills: ["Git & GitHub", "VS Code", "Google Colab", "Streamlit", "Jira"]
  },
  {
    title: "Operating System",
    icon: <Cpu className="text-[#00ff9d]" />, // Fixed Icon
    skills: ["Linux (Ubuntu)", "Windows"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="w-full relative">
      <div className="flex justify-between items-end mb-8 px-2">
         {/* Title Section matching Projects style */}
         <div>
          <h2 className="text-3xl font-bold mb-2">Technical <span className="text-[#00ff9d]">Arsenal</span></h2>
          <p className="opacity-70 text-sm">
            Tools and technologies I use to bring data to life.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-purple-500/20 hover:border-[#00ff9d]/50 transition-all shadow-sm group hover:scale-[1.02]"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-gray-100 dark:bg-white/10 rounded-xl group-hover:text-[#00ff9d] transition-colors">
                {category.icon}
              </div>
              <h3 className="font-bold text-lg dark:text-gray-100">{category.title}</h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, i) => (
                <span key={i} className="px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-white/5 rounded-md border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}