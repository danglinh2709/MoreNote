import React, { useState } from "react";
import { Search, Plus, Users, LayoutGrid, Building2, Code2, Rocket } from "lucide-react";

interface Space {
  id: string;
  name: string;
  description: string;
  members: number;
  icon: React.ReactNode;
  color: string;
}

const mockSpaces: Space[] = [
  { id: "1", name: "Engineering", description: "Tech specs, sprint planning, and architecture docs.", members: 12, icon: <Code2 size={24} />, color: "bg-blue-100 text-blue-600" },
  { id: "2", name: "Marketing", description: "Campaigns, brand assets, and content calendar.", members: 8, icon: <Rocket size={24} />, color: "bg-purple-100 text-purple-600" },
  { id: "3", name: "Company HQ", description: "All hands, policies, and company-wide announcements.", members: 45, icon: <Building2 size={24} />, color: "bg-orange-100 text-orange-600" },
];

const SpacesView: React.FC = () => {
  const [search, setSearch] = useState("");

  const filteredSpaces = mockSpaces.filter((space) =>
    space.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col bg-white h-full overflow-hidden font-sans border-t border-gray-100">
      <header className="px-10 pt-12 pb-2 border-b border-gray-100">
        <div className="flex items-center justify-between mb-8 max-w-5xl mx-auto w-full">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Spaces</h1>
            <p className="text-sm text-gray-500 mt-1">Organize pages by team or project.</p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-gray-50 rounded-md px-3 py-1.5 w-64 border border-transparent focus-within:border-gray-200 focus-within:bg-white transition-colors">
              <Search size={14} className="text-gray-400" />
              <input 
                value={search} 
                onChange={(e) => setSearch(e.target.value)} 
                placeholder="Search spaces..." 
                className="bg-transparent outline-none text-sm w-full placeholder-gray-400"
              />
            </div>
            <button className="flex items-center space-x-1.5 bg-gray-900 text-white rounded-md px-3 py-1.5 text-sm font-medium hover:bg-gray-800 transition-colors">
              <Plus size={14} />
              <span>New Space</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-10 py-8 custom-scrollbar">
        <div className="max-w-5xl mx-auto w-full">
          {filteredSpaces.length === 0 ? (
             <div className="flex flex-col items-center justify-center py-24 text-center">
               <LayoutGrid size={32} className="text-gray-300 mb-2" />
               <p className="text-base font-medium text-gray-900">No spaces found</p>
               <p className="text-sm text-gray-500">Create a space to start organizing with your team.</p>
             </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSpaces.map((space) => (
                <div key={space.id} className="group flex flex-col justify-between h-48 rounded-xl border border-gray-200 bg-white p-6 hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer">
                  <div>
                    <div className="flex items-center space-x-4 mb-3">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${space.color}`}>
                        {space.icon}
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 truncate">{space.name}</h3>
                    </div>
                    <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">{space.description}</p>
                  </div>
                  <div className="flex items-center space-x-1.5 text-xs font-medium text-gray-500">
                    <Users size={14} />
                    <span>{space.members} members</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SpacesView;
