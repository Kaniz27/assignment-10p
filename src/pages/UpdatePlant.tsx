import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { Leaf, Upload, Calendar, Droplets, Heart, Info, ArrowLeft, Save } from 'lucide-react';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { CATEGORIES, CARE_LEVELS } from '../constants';
import Loading from '../components/Loading';
import { Plant } from '../types';
import { handleFirestoreError, OperationType } from '../utils/firestore';

export default function UpdatePlant() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [plant, setPlant] = useState<Plant | null>(null);
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    if (!id) return;

    const path = `plants/${id}`;
    const fetchPlant = async () => {
      try {
        const docRef = doc(db, 'plants', id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          const data = { id: docSnap.id, ...docSnap.data() } as Plant;
          setPlant(data);
          reset(data);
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
  }, [id, reset]);

  const onSubmit = async (data: any) => {
    if (!id) return;
    setLoading(true);
    const path = `plants/${id}`;
    try {
      const { id: _, ...updateData } = data;
      await updateDoc(doc(db, 'plants', id), updateData);
      
      toast.success('Plant details updated successfully!', {
        icon: '✨',
        style: {
          borderRadius: '1rem',
          background: '#10b981',
          color: '#fff',
        },
      });
      navigate('/my-plants');
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (!plant) return <div>Plant not found</div>;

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
          <div className="bg-stone-900 p-8 text-white relative overflow-hidden border-b border-stone-800">
            <div className="relative z-10">
              <h1 className="text-3xl font-black tracking-tighter">Update <span className="text-primary italic">{plant.name}</span></h1>
              <p className="text-stone-400 mt-2 font-medium">Keep your plant's information up to date.</p>
            </div>
            <Leaf className="absolute -right-8 -bottom-8 w-48 h-48 text-white/5 rotate-12" />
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
                    className="input"
                  />
                  {errors.name && <p className="text-rose-500 text-xs font-bold">{errors.name.message as string}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider">Category</label>
                  <select {...register('category', { required: 'Category is required' })} className="input">
                    {CATEGORIES.map(cat => (
                      <option key={cat.value} value={cat.value}>{cat.label}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider">Image URL</label>
                  <div className="relative">
                    <Upload className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                    <input
                      {...register('image', { required: 'Image URL is required' })}
                      className="input pl-10"
                    />
                  </div>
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
                    {CARE_LEVELS.map(level => (
                      <option key={level.value} value={level.value}>{level.label}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider">Watering Frequency</label>
                  <input
                    {...register('wateringFrequency', { required: 'Watering frequency is required' })}
                    className="input"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider">Last Watered</label>
                    <input
                      type="date"
                      {...register('lastWateredDate', { required: 'Required' })}
                      className="input text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider">Next Watering</label>
                    <input
                      type="date"
                      {...register('nextWateringDate', { required: 'Required' })}
                      className="input text-sm"
                    />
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
                  className="input resize-none"
                />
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

            <div className="pt-8 flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => navigate('/my-plants')}
                className="btn bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 px-8 py-4 font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary px-12 py-4 text-lg font-bold shadow-xl shadow-primary/20 flex items-center space-x-2"
              >
                <Save className="w-5 h-5" />
                <span>Save Changes</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
