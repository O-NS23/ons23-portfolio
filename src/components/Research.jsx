import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FileText, ExternalLink, Brain } from "lucide-react";

export default function Research() {
  return (
    <section id="research" className="py-20 px-6 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Research <span className="text-[#00ff9d]">Publications</span>
        </h2>
        <p className="opacity-70">
          My published work in Hybrid Deep Learning and Healthcare.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="p-8 rounded-3xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-[#00ff9d]/50 transition-all shadow-lg group"
      >
        <div className="flex flex-col md:flex-row gap-8 items-start">
          
          {/* Icon Box */}
          <div className="p-6 rounded-2xl bg-purple-500/10 text-purple-500">
            <Brain size={48} />
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-purple-600 bg-purple-100 rounded-full">
                IEEE ICEI 2024
              </span>
              <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-600 bg-green-100 rounded-full">
                Published
              </span>
            </div>

            <h3 className="text-2xl font-bold mb-3 group-hover:text-[#00ff9d] transition-colors">
              A Hybrid Deep Learning Model for Early Detection of Epileptic Seizures
            </h3>
            
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
              Developed a novel hybrid architecture combining 2D Convolutional Neural Networks (CNN) for spatial feature extraction and Bidirectional LSTMs for temporal sequence analysis. The model achieved a state-of-the-art accuracy of <strong>95.7%</strong> on the CHB-MIT dataset, significantly reducing false positives in real-time seizure detection.
            </p>

            <div className="flex gap-4">
              <a href="#" className="flex items-center gap-2 text-sm font-bold text-[#00ff9d] hover:underline">
                <FileText size={18} />
                Read Paper
              </a>
              <a href="https://ieeexplore.ieee.org/document/10912350" className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-gray-900 dark:hover:text-white">
                <ExternalLink size={18} />
                Read Paper on IEEE Xplore
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}