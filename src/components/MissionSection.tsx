"use client";
import React, { useMemo, useState } from 'react';
import seedrandom from 'seedrandom';
import { useMission } from '../hooks/use-mission';
import { motion } from 'framer-motion';

export default function MissionSection() {
    const { missionStatement, values } = useMission();
    const seed = 12345;
    // Generate binary pattern once using useMemo to avoid hydration mismatch
    const binaryPattern = useMemo(() => {
      const random = seedrandom(seed.toString());
      return Array(400).fill(0).map(() => random() > 0.5 ? '1' : '0');
    }, [seed]);
    

    return (
      <section id="mission" className="py-24 bg-gray-50 dark:bg-gray-900 relative overflow-hidden">
        {/* Background pattern - enhanced for more tech feel */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse-slow"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse-slow animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow animation-delay-4000"></div>
          
          {/* Binary code background pattern with improved layout */}
          <div className="absolute inset-0 opacity-[0.03] overflow-hidden pointer-events-none select-none">
            <div className="grid grid-cols-20 md:grid-cols-30 lg:grid-cols-40 gap-1 h-full w-full">
              {binaryPattern.map((bit, i) => (
                <span key={i} className="block opacity-50 text-center text-xs md:text-sm font-mono text-gray-900 dark:text-gray-300">
                  {bit}
                </span>
              ))}
            </div>
          </div>
          
          {/* Enhanced grid pattern */}
          <div className="grid grid-cols-10 grid-rows-10 gap-4 h-full w-full">
            {Array(30).fill(0).map((_, i) => (
              <div key={i} className="opacity-10 border-t border-l border-gray-700 dark:border-gray-500"></div>
            ))}
          </div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="inline-block px-4 py-1.5 text-sm font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full mb-5 font-mono shadow-sm">
                <span className="text-blue-600 dark:text-blue-400">function</span> <span className="text-green-600 dark:text-green-400">Team404</span>()
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mb-5 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300">Our Mission</h2>
              <div className="h-1.5 w-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-8"></div>
              <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed">
                {missionStatement}
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-xl p-8 md:p-10 border border-gray-200 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-900 transition-all duration-500"
            >
              <div className="flex flex-col md:flex-row gap-12 items-center">
                <div className="md:w-2/5">
                  <div className="relative group">
                    <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur-lg opacity-30 group-hover:opacity-70 transition duration-500"></div>
                    <div className="aspect-square bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center p-6 overflow-hidden relative z-10">
                      <div className="absolute inset-0 bg-grid-white/10 opacity-20"></div>
                      {/* Enhanced terminal window with code */}
                      <div className="w-full h-full bg-gray-900 rounded-lg overflow-hidden shadow-inner border border-gray-800">
                        <div className="bg-gray-800 px-4 py-2 flex items-center justify-between border-b border-gray-700">
                          <div className="flex space-x-1.5">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                          </div>
                          <div className="text-gray-400 text-xs font-mono">mission.js</div>
                          <div className="w-6"></div> {/* Spacer for better alignment */}
                        </div>
                        <div className="p-5 font-mono text-xs md:text-sm leading-relaxed">
                          <p className="text-blue-400">function <span className="text-green-400">solveProblem</span>() {'{'}</p>
                          <p className="pl-4 text-gray-300">const <span className="text-purple-400">challenges</span> = <span className="text-yellow-400">findErrors</span>();</p>
                          <p className="pl-4 text-gray-300">let <span className="text-purple-400">solutions</span> = [];</p>
                          <p className="pl-4 text-blue-400">while (<span className="text-purple-400">challenges</span>.length) {'{'}</p>
                          <p className="pl-8 text-gray-300">const <span className="text-purple-400">idea</span> = <span className="text-yellow-400">innovate</span>();</p>
                          <p className="pl-8 text-gray-300"><span className="text-purple-400">solutions</span>.push(<span className="text-purple-400">idea</span>);</p>
                          <p className="pl-4 text-blue-400">{'}'}</p>
                          <p className="pl-4 text-green-400">return <span className="text-purple-400">solutions</span>;</p>
                          <p className="text-blue-400">{'}'}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="md:w-3/5">
                  <h3 className="text-2xl md:text-3xl font-bold mb-5 text-gray-900 dark:text-white">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                      Finding Solutions Where Others See Errors
                    </span>
                  </h3>
                  <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                    At Team 404, we transform error messages into success stories. We combine technical expertise with 
                    creative problem-solving to build software that matters, participate in hackathons that challenge us,
                    and create solutions that make a real impact.
                  </p>
                  
                  {/* Improved values section with animations */}
                  <div className="space-y-6 mt-8">
                    {values.map((value, index) => {
                      // Determine which keyword to show based on index
                      const keyword = index === 0 
                        ? 'const' 
                        : index === 1 
                          ? 'import' 
                          : 'return';
                      
                      return (
                        <motion.div 
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: 0.1 * index }}
                          viewport={{ once: true }}
                          className="p-5 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700/80 dark:to-gray-800/80 border border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-700 transition-all shadow-md hover:shadow-lg group"
                          whileHover={{ scale: 1.02 }}
                        >
                          <div className="flex items-center">
                            <div className="text-blue-500 text-3xl mr-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                              {typeof value.icon === 'string' ? (
                                <span>{value.icon}</span>
                              ) : (
                                value.icon
                              )}
                            </div>
                            
                            <div className="flex-1">
                              <h4 className="font-semibold text-lg text-gray-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors flex items-center">
                                <span className="font-mono text-sm bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded mr-2 text-blue-600 dark:text-blue-400">{keyword}</span>
                                <span>{value.title}</span>
                              </h4>
                              <p className="text-gray-600 dark:text-gray-300 mt-1">{value.description}</p>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }