'use client';

import { useEffect, useState } from 'react';

function useCountUp(end: number, duration: number = 5000) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;

    function step(timestamp: number) {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const progressRatio = Math.min(progress / duration, 1);
      setCount(Math.floor(progressRatio * end));
      if (progress < duration) {
        requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    }

    requestAnimationFrame(step);

    return () => {
      setCount(end);
    };
  }, [end, duration]);

  return count;
}

export function MilestoneCounter() {
  const milestones = [
    { number: 1000, label: 'Deliveries Completed', suffix: '+' },
    { number: 5000, label: 'Happy Customers', suffix: '+' },
    { number: 100, label: 'Active Riders', suffix: '+' },
    { number: 50, label: 'Cities Covered', suffix: '+' },
  ];

  return (
    <section className="py-5 bg-white dark:bg-swiggy-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {milestones.map((milestone, index) => {
            const count = useCountUp(milestone.number);
            return (
              <div key={index} className="bg-swiggy-lightgray dark:bg-swiggy-dark/40 rounded-lg p-6 shadow-md">
                <div className="text-4xl font-extrabold text-swiggy-orange mb-2">
                  {count.toLocaleString()}{milestone.suffix}
                </div>
                <div className="text-lg font-medium text-swiggy-dark dark:text-white">{milestone.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
