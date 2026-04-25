import React from 'react';
import { Users, CheckCircle, Shield, Star } from 'lucide-react';

interface StatsProps {
  total: number;
  active: number;
  defaultProfileName: string;
}

export const SenderProfileStats: React.FC<StatsProps> = ({ total, active, defaultProfileName }) => {
  const stats = [
    { label: 'Total Profiles', value: total, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active Profiles', value: active, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Verified Domains', value: 2, icon: Shield, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Default Profile', value: defaultProfileName, icon: Star, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center ${stat.color}`}>
            <stat.icon size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">{stat.label}</p>
            <p className="text-xl font-bold text-truemark-navy">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
