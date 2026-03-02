import React from 'react';
import { useScrollReveal, useCounterAnimation } from '../hooks/useAnimations';
import HeroSection from '../components/landing/HeroSection';
import AboutSection from '../components/landing/AboutSection';
import ServicesSection from '../components/landing/ServicesSection';
import TeamSection from '../components/landing/TeamSection';
import ResumeSection from '../components/landing/ResumeSection';
import VisionSection from '../components/landing/VisionSection';
import GallerySection from '../components/landing/GallerySection';
import ReviewsSection from '../components/landing/ReviewsSection';
import FAQSection from '../components/landing/FAQSection';
import ContactSection from '../components/landing/ContactSection';
import FooterSection from '../components/landing/FooterSection';

const Home = () => {
  const containerRef = useScrollReveal();
  useCounterAnimation();

  return (
    <div
      ref={containerRef}
      className="min-h-screen antialiased selection:bg-cyan-500 selection:text-white relative bg-pattern-dark"
      style={{ backgroundColor: '#060b19', color: '#f8fafc', fontFamily: "'Tiro Bangla', 'Poppins', 'Inter', system-ui, sans-serif" }}
    >
      {/* Ambient Glowing Background Effects */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[150px] animate-blob mix-blend-screen"></div>
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-violet-500/20 rounded-full blur-[150px] animate-blob mix-blend-screen" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[700px] h-[700px] bg-pink-500/10 rounded-full blur-[150px] animate-blob mix-blend-screen" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="tel:+8801912758456"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-40 right-6 z-50 w-14 h-14 bg-gradient-to-tr from-red-500 to-red-400 text-white rounded-full flex items-center justify-center text-3xl shadow-[0_0_25px_rgba(34,197,94,0.6)] animate-bounce-wa hover:scale-110 transition-transform cursor-pointer"
      >
        <i class="fa-solid fa-phone"></i>
      </a>
      <a
        href="https://wa.me/+8801912758456"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-tr from-green-500 to-green-400 text-white rounded-full flex items-center justify-center text-3xl shadow-[0_0_25px_rgba(34,197,94,0.6)] animate-bounce-wa hover:scale-110 transition-transform cursor-pointer"
      >
        <i className="fab fa-whatsapp"></i>
      </a>
      <a
        href="https://m.me/katbowladigitalpostoffice"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-23 right-6 z-50 w-14 h-14 bg-gradient-to-tr from-blue-500 to-blue-400 text-white rounded-full flex items-center justify-center text-3xl shadow-[0_0_25px_rgba(34,197,94,0.6)] animate-bounce-wa hover:scale-110 transition-transform cursor-pointer"
      >
        <i class="fa-brands fa-facebook-messenger"></i>

      </a>

      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <TeamSection />
      <ResumeSection />
      <VisionSection />
      <GallerySection />
      <ReviewsSection />
      <FAQSection />
      <ContactSection />
      <FooterSection />
    </div>
  );
};

export default Home;