import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import PlantCard from './PlantCard';
import { Plant } from '../types';

interface NewPlantsProps {
  plants: Plant[];
}

export default function NewPlants({ plants }: NewPlantsProps) {
  return (
    <section className="py-24 bg-stone-50 dark:bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 space-y-4 md:space-y-0">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center space-x-2 text-primary font-bold uppercase tracking-widest text-sm">
              <Sparkles className="w-4 h-4" />
              <span>New Arrivals</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-stone-900 dark:text-stone-50 tracking-tighter">
              Discover Our Latest <span className="text-primary italic">Green Friends</span>
            </h2>
            <p className="text-lg text-stone-600 dark:text-stone-400">
              Explore the newest additions to our community's collection. From rare succulents to vibrant flowering plants.
            </p>
          </div>
          
          <Link
            to="/all-plants"
            className="btn btn-outline py-3 px-6 flex items-center space-x-2 group"
          >
            <span>View All Plants</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {plants.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {plants.slice(0, 6).map((plant) => (
              <div key={plant.id}>
                <PlantCard plant={plant} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white dark:bg-stone-900 rounded-3xl border-2 border-dashed border-stone-200 dark:border-stone-800">
            <p className="text-stone-500 dark:text-stone-400 font-medium">
              No plants added yet. Be the first to share your green friend!
            </p>
            <Link to="/add-plant" className="btn btn-primary mt-6">
              Add a Plant
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
