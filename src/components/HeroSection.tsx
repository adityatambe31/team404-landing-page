"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useHeroSection } from "../hooks/use-hero-section";
import Image from 'next/image'; // Add this import at the top

export default function HeroSection() {
  // Use the custom hook instead of defining scroll function directly
  const { scrollToSection } = useHeroSection();

  const developerDeps = [
    "Installing caffeine-manager@24.7.365...",
    "Adding stackoverflow-copypaste@latest...",
    "Fetching bug-generator@random...",
    "Installing pizza-sustenance@extra-cheese...",
    "Downloading midnight-inspiration@3am...",
    "Installing keyboard-smash@!@#$%...",
    "Fetching semicolon-hunter@;;;...",
    "Loading imposter-syndrome@expert...",
    "Installing git-blame-avoider@stealth...",
    "Completing installation with chaos@stable",
  ];

  const [isInstalling, setIsInstalling] = useState(false);
  const [currentDep, setCurrentDep] = useState(0);

  const simulateInstall = () => {
    if (isInstalling) return;

    setIsInstalling(true);
    setCurrentDep(0);

    const interval = setInterval(() => {
      setCurrentDep((prev) => {
        if (prev >= developerDeps.length - 1) {
          clearInterval(interval);
          setTimeout(() => setIsInstalling(false), 1000);
          return prev;
        }
        return prev + 1;
      });
    }, 800);
  };

  return (
    <header className="container mx-auto px-4 pt-24 md:pt-28 pb-16 md:pb-24 relative">
      {/* Code-editor style container */}
      <div className="relative w-full border border-gray-700 rounded-lg bg-gray-900 shadow-xl overflow-hidden">
        {/* Terminal-style header */}
        <div className="w-full h-10 bg-gray-800 flex items-center px-4 border-b border-gray-700">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="ml-4 text-sm opacity-70 font-mono">
            team404@dev:~/projects $ vim README.md
          </div>
          <div className="ml-auto flex space-x-4">
            <div className="text-xs font-mono text-gray-500">UTF-8</div>
            <div className="text-xs font-mono text-gray-500">JavaScript</div>
            <div className="text-xs font-mono text-green-400">✓</div>
          </div>
        </div>

        {/* Large 404 with embedded sections */}
        <div className="relative min-h-[65vh] w-full flex items-center justify-center py-12">
          {/* Code line numbers */}
          <div className="absolute top-0 left-0 h-full w-12 bg-gray-800/50 border-r border-gray-700 flex flex-col items-end py-4 px-2">
            {Array.from({ length: 20 }, (_, i) => (
              <div key={i} className="text-xs text-gray-500 font-mono mb-1">
                {i + 1}
              </div>
            ))}
          </div>

          {/* Giant 404 background */}
          <div className="absolute inset-0 flex items-center justify-center ml-12">
            <h1 className="text-[12rem] sm:text-[15rem] md:text-[20rem] lg:text-[25rem] font-extrabold opacity-10 text-gray-700 font-mono select-none">
              404
            </h1>

            {/* Code lines in background */}
            <div className="absolute inset-0 overflow-hidden opacity-10">
              <pre className="text-xs text-green-400 font-mono leading-tight p-4 ml-12">
                {`/**
 * @file Team404.js
 * @description Core problem-solving algorithm for Team404
 * @author Team404
 * @version 1.0.0
 */

function findSolution() {
  try {
    const problem = new Problem();
    return problem.solve();
  } catch (error) {
    if (error.code === 404) {
      return Team404.handleError(error);
    }
    throw error;
  }
}

class Team404 {
  static handleError(error) {
    console.log("Finding solutions where others see errors");
    return this.buildSolution();
  }
  
  static buildSolution() {
    // Your code here
  }
}`}
              </pre>
            </div>
          </div>

          {/* Content cards */}
          <div className="z-10 max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-8 px-4 md:px-8 ml-8">
            {/* About Section */}
            <InfoCard
              title="AboutUs"
              description="Developers who debug in production and thrive on caffeine and commitment."
              href="#about"
              command="cd ./about-us"
              color="blue"
              onScrollClick={scrollToSection}
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              }
            />

            {/* Projects Section */}
            <InfoCard
              title="Projects"
              description="Our git repositories of elegant solutions and 3AM commits."
              href="#projects"
              command="git clone ./projects"
              color="green"
              onScrollClick={scrollToSection}
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
                  />
                </svg>
              }
            />

            {/* Contact Section */}
            <InfoCard
              title="Connect"
              description="Pull requests welcome. Merge your ideas with ours."
              href="#contact"
              command="ssh contact@team404"
              color="purple"
              onScrollClick={scrollToSection}
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              }
            />
          </div>
        </div>

        {/* Status bar at bottom */}
        <div className="w-full h-8 bg-blue-600/80 flex items-center px-2 sm:px-4 text-[10px] sm:text-xs text-white font-mono overflow-hidden">
          <div className="flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-3 sm:h-4 w-3 sm:w-4 mr-1"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM4 4h3a3 3 0 006 0h3a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm2.5 7a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm2.45 4a2.5 2.5 0 10-4.9 0h4.9zM12 9a1 1 0 100 2h3a1 1 0 100-2h-3zm-1 4a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z"
                clipRule="evenodd"
              />
            </svg>
            <span className="truncate">main</span>
          </div>
          <div className="ml-2 sm:ml-4 hidden xs:flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-3 sm:h-4 w-3 sm:w-4 inline-block mr-1"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                clipRule="evenodd"
              />
            </svg>
            <span className="truncate">Last deployed 2h ago</span>
          </div>
          <div className="ml-auto flex items-center">
            <span className="hidden sm:inline">Ln 42, Col 18</span>
            <span className="hidden md:inline ml-4">Spaces: 2</span>
            <span className="ml-2 sm:ml-4">UTF-8</span>
          </div>
        </div>
      </div>

      {/* Heading and buttons below the editor */}
      <div className="mt-10 text-center z-10 relative">
      <motion.div
          className="flex justify-center items-center mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Image
            src="/Hero-Team404.png"
            alt="Team 404 Logo"
            width={300} 
            height={100}
            priority
            className="transform hover:scale-105 transition-transform duration-300"
          />
        </motion.div>
        <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-300 mb-8 font-mono">
          <span className="text-green-400">&gt;</span> Finding solutions where
          others see errors
        </p>


        <div className="flex flex-col gap-4 items-center justify-center">
          <button
            onClick={simulateInstall}
            disabled={isInstalling}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-mono rounded-md transition-all shadow-lg hover:shadow-blue-500/20 inline-flex items-center border border-blue-500 disabled:opacity-50 w-fit"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`h-5 w-5 mr-2 ${isInstalling ? "animate-spin" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
              />
            </svg>
            {isInstalling ? "Installing..." : "npm install @team404"}
          </button>

          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "#contact")}
            className="px-6 py-3 border border-blue-500 text-blue-400 hover:bg-blue-900/30 font-mono rounded-md transition-all inline-flex items-center cursor-pointer w-fit"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            git commit -m "Contact"
          </a>
        </div>

        <AnimatePresence>
          {isInstalling && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="fixed bottom-4 right-4 bg-gray-800 border border-gray-700 p-4 rounded-lg shadow-xl max-w-md"
            >
              <div className="font-mono text-sm">
                <div className="text-green-400 mb-2">
                  $ npm install @team404
                </div>
                <div className="text-gray-300">{developerDeps[currentDep]}</div>
                <div className="mt-2 h-1 bg-gray-700 rounded">
                  <div
                    className="h-full bg-green-400 rounded transition-all duration-300"
                    style={{
                      width: `${
                        ((currentDep + 1) / developerDeps.length) * 100
                      }%`,
                    }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

interface InfoCardProps {
  title: string;
  description: string;
  href: string;
  command: string;
  color: "blue" | "green" | "purple";
  icon: React.ReactNode;
  onScrollClick: (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => void;
}

function InfoCard({
  title,
  description,
  href,
  command,
  color,
  icon,
  onScrollClick,
}: InfoCardProps) {
  const colorClasses = {
    blue: {
      text: "text-blue-400",
      hover: "hover:border-blue-500",
      shadow: "hover:shadow-blue-900/20",
    },
    green: {
      text: "text-green-400",
      hover: "hover:border-green-500",
      shadow: "hover:shadow-green-900/20",
    },
    purple: {
      text: "text-purple-400",
      hover: "hover:border-purple-500",
      shadow: "hover:shadow-purple-900/20",
    },
  };

  return (
    <div
      className={`bg-gray-800/80 backdrop-blur-sm p-6 rounded-lg border border-gray-700 ${colorClasses[color].hover} transition-all transform hover:scale-105 shadow-lg ${colorClasses[color].shadow}`}
    >
      <h3
        className={`text-2xl font-bold mb-4 ${colorClasses[color].text} flex items-center font-mono`}
      >
        {icon}
        <span className="text-gray-400">&lt;</span>
        {title}
        <span className="text-gray-400">/&gt;</span>
      </h3>
      <p className="text-gray-300 mb-4 font-mono">{description}</p>
      <a
        href={href}
        onClick={(e) => onScrollClick(e, href)}
        className={`${colorClasses[color].text} hover:underline font-mono inline-flex items-center cursor-pointer`}
      >
        <span className="text-green-400">$</span> {command}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4 ml-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </a>
    </div>
  );
}
