"use client";
import { useHackathons } from '../hooks/use-hackathons';

export default function HackathonSection() {
  const { hackathons } = useHackathons();
  
  return (
    <section id="hackathons" className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-2">Hackathon Journey</h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-12">Competitive coding challenges we've tackled</p>
        
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col space-y-12">
            {hackathons.map((hackathon, index) => (
              <HackathonEntry 
                key={index}
                title={hackathon.title}
                date={hackathon.date}
                description={hackathon.description}
                technologies={hackathon.technologies || []}
                repoLink={hackathon.repoLink}
                imagePath={hackathon.imagePath}
                status={hackathon.status}
                achievement={hackathon.achievement}
              />
            ))}
            
            <div className="flex">
              <div className="flex flex-col items-center mr-4">
                <div className="w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded-full border-4 border-gray-50 dark:border-gray-900"></div>
                <div className="w-1 h-16 bg-gradient-to-b from-gray-300 to-transparent dark:from-gray-600"></div>
              </div>
              <div className="bg-white/50 dark:bg-gray-800/50 p-6 rounded-lg border border-gray-200 dark:border-gray-700 flex-grow backdrop-blur-sm">
                <p className="text-gray-600 dark:text-gray-300 italic">More hackathon adventures coming soon...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
  
interface HackathonEntryProps {
  title: string;
  date: string;
  description: string;
  technologies?: string[];
  repoLink?: string;
  imagePath?: string;
  status?: 'upcoming' | 'ongoing' | 'completed';
  achievement?: string;
}
  
function HackathonEntry({ 
  title, 
  date, 
  description, 
  technologies = [], 
  repoLink, 
  imagePath,
  status,
  achievement
}: HackathonEntryProps) {
  // Status colors
  const statusColors = {
    upcoming: "bg-purple-500",
    ongoing: "bg-yellow-500",
    completed: "bg-green-500"
  };
  
  const statusColor = status ? statusColors[status] : "bg-blue-600";
  
  return (
    <div className="flex">
      <div className="flex flex-col items-center mr-4">
        <div className={`w-5 h-5 ${statusColor} rounded-full shadow-lg border-4 border-gray-50 dark:border-gray-900 z-10`}></div>
        <div className={`w-1 h-full ${status === 'upcoming' ? 'bg-gradient-to-b from-purple-500 to-blue-600' : 'bg-blue-600'}`}></div>
      </div>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg flex-grow transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col md:flex-row gap-6">
          {imagePath && (
            <div className="md:w-2/5 h-48 md:h-auto rounded-lg overflow-hidden">
              <img src={imagePath} alt={title} className="w-full h-full object-cover rounded-lg" />
            </div>
          )}
          <div className={`${imagePath ? 'md:w-3/5' : 'w-full'}`}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-xl mb-1">{title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {date}
                </p>
              </div>
              {repoLink && (
                <a 
                  href={repoLink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-blue-500 hover:text-blue-700 bg-blue-50 dark:bg-blue-900/30 p-2 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </a>
              )}
            </div>
            
            {achievement && (
              <div className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-xs font-semibold px-3 py-1 rounded-full mb-3 shadow-sm">
                🏆 {achievement}
              </div>
            )}
            
            <p className="text-gray-700 dark:text-gray-300 mb-3 leading-relaxed">
              {description}
            </p>
            
            {technologies.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {technologies.map((tech, index) => (
                  <span 
                    key={index} 
                    className="px-2 py-1 text-xs rounded-md bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 border border-blue-200 dark:border-blue-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}