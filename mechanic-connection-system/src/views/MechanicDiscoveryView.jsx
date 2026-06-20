import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function MechanicDiscoveryView() {
  const { createIncidentPayload, activeIncident, clearIncident } = useApp();

  // Controlled form states capturing motorist diagnostic inputs
  const [carModel, setCarModel] = useState('2019 Honda Fit Hybrid');
  const [issueSummary, setIssueSummary] = useState(
    'Electronic shift lock stuck completely, dashboard displaying drivetrain charging warning indicator. Car immobile.'
  );
  const [subsystem, setSubsystem] = useState('hybrid'); // mechanical | electrical | hybrid | brakes
  const [isBroadcasting, setIsBroadcasting] = useState(false);

  const handleBroadcastSubmission = (e) => {
    e.preventDefault();
    if (!carModel.trim() || !issueSummary.trim()) return;

    setIsBroadcasting(true);

    // Simulate network latency for broadcasting to surrounding cells
    setTimeout(() => {
      setIsBroadcasting(false);
      
      // Inject data packet directly into the central context storage
      createIncidentPayload({
        motoristName: "Alex Maina",
        carModel: carModel,
        issueSummary: issueSummary,
        subsystem: subsystem,
        location: "Mombasa Road, near Strathmore University",
        distance: "1.2 km away"
      });

    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 antialiased">
      
      {/* High-contrast Mobile Viewport Device Frame Container */}
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-[2.5rem] shadow-2xl relative overflow-hidden flex flex-col" style={{ height: '700px' }}>
        
        {/* SCROLLABLE FORM COMPONENT FRAME */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          
          <div className="text-left border-b border-slate-100 pb-3 mt-4">
            <h3 className="text-lg font-black text-slate-900 tracking-tight">Broadcast Diagnostics</h3>
            <p className="text-xs text-slate-500 mt-0.5">Specify vehicle payload signatures to index specialized radial mechanics.</p>
          </div>

          {activeIncident ? (
            /* ACTIVE RADAR BROADCAST SUCCESS SCREEN */
            <div className="space-y-4 p-5 bg-slate-900 text-white rounded-2xl text-left animate-fade-in shadow-xl border border-slate-800">
              <div className="flex items-center justify-between">
                <span className="bg-red-600 text-white text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-widest animate-pulse">
                  📡 Live Signal
                </span>
                <span className="font-mono text-xs text-slate-400 font-bold">
                  {activeIncident.id}
                </span>
              </div>
              
              <div className="space-y-1">
                <h4 className="text-sm font-black text-white">{activeIncident.carModel}</h4>
                <p className="text-[11px] text-slate-400">📍 {activeIncident.location}</p>
              </div>

              <div className="bg-slate-800 border border-slate-700/60 p-3 rounded-xl text-xs text-slate-300 font-medium leading-relaxed">
                "{activeIncident.issueSummary}"
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide text-center">
                  Packet successfully broadcast to local technician streams.
                </p>
                <button
                  type="button"
                  onClick={clearIncident}
                  className="w-full mt-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-black text-[10px] uppercase tracking-widest py-2.5 rounded-xl transition-all text-center"
                >
                  Recall Signal Broadcast
                </button>
              </div>
            </div>
          ) : (
            /* DIAGNOSTIC CAPTURE FORM */
            <form onSubmit={handleBroadcastSubmission} className="space-y-4">
              
              {/* Field 1: Vehicle Asset Model */}
              <div className="text-left">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                  Vehicle Asset Model / Variant
                </label>
                <input
                  type="text"
                  required
                  value={carModel}
                  onChange={(e) => setCarModel(e.target.value)}
                  placeholder="e.g., 2015 Nissan X-Trail"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-red-600 focus:bg-white transition-all"
                />
              </div>

              {/* Field 2: Target Subsystem Radio Group Selector Matrix */}
              <div className="text-left">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
                  Primary Faulting Core Subsystem
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'mechanical', label: '⚙️ Mechanical' },
                    { id: 'electrical', label: '⚡ Electrical' },
                    { id: 'hybrid', label: '🔋 Hybrid Drive' },
                    { id: 'brakes', label: '🛑 Suspension' },
                  ].map((sys) => (
                    <button
                      key={sys.id}
                      type="button"
                      onClick={() => setSubsystem(sys.id)}
                      className={`p-3 text-left border rounded-xl text-xs transition-all ${
                        subsystem === sys.id
                          ? 'border-red-600 bg-red-50/50 text-red-700 font-black'
                          : 'border-slate-200 bg-slate-50 text-slate-600 font-bold'
                      }`}
                    >
                      {sys.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Field 3: Narrative Diagnostic Symptom Summary Box */}
              <div className="text-left">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                  Narrative Diagnostic Symptom Summary
                </label>
                <textarea
                  required
                  rows="4"
                  value={issueSummary}
                  onChange={(e) => setIssueSummary(e.target.value)}
                  placeholder="Describe the vehicle symptoms precisely..."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-red-600 focus:bg-white transition-all resize-none leading-relaxed"
                ></textarea>
              </div>

              {/* Central Trigger Action Anchor */}
              <button
                type="submit"
                disabled={isBroadcasting}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider py-4 rounded-xl shadow-lg shadow-red-100 transition-all text-center flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
              >
                {isBroadcasting ? (
                  <>📡 Initializing Cell Broadcast...</>
                ) : (
                  <>Broadcast Emergency Request ⚡</>
                )}
              </button>

            </form>
          )}

          {/* Educational systemic optimization contextual prompt block */}
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 text-left text-[11px] text-slate-500 font-medium leading-normal">
            💡 <span className="font-bold text-slate-700">Database Optimization Layer:</span> Specifying accurate mechanical subcategories allows the platform to run server-side filter queries, matching emergency tickers only with technicians who possess verified matching certifications.
          </div>

        </div>

        {/* Footer Identifier Node */}
        <div className="bg-slate-50 border-t border-slate-100 p-3.5 text-center text-[9px] font-bold text-slate-400 uppercase tracking-widest shrink-0">
          Matchmaker Node Deployment v1
        </div>

      </div>
    </div>
  );
}