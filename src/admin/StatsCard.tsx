import React from 'react';

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color?: 'red' | 'emerald' | 'amber' | 'blue' | 'purple' | 'indigo' | 'slate';
  subtitle?: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon,
  color = 'red',
  subtitle,
}) => {
  const colorStyles = {
    red: 'bg-red-50 border-red-200 text-red-600',
    emerald: 'bg-emerald-50 border-emerald-200 text-emerald-600',
    amber: 'bg-amber-50 border-amber-200 text-amber-600',
    blue: 'bg-blue-50 border-blue-200 text-blue-600',
    purple: 'bg-purple-50 border-purple-200 text-purple-600',
    indigo: 'bg-indigo-50 border-indigo-200 text-indigo-600',
    slate: 'bg-slate-50 border-slate-200 text-slate-600',
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between">
      <div>
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">
          {title}
        </span>
        <span className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          {typeof value === 'number' ? value.toLocaleString('id-ID') : value}
        </span>
        {subtitle && <p className="text-[11px] text-slate-400 mt-1">{subtitle}</p>}
      </div>
      <div className={`p-3.5 rounded-2xl border ${colorStyles[color]}`}>
        {icon}
      </div>
    </div>
  );
};
