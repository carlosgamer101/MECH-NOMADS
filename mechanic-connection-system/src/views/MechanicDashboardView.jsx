import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function MechanicDashboardView() {
  const { activeIncident, updateIncidentStatus, clearIncident } = useApp();
  const [isOnline, setIsOnline] = useState(true);

  // Check if there is an active broadcast packet waiting to be accepted by a technician
  const hasPendingRequest = activeIncident && activeIncident.status === 'pending';

  const handleAcceptJob = () => {
    if (!activeIncident) return;
    
    // Update the global incident status to 'accepted'
    // In a database setup, this triggers a SQL UPDATE or API PUT request to lock the row
    updateIncidentStatus('accepted');
    
    alert(`Job ${activeIncident.id} successfully secured! Committing dispatch routing telemetry vectors to the ledger.`);
  };

  const handleDeclineJob = () => {
    if (window.confirm("Decline this emergency ticket? It will immediately recirculate back into the surrounding radial technician pool.")) {
      // Clear the incident locally for this view or reset it
      clearIncident();
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 antialiased">
      
      {/* High-contrast Mobile Viewport Device Frame Container */}
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-[2.5rem] shadow-2xl relative overflow-hidden flex flex-col" style={{ height: '700px' }}>
        
        {/* TOP STATUS CONTROL HEADER */}
        <div className="bg-slate-900 text-white p-5 pt-7 shrink-0 rounded-b-[2rem] shadow-md border-b border-slate-800 space-y-4">
          <div className="flex justify-between items-center">
            <div className="text-left">
              <span className="text-[9px] uppercase tracking-widest font-black text-slate-400">Technician Terminal</span>
              <h3 className="text-base font-black tracking-tight mt-0.5 text-white">John Kamau</h3>
            </div>

            {/* RADAR SWITCH INTERACTION TOGGLE */}
            <button
              type="button"
              onClick={() => setIsOnline(!isOnline)}
              className={`px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-2 border transition-all ${
                isOnline 
                  ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-sm shadow-emerald-500/10' 
                  : 'bg-slate-800 border-slate-700 text-slate-400'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`}></span>
              {isOnline ? 'Radar Online' : 'Radar Offline'}
            </button>
          </div>

          {/* PERFORMANCE METROLOGY GRID BLOCK */}
          <div className="grid grid-cols-3 gap-2 text-center pt-1">
            <div className="bg-slate-800/60 border border-slate-800 p-2.5 rounded-xl">
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Jobs Today</p>
              <p className="text-sm font-black text-white mt-0.5">3</p>
            </div>
            <div className="bg-slate-800/60 border border-slate-800 p-2.5 rounded-xl">
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Rating</p>
              <p className="text-sm font-black text-amber-400 mt-0.5">★ 4.9</p>
            </div>
            <div className="bg-slate-800/60 border border-slate-800 p-2.5 rounded-xl">
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Est. KSh</p>
              <p className="text-sm font-black text-red-400 mt-0.5">4,500</p>
            </div>
          </div>
        </div>

        {/* BACKGROUND MAP SIMULATION CORE CANVAS */}
        <div className="flex-1 bg-slate-200 relative" style={{ backgroundImage: 'radial-gradient(#94a3b8 1.5px, transparent 1.5px)', backgroundSize: '20px 20px' }}>
          
          {isOnline ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center pointer-events-none">
              {!hasPendingRequest && (
                <div className="space-y-2 animate-pulse">
                  <div className="w-14 h-14 bg-red-100 border border-red-200 text-red-600 text-xl rounded-full flex items-center justify-center mx-auto shadow-md">
                    🛰️
                  </div>
                  <h4 className="text-xs font-black text-slate-800 uppercase tracking-wide">Listening for Incoming Payloads</h4>
                  <p className="text-[11px] text-slate-400 max-w-xs leading-normal">
                    Scanning live roadside breakdown broadcasts across the Nairobi radial segment grid...
                  </p>
                </div>
              )}
            </div>
          ) : (
            /* System Offline Context Shield State */
            <div className="absolute inset-0 bg-slate-100/70 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center">
              <div className="space-y-1">
                <span className="text-2xl block opacity-40">💤</span>
                <h4 className="text-xs font-black text-slate-500 uppercase tracking-wide">Terminal Sleep Mode</h4>
                <p className="text-[11px] text-slate-400 max-w-xs">Flip availability switch back to online configuration to receive direct emergency roadside dispatch jobs.</p>
              </div>
            </div>
          )}

          {/* Map Grid Static Text Elements */}
          <div className="absolute bottom-6 left-6 opacity-20 font-mono text-[9px] font-bold text-slate-900 uppercase">
            Depot Grid Base: Grogan Rd
          </div>

          {/* INCOMING REQUEST PAYLOAD FLOATING OVERLAY MODAL SHEET */}
          {isOnline && hasPendingRequest && (
            <div className="absolute inset-x-4 bottom-4 z-30 bg-white border border-slate-200 rounded-[2rem] shadow-2xl p-5 border-t-4 border-t-red-600 animate-slide-up space-y-4">
              
              {/* Alert Segment Banner Header */}
              <div className="flex justify-between items-start border-b border-slate-100 pb-2.5">
                <div className="text-left">
                  <span className="bg-red-50 text-red-600 text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider border border-red-100">
                    ⚠️ Immediate Assistance Broadcast
                  </span>
                  <h4 className="text-base font-black text-slate-900 mt-1.5 tracking-tight">
                    {activeIncident.carModel}
                  </h4>
                  <p className="text-[11px] font-bold text-slate-400 uppercase mt-0.5">
                    📍 {activeIncident.location}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs font-black text-slate-900 bg-slate-100 px-2 py-1 rounded-lg font-mono">
                    {activeIncident.distance}
                  </span>
                </div>
              </div>

              {/* Transmitted Incident Diagnostics Block */}
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-left">
                <p className="text-[9px] uppercase tracking-widest font-black text-slate-400 mb-1">
                  Motorist Symptoms Payload ({activeIncident.motoristName})
                </p>
                <p className="text-xs text-slate-700 font-semibold leading-relaxed">
                  "{activeIncident.issueSummary}"
                </p>
              </div>

              {/* Functional Dual Execution Trigger Anchors */}
              <div className="grid grid-cols-3 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleDeclineJob}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-black text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all text-center border border-slate-200"
                >
                  Decline
                </button>
                <button
                  type="button"
                  onClick={handleAcceptJob}
                  className="col-span-2 bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider py-3.5 rounded-xl shadow-lg shadow-red-100 transition-all text-center"
                >
                  Accept Dispatch Job
                </button>
              </div>

            </div>
          )}

          {/* Contextual warning if an incident was accepted but technician is looking at dashboard */}
          {isOnline && activeIncident && activeIncident.status !== 'pending' && (
            <div className="absolute inset-x-4 bottom-4 z-30 bg-slate-900 text-white border border-slate-800 rounded-[2rem] shadow-2xl p-5 text-left space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-amber-400 uppercase tracking-wider">🔒 Job In Progress</span>
                <span className="text-[10px] font-mono text-slate-400">{activeIncident.id}</span>
              </div>
              <p className="text-xs text-slate-300">
                You have accepted the ticket for the <span className="font-bold text-white">{activeIncident.carModel}</span>. Proceed to the Live Routing interface to navigate to the vehicle coordinates.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}