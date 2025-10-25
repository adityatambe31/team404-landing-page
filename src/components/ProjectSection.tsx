"use client";
import React from "react";
import { useProjects } from "../hooks/use-projects";

export default function ProjectsSection() {
  const { projects } = useProjects();

  return (
    <section
      id="projects"
      className="py-16 bg-gradient-to-b from-gray-100 to-white dark:from-gray-900 dark:to-gray-800"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-2">Our Projects</h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-12">
          Solutions we've built with code
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <a href={project.href}>
              <ProjectCard
                key={index}
                title={project.title}
                description={project.description}
                imagePath={project.imagePath}
                technologies={project.technologies}
                projectLink={project.projectLink}
                featured={project.featured}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

interface ProjectCardProps {
  title: string;
  description: string;
  imagePath?: string;
  technologies: string[];
  projectLink?: string;
  featured?: boolean;
}

function ProjectCard({
  title,
  description,
  imagePath,
  technologies,
  projectLink,
  featured = false,
}: ProjectCardProps) {
  return (
    <div
      className={`relative bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 flex flex-col h-full ${
        featured ? "ring-1 ring-blue-500 dark:ring-blue-400" : ""
      }`}
    >
      {featured && (
        <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs font-bold px-2 py-0.5 rounded-bl-lg z-10">
          Featured
        </div>
      )}
      {imagePath && (
        <div className="relative h-56 overflow-hidden">
          <img
            src={imagePath}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-4">
            <h3 className="font-bold text-xl text-white drop-shadow-md">
              {title}
            </h3>
          </div>
        </div>
      )}
      <div className="p-5 flex-grow flex flex-col">
        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed flex-grow">
          {description}
        </p>

        <div className="mt-3 flex justify-between items-center">
          <div className="flex flex-wrap gap-2">
            {technologies.slice(0, 3).map((tech, index) => (
              <span
                key={index}
                className="px-2 py-0.5 bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200 text-xs font-medium rounded-md border border-gray-200 dark:border-gray-600"
              >
                {tech}
              </span>
            ))}
            {technologies.length > 3 && (
              <span className="px-2 py-0.5 bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200 text-xs font-medium rounded-md border border-gray-200 dark:border-gray-600">
                +{technologies.length - 3}
              </span>
            )}
          </div>

          {projectLink && (
            <a
              href={projectLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors font-medium"
            >
              View Project
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
