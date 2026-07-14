'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'xyz',
    role: 'Marketing Manager',
    avatar: 'https://upload.wikimedia.org/wikipedia/commons/0/09/Dummy_flag.png',
    content: 'Lorem Epsum',
    rating: 5,
  },
  {
    id: 2,
    name: 'xyz',
    role: 'Software Engineer',
    avatar: 'https://upload.wikimedia.org/wikipedia/commons/0/09/Dummy_flag.png',
    content: 'Lorem Epsum',
    rating: 4,
  },
  {
    id: 3,
    name: 'xyz',
    role: 'College Student',
    avatar: 'https://upload.wikimedia.org/wikipedia/commons/0/09/Dummy_flag.png',
    content: 'Lorem Epsum',
    rating: 5,
  },
  {
    id: 4,
    name: 'Xyz',
    role: 'Business Consultant',
    avatar: 'https://upload.wikimedia.org/wikipedia/commons/0/09/Dummy_flag.png',
    content: 'Lorem Epsum.',
    rating: 5,
  }
];


export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((currentIndex - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setCurrentIndex((currentIndex + 1) % testimonials.length);
  };

  return (
    <section className="py-20 bg-white dark:bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-swiggy-dark dark:text-white mb-4">
            Hear from <span className="text-swiggy-orange">our partners</span>
          </h2>
          <p className="text-swiggy-dark/70 dark:text-white/70 max-w-2xl mx-auto">
            Don't just take our word for it - hear from some of our satisfied partners about their experiences with Shopdelplex.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="relative overflow-hidden py-10">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div 
                  key={testimonial.id} 
                  className="w-full flex-shrink-0 px-4"
                >
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="bg-[#FF9F1C6A] dark:bg-swiggy-dark/40 rounded-2xl p-8 shadow"
                  >
                    <div className="flex items-center mb-6">
                      <img 
                        src={testimonial.avatar} 
                        alt={testimonial.name} 
                        className="w-14 h-14 rounded-full mr-4 object-cover"
                      />
                      <div>
                        <h4 className="text-lg font-semibold text-swiggy-dark dark:text-white">{testimonial.name}</h4>
                        <p className="text-sm text-swiggy-dark/70 dark:text-white/70">{testimonial.role}</p>
                      </div>
                    </div>
                    
                    <div className="flex mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-5 w-5 ${i < testimonial.rating ? 'text-swiggy-orange fill-swiggy-orange' : 'text-swiggy-gray'}`} 
                        />
                      ))}
                    </div>
                    
                    <p className="text-swiggy-dark dark:text-white/90 italic">"{testimonial.content}"</p>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Navigation Controls */}
          <div className="flex justify-center mt-8 space-x-4">
            <button 
              onClick={prev}
              className="w-10 h-10 bg-white dark:bg-swiggy-dark rounded-full shadow-md flex items-center justify-center hover:bg-swiggy-lightgray hover:dark:bg-card transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5 text-swiggy-dark dark:text-white" />
            </button>
            
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button 
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    currentIndex === index 
                    ? 'bg-swiggy-orange' 
                    : 'bg-swiggy-gray dark:bg-muted'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            
            <button 
              onClick={next}
              className="w-10 h-10 bg-white dark:bg-swiggy-dark rounded-full shadow-md flex items-center justify-center hover:bg-swiggy-lightgray hover:dark:bg-card transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5 text-swiggy-dark dark:text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}