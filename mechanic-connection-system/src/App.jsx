// src/App.jsx
import React, { useState } from 'react';
import { useApp } from './context/AppContext';

// Import your project's exact view components
import AuthView from './views/AuthView';
import MotoristHomeView from './views/MotoristHomeView';
import MechanicDiscoveryView from './views/MechanicDiscoveryView';
import LiveTrackingView from './views/LiveTrackingView';
import MechanicProfileSetupView from './views/MechanicProfileSetupView';
import MechanicDashboardView from './views/MechanicDashboardView';
import MechanicRoutingView from './views/MechanicRoutingView';

export default function App() {
  const { currentUser, logout } = useApp();
  
  // Presentation state routing controller to switch between your project views
  const [activeTab, setActiveTab] = useState('motorist-home');

  // SECURITY GUARD: If no active user session exists in Firebase, force route to AuthView
  if (!currentUser) {
    return <AuthView />;
  }

  return (
    <div className="min-h-screen bg-slate-800 pb-28 select-none">
      
      {/* Real-Time Security Session Hub Header */}
      <div className="bg-slate-900 border-b border-slate-800 p-4 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs px-6">
        <div className="flex flex-wrap items-center gap-3">
          <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></div>
          <span className="font-medium font-mono text-slate-400">
            Firebase Security Token: <strong className="text-white font-sans">{currentUser.email}</strong>
          </span>
          <span className="bg-slate-800 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider text-red-400 border border-slate-700">
            Role: {currentUser.role || 'Unassigned'}
          </span>
        </div>
        <button 
          onClick={logout} 
          className="bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white border border-red-500/30 font-bold px-3 py-1.5 rounded-lg text-[10px] tracking-wider uppercase transition-all whitespace-nowrap self-stretch sm:self-auto text-center"
        >
          Disconnect Gateway Session ⎋
        </button>
      </div>

      {/* Main App Workspace: Renders your exact project views on snapshot triggers */}
      <main className="transition-all duration-300">
        {activeTab === 'motorist-home' && <MotoristHomeView />}
        {activeTab === 'mechanic-discovery' && <MechanicDiscoveryView />}
        {activeTab === 'live-tracking' && <LiveTrackingView />}
        {activeTab === 'mechanic-profile' && <MechanicProfileSetupView />}
        {activeTab === 'mechanic-dashboard' && <MechanicDashboardView />}
        {activeTab === 'mechanic-routing' && <MechanicRoutingView />}
      </main>

      {/* FIXED DEMO PRESENTATION SYSTEM MATRIX CONTROLLER */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50 bg-slate-900/95 backdrop-blur-md border border-slate-700/60 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 max-w-4xl w-[94%] overflow-x-auto whitespace-nowrap">
        
        <div className="text-[9px] font-black uppercase text-slate-500 tracking-wider pr-3 border-r border-slate-800 shrink-0">
          SYSTEM<br/>FLOW
        </div>

        {/* 1. MOTORIST WORKFLOW BUNDLE */}
        <div className="flex items-center gap-1.5 bg-slate-950/40 p-1 rounded-xl border border-slate-800/60 shrink-0">
          <button
            onClick={() => setActiveTab('motorist-home')}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-1 ${
              activeTab === 'motorist-home' 
                ? 'bg-red-600 text-white shadow-md shadow-red-600/20' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🚗 Motorist Home
          </button>
          
          <button
            onClick={() => setActiveTab('mechanic-discovery')}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-1 ${
              activeTab === 'mechanic-discovery' 
                ? 'bg-red-600 text-white shadow-md shadow-red-600/20' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🔍 Discovery
          </button>
        </div>

        {/* 2. LIVE REAL-TIME MAP TRACKING (SHARED INTERFACE) */}
        <button
          onClick={() => setActiveTab('live-tracking')}
          className={`px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-1.5 shrink-0 ${
            activeTab === 'live-tracking' 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <span>📍</span> Live Tracking
        </button>

        {/* 3. MECHANIC OPERATIONAL WORKFLOW BUNDLE */}
        <div className="flex items-center gap-1.5 bg-slate-950/40 p-1 rounded-xl border border-slate-800/60 shrink-0">
          <button
            onClick={() => setActiveTab('mechanic-profile')}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-1 ${
              activeTab === 'mechanic-profile' 
                ? 'bg-amber-500 text-slate-950 font-extrabold shadow-md' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            📋 Profile Onboard
          </button>

          <button
            onClick={() => setActiveTab('mechanic-dashboard')}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-1 ${
              activeTab === 'mechanic-dashboard' 
                ? 'bg-slate-100 text-slate-900 font-extrabold shadow-md' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🔧 Tech Dashboard
          </button>

          <button
            onClick={() => setActiveTab('mechanic-routing')}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-1 ${
              activeTab === 'mechanic-routing' 
                ? 'bg-emerald-600 text-white font-extrabold shadow-md shadow-emerald-600/20' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🗺️ Tech Routing
          </button>
        </div>

      </div>

    </div>
  );
}