'use client';

import { motion } from 'framer-motion';
import FTI from "./assets/fti.png";
import Playstore from "./assets/gplay.png";
import Appstore from "./assets/appstore.png";

export function DownloadApp() {
  return (
    <section className="py-20 bg-swiggy-lightgray dark:bg-swiggy-dark/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-swiggy-dark dark:text-white mb-4">
              Manage Deliveries On-the-Go with the <span className="text-swiggy-orange"><br />Shopdealplex App</span>
            </h2>

            <p className="text-swiggy-dark/70 dark:text-white/70 mb-8 max-w-lg">
  From flexible hours to weekly payouts, Shopdealplex lets you earn on your terms. Join thousands of delivery partners making reliable income while serving their local community.
</p>


            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://play.google.com/store/games?device=windows" target='_blank'
                className="inline-flex items-center bg-swiggy-dark dark:bg-white text-white dark:text-swiggy-dark rounded-xl shadow hover:shadow-md transition-shadow"
              >
                <img src={Appstore.src} alt="Download on the App Store" className="h-12 w-full object-fit-content" />
              </a>

              <a
                href="https://play.google.com/store/games?device=windows" target='_blank'
                className="inline-flex items-center bg-swiggy-dark dark:bg-white text-white dark:text-swiggy-dark rounded-xl shadow hover:shadow-md transition-shadow"
              >
                <img src={Playstore.src} alt="Get it on Google Play" className="h-12 w-full object-fit-content" />
              </a>
            </div>
              
            <div className="mt-8 flex items-center">
              <div className="flex -space-x-2 mr-4">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-swiggy-gray z-30">
                  <div className="text-swiggy-orange text-xs">4.8</div>
                </div>
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-swiggy-gray z-20">
                  <svg className="w-4 h-4 text-swiggy-orange" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" />
                  </svg>
                </div>
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-swiggy-gray z-10">
                  <svg className="w-4 h-4 text-swiggy-orange" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" />
                  </svg>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-swiggy-dark dark:text-white">
                  <span className="text-swiggy-orange">4.8/5</span> from over 10,000 reviews
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative mx-auto w-full max-w-xs">
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-swiggy-orange opacity-20 rounded-full z-0"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-swiggy-orange opacity-20 rounded-full z-0"></div>

              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white dark:border-swiggy-dark">
                <img
                  src={FTI.src}
                  alt="Swiggy Ride Mobile App"
                  className="w-full"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
