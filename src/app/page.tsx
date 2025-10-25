import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import MissionSection from '@/components/MissionSection';
import ProjectsSection from '@/components/ProjectSection';
import HackathonSection from '@/components/HackathonSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-gray-200">
      <Navigation/>
      <HeroSection />
      <AboutSection />
      <MissionSection />
      <ProjectsSection />
      <HackathonSection />
      <ContactSection />
      <Footer />
    </div>
  );
}