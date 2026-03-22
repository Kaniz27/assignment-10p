import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, ArrowUpDown, Eye, Droplets, Calendar } from 'lucide-react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import Loading from '../components/Loading';
import { Plant, Category, CareLevel } from '../types';
import { format } from 'date-fns';
import { handleFirestoreError, OperationType } from '../utils/firestore';

export default function AllPlants() {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'nextWateringDate' | 'careLevel'>('nextWateringDate');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  useEffect(() => {
    const path = 'plants';
    const q = query(collection(db, path), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const plantList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Plant[];
      setPlants(plantList);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleSort = (key: 'nextWateringDate' | 'careLevel') => {
    if (sortBy === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(key);
      setSortOrder('asc');
    }
  };

  const sortedPlants = [...plants]
    .filter(plant => 
      plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      plant.category.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'nextWateringDate') {
        comparison = new Date(a.nextWateringDate).getTime() - new Date(b.nextWateringDate).getTime();
      } else if (sortBy === 'careLevel') {
        const levels: Record<CareLevel, number> = { easy: 1, moderate: 2, difficult: 3 };
        comparison = levels[a.careLevel] - levels[b.careLevel];
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black text-stone-900 dark:text-stone-50 tracking-tighter">
              All <span className="text-primary italic">Plants</span>
            </h1>
            <p className="text-stone-600 dark:text-stone-400 mt-2">
              Browse and discover all plants in our community.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                placeholder="Search plants..."
                className="input pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-stone-900 rounded-3xl shadow-xl overflow-hidden border border-stone-200 dark:border-stone-800">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-stone-50 dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800">
                  <th className="px-6 py-4 text-sm font-bold text-stone-900 dark:text-stone-50 uppercase tracking-wider">Plant</th>
                  <th className="px-6 py-4 text-sm font-bold text-stone-900 dark:text-stone-50 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-sm font-bold text-stone-900 dark:text-stone-50 uppercase tracking-wider">
                    <button 
                      onClick={() => handleSort('careLevel')}
                      className="flex items-center space-x-1 hover:text-primary transition-colors"
                    >
                      <span>Care Level</span>
                      <ArrowUpDown className="w-4 h-4" />
                    </button>
                  </th>
                  <th className="px-6 py-4 text-sm font-bold text-stone-900 dark:text-stone-50 uppercase tracking-wider">
                    <button 
                      onClick={() => handleSort('nextWateringDate')}
                      className="flex items-center space-x-1 hover:text-primary transition-colors"
                    >
                      <span>Next Watering</span>
                      <ArrowUpDown className="w-4 h-4" />
                    </button>
                  </th>
                  <th className="px-6 py-4 text-sm font-bold text-stone-900 dark:text-stone-50 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {sortedPlants.map((plant) => (
                  <tr key={plant.id} className="hover:bg-stone-50 dark:hover:bg-stone-950/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-4">
                        <img
                          src={plant.image}
                          alt={plant.name}
                          className="w-12 h-12 rounded-xl object-cover border border-stone-200 dark:border-stone-800"
                          referrerPolicy="no-referrer"
                        />
                        <span className="font-bold text-stone-900 dark:text-stone-50 group-hover:text-primary transition-colors">
                          {plant.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400">
                        {plant.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        plant.careLevel === 'easy' ? 'text-emerald-600' : 
                        plant.careLevel === 'moderate' ? 'text-amber-600' : 'text-rose-600'
                      }`}>
                        {plant.careLevel}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2 text-stone-600 dark:text-stone-400">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="text-sm">{format(new Date(plant.nextWateringDate), 'MMM d, yyyy')}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        to={`/plant/${plant.id}`}
                        className="inline-flex items-center space-x-2 text-primary font-bold hover:underline"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View Details</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {sortedPlants.length === 0 && (
            <div className="text-center py-20">
              <p className="text-stone-500 dark:text-stone-400 font-medium">No plants found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
