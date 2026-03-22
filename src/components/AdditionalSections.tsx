import React from 'react';
import { AlertTriangle, CheckCircle2, Droplets, Sun, Wind, Thermometer } from 'lucide-react';
import { motion } from 'motion/react';

const mistakes = [
  {
    id: 1,
    title: "Overwatering",
    description: "The most common killer. Most plants prefer to dry out slightly between waterings.",
    icon: <Droplets className="w-6 h-6 text-rose-500" />
  },
  {
    id: 2,
    title: "Wrong Lighting",
    description: "Putting a low-light plant in direct sun or a sun-lover in a dark corner.",
    icon: <Sun className="w-6 h-6 text-amber-500" />
  },
  {
    id: 3,
    title: "Poor Drainage",
    description: "Using pots without holes leads to root rot. Always ensure water can escape.",
    icon: <Wind className="w-6 h-6 text-sky-500" />
  },
  {
    id: 4,
    title: "Ignoring Pests",
    description: "Small bugs can quickly become a big problem. Check leaves regularly.",
    icon: <AlertTriangle className="w-6 h-6 text-orange-500" />
  }
];

const beginnerPlants = [
  {
    id: 1,
    name: "Snake Plant",
    difficulty: "Indestructible",
    image: "https://picsum.photos/seed/snake/400/400"
  },
  {
    id: 2,
    name: "Pothos",
    difficulty: "Very Easy",
    image: "https://picsum.photos/seed/pothos/400/400"
  },
  {
    id: 3,
    name: "ZZ Plant",
    difficulty: "Easy",
    image: "https://picsum.photos/seed/zz/400/400"
  }
];

export default function AdditionalSections() {
  return (
    <div className="space-y-24 py-24 bg-white dark:bg-stone-900">
      {/* Top Mistakes Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl font-black text-stone-900 dark:text-stone-50 tracking-tighter">
            Top Plant Care <span className="text-rose-500 italic">Mistakes</span>
          </h2>
          <p className="text-lg text-stone-600 dark:text-stone-400">
            Even the most experienced plant parents make mistakes. Here are the most common pitfalls to avoid.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {mistakes.map((mistake) => (
            <motion.div
              key={mistake.id}
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 space-y-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-stone-900 flex items-center justify-center shadow-sm">
                {mistake.icon}
              </div>
              <h3 className="text-xl font-bold text-stone-900 dark:text-stone-50">{mistake.title}</h3>
              <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed">
                {mistake.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Beginner Friendly Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary/5 dark:bg-primary/10 rounded-[3rem] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-black text-stone-900 dark:text-stone-50 tracking-tighter">
                Beginner-Friendly <span className="text-primary italic">Plants</span>
              </h2>
              <p className="text-lg text-stone-600 dark:text-stone-400">
                New to the plant world? Start your journey with these resilient species that thrive even with minimal attention.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-stone-700 dark:text-stone-300 font-medium">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span>Low light tolerance</span>
              </div>
              <div className="flex items-center space-x-3 text-stone-700 dark:text-stone-300 font-medium">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span>Drought resistant</span>
              </div>
              <div className="flex items-center space-x-3 text-stone-700 dark:text-stone-300 font-medium">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span>Pest resistant</span>
              </div>
            </div>

            <button className="btn btn-primary px-8 py-4 font-bold shadow-lg shadow-primary/20">
              Get Started Guide
            </button>
          </div>

          <div className="flex-1 grid grid-cols-2 gap-4 w-full">
            {beginnerPlants.map((plant, idx) => (
              <div 
                key={plant.id} 
                className={`relative rounded-3xl overflow-hidden group ${idx === 0 ? 'col-span-2 h-64' : 'h-48'}`}
              >
                <img 
                  src={plant.image} 
                  alt={plant.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 to-transparent flex flex-col justify-end p-6">
                  <h4 className="text-white font-bold text-xl">{plant.name}</h4>
                  <p className="text-primary text-sm font-medium uppercase tracking-widest">{plant.difficulty}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
