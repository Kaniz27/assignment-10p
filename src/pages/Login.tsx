import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { Mail, Lock, Github, Chrome, Leaf, ArrowRight, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loginWithGoogle } = useAuth();
  const [loading, setLoading] = useState(false);
  
  const from = location.state?.from?.pathname || "/";
  
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      await login(data.email, data.password);
      toast.success('Welcome back to Verdant!', {
        icon: '🌿',
        style: { borderRadius: '1rem', background: '#10b981', color: '#fff' }
      });
      navigate(from, { replace: true });
    } catch (error: any) {
      console.error('Login error:', error);
      let message = 'Invalid email or password. Please try again.';
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
        message = 'Invalid email or password.';
      } else if (error.code === 'auth/too-many-requests') {
        message = 'Too many failed attempts. Please try again later.';
      }
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider: string) => {
    setLoading(true);
    try {
      if (provider === 'Google') {
        await loginWithGoogle();
      } else {
        // Mock GitHub login
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
      toast.success(`Logged in with ${provider}!`);
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(`Failed to login with ${provider}`);
    } finally {
      setLoading(false);
    }
  };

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
            Welcome <span className="text-primary italic">Back</span>
          </h2>
          <p className="text-stone-600 dark:text-stone-400 font-medium">
            Continue your plant care journey.
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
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
              {errors.email && (
                <p className="text-rose-500 text-xs font-bold flex items-center space-x-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.email.message as string}</span>
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-stone-500 uppercase tracking-widest">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input
                  {...register('password', { required: 'Password is required' })}
                  type="password"
                  className="input pl-10"
                  placeholder="••••••••"
                />
              </div>
              {errors.password && (
                <p className="text-rose-500 text-xs font-bold flex items-center space-x-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.password.message as string}</span>
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input type="checkbox" className="h-4 w-4 text-primary focus:ring-primary border-stone-300 rounded" />
              <label className="ml-2 block text-sm text-stone-600 dark:text-stone-400">Remember me</label>
            </div>
            <a href="#" className="text-sm font-bold text-primary hover:underline">Forgot password?</a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn btn-primary py-4 text-lg font-bold shadow-xl shadow-primary/20 flex items-center justify-center space-x-2 group"
          >
            <span>{loading ? 'Logging in...' : 'Log In'}</span>
            {!loading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
          </button>
        </form>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-stone-200 dark:border-stone-800"></div></div>
          <div className="relative flex justify-center text-sm"><span className="px-4 bg-white dark:bg-stone-900 text-stone-500 font-bold uppercase tracking-widest">Or continue with</span></div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => handleSocialLogin('Google')}
            className="btn bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 py-3 flex items-center justify-center space-x-2 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors"
          >
            <Chrome className="w-5 h-5" />
            <span className="font-bold">Google</span>
          </button>
          <button
            onClick={() => handleSocialLogin('GitHub')}
            className="btn bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 py-3 flex items-center justify-center space-x-2 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors"
          >
            <Github className="w-5 h-5" />
            <span className="font-bold">GitHub</span>
          </button>
        </div>

        <p className="text-center text-stone-600 dark:text-stone-400 font-medium">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary font-bold hover:underline">Register now</Link>
        </p>
      </motion.div>
    </div>
  );
}
