import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Home, ArrowLeft } from 'lucide-react';
import Lottie from 'lottie-react';

// Mock Lottie animation data (simplified)
const animationData = {
  v: "5.5.7",
  fr: 30,
  ip: 0,
  op: 60,
  w: 500,
  h: 500,
  nm: "404 Plant",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Leaf",
      sr: 1,
      ks: {
        o: { a: 0, k: 100, ix: 11 },
        r: { a: 1, k: [{ t: 0, s: [0] }, { t: 30, s: [15] }, { t: 60, s: [0] }], ix: 10 },
        p: { a: 0, k: [250, 250, 0], ix: 2 },
        a: { a: 0, k: [0, 0, 0], ix: 1 },
        s: { a: 0, k: [100, 100, 100], ix: 6 }
      },
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ty: "sh",
              ks: { a: 0, k: { i: [[0, 0], [0, 0], [0, 0]], o: [[0, 0], [0, 0], [0, 0]], v: [[0, -50], [30, 0], [0, 50], [-30, 0]], c: true } },
              nm: "Path 1"
            },
            { ty: "fl", c: { a: 0, k: [0.06, 0.72, 0.5, 1] }, o: { a: 0, k: 100 }, nm: "Fill 1" }
          ]
        }
      ]
    }
  ]
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-stone-50 dark:bg-stone-950">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="relative w-64 h-64 mx-auto">
          <Lottie animationData={animationData} loop={true} className="w-full h-full" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-9xl font-black text-stone-200 dark:text-stone-800/50 select-none">404</span>
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl font-black text-stone-900 dark:text-stone-50 tracking-tighter">
            Oops! This Plant is <span className="text-primary italic">Missing</span>
          </h1>
          <p className="text-lg text-stone-600 dark:text-stone-400 font-medium">
            The page you're looking for has withered away or never sprouted.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button 
            onClick={() => window.history.back()}
            className="w-full sm:w-auto btn bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 px-8 py-3 flex items-center justify-center space-x-2"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Go Back</span>
          </button>
          <Link 
            to="/" 
            className="w-full sm:w-auto btn btn-primary px-8 py-3 flex items-center justify-center space-x-2 shadow-lg shadow-primary/20"
          >
            <Home className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
