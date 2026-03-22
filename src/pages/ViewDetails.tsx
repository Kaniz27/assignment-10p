import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Calendar, 
  Droplets, 
  Heart, 
  Info, 
  User, 
  Mail, 
  Clock, 
  ShieldCheck,
  Sparkles,
  Share2
} from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import Loading from '../components/Loading';
import { Plant } from '../types';
import { format } from 'date-fns';
import { motion } from 'motion/react';
import { handleFirestoreError, OperationType } from '../utils/firestore';

export default function ViewDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [plant, setPlant] = useState<Plant | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const path = `plants/${id}`;
    const fetchPlant = async () => {
      try {
        const docRef = doc(db, 'plants', id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setPlant({ id: docSnap.id, ...docSnap.data() } as Plant);
        } else {
          setPlant(null);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, path);
      } finally {
        setLoading(false);
      }
    };

    fetchPlant();
  }, [id]);

  if (loading) return <Loading />;
  if (!plant) return (
    <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
      <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-50">Plant not found</h2>
      <Link to="/all-plants" className="btn btn-primary">Back to All Plants</Link>
    </div>
  );

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="space-y-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-stone-600 dark:text-stone-400 hover:text-primary transition-colors font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative h-[400px] lg:h-[600px] rounded-[3rem] overflow-hidden shadow-2xl border border-stone-200 dark:border-stone-800"
          >
            <img
              src={plant.image}
              alt={plant.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-6 left-6 flex flex-col space-y-2">
              <span className="px-4 py-2 rounded-2xl bg-white/90 dark:bg-stone-900/90 text-stone-900 dark:text-stone-50 text-xs font-black uppercase tracking-widest shadow-lg backdrop-blur-md border border-white/20">
                {plant.category}
              </span>
              <span className={`px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg backdrop-blur-md border border-white/20 ${
                plant.careLevel === 'easy' ? 'bg-emerald-500/90 text-white' : 
                plant.careLevel === 'moderate' ? 'bg-amber-500/90 text-white' : 'bg-rose-500/90 text-white'
              }`}>
                {plant.careLevel} Care
              </span>
            </div>
          </motion.div>

          {/* Details Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-10"
          >
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-primary font-bold uppercase tracking-widest text-sm">
                <Sparkles className="w-4 h-4" />
                <span>Plant Profile</span>
              </div>
              <h1 className="text-5xl sm:text-6xl font-black text-stone-900 dark:text-stone-50 tracking-tighter leading-tight">
                {plant.name}
              </h1>
              <div className="flex items-center space-x-4 pt-2">
                <div className="flex items-center space-x-2 px-4 py-2 rounded-2xl bg-rose-50 dark:bg-rose-900/20 text-rose-600 border border-rose-100 dark:border-rose-900/30">
                  <Heart className="w-5 h-5 fill-rose-600" />
                  <span className="font-bold uppercase tracking-tighter">{plant.healthStatus} Health</span>
                </div>
                <button className="p-3 rounded-2xl bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:text-primary transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="bg-white dark:bg-stone-900 rounded-[2.5rem] p-8 md:p-10 shadow-xl border border-stone-200 dark:border-stone-800 space-y-8">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-stone-900 dark:text-stone-50 flex items-center space-x-2">
                  <Info className="w-6 h-6 text-primary" />
                  <span>About this Plant</span>
                </h3>
                <p className="text-stone-600 dark:text-stone-400 leading-relaxed text-lg">
                  {plant.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-3xl bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800 space-y-3">
                  <div className="flex items-center space-x-2 text-primary font-bold uppercase tracking-widest text-xs">
                    <Droplets className="w-4 h-4" />
                    <span>Watering</span>
                  </div>
                  <p className="text-stone-900 dark:text-stone-50 font-black text-xl tracking-tight">
                    {plant.wateringFrequency}
                  </p>
                  <div className="flex items-center space-x-2 text-stone-500 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>Last: {format(new Date(plant.lastWateredDate), 'MMM d, yyyy')}</span>
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800 space-y-3">
                  <div className="flex items-center space-x-2 text-primary font-bold uppercase tracking-widest text-xs">
                    <Calendar className="w-4 h-4" />
                    <span>Next Care</span>
                  </div>
                  <p className="text-stone-900 dark:text-stone-50 font-black text-xl tracking-tight">
                    {format(new Date(plant.nextWateringDate), 'MMM d, yyyy')}
                  </p>
                  <div className="flex items-center space-x-2 text-stone-500 text-sm">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>Reminder set</span>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-stone-100 dark:border-stone-800">
                <h3 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-6">Added by Contributor</h3>
                <div className="flex items-center justify-between p-4 rounded-2xl bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-bold text-stone-900 dark:text-stone-50">{plant.userName}</p>
                      <p className="text-sm text-stone-500">{plant.userEmail}</p>
                    </div>
                  </div>
                  <Mail className="w-5 h-5 text-stone-400" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
