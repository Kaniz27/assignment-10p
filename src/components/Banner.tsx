import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Leaf, Sprout, Flower } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: "Nurture Your Indoor Jungle",
    description: "Track watering, fertilizing, and health status of your favorite houseplants in one place.",
    image: "https://picsum.photos/seed/jungle/1920/1080",
    icon: <Leaf className="w-8 h-8 text-primary" />,
    cta: "Start Tracking",
    link: "/add-plant"
  },
  {
    id: 2,
    title: "Expert Care for Every Species",
    description: "From succulents to tropical ferns, get personalized care tips and reminders for your unique collection.",
    image: "https://picsum.photos/seed/succulent/1920/1080",
    icon: <Sprout className="w-8 h-8 text-primary" />,
    cta: "Explore Plants",
    link: "/all-plants"
  },
  {
    id: 3,
    title: "Watch Your Garden Bloom",
    description: "Never miss a watering day again. Set smart reminders and watch your plants thrive under your care.",
    image: "https://picsum.photos/seed/bloom/1920/1080",
    icon: <Flower className="w-8 h-8 text-primary" />,
    cta: "Join Community",
    link: "/register"
  }
];

export default function Banner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prev = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <div className="relative h-[600px] w-full overflow-hidden bg-stone-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-950/40 to-transparent z-10" />
          <img
            src={slides[current].image}
            alt={slides[current].title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          
          <div className="absolute inset-0 z-20 flex items-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="max-w-2xl space-y-6">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-white/10 backdrop-blur-md w-fit p-3 rounded-2xl border border-white/20"
              >
                {slides[current].icon}
              </motion.div>
              
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-4xl sm:text-6xl font-black text-white leading-tight tracking-tighter"
              >
                {slides[current].title}
              </motion.h1>
              
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-lg sm:text-xl text-stone-200 font-medium max-w-lg"
              >
                {slides[current].description}
              </motion.p>
              
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="pt-4"
              >
                <button className="btn btn-primary px-8 py-4 text-lg font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
                  {slides[current].cta}
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="absolute bottom-8 right-8 z-30 flex space-x-4">
        <button
          onClick={prev}
          className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={next}
          className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex space-x-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              current === i ? 'w-8 bg-primary' : 'w-2 bg-white/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
