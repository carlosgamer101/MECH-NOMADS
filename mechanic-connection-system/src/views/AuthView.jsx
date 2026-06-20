// src/views/AuthView.jsx
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { auth, db } from '../firebaseConfig';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export default function AuthView() {
  const { loginWithEmail, registerWithEmail } = useApp();
  
  // View toggle configuration: true = Login, false = Sign Up
  const [isLogin, setIsLogin] = useState(true);
  
  // Form input control states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('motorist'); // motorist | mechanic
  const [errorMessage, setErrorMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // 1. Handle Standard Email/Password Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;

    setErrorMessage('');
    setIsProcessing(true);

    let result;
    if (isLogin) {
      // Execute Firebase sign-in trigger
      result = await loginWithEmail(email, password);
    } else {
      // Execute Firebase account provisioning trigger with target profile role mapping
      result = await registerWithEmail(email, password, role);
    }

    setIsProcessing(false);

    if (!result.success) {
      // Decode baseline errors gracefully for the interface readout
      if (result.error.includes('auth/email-already-in-use')) {
        setErrorMessage('This email is already registered to an account.');
      } else if (result.error.includes('auth/wrong-password') || result.error.includes('auth/user-not-found')) {
        setErrorMessage('Invalid email or password credentials.');
      } else if (result.error.includes('weak-password')) {
        setErrorMessage('Password must be at least 6 characters long.');
      } else {
        setErrorMessage(result.error);
      }
    }
  };

  // 2. Handle Google Sign-In Authentication Flow
  const handleGoogleSignIn = async () => {
    setErrorMessage('');
    setIsProcessing(true);
    
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      // Look up if user profile document already exists in Firestore
      const userDocRef = doc(db, 'users', user.uid);
      const userDocSnap = await getDoc(userDocRef);
      
      // If it's a completely new user signing in via Google, provision their profile row
      if (!userDocSnap.exists()) {
        const initialProfile = {
          email: user.email,
          role: role, // Assigns current toggle selection ('motorist' or 'mechanic')
          name: user.displayName || (role === 'mechanic' ? 'John Kamau' : 'Alex Maina'),
          garage: role === 'mechanic' ? 'Kamau Jua Kali Auto Hub' : '',
          specialty: role === 'mechanic' ? 'hybrid' : '',
          experience: role === 'mechanic' ? '8' : ''
        };
        await setDoc(userDocRef, initialProfile);
      }
    } catch (err) {
      console.error("Google Sign-In Failure:", err);
      if (err.message.includes('auth/popup-closed-by-user')) {
        setErrorMessage('Authentication popup closed before handshake completion.');
      } else {
        setErrorMessage(err.message);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 antialiased">
      
      {/* High-contrast Mobile Viewport Device Frame Container */}
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-[2.5rem] shadow-2xl relative overflow-hidden flex flex-col" style={{ height: '720px' }}>
        
        {/* UPPER BRAND HEADER BLOCK */}
        <div className="bg-slate-900 pt-12 pb-7 px-6 text-center relative shrink-0">
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-20 h-4 bg-slate-800 rounded-full border border-slate-700/50"></div>
          
          <div className="w-14 h-14 bg-red-600 rounded-2xl mx-auto flex items-center justify-center text-2xl shadow-lg border border-red-500 animate-pulse">
            🛠️
          </div>
          <h2 className="text-xl font-black text-white tracking-wider uppercase mt-3">
            MechNomads
          </h2>
          <p className="text-slate-400 text-[11px] font-bold uppercase tracking-widest mt-1">
            {isLogin ? 'On-Demand Roadside Authentication' : 'Create Cloud Gateway Account'}
          </p>
        </div>

        {/* INPUT FORM CONTENT AREA */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          
          {errorMessage && (
            <div className="bg-red-50 border border-red-100 text-red-600 rounded-xl p-3.5 text-xs font-semibold text-left leading-relaxed animate-shake">
              ⚠️ <span className="font-bold">Security Alert:</span> {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            
            {/* Field 1: Email Node */}
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                Corporate / Personal Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@strathmore.edu"
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-slate-900 focus:bg-white transition-all"
              />
            </div>

            {/* Field 2: Password Node */}
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                Secure Password Crypt-Key
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-slate-900 focus:bg-white transition-all"
              />
            </div>

            {/* Field 3: Dynamic Role Selector Row (Rendered to match intended role on signup or google auth initialization) */}
            <div className="pt-1">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
                Select App Operational Role ({isLogin ? 'For Google Identity Setup' : 'New Account Mapping'})
              </label>
              <div className="grid grid-cols-2 gap-3">
                
                <button
                  type="button"
                  onClick={() => setRole('motorist')}
                  className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 ${
                    role === 'motorist'
                      ? 'border-red-600 bg-red-50/50 text-red-600 font-black'
                      : 'border-slate-200 bg-white text-slate-500 font-bold'
                  }`}
                >
                  <span className="text-lg">🚗</span>
                  <span className="text-[10px] uppercase tracking-wider">Stranded Motorist</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRole('mechanic')}
                  className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 ${
                    role === 'mechanic'
                      ? 'border-slate-900 bg-slate-900 text-white font-black shadow-md'
                      : 'border-slate-200 bg-white text-slate-500 font-bold'
                  }`}
                >
                  <span className="text-lg">🔧</span>
                  <span className="text-[10px] uppercase tracking-wider">Jua Kali Mechanic</span>
                </button>

              </div>
            </div>

            {/* Operational Commit Trigger Button */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider py-3.5 rounded-xl shadow-lg transition-all text-center mt-3 disabled:opacity-50"
            >
              {isProcessing 
                ? 'Validating Cloud Handshakes...' 
                : isLogin ? 'Initialize Operational Login ✓' : 'Provision Email Account ✓'
              }
            </button>

          </form>

          {/* CRISP COMPACT SEPARATOR DIVIDER */}
          <div className="flex items-center my-2 text-slate-300">
            <div className="flex-1 border-t border-slate-200"></div>
            <span className="px-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">OR</span>
            <div className="flex-1 border-t border-slate-200"></div>
          </div>

          {/* GOOGLE FEDERATED IDENTITY INDEPENDENT TRIGGER */}
          <button
            type="button"
            disabled={isProcessing}
            onClick={handleGoogleSignIn}
            className="w-full bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-black text-xs uppercase tracking-wider py-3.5 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l3.227-3.227C18.257 1.624 15.467 1 12.24 1c-6.077 0-11 4.923-11 11s4.923 11 11 11c6.346 0 10.565-4.458 10.565-10.757 0-.723-.078-1.276-.173-1.658H12.24z"/>
            </svg>
            Continue with Google Services
          </button>

          {/* Toggle Gateway Switch Trigger Links */}
          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setErrorMessage('');
              }}
              className="text-xs font-bold text-slate-500 hover:text-slate-900 underline underline-offset-4"
            >
              {isLogin 
                ? "Don't have an account? Establish access credentials" 
                : "Already registered? Switch to portal handshake login"
              }
            </button>
          </div>

        </div>

        {/* FOOTER SYSTEM TAG EMBED */}
        <div className="bg-slate-50 border-t border-slate-100 p-3 text-center text-[9px] font-bold text-slate-400 uppercase tracking-widest shrink-0">
          Secure Identity Ledger Provider • Firebase v10
        </div>

      </div>
    </div>
  );
}