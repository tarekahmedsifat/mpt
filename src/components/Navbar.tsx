import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, Mail, User, Globe, Menu, X, ChevronRight, ChevronDown 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about', submenu: [
      { name: 'What, Why, How', href: '/about' },
      { name: 'Mission, Vision, Nature', href: '/vision' },
      { name: 'Management & Address', href: '/family' },
      { name: 'Massage from founder', href: '/foundertext' },
      { name: 'Constitution of Moral Parenting', href: '/constitutions' },
    ]
  },
  { name: 'Our Activities', href: '/procedure', submenu: [
      { name: 'Our Working Procedure', href: '/procedure' },
      { name: 'Benefit for Students', href: '/mcbenefits' },
      { name: 'Benefit for Moral Parents', href: '/mpbenefits' },
      { name: 'Target Students', href: '/targeted-students' }
    ]
  },
  { name: 'Scholarship', href: '/scholarshipAmount', submenu: [
      { name: 'Amount of Scholarship', href: '/scholarshipAmount' },
      { name: 'Scholarship Management Procedure', href: '/scholarship-management' },
      { name: 'How to become a Moral Parent?', href: '/how-to-be-mp' }
    ]
  },
  { name: 'Gallery', href: '/mpdays', submenu: [
      { name: 'Moral Parent\'s Day', href: '/mpdays' },
      { name: 'Enjoying Moments', href: '/mpdays' },
      // { name: 'Our Reach', href: '/impact' }
    ]
  },
  { name: 'Forms', href: '/articles', submenu: [
      { name: 'Application Form', href: '/apply' },
      { name: 'Form after Primary Selection', href: '#' },
      { name: 'Other Form', href: '#' },
      { name: 'Letter Form', href: '/letterFormat' },
    ]
  },
  { name: 'Projects', href: '/articles', submenu: [
      { name: 'Adamya Sikha', href: '/adommosikha' },
      { name: 'Ushota', href: '#' },
      { name: 'Sabolombi', href: '/test' },
      { name: 'Letter Form', href: '#' },
    ]
  },
  // { name: 'Contact', href: '#contact' }
];

const MobileNavItem = ({ item, onClose }) => {
  const [isOpen, setIsOpen] = useState(false);

  if (!item.submenu) return (
    <Link to={item.href} className="text-xl font-bold py-3 border-b border-gray-50 flex items-center justify-between" onClick={onClose}>
      {item.name} <ChevronRight className="w-5 h-5 opacity-30" />
    </Link>
  );

  return (
    <div className="border-b border-gray-50">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full text-xl font-bold py-3 flex items-center justify-between">
        {item.name} 
        <ChevronDown className={`w-5 h-5 opacity-30 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden bg-gray-50 rounded-2xl mb-2">
            <div className="p-2 flex flex-col gap-1">
              {item.submenu.map(sub => (
                <Link key={sub.name} to={sub.href} onClick={onClose} className="px-4 py-3 text-gray-600 font-medium hover:text-primary transition-colors">
                  {sub.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`sticky top-0 z-50 bg-white border-b border-gray-100 transition-all duration-300 ${scrolled ? 'py-2 shadow-md' : 'py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-secondary rounded-full flex items-center justify-center">
                <Globe className="text-white w-5 h-5 md:w-6 md:h-6" />
              </div>
              <span className="text-xl md:text-2xl font-bold tracking-tighter text-gray-900">M.Parenting</span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center lg:gap-6 xl:gap-8">
              {navItems.map(item => (
                <div key={item.name} className="relative group">
                  <Link to={item.href} className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1 py-4">
                    {item.name} {item.submenu && <ChevronDown className="w-4 h-4 opacity-50 group-hover:rotate-180 transition-transform" />}
                  </Link>
                  {item.submenu && (
                    <div className="absolute top-full left-0 pt-2 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
                      <div className="bg-white shadow-xl rounded-2xl border border-gray-100 p-2 min-w-[200px]">
                        {item.submenu.map(sub => (
                          <Link key={sub.name} to={sub.href} className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-primary rounded-xl transition-colors">
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2 md:gap-4">
              <div className="hidden xl:flex items-center gap-2">
                <button onClick={() => setIsSearchOpen(true)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Search className="w-5 h-5" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><Mail className="w-5 h-5" /></button>
              </div>
              <div className="relative hidden sm:block">
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><User className="w-5 h-5" /></button>
                <span className="absolute top-1 right-1 w-4 h-4 bg-primary text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">2</span>
              </div>
              <button className="hidden md:block bg-accent hover:bg-yellow-500 text-gray-900 px-4 lg:px-6 py-2 rounded-lg font-bold transition-all shadow-sm whitespace-nowrap">
                Donate
              </button>
              <button className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Search Overlay */}
          <AnimatePresence>
            {isSearchOpen && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute inset-0 bg-white z-50 flex items-center px-4">
                <div className="flex-1 flex items-center gap-4 max-w-4xl mx-auto w-full">
                  <Search className="w-5 h-5 text-gray-400" />
                  <input type="text" placeholder="Search for causes, stories, or events..." className="flex-1 bg-transparent border-none outline-none text-lg py-2" autoFocus />
                  <button onClick={() => setIsSearchOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <X className="w-6 h-6 text-gray-500" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: '100%' }} className="fixed inset-0 z-40 bg-white pt-20 px-4 lg:hidden overflow-y-auto">
            <nav className="flex flex-col gap-2">
              {navItems.map(item => <MobileNavItem item={item} onClose={() => setIsMenuOpen(false)} />)}
              <div className="grid grid-cols-2 gap-4 mt-8">
                <button onClick={() => { setIsMenuOpen(false); setIsSearchOpen(true); }} className="flex items-center justify-center gap-2 p-4 bg-gray-50 rounded-xl font-medium">
                  <Search className="w-5 h-5" /> Search
                </button>
                <button className="flex items-center justify-center gap-2 p-4 bg-gray-50 rounded-xl font-medium">
                  <User className="w-5 h-5" /> Account
                </button>
              </div>
              <button onClick={() => setIsMenuOpen(false)} className="bg-accent text-gray-900 w-full py-4 rounded-xl font-bold mt-4 shadow-lg active:scale-[0.98] transition-transform">
                Donate Now
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};