
import React, { useState, useEffect } from 'react';
import { Page } from '../types';

interface NavbarProps {
  onNavigate: (page: Page) => void;
  isLoggedIn: boolean;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, isLoggedIn, onLogout }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileNav = (page: Page) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${scrolled ? 'bg-[#D8D5CF]/90 backdrop-blur-sm border-b border-black/5 py-4 shadow-sm' : 'bg-transparent py-6 md:py-8'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex justify-between items-center">
          <div 
            onClick={() => handleMobileNav('HOME')}
            className="serif cursor-pointer select-none group flex items-baseline"
          >
            <span className="logo-m font-bold tracking-tighter">M</span>
            <span className="logo-rest tracking-widest opacity-80 group-hover:opacity-100 transition-opacity">oodie</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-12 items-center uppercase text-[10px] tracking-[0.2em] font-light">
            <button onClick={() => onNavigate('HOME')} className="hover:opacity-50 transition-opacity">Cinema</button>
            <button className="hover:opacity-50 transition-opacity">Genre</button>
            <button className="hover:opacity-50 transition-opacity">Curations</button>
            <div className="w-[1px] h-4 bg-black/10 mx-2"></div>
            {isLoggedIn ? (
              <>
                <button onClick={() => onNavigate('MYPAGE')} className="hover:opacity-50 transition-opacity">My Page</button>
                <button onClick={onLogout} className="border border-black/20 px-6 py-2 hover:bg-black hover:text-[#D8D5CF] transition-all">Sign Out</button>
              </>
            ) : (
              <>
                <button onClick={() => onNavigate('LOGIN')} className="hover:opacity-50 transition-opacity">Log In</button>
                <button onClick={() => onNavigate('LOGIN')} className="border border-black/20 px-6 py-2 hover:bg-black hover:text-[#D8D5CF] transition-all">Sign Up</button>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 flex flex-col gap-1.5"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className={`w-6 h-[1px] bg-black transition-transform ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
            <div className={`w-6 h-[1px] bg-black transition-opacity ${mobileMenuOpen ? 'opacity-0' : ''}`}></div>
            <div className={`w-6 h-[1px] bg-black transition-transform ${mobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}></div>
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar Navigation */}
      <div className={`fixed inset-0 z-[45] bg-[#D8D5CF] transition-transform duration-500 md:hidden ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center justify-center h-full gap-8 uppercase text-[12px] tracking-[0.3em] font-light">
          <button onClick={() => handleMobileNav('HOME')} className="py-2">Cinema</button>
          <button className="py-2 opacity-40">Genre</button>
          <button className="py-2 opacity-40">Curations</button>
          <div className="w-12 h-[1px] bg-black/10 my-4"></div>
          {isLoggedIn ? (
            <>
              <button onClick={() => handleMobileNav('MYPAGE')} className="py-2">My Page</button>
              <button onClick={() => { onLogout(); setMobileMenuOpen(false); }} className="mt-4 border border-black/20 px-10 py-3 hover:bg-black hover:text-[#D8D5CF]">Sign Out</button>
            </>
          ) : (
            <>
              <button onClick={() => handleMobileNav('LOGIN')} className="py-2">Log In</button>
              <button onClick={() => handleMobileNav('LOGIN')} className="mt-4 border border-black/20 px-10 py-3 hover:bg-black hover:text-[#D8D5CF]">Sign Up</button>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;
