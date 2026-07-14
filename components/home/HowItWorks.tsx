'use client';

import { motion } from 'framer-motion';
import { UserPlus, FileText, Truck } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      icon: <UserPlus className="w-12 h-12 text-swiggy-orange" />,
      title: 'Sign Up & Register',
      description: 'Start by filling out your personal and vehicle details in our online registration form.',
      color: 'bg-swiggy-orange',
      step: '01',
    },
    {
      icon: <FileText className="w-12 h-12 text-swiggy-dark dark:text-gray-300" />,
      title: 'Verify Your Documents',
      description: 'Submit your ID, driving license, and vehicle documents for a quick background check.',
      color: 'bg-swiggy-dark dark:bg-gray-700',
      step: '02',
    },
    {
      icon: <Truck className="w-12 h-12 text-swiggy-orange" />,
      title: 'Start Delivering & Earning',
      description: 'Once approved, access the app, go online, and start completing deliveries to earn money.',
      color: 'bg-swiggy-orange',
      step: '03',
    },
  ];

  return (
    <section className="py-20 bg-swiggy-lightgray dark:bg-swiggy-dark/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-swiggy-dark dark:text-white mb-4">
            How <span className="text-swiggy-orange">Delivery Works</span>
          </h2>
          <p className="text-swiggy-dark/70 dark:text-white/70 max-w-2xl mx-auto">
            Getting groceries, medicines, or your favorite meals delivered is simple with Shopdealplex. Just follow these three easy steps.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line for desktop */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-swiggy-gray dark:bg-muted -translate-x-1/2 hidden md:block"></div>

          <div className="space-y-12 md:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true, margin: '-100px' }}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } items-center gap-8 md:gap-12 mb-12`}
              >
                <div className="md:w-1/2 relative">
                  <div
                    className={`absolute -left-3 -top-3 w-10 h-10 ${step.color} opacity-20 rounded-full md:hidden`}
                  ></div>
                  <div className="relative">
                    <div
                      className={` w-12 h-12 rounded-full flex items-center justify-center absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10`}
                    >
                      {step.icon}
                    </div>
                    <div className="bg-white dark:bg-card rounded-xl p-6 shadow-lg relative z-0 pt-6">
                      <div className="text-sm font-semibold text-swiggy-orange mb-2">Step {step.step}</div>
                      <h3 className="text-xl font-semibold text-swiggy-dark dark:text-white mb-3">{step.title}</h3>
                      <p className="text-swiggy-dark/70 dark:text-white/70">{step.description}</p>
                    </div>
                  </div>
                </div>
                <div className="hidden md:block md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
