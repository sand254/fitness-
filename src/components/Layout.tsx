import { motion } from 'motion/react';
import { 
  Dumbbell, 
  Waves, 
  Users, 
  Calendar, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Twitter,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  MessageCircle,
  Star,
  ChevronRight,
  Quote
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

// --- Shared Components ---

export const Button = ({ 
  children, 
  className, 
  variant = 'primary', 
  size = 'md',
  ...props 
}: any) => {
  const variants = {
    primary: 'bg-burn-red text-white hover:bg-burn-red/90 shadow-lg shadow-burn-red/20',
    secondary: 'bg-white text-black hover:bg-white/90 shadow-lg shadow-white/20',
    outline: 'border-2 border-burn-red text-burn-red hover:bg-burn-red hover:text-white',
    ghost: 'text-burn-red hover:bg-burn-red/10',
    dark: 'bg-burn-gray text-white hover:bg-burn-gray/90'
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-xl font-display tracking-widest'
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        'inline-flex items-center justify-center rounded-none font-bold transition-all duration-300 uppercase',
        variants[variant as keyof typeof variants],
        sizes[size as keyof typeof sizes],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export const SectionHeading = ({ title, subtitle, centered = false, light = false }: any) => (
  <div className={cn('mb-12', centered && 'text-center')}>
    <motion.span 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="text-burn-red font-display tracking-widest text-lg"
    >
      // {subtitle}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className={cn(
        'text-4xl md:text-7xl mt-2 leading-none',
        light ? 'text-white' : 'text-white'
      )}
    >
      {title}
    </motion.h2>
  </div>
);

// --- Layout Components ---

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Programs', path: '/programs' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-6 px-6 md:px-12',
      isScrolled ? 'bg-burn-black/95 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent'
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-burn-red p-2 rounded-none group-hover:scale-110 transition-transform">
            <Dumbbell className="text-white w-6 h-6" />
          </div>
          <span className={cn(
            'text-2xl font-display tracking-tighter uppercase',
            'text-white'
          )}>
            Fitness <span className="text-burn-red">Pro</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                'font-display tracking-widest text-sm transition-colors hover:text-burn-red',
                location.pathname === link.path ? 'text-burn-red' : 'text-white'
              )}
            >
              {link.name}
            </Link>
          ))}
          <a href="https://wa.me/254115413496" target="_blank" rel="noopener noreferrer">
            <Button size="sm" variant="primary">Join Now</Button>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={cn('md:hidden', isScrolled ? 'text-coastal-black' : 'text-white')}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-white shadow-xl p-6 flex flex-col gap-4 md:hidden"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                'text-lg font-medium py-2 border-b border-gray-100',
                location.pathname === link.path ? 'text-vibrant-green' : 'text-coastal-black'
              )}
            >
              {link.name}
            </Link>
          ))}
          <a href="https://wa.me/254115413496" target="_blank" rel="noopener noreferrer" className="w-full mt-4">
            <Button className="w-full" variant="secondary">Join Now</Button>
          </a>
        </motion.div>
      )}
    </nav>
  );
};

export const Footer = () => (
  <footer className="bg-burn-black text-white pt-20 pb-10 px-6 border-t border-white/5">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
      <div className="col-span-1 md:col-span-1">
        <Link to="/" className="flex items-center gap-2 mb-6">
          <Dumbbell className="text-burn-red w-6 h-6" />
          <span className="text-2xl font-display uppercase">
            Fitness <span className="text-burn-red">Pro</span>
          </span>
        </Link>
        <p className="text-gray-500 mb-6 leading-relaxed font-medium">
          Mombasa's premier high-intensity fitness destination. We push limits, break barriers, and build elite physiques.
        </p>
      </div>

      <div>
        <h4 className="text-xl font-display mb-6 tracking-widest">Explore</h4>
        <ul className="space-y-4 text-gray-500 font-medium">
          <li><Link to="/about" className="hover:text-burn-red transition-colors">About Us</Link></li>
          <li><Link to="/services" className="hover:text-burn-red transition-colors">Training</Link></li>
          <li><Link to="/programs" className="hover:text-burn-red transition-colors">Programs</Link></li>
          <li><Link to="/contact" className="hover:text-burn-red transition-colors">Contact</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="text-xl font-display mb-6 tracking-widest">Location</h4>
        <ul className="space-y-4 text-gray-500 font-medium">
          <li className="flex items-start gap-3">
            <MapPin className="text-burn-red shrink-0" size={20} />
            <span>Nyali Centre, Mombasa, Kenya</span>
          </li>
          <li className="flex items-center gap-3">
            <Phone className="text-burn-red shrink-0" size={20} />
            <span>0115413496</span>
          </li>
          <li className="flex items-center gap-3">
            <Mail className="text-burn-red shrink-0" size={20} />
            <span>maggiesasha01@gmail.com</span>
          </li>
        </ul>
      </div>

      <div>
        <h4 className="text-xl font-display mb-6 tracking-widest">Newsletter</h4>
        <p className="text-gray-500 mb-4 font-medium">Join the elite. Get training insights.</p>
        <form className="flex flex-col gap-3">
          <input 
            type="email" 
            placeholder="Your Email" 
            className="bg-white/5 border border-white/10 rounded-none px-4 py-3 focus:outline-none focus:border-burn-red transition-colors"
          />
          <Button variant="primary" size="sm" className="w-full">Subscribe</Button>
        </form>
      </div>
    </div>
    <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 text-center text-gray-600 text-sm font-medium">
      <p>&copy; {new Date().getFullYear()} Fitness Pro. All rights reserved.</p>
    </div>
  </footer>
);

export const WhatsAppButton = () => (
  <motion.a
    href="https://wa.me/254115413496"
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    className="fixed bottom-8 right-8 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center group"
  >
    <MessageCircle size={28} />
    <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 whitespace-nowrap font-bold">
      Book via WhatsApp
    </span>
  </motion.a>
);
