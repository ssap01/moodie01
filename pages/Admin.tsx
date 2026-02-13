
import React, { useState } from 'react';
import { MOCK_MOVIES } from '../constants';

const Admin: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'MOVIES' | 'USERS'>('MOVIES');

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 md:py-20 animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 md:mb-16 gap-6">
        <h2 className="serif text-4xl md:text-5xl">Dashboard <span className="text-xs md:text-sm italic opacity-40 font-sans tracking-widest ml-0 sm:ml-4 block sm:inline">admin_v1.0</span></h2>
        <div className="flex border border-black/10 w-full sm:w-auto">
          <button 
            onClick={() => setActiveTab('MOVIES')}
            className={`flex-1 sm:flex-none px-6 md:px-8 py-3 text-[9px] md:text-[10px] tracking-widest uppercase transition-all ${activeTab === 'MOVIES' ? 'bg-black text-[#D8D5CF]' : 'hover:bg-black/5'}`}
          >
            Movies
          </button>
          <button 
            onClick={() => setActiveTab('USERS')}
            className={`flex-1 sm:flex-none px-6 md:px-8 py-3 text-[9px] md:text-[10px] tracking-widest uppercase transition-all ${activeTab === 'USERS' ? 'bg-black text-[#D8D5CF]' : 'hover:bg-black/5'}`}
          >
            Users
          </button>
        </div>
      </div>

      {activeTab === 'MOVIES' ? (
        <div className="space-y-8">
          <div className="flex justify-between items-center">
            <h3 className="serif text-xl md:text-2xl italic">Movie Inventory</h3>
            <button className="bg-black text-[#D8D5CF] px-4 md:px-6 py-2 text-[8px] md:text-[10px] tracking-widest uppercase">Add Entry</button>
          </div>
          <div className="overflow-x-auto -mx-6 sm:mx-0">
            <div className="min-w-[600px] px-6 sm:px-0">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-black/10 text-[9px] md:text-[10px] tracking-widest uppercase opacity-40">
                    <th className="py-4 font-normal">Title</th>
                    <th className="py-4 font-normal">Genre</th>
                    <th className="py-4 font-normal">Rating</th>
                    <th className="py-4 font-normal">Year</th>
                    <th className="py-4 font-normal text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-xs md:text-sm">
                  {MOCK_MOVIES.map(movie => (
                    <tr key={movie.id} className="border-b border-black/5 hover:bg-black/5 transition-colors">
                      <td className="py-6 italic serif text-base md:text-lg">{movie.titleEn}</td>
                      <td className="py-6 text-[10px] md:text-xs uppercase tracking-wider">{movie.genre.join(', ')}</td>
                      <td className="py-6">{movie.rating}</td>
                      <td className="py-6">{movie.year}</td>
                      <td className="py-6 text-right">
                        <button className="text-[8px] md:text-[10px] uppercase tracking-widest opacity-40 hover:opacity-100 ml-4">Edit</button>
                        <button className="text-[8px] md:text-[10px] uppercase tracking-widest text-red-400 hover:text-red-600 ml-4">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mb-12">
            <div className="bg-white/40 p-6 md:p-8 border border-black/5">
              <div className="text-[9px] md:text-[10px] uppercase tracking-widest opacity-40 mb-2">Total Curators</div>
              <div className="serif text-4xl md:text-5xl">1,204</div>
            </div>
            <div className="bg-white/40 p-6 md:p-8 border border-black/5">
              <div className="text-[9px] md:text-[10px] uppercase tracking-widest opacity-40 mb-2">Avg Login/Month</div>
              <div className="serif text-4xl md:text-5xl">14.2</div>
            </div>
            <div className="bg-white/40 p-6 md:p-8 border border-black/5 sm:col-span-2 md:col-span-1">
              <div className="text-[9px] md:text-[10px] uppercase tracking-widest opacity-40 mb-2">Inactive Curators</div>
              <div className="serif text-4xl md:text-5xl text-red-900/60">42</div>
            </div>
          </div>
          
          <div className="overflow-x-auto -mx-6 sm:mx-0">
            <div className="min-w-[600px] px-6 sm:px-0">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-black/10 text-[9px] md:text-[10px] tracking-widest uppercase opacity-40">
                    <th className="py-4 font-normal">Curator ID</th>
                    <th className="py-4 font-normal">Login Count</th>
                    <th className="py-4 font-normal">Rated Count</th>
                    <th className="py-4 font-normal">Last Active</th>
                    <th className="py-4 font-normal text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="text-xs md:text-sm">
                  {[1, 2, 3, 4, 5].map(id => (
                    <tr key={id} className="border-b border-black/5 hover:bg-black/5 transition-colors">
                      <td className="py-6 font-mono text-[10px] md:text-xs">moodie_user_00{id}</td>
                      <td className="py-6">{Math.floor(Math.random() * 50)}</td>
                      <td className="py-6">{Math.floor(Math.random() * 20)}</td>
                      <td className="py-6 opacity-60 italic">2024-05-2{id}</td>
                      <td className="py-6 text-right">
                        <span className={`text-[7px] md:text-[8px] uppercase tracking-widest px-2 py-1 ${id % 3 === 0 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                          {id % 3 === 0 ? 'Inactive' : 'Active'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
