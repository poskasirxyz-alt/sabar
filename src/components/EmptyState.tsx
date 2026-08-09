import React from 'react';
import { Newspaper } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'Belum Ada Berita',
  description = 'Berita dalam kategori ini belum tersedia atau masih dalam penyuntingan redaksi.',
  icon,
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-12 bg-white rounded-2xl border border-dashed border-slate-300 my-6">
      <div className="p-4 bg-slate-100 text-slate-400 rounded-full mb-4">
        {icon || <Newspaper className="w-10 h-10" />}
      </div>
      <h3 className="text-lg font-bold text-slate-800 mb-1">{title}</h3>
      <p className="text-sm text-slate-500 max-w-md">{description}</p>
    </div>
  );
};
