import React from 'react';
import { Leaf } from 'lucide-react';

export default function Loading() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-stone-50/80 dark:bg-stone-950/80 backdrop-blur-sm z-50">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
        <Leaf className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary w-6 h-6 animate-pulse" />
      </div>
      <p className="mt-4 font-medium text-stone-600 dark:text-stone-400 animate-pulse">
        Nurturing your plants...
      </p>
    </div>
  );
}
