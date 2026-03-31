import React, { useState, useEffect } from 'react';
import { useConfig } from '../context/ConfigContext';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Phone, Instagram, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { motion, AnimatePresence } from 'motion/react';

const Home: React.FC = () => {
  const { config } = useConfig();
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    if (!config?.shop.banners.length) return;
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % config.shop.banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [config?.shop.banners.length]);

  if (!config) return null;

  const offerProducts = config.products.filter(p => p.onOffer);

  return (
    <div className="space-y-20 pb-20">
      {/* Banner Slider */}
      <section className="relative h-[70vh] w-full overflow-hidden bg-gray-100">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentBanner}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <img
              src={config.shop.banners[currentBanner]?.image}
              alt={config.shop.banners[currentBanner]?.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-center px-4">
              <motion.h2
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-4"
              >
                {config.shop.banners[currentBanner]?.title}
              </motion.h2>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-lg md:text-xl text-white/90 mb-8"
              >
                {config.shop.banners[currentBanner]?.subtitle}
              </motion.p>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Link
                  to="/products"
                  className="bg-white text-black px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform"
                >
                  Shop Now
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {config.shop.banners.length > 1 && (
          <>
            <button
              onClick={() => setCurrentBanner((prev) => (prev - 1 + config.shop.banners.length) % config.shop.banners.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => setCurrentBanner((prev) => (prev + 1) % config.shop.banners.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          </>
        )}
      </section>

      {/* On-Going Offers */}
      {offerProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">On-Going Offers</h2>
              <p className="text-gray-500 mt-2">Grab them before they are gone!</p>
            </div>
            <Link to="/products" className="text-sm font-bold underline underline-offset-4 hover:opacity-70 transition-opacity">
              View All Offers
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {offerProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Shop Info & Chat Section */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-bold tracking-tight mb-4">Visit Our Shop</h2>
                <p className="text-gray-600 text-lg">{config.shop.description}</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <MapPin className="text-black mt-1" size={20} />
                  <div>
                    <p className="font-bold">Address</p>
                    <p className="text-gray-500">{config.shop.address}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Phone className="text-black mt-1" size={20} />
                  <div>
                    <p className="font-bold">Phone</p>
                    <p className="text-gray-500">{config.shop.phone}</p>
                  </div>
                </div>
                {config.shop.instagramUrl && (
                  <div className="flex items-start space-x-4">
                    <Instagram className="text-black mt-1" size={20} />
                    <div>
                      <p className="font-bold">Instagram</p>
                      <a 
                        href={config.shop.instagramUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-gray-500 hover:text-black transition-colors"
                      >
                        Visit our Instagram
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4">
                <a
                  href={`https://wa.me/${config.shop.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-3 bg-green-500 text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform shadow-lg"
                >
                  <MessageCircle size={24} />
                  <span>Chat with us</span>
                </a>
              </div>
            </div>

            {config.shop.locationUrl && (
              <div className="h-[400px] rounded-3xl overflow-hidden shadow-2xl border border-black/5">
                <iframe
                  src={config.shop.locationUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
