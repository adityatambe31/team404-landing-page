"use client";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="py-16 bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-3xl font-mono font-bold text-center mb-12 flex items-center justify-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-blue-400 mr-2">&lt;</span>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            Who We Are
          </span>
          <span className="text-blue-400 ml-2">/&gt;</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left side column with terminal and git stats */}
          <motion.div 
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Terminal with about info */}
            <motion.div 
              className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 shadow-xl"
              whileHover={{ boxShadow: "0 0 15px rgba(59, 130, 246, 0.5)" }}
              transition={{ duration: 0.3 }}
            >
              {/* Terminal header */}
              <div className="bg-gray-800 border-b border-gray-700 p-2 flex items-center">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="ml-4 text-xs text-gray-400 font-mono">
                  team404@dev:~/about
                </div>
              </div>

              {/* Terminal content */}
              <div className="p-4 font-mono text-sm">
                <div className="flex">
                  <span className="text-green-400 mr-2">
                    team404@dev:~/about$
                  </span>
                  <motion.span 
                    className="text-gray-200"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    cat about-us.md
                  </motion.span>
                </div>

                <motion.div 
                  className="mt-4 text-gray-300 leading-relaxed"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2, duration: 0.5 }}
                >
                  <p className="mb-4 text-gray-300">
                    We're second-year computer science students with a passion
                    for building solutions that solve real-world problems.
                  </p>

                  <p className="mb-4 text-gray-300">
                    Team404 was born from our shared belief that technology
                    should make life better for everyone.
                  </p>

                  <div className="flex">
                    <span className="text-blue-400 mr-2">const</span>
                    <span className="text-yellow-400 mr-2">ourSkills</span>
                    <span className="text-gray-300 mr-2">=</span>
                    <span className="text-green-400">[</span>
                  </div>
                  <motion.div 
                    className="pl-8 text-orange-300"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, staggerChildren: 0.2 }}
                  >
                    {["Full-Stack Development", "UI/UX Design", "Algorithm Design", "Cloud Architecture", "Problem Solving"].map((skill, index) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.6 + (index * 0.15) }}
                      >
                        "{skill}",
                      </motion.div>
                    ))}
                  </motion.div>
                  <div>
                    <span className="text-green-400">];</span>
                  </div>

                  <div className="mt-4 flex">
                    <span className="text-green-400 mr-2">
                      team404@dev:~/about$
                    </span>
                    <span className="text-gray-200">_</span>
                    <span className="animate-pulse">|</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Git stats card - moved here */}
            <motion.div 
              className="flex justify-between text-xs text-gray-400 font-mono bg-gray-800 p-5 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
            >
              {[
                { value: "142", label: "commits", color: "text-green-400" },
                { value: "15", label: "projects", color: "text-purple-400" },
                { value: "3+", label: "years", color: "text-blue-400" },
                { value: "24/7", label: "dedication", color: "text-yellow-400" }
              ].map((stat, index) => (
                <motion.div 
                  key={index} 
                  className="flex flex-col items-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.8 + (index * 0.1), duration: 0.4 }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                >
                  <motion.div className={`${stat.color} text-xl font-bold`} whileHover={{ scale: 1.1 }}>
                    {stat.value}
                  </motion.div>
                  <div>{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right side - Dev cards with increased gap */}
          <motion.div 
            className="space-y-10"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {/* Dev card 1 */}
            <motion.div 
              className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 shadow-xl hover:border-blue-500 transition-all duration-300"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              whileHover={{ 
                scale: 1.05, 
                boxShadow: "0 0 20px rgba(59, 130, 246, 0.5)" 
              }}
            >
              <div className="h-2 bg-gradient-to-r from-blue-500 to-purple-500"></div>
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <motion.div 
                    className="w-12 h-12 bg-blue-800 rounded-full flex items-center justify-center text-xl font-bold text-white mr-4"
                    whileHover={{ rotate: 10 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    AT
                  </motion.div>
                  <div>
                    <h3 className="font-bold font-mono text-xl text-blue-400">
                      Aditya Tambe
                    </h3>
                    <div className="text-xs text-gray-400 font-mono flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                        />
                      </svg>
                      Front-End Developer
                    </div>
                  </div>
                </div>
                <div className="border-t border-gray-700 pt-4">
                  <p className="text-gray-300 text-sm mb-3 font-mono">
                    Problem solver, front-end enthusiast, and coffee lover
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["NextJS", "TypeScript", "TailwindCSS"].map((skill, index) => (
                      <motion.span 
                        key={index}
                        className="px-2 py-1 bg-blue-900/40 text-blue-300 text-xs rounded-full font-mono border border-blue-800"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.1 + (index * 0.1) }}
                        whileHover={{ scale: 1.1, backgroundColor: "rgba(37, 99, 235, 0.4)" }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Dev card 2 */}
            <motion.div 
              className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 shadow-xl hover:border-green-500 transition-all duration-300 mt-20"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              whileHover={{ 
                scale: 1.05, 
                boxShadow: "0 0 20px rgba(16, 185, 129, 0.5)" 
              }}
            >
              <div className="h-2 bg-gradient-to-r from-green-500 to-emerald-500 "></div>
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <motion.div 
                    className="w-12 h-12 bg-green-800 rounded-full flex items-center justify-center text-xl font-bold text-white mr-4"
                    whileHover={{ rotate: -10 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    DC
                  </motion.div>
                  <div>
                    <h3 className="font-bold font-mono text-xl text-green-400">
                      Daksh Chaudhary
                    </h3>
                    <div className="text-xs text-gray-400 font-mono flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
                        />
                      </svg>
                      Backend Developer
                    </div>
                  </div>
                </div>
                <div className="border-t border-gray-700 pt-4">
                  <p className="text-gray-300 text-sm mb-3 font-mono">
                    Backend genius, algorithm expert, and midnight coder
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Docker", "Azure", "AI/ML"].map((skill, index) => (
                      <motion.span 
                        key={index}
                        className="px-2 py-1 bg-green-900/40 text-green-300 text-xs rounded-full font-mono border border-green-800"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.3 + (index * 0.1) }}
                        whileHover={{ scale: 1.1, backgroundColor: "rgba(16, 185, 129, 0.4)" }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
