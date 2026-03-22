import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { Leaf, Upload, Calendar, Droplets, Heart, Info, ArrowLeft } from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { CATEGORIES, CARE_LEVELS } from '../constants';
import Loading from '../components/Loading';
import { useAuth } from '../context/AuthContext';
import { handleFirestoreError, OperationType } from '../utils/firestore';

export default function AddPlant() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      userEmail: user?.email || '',
      userName: user?.displayName || '',
      lastWateredDate: new Date().toISOString().split('T')[0],
      nextWateringDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      healthStatus: 'Excellent',
      name: '',
      category: '',
      image: '',
      careLevel: '',
      wateringFrequency: '',
      description: ''
    }
  });

  const onSubmit = async (data: any) => {
    setLoading(true);
    const path = 'plants';
    try {
      const plantData = {
        ...data,
        createdAt: Date.now(),
        userEmail: user?.email,
        userName: user?.displayName
      };
      await addDoc(collection(db, path), plantData);
      
      toast.success('New plant added to your collection!', {
        icon: '🌿',
        style: {
          borderRadius: '1rem',
          background: '#10b981',
          color: '#fff',
        },
      });
      navigate('/my-plants');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="space-y-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-stone-600 dark:text-stone-400 hover:text-primary transition-colors font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div className="bg-white dark:bg-stone-900 rounded-[2.5rem] shadow-2xl border border-stone-200 dark:border-stone-800 overflow-hidden">
          <div className="bg-primary p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h1 className="text-3xl font-black tracking-tighter">Add New <span className="italic">Plant</span></h1>
              <p className="text-primary-foreground/80 mt-2 font-medium">Share your green friend with the community.</p>
            </div>
            <Leaf className="absolute -right-8 -bottom-8 w-48 h-48 text-white/10 rotate-12" />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="p-8 md:p-12 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Basic Info */}
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-stone-900 dark:text-stone-50 flex items-center space-x-2">
                  <Info className="w-5 h-5 text-primary" />
                  <span>Basic Information</span>
                </h3>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider">Plant Name</label>
                  <input
                    {...register('name', { required: 'Plant name is required' })}
                    placeholder="e.g. Monstera Deliciosa"
                    className="input"
                  />
                  {errors.name && <p className="text-rose-500 text-xs font-bold">{errors.name.message as string}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider">Category</label>
                  <select {...register('category', { required: 'Category is required' })} className="input">
                    <option value="">Select Category</option>
                    {CATEGORIES.map(cat => (
                      <option key={cat.value} value={cat.value}>{cat.label}</option>
                    ))}
                  </select>
                  {errors.category && <p className="text-rose-500 text-xs font-bold">{errors.category.message as string}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider">Image URL</label>
                  <div className="relative">
                    <Upload className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                    <input
                      {...register('image', { required: 'Image URL is required' })}
                      placeholder="https://example.com/plant.jpg"
                      className="input pl-10"
                    />
                  </div>
                  {errors.image && <p className="text-rose-500 text-xs font-bold">{errors.image.message as string}</p>}
                </div>
              </div>

              {/* Care Info */}
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-stone-900 dark:text-stone-50 flex items-center space-x-2">
                  <Droplets className="w-5 h-5 text-primary" />
                  <span>Care Details</span>
                </h3>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider">Care Level</label>
                  <select {...register('careLevel', { required: 'Care level is required' })} className="input">
                    <option value="">Select Care Level</option>
                    {CARE_LEVELS.map(level => (
                      <option key={level.value} value={level.value}>{level.label}</option>
                    ))}
                  </select>
                  {errors.careLevel && <p className="text-rose-500 text-xs font-bold">{errors.careLevel.message as string}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider">Watering Frequency</label>
                  <input
                    {...register('wateringFrequency', { required: 'Watering frequency is required' })}
                    placeholder="e.g. Every 7 days"
                    className="input"
                  />
                  {errors.wateringFrequency && <p className="text-rose-500 text-xs font-bold">{errors.wateringFrequency.message as string}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider">Last Watered</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                      <input
                        type="date"
                        {...register('lastWateredDate', { required: 'Required' })}
                        className="input pl-10 text-sm"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider">Next Watering</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                      <input
                        type="date"
                        {...register('nextWateringDate', { required: 'Required' })}
                        className="input pl-10 text-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider">Description</label>
                <textarea
                  {...register('description', { required: 'Description is required' })}
                  rows={4}
                  placeholder="Tell us about your plant's personality, growth, and specific needs..."
                  className="input resize-none"
                />
                {errors.description && <p className="text-rose-500 text-xs font-bold">{errors.description.message as string}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider">Health Status</label>
                  <div className="relative">
                    <Heart className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-500" />
                    <input
                      {...register('healthStatus', { required: 'Required' })}
                      className="input pl-10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider">User Name</label>
                  <input {...register('userName')} readOnly className="input bg-stone-50 dark:bg-stone-950 cursor-not-allowed opacity-70" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider">User Email</label>
                  <input {...register('userEmail')} readOnly className="input bg-stone-50 dark:bg-stone-950 cursor-not-allowed opacity-70" />
                </div>
              </div>
            </div>

            <div className="pt-8 flex justify-end">
              <button
                type="submit"
                className="btn btn-primary px-12 py-4 text-lg font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-transform"
              >
                Add to Collection
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
