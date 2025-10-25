"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useNavigation } from '../hooks/use-navigation';

export default function Navigation() {
  const { 
    isScrolled, 
    isMobileMenuOpen, 
    scrollToSection, 
    toggleMobileMenu 
  } = useNavigation();

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-gray-900/90 backdrop-blur-md border-b border-gray-700' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logos/logo.png"
            alt="Team 404 Logo"
            width={120}
            height={40}
            priority
          />
        </Link>
        
        {/* Navigation links styled like command options */}
        <div className="hidden md:flex space-x-6">
          <a 
            href="#about" 
            className="font-mono text-gray-300 hover:text-blue-400 transition-colors inline-flex items-center"
            onClick={(e) => scrollToSection(e, '#about')}
          >
            <span className="text-gray-500">--</span>about
          </a>
          <a 
            href="#projects" 
            className="font-mono text-gray-300 hover:text-green-400 transition-colors inline-flex items-center"
            onClick={(e) => scrollToSection(e, '#projects')}
          >
            <span className="text-gray-500">--</span>projects
          </a>
          <a 
            href="#hackathons" 
            className="font-mono text-gray-300 hover:text-yellow-400 transition-colors inline-flex items-center"
            onClick={(e) => scrollToSection(e, '#hackathons')}
          >
            <span className="text-gray-500">--</span>hackathons
          </a>
          <a 
            href="#contact" 
            className="font-mono text-gray-300 hover:text-purple-400 transition-colors inline-flex items-center"
            onClick={(e) => scrollToSection(e, '#contact')}
          >
            <span className="text-gray-500">--</span>contact
          </a>
        </div>
        
        {/* Mobile menu button */}
        <button 
          className="md:hidden text-gray-300 hover:text-white"
          onClick={toggleMobileMenu}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
      
      {/* Mobile navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800">
          <div className="container mx-auto px-4 py-3">
            <a 
              href="#about" 
              className="font-mono text-gray-300 hover:text-blue-400 block py-2"
              onClick={(e) => scrollToSection(e, '#about')}
            >
              <span className="text-green-400">$</span> cd ./about-us
            </a>
            <a 
              href="#projects" 
              className="font-mono text-gray-300 hover:text-green-400 block py-2"
              onClick={(e) => scrollToSection(e, '#projects')}
            >
              <span className="text-green-400">$</span> git clone ./projects
            </a>
            <a 
              href="#hackathons" 
              className="font-mono text-gray-300 hover:text-yellow-400 block py-2"
              onClick={(e) => scrollToSection(e, '#hackathons')}
            >
              <span className="text-green-400">$</span> ./run-hackathon
            </a>
            <a 
              href="#contact" 
              className="font-mono text-gray-300 hover:text-purple-400 block py-2"
              onClick={(e) => scrollToSection(e, '#contact')}
            >
              <span className="text-green-400">$</span> ssh contact@team404
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}