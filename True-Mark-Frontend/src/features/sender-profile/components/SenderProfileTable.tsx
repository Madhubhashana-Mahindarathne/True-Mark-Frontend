import React, { useState } from 'react';
import { MoreVertical, Edit2, Trash2, Star, Search, Filter } from 'lucide-react';
import type { SenderProfile } from '../types';

interface TableProps {
  profiles: SenderProfile[];
  onEdit: (profile: SenderProfile) => void;
  onDelete: (id: string) => void;
  onSetDefault: (id: string) => void;
}

export const SenderProfileTable: React.FC<TableProps> = ({ profiles, onEdit, onDelete, onSetDefault }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const filteredProfiles = profiles.filter(p => 
    p.profileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.senderEmail.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Table Toolbar */}
      <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between gap-4">
        <div className="relative max-w-md w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text"
            placeholder="Search profiles..."
            className="w-full pl-11 pr-4 py-2 rounded-xl border border-gray-200 focus:border-truemark-blue focus:ring-1 focus:ring-truemark-blue outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-xl border border-gray-200 flex items-center gap-2 text-sm font-bold text-truemark-navy hover:bg-gray-50 transition-all">
            <Filter size={18} />
            Filters
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Profile Info</th>
              <th className="px-6 py-4">Sender Details</th>
              <th className="px-6 py-4">Organization</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Default</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredProfiles.map((profile) => (
              <tr key={profile.id} className="hover:bg-gray-50/50 transition-colors group">
                <td className="px-6 py-5">
                  <div className="font-bold text-truemark-navy">{profile.profileName}</div>
                  <div className="text-xs text-gray-400">Updated {new Date(profile.lastUpdated).toLocaleDateString()}</div>
                </td>
                <td className="px-6 py-5">
                  <div className="font-medium text-truemark-navy">{profile.senderName}</div>
                  <div className="text-sm text-gray-500">{profile.senderEmail}</div>
                </td>
                <td className="px-6 py-5 text-sm text-gray-500">
                  {profile.organization}
                </td>
                <td className="px-6 py-5">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    profile.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {profile.status}
                  </span>
                </td>
                <td className="px-6 py-5">
                  {profile.isDefault ? (
                    <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                      <Star size={16} fill="currentColor" />
                      Default
                    </div>
                  ) : (
                    <button 
                      onClick={() => onSetDefault(profile.id)}
                      className="text-xs font-bold text-gray-400 hover:text-truemark-blue transition-colors"
                    >
                      Set Default
                    </button>
                  )}
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="relative">
                    <button 
                      onClick={() => setActiveMenu(activeMenu === profile.id ? null : profile.id)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-400"
                    >
                      <MoreVertical size={20} />
                    </button>
                    {activeMenu === profile.id && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 z-30 py-2 animate-in fade-in zoom-in-95 duration-200">
                        <button 
                          onClick={() => { onEdit(profile); setActiveMenu(null); }}
                          className="w-full px-4 py-2 text-left text-sm flex items-center gap-2 hover:bg-gray-50 text-truemark-navy"
                        >
                          <Edit2 size={16} /> Edit Profile
                        </button>
                        <button 
                          onClick={() => { onDelete(profile.id); setActiveMenu(null); }}
                          className="w-full px-4 py-2 text-left text-sm flex items-center gap-2 hover:bg-gray-50 text-red-600"
                        >
                          <Trash2 size={16} /> Delete
                        </button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredProfiles.length === 0 && (
        <div className="py-20 text-center">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="text-gray-300" size={40} />
          </div>
          <h3 className="text-xl font-bold text-truemark-navy mb-2">No profiles found</h3>
          <p className="text-gray-400">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
};
