import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Droplets, Heart, ArrowRight } from 'lucide-react';
import { Plant } from '../types';
import { format } from 'date-fns';
import { motion } from 'motion/react';

interface PlantCardProps {
  plant: Plant;
}

export default function PlantCard({ plant }: PlantCardProps) {
  const careLevelColors = {
    easy: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    moderate: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    difficult: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="card group"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={plant.image || 'https://picsum.photos/seed/plant/600/400'}
          alt={plant.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${careLevelColors[plant.careLevel]}`}>
            {plant.careLevel}
          </span>
        </div>
        <div className="absolute bottom-4 left-4">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/90 dark:bg-stone-900/90 text-stone-900 dark:text-stone-50 shadow-sm backdrop-blur-sm">
            {plant.category}
          </span>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-stone-900 dark:text-stone-50 line-clamp-1 group-hover:text-primary transition-colors">
            {plant.name}
          </h3>
          <p className="text-sm text-stone-500 dark:text-stone-400 mt-1 line-clamp-2">
            {plant.description}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-2 border-t border-stone-100 dark:border-stone-800">
          <div className="flex items-center space-x-2 text-stone-600 dark:text-stone-400">
            <Droplets className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium">{plant.wateringFrequency}</span>
          </div>
          <div className="flex items-center space-x-2 text-stone-600 dark:text-stone-400">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium">
              Next: {format(new Date(plant.nextWateringDate), 'MMM d')}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4">
          <div className="flex items-center space-x-1">
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            <span className="text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-tighter">
              {plant.healthStatus}
            </span>
          </div>
          <Link
            to={`/plant/${plant.id}`}
            className="flex items-center space-x-1 text-primary font-bold text-sm hover:translate-x-1 transition-transform"
          >
            <span>View Details</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
