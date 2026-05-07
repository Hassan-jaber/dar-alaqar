import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Building2, Menu, X, Heart, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useFavorites } from '../../context/FavoritesContext';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { favorites } = useFavorites();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { label: 'الرئيسية', path: '/' },
    { label: 'العقارات', path: '/properties' },
    { label: 'الوكلاء', path: '/agents' },
    { label: 'عن الشركة', path: '/about' },
    { label: 'تواصل معنا', path: '/contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-premium-lg border-b border-border'
          : 'bg-white border-b border-border shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2">

          {/* ── Logo ── */}
          <Link to="/" className="flex-shrink-0">
            <motion.div whileHover={{ scale: 1.04 }} className="flex items-center gap-2 cursor-pointer">
              <div className="w-9 h-9 sm:w-11 sm:h-11 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
                <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground" />
              </div>
              <div className="min-w-0">
                <div className="text-primary text-sm sm:text-base font-semibold leading-tight">دار العقار</div>
                <div className="text-[10px] sm:text-xs text-muted-foreground hidden sm:block">منصتك العقارية الموثوقة</div>
              </div>
            </motion.div>
          </Link>

          {/* ── Desktop nav ── */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navItems.map(item => (
              <Link key={item.path} to={item.path}>
                <motion.div
                  whileHover={{ y: -2 }}
                  className={`relative group text-sm xl:text-base transition-colors ${
                    location.pathname === item.path ? 'text-primary' : 'text-foreground hover:text-primary'
                  }`}
                >
                  {item.label}
                  <span className={`absolute -bottom-0.5 left-0 h-0.5 bg-primary rounded-full transition-all duration-300 ${
                    location.pathname === item.path ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
                </motion.div>
              </Link>
            ))}
          </nav>

          {/* ── Actions ── */}
          <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
            {/* Favorites */}
            <Link to="/favorites">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative p-2 hover:bg-primary/5 rounded-xl transition-colors"
                aria-label="المفضلة"
              >
                <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                {favorites.length > 0 && (
                  <span className="absolute -top-0.5 -left-0.5 w-4 h-4 sm:w-5 sm:h-5 bg-accent text-white text-[10px] sm:text-xs rounded-full flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </motion.button>
            </Link>

            {/* Login – hidden on tiny mobile */}
            <Link to="/login" className="hidden sm:block">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 text-sm text-primary hover:bg-primary/5 rounded-xl transition-colors border border-primary/20"
              >
                <User className="w-4 h-4" />
                <span className="hidden md:inline">تسجيل الدخول</span>
              </motion.button>
            </Link>

            {/* Add property */}
            <Link to="/add-property">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-3 sm:px-5 py-2 sm:py-2.5 text-sm bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground rounded-xl transition-all shadow-md whitespace-nowrap"
              >
                <span className="hidden sm:inline">إضافة عقار</span>
                <span className="sm:hidden">+ عقار</span>
              </motion.button>
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
              aria-label="القائمة"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-border bg-white overflow-hidden"
          >
            <nav className="px-4 py-3 space-y-1">
              {navItems.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center px-4 py-3 rounded-lg transition-colors text-sm ${
                    location.pathname === item.path
                      ? 'text-primary bg-primary/5 font-medium'
                      : 'text-foreground hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-4 py-3 rounded-lg text-sm text-foreground hover:text-primary hover:bg-primary/5 transition-colors sm:hidden"
              >
                <User className="w-4 h-4" />
                تسجيل الدخول
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
