import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const PublicNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Resume', href: '#resume' },
    { name: 'Services', href: '#services' },
    { name: 'Team', href: '#team' },
    { name: 'Gallery', href: '#portfolio' },
    { name: 'Reviews', href: '#reviews' },
  ];

  return (
    <nav
      className="fixed w-full top-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(6, 11, 25, 0.95)' : 'rgba(6, 11, 25, 0.8)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        boxShadow: scrolled ? '0 10px 30px rgba(0, 0, 0, 0.5)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold tracking-wider text-white flex items-center gap-2 group">
          <i className="fas fa-layer-group text-brand-400 group-hover:rotate-180 transition-transform duration-500"></i>
          KDPO<span className="text-brand-400">.</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden xl:flex space-x-6 text-sm font-medium tracking-wide items-center">
          {navigation.map((item) => (
            <a key={item.name} href={item.href}
              className="text-gray-300 hover:text-brand-400 hover:scale-105 transition-all">
              {item.name}
            </a>
          ))}
          <a href="/typing_test.html" target="_blank" rel="noopener noreferrer"
            className="btn-cta-dark px-5 py-2 rounded-full text-white ml-4 inline-block">
            Typing Test
          </a>
          <Link to="/pdf-download"
            className="btn-cta-dark px-5 py-2 rounded-full text-white ml-4 inline-block flex items-center gap-2">
            <i className="fas fa-file-pdf text-red-400"></i>
            Download PDF
          </Link>
          <a href="#contact" className="btn-cta-dark px-5 py-2 rounded-full text-white ml-4 inline-block">
            Contact
          </a>
          <Link to="/login" className="px-5 py-2 rounded-full text-white border border-gray-600 hover:border-brand-400 hover:bg-brand-500/10 transition-all ml-2 inline-block text-sm font-semibold">
            Login
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="xl:hidden flex items-center gap-3">
          <Link to="/login" className="px-4 py-2 rounded-full text-white text-sm font-semibold" style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)' }}>
            Login
          </Link>
          <button onClick={() => setIsOpen(!isOpen)} className="text-2xl text-white focus:outline-none hover:text-brand-400 transition-colors">
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`xl:hidden overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="mx-4 mb-4 glass-card-dark rounded-xl p-4 flex flex-col space-y-4 text-center border border-gray-700">
          {navigation.map((item) => (
            <a key={item.name} href={item.href}
              className="text-gray-300 hover:text-brand-400 py-2 border-b border-gray-800 transition-colors"
              onClick={() => setIsOpen(false)}>
              {item.name}
            </a>
          ))}
          <a href="/typing_test.html" target="_blank" rel="noopener noreferrer"
            className="text-gray-300 hover:text-brand-400 py-2 border-b border-gray-800 transition-colors"
            onClick={() => setIsOpen(false)}>
            Typing Test
          </a>
          <Link to="/pdf-download"
            className="text-red-400 hover:text-red-300 py-2 border-b border-gray-800 transition-colors flex items-center justify-center gap-2"
            onClick={() => setIsOpen(false)}>
            <i className="fas fa-file-pdf"></i>
            Download PDF
          </Link>
          <a href="#contact" className="text-brand-400 font-bold py-2" onClick={() => setIsOpen(false)}>
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default PublicNavbar;