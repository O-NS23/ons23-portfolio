import React from "react";
import { Github, Linkedin, Mail, Phone } from "lucide-react";

// The "export default" keywords here are crucial!
export default function Footer() {
  return (
    <footer className="py-12 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand */}
        <div className="text-center md:text-left">
          <span className="text-xl font-bold font-mono text-[#00ff9d]">&lt;ONS23 /&gt;</span>
          <p className="text-sm text-gray-500 mt-2">
            Data Scientist | Researcher | ML Engineer
          </p>
        </div>

        {/* Contact Links */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex gap-4">
             {/* - Phone and Email */}
             <a href="mailto:onithinsaibalaji@gmail.com" className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-[#00ff9d] transition">
              <Mail size={16} />
              <span className="text-sm">onithinsaibalaji@gmail.com</span>
            </a>
            <a href="tel:+916360004564" className="hidden md:flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-[#00ff9d] transition">
              <Phone size={16} />
              <span className="text-sm">+91 6360004564</span>
            </a>
          </div>

          <div className="flex gap-4 mt-2">
            {/* - LinkedIn and Github */}
            <a href="https://github.com/O-NS23" target="_blank" className="text-gray-500 hover:text-black dark:hover:text-white transition">GitHub</a>
            <a href="https://linkedin.com/in/o-ns23" target="_blank" className="text-gray-500 hover:text-blue-500 transition">LinkedIn</a>
            <a href="https://www.kaggle.com/ons230" target="_blank" className="text-gray-500 hover:text-blue-500 transition">Kaggle</a>
          </div>
        </div>

      </div>
      <div className="text-center mt-10 text-xs text-gray-400">
        © {new Date().getFullYear()} O Nithin Sai Balaji. Built with React & Tailwind.
      </div>
    </footer>
  );
}