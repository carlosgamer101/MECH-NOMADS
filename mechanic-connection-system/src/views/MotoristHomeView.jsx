import React, { useState } from 'react';

export default function MotoristHomeView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Quick-select issue tags based on common Kenyan roadside emergency scenarios
  const quickCategories = [
    { label: "Engine Failure", icon: "🔧" },
    { label: "Electrical / Battery", icon: "⚡" },
    { label: "Flat Tire / Suspension", icon: "🚗" },
    { label: "Brake Diagnostic", icon: "🛑" }
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 antialiased">
      
      {/* High-contrast Mobile Viewport Device Frame Container */}
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-[2.5rem] shadow-2xl relative overflow-hidden flex flex-col" style={{ height: '700px' }}>
        
        {/* INTERACTIVE FULL-SCREEN GEOLOCATION MAP CANVAS */}
        <div className="flex-1 bg-slate-200 relative" style={{ backgroundImage: 'radial-gradient(#94a3b8 1.5px, transparent 1.5px)', backgroundSize: '20px 20px' }}>
          
          {/* Top Floating Control Bar */}
          <div className="absolute top-4 left-4 right-4 z-20 flex justify-between items-center">
            {/* Hamburger Button Anchor */}
            <button 
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="bg-white hover:bg-slate-50 text-slate-800 p-3 rounded-xl shadow-md border border-slate-200 font-bold transition-all text-sm"
            >
              ☰
            </button>
            
            {/* Live GPS Lock Indicator */}
            <div className="bg-slate-900 text-white px-3 py-1.5 rounded-full shadow-md text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 border border-slate-800">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
              GPS Core: Nairobi Locked
            </div>
          </div>

          {/* Motorist Current Location Geocentric Blue Marker Anchor */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 text-center">
            <div className="w-5 h-5 bg-blue-600 rounded-full border-4 border-white shadow-2xl animate-pulse mx-auto"></div>
            <div className="mt-1.5 bg-slate-900 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded shadow-md whitespace-nowrap border border-slate-800">
              My Breakdown Site
            </div>
          </div>

          {/* Simulated Map Secondary Elements for Board Presentation Context */}
          <div className="absolute top-1/3 left-1/4 opacity-40 font-mono text-[9px] text-slate-500 font-bold uppercase tracking-wide">
            Mombasa Road Axis
          </div>
          <div className="absolute bottom-1/3 right-1/4 opacity-40 font-mono text-[9px] text-slate-500 font-bold uppercase tracking-wide">
            Westlands Bypass
          </div>
        </div>

        {/* COLLAPSIBLE OPERATIONAL BOTTOM SHEET PANEL */}
        <div className="bg-white rounded-t-[2rem] shadow-2xl p-5 border-t border-slate-100 relative z-20 shrink-0">
          {/* Structural Drag Handle Accent */}
          <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto mb-4"></div>
          
          <div className="mb-4">
            <h3 className="text-base font-black text-slate-900 tracking-tight">Emergency Technician Dispatch</h3>
            <p className="text-xs text-slate-500 mt-0.5">Instantly map verified local Jua Kali engineering networks within 5km.</p>
          </div>

          {/* Core Issue Searching Bar Widget */}
          <div className="relative mb-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Type problem details (e.g., electronic lock stuck)..."
              className="w-full pl-10 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-red-600 focus:bg-white transition-all placeholder-slate-400"
            />
            <span className="absolute left-3.5 top-3.5 text-sm text-slate-400">🔍</span>
          </div>

          {/* Quick Filter Tag Array Matrix */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            {quickCategories.map((cat, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSearchQuery(cat.label)}
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-[11px] font-bold text-slate-700 hover:bg-red-50 hover:border-red-200 hover:text-red-600 flex items-center gap-2 transition-all text-left"
              >
                <span>{cat.icon}</span>
                <span className="truncate">{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Execution Primary Call-to-Action Dispatch Route Trigger */}
          <button
            type="button"
            onClick={() => alert('Initiating surrounding radial search query parameters...')}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider py-4 rounded-xl shadow-lg shadow-red-100 transition-all text-center"
          >
            Scan Spatial Assistance Radius
          </button>
        </div>

        {/* INTERACTIVE NAVIGATION HAMBURGER DRAWER SLIDE OUT OVERLAY */}
        {isDrawerOpen && (
          <div className="absolute inset-0 z-50 flex">
            {/* Matte Backdrop Shield Blur click closer */}
            <div 
              onClick={() => setIsDrawerOpen(false)} 
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
            />
            
            {/* Sidebar Content Block Drawer Panel */}
            <div className="relative w-64 max-w-xs bg-slate-900 text-white h-full shadow-2xl flex flex-col justify-between p-5 border-r border-slate-800 animate-slide-in">
              <div>
                <div className="flex justify-between items-center pb-5 border-b border-slate-800 mb-5">
                  <span className="text-sm font-black text-red-500 uppercase tracking-wider">Client Control Room</span>
                  <button onClick={() => setIsDrawerOpen(false)} className="text-slate-400 hover:text-white font-bold text-sm">✕</button>
                </div>

                <nav className="space-y-1.5 text-xs font-bold">
                  <button className="w-full text-left p-3 rounded-xl bg-red-600 text-white flex items-center gap-2">
                    <span>🚗</span> Request Active Radar
                  </button>
                  <button className="w-full text-left p-3 text-slate-300 hover:bg-slate-800 rounded-xl flex items-center gap-2 transition-all">
                    <span>📜</span> Transaction Log Archives
                  </button>
                  <button className="w-full text-left p-3 text-slate-300 hover:bg-slate-800 rounded-xl flex items-center gap-2 transition-all">
                    <span>⚙️</span> Vehicle Management Profile
                  </button>
                </nav>
              </div>

              <div className="border-t border-slate-800 pt-4">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Authorized Motorist Token</p>
                <p className="text-[11px] font-mono text-slate-400 font-medium truncate mt-0.5">USR-189725-NAIROBI</p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}