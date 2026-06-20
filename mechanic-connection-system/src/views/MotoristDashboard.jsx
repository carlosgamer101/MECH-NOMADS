import React, { useState } from 'react';

export default function MotoristDashboard() {
  const [selectedIssue, setSelectedIssue] = useState('Engine Failure');

  const issueTypes = [
    'Engine Failure', 'Tire Replacement', 'Battery Problem', 
    'Overheating', 'Brake Issue', 'Other Roadside'
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex antialiased">
      
      {/* Universal Brand Sidebar Drawer Panel */}
      <aside className="w-64 bg-red-600 text-white flex flex-col justify-between shrink-0 shadow-xl">
        <div>
          {/* Brand Header */}
          <div className="p-6 border-b border-white/10 flex items-center space-x-2">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
            </svg>
            <span className="text-lg font-black tracking-tight">Mechnomads</span>
          </div>
          
          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            <p className="text-[10px] uppercase tracking-wider font-bold text-red-200 px-3 mb-2">Navigation</p>
            <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-semibold bg-white/10 text-white text-left transition-all">
              <span>📍 Discovery Map</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-100 hover:bg-white/5 text-left transition-all">
              <span>🔧 Mechanic Details</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-100 hover:bg-white/5 text-left transition-all">
              <span>🚨 Service Request</span>
            </button>
            
            <p className="text-[10px] uppercase tracking-wider font-bold text-red-200 px-3 pt-4 mb-2">Account</p>
            <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-100 hover:bg-white/5 text-left transition-all">
              <span>🕒 Past Transactions</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-100 hover:bg-white/5 text-left transition-all">
              <span>🔔 Notifications</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-100 hover:bg-white/5 text-left transition-all">
              <span>💡 Help & Support</span>
            </button>
          </nav>
        </div>

        {/* Persistent Bottom Logout Anchor Button */}
        <div className="p-4 border-t border-white/10">
          <button className="w-full py-2.5 bg-red-800 hover:bg-red-900 text-white font-bold text-xs rounded-xl uppercase tracking-wider transition-all">
            Logout
          </button>
        </div>
      </aside>

      {/* Main Panel Content Container */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header Section Context Layout */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center shadow-sm">
          <div className="relative w-96">
            <input 
              type="text" 
              placeholder="Search mechanics, services, locations..." 
              className="w-full pl-4 pr-10 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-red-500"
            />
          </div>
          <div className="flex items-center space-x-4">
            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
            <span className="text-xs font-bold text-slate-600">Motorist Mode</span>
          </div>
        </header>

        {/* Content Checkout Panel View Layout */}
        <main className="flex-1 overflow-y-auto p-8 max-w-5xl w-full mx-auto">
          <h2 className="text-xl font-black text-slate-900 mb-6">Confirm Service Request</h2>

          {/* Top Level Target Professional Quick Details Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between shadow-sm mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-slate-100 border border-slate-200 rounded-full flex items-center justify-center font-bold text-slate-700">
                RF
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-bold text-slate-900">Ricardo Fuentes</h3>
                  <span className="text-[10px] font-black bg-red-50 text-red-600 px-2 py-0.5 rounded-md uppercase border border-red-100">Top Rated</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">⭐ 4.9 · 📍 2.3 mi away · 🕒 ETA ~12 min</p>
                <p className="text-[11px] text-slate-400 mt-1">Specialties: Engine, Electrical, Tire & General Roadside</p>
              </div>
            </div>
            <span className="text-xs font-bold text-red-600 hover:underline cursor-pointer">View Details</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left 2 Columns: Issue Intake & Description Forms */}
            <div className="md:col-span-2 space-y-6">
              
              {/* Grid Selector Frame */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">Issue Type</h4>
                <div className="grid grid-cols-2 gap-3">
                  {issueTypes.map((issue) => (
                    <button
                      key={issue}
                      onClick={() => setSelectedIssue(issue)}
                      className={`p-3.5 rounded-xl text-xs font-bold text-left border transition-all flex items-center justify-between ${
                        selectedIssue === issue 
                          ? 'border-red-600 bg-red-50 text-red-700 ring-1 ring-red-600' 
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span>{issue}</span>
                      <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                        selectedIssue === issue ? 'border-red-600 bg-red-600' : 'border-slate-300'
                      }`}>
                        {selectedIssue === issue && <span className="w-1.5 h-1.5 bg-white rounded-full"></span>}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Text Area Description Block */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">Describe the Problem</h4>
                <textarea
                  rows="3"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-800 focus:outline-none focus:border-red-500 transition-all placeholder:text-slate-400"
                  placeholder="Tell the mechanic what happened — sounds, warning lights, context details..."
                ></textarea>
              </div>
            </div>

            {/* Right Column: Vehicle & Location Details Meta Blocks */}
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">Vehicle Details</h4>
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Make & Model</label>
                    <input type="text" defaultValue="2019 Honda Fit Hybrid (GP5)" className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Color</label>
                    <input type="text" defaultValue="Pearl White" className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium" />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">Your Location</h4>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 flex items-start space-x-2">
                  <span className="text-red-600 mt-0.5">📍</span>
                  <span>Ngong Road, near Coptic Hospital, Nairobi</span>
                </div>
              </div>
            </div>
          </div>

          {/* Persistent Request Summary Checkout Action Footer */}
          <div className="mt-6 bg-red-50/50 border border-red-100 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="text-xs space-y-1">
              <p className="font-bold text-slate-900">Request Summary</p>
              <p className="text-slate-600">Mechanic: <strong className="text-slate-900 font-semibold">Ricardo Fuentes</strong> · Issue: <strong className="text-slate-900 font-semibold">{selectedIssue}</strong></p>
            </div>
            <div className="flex items-center space-x-4 w-full md:w-auto justify-between md:justify-end">
              <span className="text-xs text-slate-500 font-bold hover:underline cursor-pointer">Cancel</span>
              <button 
                onClick={() => alert("Booking Sent to Mechanic Profile!")}
                className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md uppercase tracking-wider transition-all"
              >
                Confirm & Book Mechanic
              </button>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}