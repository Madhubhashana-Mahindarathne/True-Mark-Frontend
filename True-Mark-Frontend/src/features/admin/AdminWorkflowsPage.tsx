import { GitMerge, Plus } from 'lucide-react';

export const AdminWorkflowsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Workflows & Routing</h1>
          <p className="text-sm font-medium text-gray-500 mt-1">Configure automated routing rules and multi-step approvals.</p>
        </div>
        <button className="bg-truemark-blue text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-truemark-blue/20">
          <Plus size={18} />
          Create Workflow
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-12 text-center flex flex-col items-center justify-center">
        <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center text-truemark-blue mb-6">
          <GitMerge size={40} />
        </div>
        <h2 className="text-xl font-black text-truemark-navy mb-2">No Global Workflows Configured</h2>
        <p className="text-gray-500 max-w-md mx-auto text-sm">Create conditional routing paths, approval chains, and automated triggers to streamline organization operations.</p>
        <button className="mt-8 bg-white border border-gray-200 text-truemark-navy px-6 py-3 rounded-xl font-bold shadow-sm hover:border-truemark-blue transition-all">
          Explore Workflow Builder
        </button>
      </div>
    </div>
  );
};
