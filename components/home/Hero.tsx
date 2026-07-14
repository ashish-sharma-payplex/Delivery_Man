'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Del from "./assets/deliveryman.png"

export function Hero() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Don't render on the server to avoid hydration mismatch with animations
  if (!isMounted) {
    return null;
  }

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-swiggy-lightgray to-white dark:from-swiggy-dark dark:to-card min-h-[80vh] flex items-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-30 dark:opacity-10">
        <div className="absolute right-0 bottom-0 w-1/3 h-1/3 bg-swiggy-orange/10 rounded-tl-full"></div>
        <div className="absolute left-0 top-0 w-1/4 h-1/4 bg-swiggy-orange/10 rounded-br-full"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 flex flex-col lg:flex-row items-center">
        {/* Text Content */}
        <div className="lg:w-1/2 lg:pr-10 mb-10 lg:mb-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-swiggy-dark dark:text-white leading-tight mb-6">
              Deliver More, Earn More <span className="text-swiggy-orange">It’s That Easy!</span>
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="text-lg text-swiggy-dark/80 dark:text-white/80 mb-8 max-w-lg">
  Start delivering in minutes, track your earnings in real-time, and enjoy the freedom and support that come with being a Shopdealplex Delivery Partner.
</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link 
              href="https://shopdealplex.in/deliveryman-registration?active=active" 
              className="swiggy-btn-primary flex items-center justify-center text-center px-8 py-3"
            >
              Register Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-12 flex items-center"
          >
            <div className="flex -space-x-2 mr-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-swiggy-gray dark:bg-muted flex items-center justify-center border-2 border-white dark:border-card">
                  <span className="text-xs font-medium text-swiggy-dark dark:text-white">
                    {String.fromCharCode(64 + i)}
                  </span>
                </div>
              ))}
            </div>
            <div>
              <p className="text-sm font-medium text-swiggy-dark dark:text-white">
                Join <span className="text-swiggy-orange">100+</span> happy riders
              </p>
            </div>
          </motion.div>
        </div>

        {/* Image/App Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="lg:w-1/2 relative"
        >
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-white dark:border-swiggy-dark relative z-10">
              <img 
                src={Del.src} 
                alt="Shopdealplex Ride App" 
                className="w-full"
              />
            </div>
            
            {/* Decorative Phone Frame */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-swiggy-orange rounded-full opacity-20 z-0"></div>
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-swiggy-orange rounded-full opacity-20 z-0"></div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
