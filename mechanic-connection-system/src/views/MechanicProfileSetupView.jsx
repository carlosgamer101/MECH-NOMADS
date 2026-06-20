import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function MechanicProfileSetupView() {
  const { currentUser, setCurrentUser } = useApp();

  // Controlled form states matching future 'mechanic_profiles' database columns
  const [fullName, setFullName] = useState(currentUser?.name || 'John Kamau');
  const [garageName, setGarageName] = useState(currentUser?.garage || 'Kamau Jua Kali Auto Hub');
  const [specialty, setSpecialty] = useState('hybrid'); // mechanical | electrical | hybrid | general
  const [experienceYears, setExperienceYears] = useState('8');
  const [isSaving, setIsSaving] = useState(false);

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !garageName.trim()) return;

    setIsSaving(true);

    // Simulate database network latency for updating a record row
    setTimeout(() => {
      setIsSaving(false);

      // Update the global user token state with the new profile metrics
      setCurrentUser(prev => ({
        ...prev,
        name: fullName,
        garage: garageName,
        specialty: specialty,
        experience: experienceYears
      }));

      alert(`Profile updated successfully!\n\n(Note: Your data fields have been updated in global memory. Next, we will write the SQL structure to make these fields permanently persist inside a database table.)`);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 antialiased">
      
      {/* High-contrast Mobile Viewport Device Frame Container */}
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-[2.5rem] shadow-2xl relative overflow-hidden flex flex-col" style={{ height: '700px' }}>
        
        {/* FORM CONTAINER CONTENT AREA */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          
          <div className="text-left border-b border-slate-100 pb-3 mt-4">
            <h3 className="text-lg font-black text-slate-900 tracking-tight">Onboard Profile</h3>
            <p className="text-xs text-slate-500 mt-0.5">Configure your technical credentials and digital storefront presence.</p>
          </div>

          <form onSubmit={handleProfileSubmit} className="space-y-4 text-left">
            
            {/* Field 1: Legal / Professional Name */}
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                Professional Full Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., John Kamau"
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-red-600 focus:bg-white transition-all"
              />
            </div>

            {/* Field 2: Commercial Workshop Name */}
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                Garage / Business Trading Name
              </label>
              <input
                type="text"
                required
                value={garageName}
                onChange={(e) => setGarageName(e.target.value)}
                placeholder="e.g., Jua Kali Auto Hub"
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-red-600 focus:bg-white transition-all"
              />
            </div>

            {/* Field 3: Specialized Field Dropdown */}
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                Core Engineering Specialty
              </label>
              <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-red-600 focus:bg-white transition-all"
              >
                <option value="general">⚙️ General Mechanical Systems</option>
                <option value="electrical">⚡ Automotive Electronics & ECU</option>
                <option value="hybrid">🔋 Hybrid Powertrains & High Voltage</option>
                <option value="brakes">🛑 Suspension, Braking & Alignment</option>
              </select>
            </div>

            {/* Field 4: Professional Experience Input Node */}
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                Verified Practice Experience (Years)
              </label>
              <input
                type="number"
                required
                min="1"
                max="50"
                value={experienceYears}
                onChange={(e) => setExperienceYears(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-red-600 focus:bg-white transition-all"
              />
            </div>

            {/* Form Save Trigger Anchor Button */}
            <button
              type="submit"
              disabled={isSaving}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider py-4 rounded-xl shadow-xl transition-all text-center flex items-center justify-center gap-2 disabled:opacity-50 pt-2"
            >
              {isSaving ? 'Saving Profile Blueprint...' : 'Commit Profile Credentials ✓'}
            </button>

          </form>

          {/* Database structure mapping context card */}
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 text-left text-[11px] text-slate-500 font-medium leading-normal space-y-1">
            <p className="font-bold text-slate-700">📋 Database Mapping Notice:</p>
            <p>Submitting this form prepares a structural data packet. When we bind our persistent backend layer, this event will run a secure SQL script:</p>
            <pre className="text-[10px] font-mono bg-white border border-slate-200 p-2 rounded-lg text-slate-600 mt-1 overflow-x-auto">
              UPDATE mechanic_profiles SET garage_name = "{garageName}" WHERE user_id = current_uid;
            </pre>
          </div>

        </div>

        {/* Footer Identity Label Node */}
        <div className="bg-slate-50 border-t border-slate-100 p-3.5 text-center text-[9px] font-bold text-slate-400 uppercase tracking-widest shrink-0">
          Profile Ledger Onboarding Portal v1
        </div>

      </div>
    </div>
  );
}