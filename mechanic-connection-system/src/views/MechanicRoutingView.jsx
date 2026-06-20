import React from 'react';
import { useApp } from '../context/AppContext';

export default function MechanicRoutingView() {
  const { activeIncident, updateIncidentStatus, clearIncident } = useApp();

  // Safely grab the live active broadcast data or fall back to high-fidelity presentation defaults
  const displayIncident = activeIncident || {
    id: "REQ-990812",
    motoristName: "Alex Maina",
    carModel: "2019 Honda Fit Hybrid",
    location: "Mombasa Road, near Strathmore University",
    issueSummary: "Shift lock stuck completely on electronic joystick. Dashboard throws hybrid charging system warning. Immobile.",
    distance: "1.2 km away"
  };

  const handleJobCompletion = () => {
    // 1. Mark the incident as resolved in global memory
    updateIncidentStatus('resolved');
    
    alert(`Service record for ticket ${displayIncident.id || 'REQ-990812'} has been successfully resolved and committed to the database ledger.`);
    
    // 2. Clear the active tracking stream to allow new incoming dispatches
    clearIncident();
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 antialiased">
      
      {/* High-contrast Mobile Viewport Device Frame Container */}
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-[2.5rem] shadow-2xl relative overflow-hidden flex flex-col" style={{ height: '700px' }}>
        
        {/* NAVIGATIONAL LIVE RADAR RENDER CANVAS */}
        <div className="flex-1 bg-slate-200 relative" style={{ backgroundImage: 'radial-gradient(#94a3b8 1.5px, transparent 1.5px)', backgroundSize: '20px 20px' }}>
          
          {/* Active Navigation Path Polyline Overlayed using SVG Mapping */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <path 
              d="M 150 220 L 240 310 L 200 420" 
              fill="none" 
              stroke="#DC2626" 
              strokeWidth="4" 
              strokeDasharray="8,6" 
              className="animate-[dash_20s_linear_infinite]"
            />
          </svg>

          {/* Target Breakdown Destination Node (Motorist Marker) */}
          <div className="absolute top-[60%] left-[45%] z-10 text-center animate-pulse">
            <div className="w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-2xl mx-auto"></div>
            <div className="mt-1 bg-slate-900 text-white text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded shadow-sm border border-slate-800 whitespace-nowrap">
              Target: {displayIncident.motoristName || 'Alex Maina'}
            </div>
          </div>

          {/* En-Route Technician Position Core Node */}
          <div className="absolute top-[35%] left-[50%] z-10 text-center">
            <div className="bg-red-600 text-white text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded shadow-md border border-red-700 whitespace-nowrap flex items-center gap-1">
              <span>🏍️</span> My Transit Route
            </div>
            <div className="w-3 h-3 bg-red-600 rounded-full border-2 border-white shadow-md mx-auto -mt-1"></div>
          </div>

          {/* TOP FLOATING NAVIGATION TELEMETRY BAR */}
          <div className="absolute top-4 left-4 right-4 z-20 bg-slate-900 text-white p-4 rounded-2xl shadow-xl flex items-center justify-between border border-slate-800">
            <div className="flex items-center gap-3">
              <button 
                type="button"
                onClick={() => alert('Aborting active routing lines...')}
                className="text-slate-400 hover:text-white font-black text-sm pr-1 border-r border-slate-800"
              >
                ←
              </button>
              <div className="text-left">
                <p className="text-[9px] uppercase tracking-widest text-slate-400 font-black">Routing Vector Target</p>
                <h4 className="text-sm font-black text-white mt-0.5 tracking-tight truncate max-w-[160px]">
                  {displayIncident.location}
                </h4>
              </div>
            </div>
            
            <div className="text-right shrink-0 bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-xl">
              <p className="text-[11px] font-black text-red-500 font-mono tracking-tight">9 Mins</p>
              <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                {displayIncident.distance || '1.2 km'}
              </p>
            </div>
          </div>

          {/* Localized Geographic Landmark Node for Visual Layout Anchoring */}
          <div className="absolute top-1/4 left-6 opacity-30 font-mono text-[9px] font-black text-slate-600 uppercase">
            Langata Interchange Axis
          </div>
        </div>

        {/* CLIENT DOSSIER & CLOSE-OUT INTERACTION SHEET */}
        <div className="bg-white rounded-t-[2rem] shadow-2xl p-5 border-t border-slate-100 relative z-20 shrink-0 space-y-4">
          <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto"></div>

          {/* Client Core Information Block */}
          <div className="flex items-center gap-3.5 border-b border-slate-50 pb-3.5">
            <div className="w-11 h-11 bg-slate-50 border border-slate-200 text-slate-700 rounded-full flex items-center justify-center text-xs font-black shadow-inner shrink-0">
              {displayIncident.motoristName ? displayIncident.motoristName.split(' ').map(n => n[0]).join('') : 'AM'}
            </div>
            <div className="flex-1 text-left">
              <span className="text-[9px] font-black bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono uppercase tracking-wide">
                {displayIncident.id || 'REQ-990812'}
              </span>
              <h4 className="text-sm font-black text-slate-900 mt-1 tracking-tight">
                {displayIncident.motoristName || 'Alex Maina'}
              </h4>
              <p className="text-[11px] text-slate-500 font-medium mt-0.5">🚗 {displayIncident.carModel}</p>
            </div>

            {/* Direct Channel Peer-to-Peer Phone Call Anchor Link */}
            <a 
              href="tel:0712345678"
              className="bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border border-emerald-100 px-3.5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-sm"
            >
              📞 Contact
            </a>
          </div>

          {/* Live Incident Symptoms Diagnostic Log */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-left">
            <span className="text-[9px] uppercase tracking-widest font-black text-slate-400 block mb-1">
              Active Issue Diagnostic Signature
            </span>
            <p className="text-xs text-slate-700 font-semibold leading-relaxed">
              "{displayIncident.issueSummary}"
            </p>
          </div>

          {/* Central System Resolution Execution Trigger Action */}
          <button
            type="button"
            onClick={handleJobCompletion}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider py-4 rounded-xl shadow-lg shadow-red-100 transition-all text-center"
          >
            Complete Job & Mark Solved
          </button>
        </div>

      </div>
    </div>
  );
}