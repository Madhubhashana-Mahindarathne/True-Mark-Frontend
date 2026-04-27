import { 
  UsersRound, 
  Plus, 
  MoreHorizontal,
  FolderOpen,
  Users
} from 'lucide-react';

const teams = [
  { id: 1, name: 'Sales & Marketing', members: 24, documents: 1450, color: 'bg-blue-50 text-blue-600', description: 'Handles all client contracts and marketing agreements.' },
  { id: 2, name: 'Human Resources', members: 8, documents: 320, color: 'bg-purple-50 text-purple-600', description: 'Employee onboarding, policies, and internal docs.' },
  { id: 3, name: 'Legal & Compliance', members: 5, documents: 890, color: 'bg-amber-50 text-amber-600', description: 'NDAs, partnerships, and high-security compliance.' },
  { id: 4, name: 'Operations', members: 15, documents: 560, color: 'bg-green-50 text-green-600', description: 'Vendor agreements and facility management.' },
  { id: 5, name: 'IT Department', members: 12, documents: 120, color: 'bg-indigo-50 text-indigo-600', description: 'Software licenses and hardware purchasing forms.' },
];

export const OrgAdminTeamsPage = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Team Management</h1>
          <p className="text-gray-500 text-sm mt-1">Organize users into departments and control document visibility.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-truemark-blue text-white text-sm font-semibold rounded-xl hover:bg-truemark-blue-dark transition-all shadow-md shadow-truemark-blue/20">
          <Plus size={16} /> Create Team
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {teams.map((team) => (
          <div key={team.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all p-6 group">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${team.color} shadow-sm`}>
                <UsersRound size={24} />
              </div>
              <button className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-lg transition-colors">
                <MoreHorizontal size={20} />
              </button>
            </div>
            
            <h3 className="text-lg font-bold text-truemark-navy mb-1">{team.name}</h3>
            <p className="text-sm text-gray-500 line-clamp-2 h-10">{team.description}</p>
            
            <div className="mt-6 pt-6 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-sm font-semibold text-gray-600">
                  <Users size={16} className="text-gray-400" />
                  {team.members}
                </div>
                <div className="flex items-center gap-1.5 text-sm font-semibold text-gray-600">
                  <FolderOpen size={16} className="text-gray-400" />
                  {team.documents}
                </div>
              </div>
              
              <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                  <div key={i} className="w-7 h-7 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-[9px] font-bold text-gray-600 shadow-sm">
                    U{i}
                  </div>
                ))}
                <div className="w-7 h-7 rounded-full bg-gray-50 border-2 border-white flex items-center justify-center text-[9px] font-bold text-gray-400 shadow-sm">
                  +{team.members - 3}
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Create New Team Card */}
        <button className="bg-gray-50/50 border-2 border-dashed border-gray-200 rounded-2xl p-6 flex flex-col items-center justify-center text-gray-500 hover:text-truemark-blue hover:border-truemark-blue/30 hover:bg-truemark-blue/5 transition-all min-h-[220px]">
          <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center mb-4">
            <Plus size={24} />
          </div>
          <span className="font-bold">Create New Team</span>
          <span className="text-sm mt-1 opacity-80">Setup a new department</span>
        </button>
      </div>

    </div>
  );
};
