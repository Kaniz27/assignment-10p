import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Edit2, Trash2, Plus, Calendar, Droplets, Heart, AlertCircle, Leaf } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { collection, query, where, onSnapshot, doc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase';
import Loading from '../components/Loading';
import { Plant } from '../types';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { handleFirestoreError, OperationType } from '../utils/firestore';

export default function MyPlants() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (!user?.email) return;

    const path = 'plants';
    const q = query(collection(db, path), where('userEmail', '==', user.email));
    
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
  }, [user?.email]);

  const handleDelete = async () => {
    if (!deleteId) return;
    
    setLoading(true);
    const path = `plants/${deleteId}`;
    try {
      await deleteDoc(doc(db, 'plants', deleteId));
      toast.success('Plant removed from your collection', {
        icon: '🗑️',
        style: { borderRadius: '1rem', background: '#ef4444', color: '#fff' }
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    } finally {
      setLoading(false);
      setDeleteId(null);
    }
  };

  if (loading && plants.length === 0) return <Loading />;

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black text-stone-900 dark:text-stone-50 tracking-tighter">
              My <span className="text-primary italic">Collection</span>
            </h1>
            <p className="text-stone-600 dark:text-stone-400 mt-2">
              Manage and track care for your personal plant family.
            </p>
          </div>
          
          <Link to="/add-plant" className="btn btn-primary px-6 py-3 flex items-center space-x-2 shadow-lg shadow-primary/20">
            <Plus className="w-5 h-5" />
            <span>Add New Plant</span>
          </Link>
        </div>

        {plants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {plants.map((plant) => (
              <motion.div
                key={plant.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="card group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={plant.image}
                    alt={plant.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <h3 className="text-xl font-bold text-white tracking-tight">{plant.name}</h3>
                    <span className="px-2 py-1 rounded-lg bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest border border-white/20">
                      {plant.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Next Watering</p>
                      <div className="flex items-center space-x-2 text-stone-700 dark:text-stone-300">
                        <Droplets className="w-4 h-4 text-primary" />
                        <span className="text-sm font-bold">{format(new Date(plant.nextWateringDate), 'MMM d')}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Health</p>
                      <div className="flex items-center space-x-2 text-stone-700 dark:text-stone-300">
                        <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                        <span className="text-sm font-bold">{plant.healthStatus}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center space-x-3">
                    <button
                      onClick={() => navigate(`/update-plant/${plant.id}`)}
                      className="flex-1 btn bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-primary hover:text-white py-2 text-sm space-x-2"
                    >
                      <Edit2 className="w-4 h-4" />
                      <span>Update</span>
                    </button>
                    <button
                      onClick={() => setDeleteId(plant.id)}
                      className="btn bg-rose-50 dark:bg-rose-900/20 text-rose-600 hover:bg-rose-600 hover:text-white p-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-white dark:bg-stone-900 rounded-[3rem] border-2 border-dashed border-stone-200 dark:border-stone-800">
            <div className="w-20 h-20 bg-stone-100 dark:bg-stone-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <Leaf className="w-10 h-10 text-stone-400" />
            </div>
            <h3 className="text-2xl font-bold text-stone-900 dark:text-stone-50 mb-2">Your collection is empty</h3>
            <p className="text-stone-500 dark:text-stone-400 max-w-sm mx-auto mb-8">
              Start adding your plants to track their growth and care schedule.
            </p>
            <Link to="/add-plant" className="btn btn-primary px-8 py-3">
              Add Your First Plant
            </Link>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeleteId(null)}
              className="absolute inset-0 bg-stone-950/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white dark:bg-stone-900 rounded-[2rem] p-8 max-w-md w-full shadow-2xl border border-stone-200 dark:border-stone-800"
            >
              <div className="w-16 h-16 bg-rose-100 dark:bg-rose-900/30 rounded-2xl flex items-center justify-center mb-6">
                <AlertCircle className="w-8 h-8 text-rose-600" />
              </div>
              <h3 className="text-2xl font-black text-stone-900 dark:text-stone-50 tracking-tight mb-2">
                Remove Green Friend?
              </h3>
              <p className="text-stone-600 dark:text-stone-400 mb-8">
                Are you sure you want to remove this plant from your collection? This action cannot be undone.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => setDeleteId(null)}
                  className="flex-1 btn bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 py-3 font-bold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 btn bg-rose-600 text-white hover:bg-rose-700 py-3 font-bold shadow-lg shadow-rose-600/20"
                >
                  Yes, Remove
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
