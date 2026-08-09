import React from 'react';

export const ArticleCardSkeleton: React.FC = () => (
  <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-2xs animate-pulse">
    <div className="w-full h-48 bg-slate-200 rounded-lg mb-4"></div>
    <div className="h-4 bg-slate-200 rounded-md w-1/4 mb-3"></div>
    <div className="h-6 bg-slate-200 rounded-md w-3/4 mb-2"></div>
    <div className="h-4 bg-slate-200 rounded-md w-full mb-2"></div>
    <div className="h-4 bg-slate-200 rounded-md w-2/3 mb-4"></div>
    <div className="flex justify-between items-center pt-3 border-t border-slate-100">
      <div className="h-3 bg-slate-200 rounded-md w-20"></div>
      <div className="h-3 bg-slate-200 rounded-md w-12"></div>
    </div>
  </div>
);

export const ArticleDetailSkeleton: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 py-8 animate-pulse space-y-6">
    <div className="h-6 bg-slate-200 rounded-md w-24"></div>
    <div className="h-10 bg-slate-200 rounded-md w-3/4"></div>
    <div className="flex gap-4">
      <div className="h-4 bg-slate-200 rounded-md w-32"></div>
      <div className="h-4 bg-slate-200 rounded-md w-24"></div>
    </div>
    <div className="w-full h-96 bg-slate-200 rounded-2xl"></div>
    <div className="space-y-3">
      <div className="h-4 bg-slate-200 rounded-md w-full"></div>
      <div className="h-4 bg-slate-200 rounded-md w-full"></div>
      <div className="h-4 bg-slate-200 rounded-md w-5/6"></div>
      <div className="h-4 bg-slate-200 rounded-md w-4/5"></div>
    </div>
  </div>
);
