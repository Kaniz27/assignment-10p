import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { Mail, Lock, User, Image, Leaf, ArrowRight, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();
  const [loading, setLoading] = useState(false);
  
  const { register, handleSubmit, formState: { errors }, watch } = useForm();

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      await registerUser(data.name, data.email, data.photoURL, data.password);
      toast.success('Account created successfully! Welcome to Verdant.', {
        icon: '🌱',
        style: { borderRadius: '1rem', background: '#10b981', color: '#fff' }
      });
      navigate('/');
    } catch (error: any) {
      console.error('Registration error:', error);
      let message = 'Failed to create account. Please try again.';
      if (error.code === 'auth/email-already-in-use') {
        message = 'This email is already registered.';
      } else if (error.code === 'auth/weak-password') {
        message = 'Password is too weak.';
      }
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const password = watch('password');

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-stone-50 dark:bg-stone-950">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full space-y-8 bg-white dark:bg-stone-900 p-8 md:p-12 rounded-[3rem] shadow-2xl border border-stone-200 dark:border-stone-800"
      >
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-4">
            <Leaf className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-4xl font-black text-stone-900 dark:text-stone-50 tracking-tighter">
            Join the <span className="text-primary italic">Community</span>
          </h2>
          <p className="text-stone-600 dark:text-stone-400 font-medium">
            Start tracking your green friends today.
          </p>
        </div>

        <form className="mt-8 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-stone-500 uppercase tracking-widest">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input
                  {...register('name', { required: 'Name is required' })}
                  type="text"
                  className="input pl-10"
                  placeholder="John Doe"
                />
              </div>
              {errors.name && <p className="text-rose-500 text-xs font-bold">{errors.name.message as string}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-stone-500 uppercase tracking-widest">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                  })}
                  type="email"
                  className="input pl-10"
                  placeholder="hello@example.com"
                />
              </div>
              {errors.email && <p className="text-rose-500 text-xs font-bold">{errors.email.message as string}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-stone-500 uppercase tracking-widest">Photo URL</label>
              <div className="relative">
                <Image className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input
                  {...register('photoURL', { required: 'Photo URL is required' })}
                  type="text"
                  className="input pl-10"
                  placeholder="https://example.com/photo.jpg"
                />
              </div>
              {errors.photoURL && <p className="text-rose-500 text-xs font-bold">{errors.photoURL.message as string}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-stone-500 uppercase tracking-widest">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input
                  {...register('password', { 
                    required: 'Password is required',
                    minLength: { value: 6, message: 'At least 6 characters long' },
                    validate: {
                      hasUpper: (v) => /[A-Z]/.test(v) || 'Must contain uppercase letters',
                      hasLower: (v) => /[a-z]/.test(v) || 'Must contain lowercase letters'
                    }
                  })}
                  type="password"
                  className="input pl-10"
                  placeholder="••••••••"
                />
              </div>
              {errors.password && <p className="text-rose-500 text-xs font-bold">{errors.password.message as string}</p>}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn btn-primary py-4 text-lg font-bold shadow-xl shadow-primary/20 flex items-center justify-center space-x-2 group mt-8"
          >
            <span>{loading ? 'Creating Account...' : 'Register Now'}</span>
            {!loading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
          </button>
        </form>

        <p className="text-center text-stone-600 dark:text-stone-400 font-medium">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-bold hover:underline">Log in here</Link>
        </p>
      </motion.div>
    </div>
  );
}
