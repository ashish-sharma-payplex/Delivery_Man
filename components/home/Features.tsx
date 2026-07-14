'use client';

import { motion } from 'framer-motion';
import Earn from "./assets/earn.jpg";
import Safe from "./assets/safe.jpg";
import Bonus from "./assets/bonus.jpg";
import Insurance from "./assets/insurance.jpg";
import Pay from "./assets/payout.jpg";
import Support from "./assets/support.jpg";
import Schedule from "./assets/schedule.jpg";
import Wsafety from "./assets/Wsafe.jpg";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';

export function Features() {
  const features = [
    {
      image: Earn.src,
      title: 'High Monthly Earnings',
      description:
        'Earn up to ₹50,000 per month, with potential to earn more during peak hours and festivals.'
    },
    {
      image: Pay.src,
      title: 'Weekly Payouts',
      description:
        'No need to wait. Get your hard-earned money directly into your bank account every week.'
    },
    {
      image: Schedule.src,
      title: 'Flexible Working Hours',
      description:
        'Work 2, 4, or 8 hours a day—whatever fits your lifestyle. Full-time or part-time, you’re in control.'
    },
    {
      image: Insurance.src,
      title: 'Health Insurance',
      description:
        'Comprehensive coverage for medical emergencies and accidents while on duty.'
    },
    {
      image: Safe.src,
      title: 'Verified & Secure Platform',
      description:
        'We prioritize your safety. All partners undergo training, and emergency support is just a tap away.'
    },
    {
      image: Bonus.src,
      title: 'Performance Bonuses',
      description:
        'Earn extra through referral rewards, milestone completions, and customer ratings.'
    },
    {
      image: Wsafety.src,
      title: 'Safety Kit for Women',
      description:
        'Includes pepper spray, SOS torch, and training sessions to ensure confidence on the road.'
    },
    {
      image: Support.src,
      title: '24/7 Partner Support',
      description:
        'Facing an issue? Our dedicated support team is available any time to assist you.'
    },
  ];


  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="py-10 bg-white dark:bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-swiggy-dark dark:text-white mb-4">
            Why Choose <span className="text-swiggy-orange">Shopdealplex Partnership?</span>
          </h2>
          <p className="text-swiggy-dark/70 dark:text-white/70 max-w-2xl mx-auto">
  We've built our platform to support you at every step—offering tools that make deliveries efficient, reliable, and rewarding.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
            >
             <Card className="min-h-[320px] bg-[#FF9F1C6A]">
  <div className="w-full overflow-hidden h-auto mb-4">
    <img 
      src={feature.image} 
      alt={feature.title} 
      className="w-full h-full object-cover"
    />
  </div>
  <CardContent className="p-3 pt-0 flex flex-col flex-grow">
    <CardHeader className="p-0 flex-grow">
      <CardTitle className="text-xl font-semibold text-[#8a1e1e] dark:text-white mb-2 text-center">{feature.title}</CardTitle>
      <CardDescription className="text-swiggy-dark/70 dark:text-white/70 text-justify text-sm">{feature.description}</CardDescription>
    </CardHeader>
  </CardContent>
</Card>


            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
