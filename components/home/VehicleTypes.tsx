'use client';

import { motion } from 'framer-motion';
import { Shield, Users, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function VehicleTypes() {
  const vehicles = [
    {
      id: 'auto',
      name: 'Auto',
      description: 'Affordable 3-wheeler rides for short distances',
      image: 'https://images.pexels.com/photos/13861/IMG_3496bfree.jpg?auto=compress&cs=tinysrgb&w=400',
      features: ['3 seater', 'Economical', 'Best for short trips'],
      startingPrice: 30
    },
    {
      id: 'bike',
      name: 'Bike',
      description: 'Quick & easy way to beat traffic for solo travelers',
      image: 'https://images.pexels.com/photos/2393821/pexels-photo-2393821.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['1 seater', 'Fastest in traffic', 'Budget-friendly'],
      startingPrice: 20
    },
    {
      id: 'mini',
      name: 'Mini',
      description: 'Compact cars for comfortable rides at affordable rates',
      image: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['4 seater', 'AC', 'Compact & comfortable'],
      startingPrice: 40
    },
    {
      id: 'sedan',
      name: 'Sedan',
      description: 'Spacious cars with premium features for comfort',
      image: 'https://images.pexels.com/photos/707046/pexels-photo-707046.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['4 seater', 'Extra legroom', 'Premium comfort'],
      startingPrice: 60
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-swiggy-dark dark:text-white mb-4">
            Choose Your <span className="text-swiggy-orange">Perfect Ride</span>
          </h2>
          <p className="text-swiggy-dark/70 dark:text-white/70 max-w-2xl mx-auto">
            We offer a variety of vehicle options to meet your specific needs, comfort preferences, and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {vehicles.map((vehicle, index) => (
            <motion.div 
              key={vehicle.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className="bg-swiggy-lightgray dark:bg-swiggy-dark/30 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all vehicle-option"
            >
              <div className="relative h-48">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                  <h3 className="text-white text-xl font-semibold">{vehicle.name}</h3>
                  <p className="text-white/80 text-sm">Starting at ₹{vehicle.startingPrice}</p>
                </div>
              </div>
              
              <div className="p-4">
                <p className="text-swiggy-dark/80 dark:text-white/80 text-sm mb-4">{vehicle.description}</p>
                
                <div className="space-y-2 mb-4">
                  {vehicle.features.map((feature, i) => (
                    <div key={i} className="flex items-center text-sm text-swiggy-dark dark:text-white/90">
                      <div className="w-1.5 h-1.5 rounded-full bg-swiggy-orange mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>
                
                <Link 
                  href={`/book-ride?vehicle=${vehicle.id}`}
                  className="flex items-center justify-center w-full mt-2 py-2 border border-swiggy-orange text-swiggy-orange rounded-lg hover:bg-swiggy-orange hover:text-white transition-colors"
                >
                  Book Now
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-flex items-center justify-center gap-6 py-6 px-8 bg-swiggy-lightgray dark:bg-swiggy-dark/40 rounded-xl">
            <div className="flex items-center">
              <Shield className="h-6 w-6 text-swiggy-orange mr-2" />
              <span className="text-swiggy-dark dark:text-white font-medium">Safety First</span>
            </div>
            <div className="hidden md:flex items-center">
              <Users className="h-6 w-6 text-swiggy-orange mr-2" />
              <span className="text-swiggy-dark dark:text-white font-medium">Verified Drivers</span>
            </div>
            <div className="flex items-center">
              <Clock className="h-6 w-6 text-swiggy-orange mr-2" />
              <span className="text-swiggy-dark dark:text-white font-medium">24/7 Service</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}