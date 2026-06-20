import React from 'react';
import { useApp } from '../context/AppContext';

export default function LiveTrackingView() {
  const { activeIncident, clearIncident } = useApp();

  // Fallback signature payload to preserve high-fidelity visual layout if no active broadcast exists yet
  const displayIncident = activeIncident || {
    id: "REQ-770412",
    status: "pending",
    carModel: "2019 Honda Fit Hybrid",
    location: "Mombasa Road, near Strathmore University",
    issueSummary: "Electronic shift lock stuck completely, dashboard displaying drivetrain charging warning indicator. Car immobile.",
    distance: "1.2 km away",
    motoristName: "Alex Maina"
  };

  // Determine clear UI mapping states based on the real-time status value of the incident record
  const isAccepted = displayIncident.status !== 'pending';

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 antialiased">
      
      {/* High-contrast Mobile Viewport Device Frame Container */}
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-[2.5rem] shadow-2xl relative overflow-hidden flex flex-col" style={{ height: '700px' }}>
        
        {/* LIVE STREAM TELEMETRY MAP CANVAS CONTAINER */}
        <div className="flex-1 bg-slate-200 relative" style={{ backgroundImage: 'radial-gradient(#94a3b8 1.5px, transparent 1.5px)', backgroundSize: '20px 20px' }}>
          
          {/* Animated Route Trajectory Vector Layer (Rendered only after technician accepts the row) */}
          {isAccepted && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
              <path 
                d="M 150 220 L 240 310 L 200 420" 
                fill="none" 
                stroke="#2563EB" 
                strokeWidth="4" 
                strokeDasharray="8,6" 
                className="animate-[dash_20s_linear_infinite]"
              />
            </svg>
          )}

          {/* Motorist Location Pin Anchor (Static Base Node) */}
          <div className="absolute top-[60%] left-[45%] z-10 text-center">
            <div className="w-4 h-4 bg-red-600 rounded-full border-4 border-white shadow-2xl mx-auto"></div>
            <div className="mt-1 bg-slate-900 text-white text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded shadow-sm border border-slate-800 whitespace-nowrap">
              My Breakdown Point
            </div>
          </div>

          {/* Incoming Dispatcher/Mechanic Node Pin (Appears dynamically upon state mutation) */}
          {isAccepted ? (
            <div className="absolute top-[35%] left-[50%] z-10 text-center animate-bounce">
              <div className="bg-blue-600 text-white text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded shadow-md border border-blue-700 whitespace-nowrap flex items-center gap-1">
                <span>🛠️</span> Mechanic Approaching
              </div>
              <div className="w-3 h-3 bg-blue-600 rounded-full border-2 border-white shadow-md mx-auto -mt-1"></div>
            </div>
          ) : (
            /* Pulsing Radar Ring Overlay during pending server sweeps */
            <div className="absolute top-[40%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div className="w-24 h-24 border-2 border-red-500/30 rounded-full animate-ping absolute inset-0"></div>
              <div className="w-12 h-12 border border-red-500/40 rounded-full animate-pulse bg-red-500/5 flex items-center justify-center text-xs">
                📡
              </div>
            </div>
          )}

          {/* OVERHEAD FLOATING HUD BLOCK */}
          <div className="absolute top-4 left-4 right-4 z-20 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-slate-200 flex items-center justify-between">
            <div className="text-left">
              <span className="text-[9px] uppercase tracking-widest text-slate-400 font-black">Network Monitor</span>
              <h4 className="text-xs font-black text-slate-900 mt-0.5 uppercase tracking-tight flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${isAccepted ? 'bg-blue-600' : 'bg-red-600 animate-pulse'}`}></span>
                {isAccepted ? 'Technician Secured' : 'Scanning Nearby Clusters'}
              </h4>
            </div>

            <span className="text-[10px] font-mono bg-slate-900 text-white px-2.5 py-1 rounded-md font-bold">
              {displayIncident.id}
            </span>
          </div>

        </div>

        {/* BOTTOM REAL-TIME OPERATION CONTROLLER MODAL SHEET */}
        <div className="bg-white rounded-t-[2rem] shadow-2xl p-5 border-t border-slate-100 relative z-20 shrink-0 space-y-4">
          <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto"></div>

          {isAccepted ? (
            /* TRANSIT STATUS INTERACTIVE VIEW: ENGAGED DISPATCH LOG DETAILS */
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-blue-50 border border-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-black shadow-inner shrink-0">
                  JK
                </div>
                <div className="flex-1 text-left">
                  <span className="bg-blue-100 text-blue-700 text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                    Assigned Responder
                  </span>
                  <h4 className="text-sm font-black text-slate-900 mt-0.5 tracking-tight">John Kamau</h4>
                  <p className="text-[11px] text-slate-400 font-bold uppercase mt-0.5">Kamau Jua Kali Auto Hub</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs font-black text-blue-600 font-mono">9 Mins Away</span>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Dist: 1.2km</p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl text-left text-xs text-slate-600 font-medium leading-relaxed">
                ℹ️ <span className="font-bold text-slate-800">Technician Note:</span> Dispatched with custom toolset configurations mapping to your <span className="font-bold text-slate-800">{displayIncident.carModel}</span> diagnostic symptoms signature. Keep lines clear.
              </div>

              <a 
                href="tel:0712345678"
                className="w-full block bg-slate-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all text-center shadow-md"
              >
                📞 Direct Intercom Line
              </a>
            </div>
          ) : (
            /* PENDING STATUS INTERACTIVE VIEW: RADAR SYNC BROADCAST ACTIVE */
            <div className="space-y-4 animate-fade-in">
              <div className="text-left space-y-1">
                <h4 className="text-sm font-black text-slate-900 tracking-tight">Transmitting Diagnostic Signal...</h4>
                <p className="text-xs text-slate-400 leading-normal">
                  Your request for the <span className="font-bold text-slate-700">{displayIncident.carModel}</span> is actively broadcasting to verified technicians within your local coordinate segment cell.
                </p>
              </div>

              <div className="border border-dashed border-slate-200 p-3 rounded-xl text-left bg-slate-50/50">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Active Ticket Queue Coordinates</p>
                <p className="text-xs font-semibold text-slate-600 truncate">📍 {displayIncident.location}</p>
              </div>

              <button
                type="button"
                onClick={clearIncident}
                className="w-full bg-red-50 hover:bg-red-100 border border-red-100 text-red-600 font-black text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all text-center"
              >
                Cancel Emergency Request Ticket
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}