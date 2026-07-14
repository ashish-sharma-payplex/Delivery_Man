'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function CallToAction() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-swiggy-orange to-swiggy-orange/80 opacity-90 z-0"></div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-bl-full z-0"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-10 rounded-tr-full z-0"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Need to order Food, Groceries, or send Parcels?
            </h2>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="text-white/90 text-lg mb-8">
              Join thousands who trust Shopdealplex for fast food deliveries, fresh groceries, and secure parcel drop-offs—all in one app. Wherever it’s going, we’ll get it there.
            </p>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="https://shopdealplex.in/"
              className="bg-white text-swiggy-orange px-8 py-3 rounded-lg shadow-lg hover:shadow-xl hover:bg-gray-100 transition-all font-medium flex items-center justify-center"
            >
              Get Started Now

              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>

           
          </motion.div>

        </div>
      </div>
    </section>
  );
}
