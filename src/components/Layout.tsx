import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Instagram, Facebook, Twitter } from 'lucide-react';
import { useConfig } from '../context/ConfigContext';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';
import { buildCartOrderMessage } from '../utils/whatsapp';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { config } = useConfig();
  const { cart, clearCart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  if (!config) return null;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
  ];

  return (
    <div
      className="min-h-screen flex flex-col font-sans"
      style={{
        backgroundColor: config.shop.theme.backgroundColor,
        color: config.shop.theme.textColor,
        '--accent-color': config.shop.theme.accentColor
      } as React.CSSProperties}
    >
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-xl font-bold tracking-tighter">{config.shop.name}</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:opacity-70 ${location.pathname === link.path ? 'underline underline-offset-4' : ''
                    }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              <Link to="/products" className="relative p-2 hover:opacity-70 transition-opacity">
                <ShoppingBag size={20} />
                {cart.length > 0 && (
                  <span className="absolute top-0 right-0 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </Link>
              <button
                className="md:hidden p-2 hover:opacity-70 transition-opacity"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-black/5 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="block px-3 py-4 text-base font-medium hover:bg-black/5 rounded-lg"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-lg font-bold mb-4">{config.shop.name}</h3>
              <p className="text-white/60 text-sm max-w-xs">
                {config.shop.description}
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-white/60">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="hover:text-white transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs text-white/40">
                © {new Date().getFullYear()} FIA Agency. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button (Order) */}
      {cart.length > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-8 right-8 z-50"
        >
          <button
            onClick={() => {
              const totalAmount = cart.reduce((acc, p) => acc + p.price, 0);
              const encodedMessage = buildCartOrderMessage(cart, totalAmount, config.shop.whatsappCartMessage);
              window.open(`https://wa.me/${config.shop.whatsappNumber}?text=${encodedMessage}`, '_blank');
              clearCart();
            }}
            className="bg-green-500 text-white px-6 py-4 rounded-full shadow-2xl flex items-center space-x-3 hover:scale-105 transition-transform active:scale-95"
          >
            <span className="font-bold">Order via WhatsApp ({cart.length})</span>
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default Layout;
