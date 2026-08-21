"use client";

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { UserRole } from '@/types';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  GraduationCap,
  UserCheck,
  ShieldCheck,
  Lock,
  Mail,
  User,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Building2,
  KeyRound,
  Zap,
  ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AuthModule: React.FC = () => {
  const { login, registerUser, role, setRole } = useApp();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);

  // Form Fields
  const [identifier, setIdentifier] = useState('alex.rivera@campusync.edu');
  const [password, setPassword] = useState('student123');

  // Register Fields
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regDept, setRegDept] = useState('Computer Science & Engg');
  const [regRole, setRegRole] = useState<UserRole>('student');
  const [regPassword, setRegPassword] = useState('');

  // Preset Demo Accounts for Quick 1-Click Fill
  const demoAccounts: Record<
    UserRole,
    { email: string; id: string; name: string; dept: string; pass: string }
  > = {
    student: {
      email: 'alex.rivera@campusync.edu',
      id: 'STU-2024-889',
      name: 'Alex Rivera',
      dept: 'Computer Science & Engg',
      pass: 'student123',
    },
    faculty: {
      email: 'marcus.vance@campusync.edu',
      id: 'FAC-CS-04',
      name: 'Prof. Marcus Vance',
      dept: 'Computer Science Dept',
      pass: 'faculty123',
    },
    admin: {
      email: 'sarah.jenkins@campusync.edu',
      id: 'ADM-OPS-01',
      name: 'Sarah Jenkins',
      dept: 'Campus Infrastructure & Ops',
      pass: 'admin123',
    },
  };

  const handleRoleTabClick = (r: UserRole) => {
    setRole(r);
    setRegRole(r);
    setIdentifier(demoAccounts[r].email);
    setPassword(demoAccounts[r].pass);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier || !password) {
      alert('Please fill out campus email / ID and password.');
      return;
    }

    login(identifier, role);
    confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPassword) {
      alert('Please fill out all registration fields.');
      return;
    }

    const generatedId =
      regRole === 'student'
        ? `STU-2026-${Math.floor(Math.random() * 899) + 100}`
        : regRole === 'faculty'
        ? `FAC-CS-${Math.floor(Math.random() * 89) + 10}`
        : `ADM-OPS-${Math.floor(Math.random() * 89) + 10}`;

    registerUser({
      id: `user_${Date.now()}`,
      name: regName,
      email: regEmail,
      role: regRole,
      department: regDept,
      identifier: generatedId,
      avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`,
    });

    confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      
      {/* Full Page Dedicated Auth Background Image */}
      <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
        <img
          src="/auth-bg.jpg"
          alt="CampuSync Registration & Login Background"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark Gradient Overlay for Maximum Card Contrast */}
        <div className="absolute inset-0 bg-slate-950/65 backdrop-blur-[3px]" />
      </div>

      {/* Dynamic Background Glowing Spheres */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-600/25 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-xl relative z-10 space-y-6">
        
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-brand-500/20 border border-brand-500/30 text-brand-300 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>CampuSync v2.4 Operating System</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight drop-shadow-md">
            Campus Authentication Hub
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto drop-shadow">
            Secure Role-Based Portal for Students, Faculty Members, and Administration Staff.
          </p>
        </div>

        {/* Main Auth Glass Card */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-700/80 shadow-2xl space-y-6 bg-slate-900/85 backdrop-blur-xl">
          
          {/* Persona Selection Bar */}
          <div className="space-y-2">
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-400 text-center">
              Select Campus User Persona:
            </label>
            <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-slate-950/80 border border-slate-800">
              {(['student', 'faculty', 'admin'] as UserRole[]).map(r => {
                const active = role === r;
                return (
                  <button
                    key={r}
                    onClick={() => handleRoleTabClick(r)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all ${
                      active
                        ? r === 'student'
                          ? 'bg-gradient-to-r from-indigo-600 to-brand-600 text-white shadow-lg shadow-indigo-500/25'
                          : r === 'faculty'
                          ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-500/25'
                          : 'bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-lg shadow-rose-500/25'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {r === 'student' && <GraduationCap className="w-4 h-4" />}
                    {r === 'faculty' && <UserCheck className="w-4 h-4" />}
                    {r === 'admin' && <ShieldCheck className="w-4 h-4" />}
                    <span className="capitalize">{r}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Demo Credentials Info Banner */}
          <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 text-xs space-y-2">
            <div className="flex items-center justify-between font-extrabold text-slate-200">
              <span className="flex items-center space-x-1.5">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Example Demo Account ({role.toUpperCase()}):</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-brand-500/20 text-brand-300 font-mono text-[10px]">
                {demoAccounts[role].id}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-400">
              <div>
                <span className="text-slate-500 block">Email / ID:</span>
                <span className="text-slate-200 font-bold">{demoAccounts[role].email}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Password:</span>
                <span className="text-slate-200 font-bold">{demoAccounts[role].pass}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setIdentifier(demoAccounts[role].email);
                setPassword(demoAccounts[role].pass);
              }}
              className="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-[11px] transition-all flex items-center justify-center space-x-1"
            >
              <span>Auto-Fill {role.toUpperCase()} Credentials</span>
            </button>
          </div>

          {/* Sign In vs Register Toggle */}
          <div className="flex border-b border-slate-800 text-xs font-bold">
            <button
              onClick={() => setMode('login')}
              className={`pb-3 flex-1 text-center transition-all ${
                mode === 'login'
                  ? 'text-brand-400 border-b-2 border-brand-500 font-extrabold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sign In to OS
            </button>
            <button
              onClick={() => setMode('register')}
              className={`pb-3 flex-1 text-center transition-all ${
                mode === 'register'
                  ? 'text-brand-400 border-b-2 border-brand-500 font-extrabold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Register New Campus ID
            </button>
          </div>

          {/* LOGIN FORM */}
          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Campus Email or Student/Faculty ID
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={identifier}
                    onChange={e => setIdentifier(e.target.value)}
                    placeholder="e.g. alex.rivera@campusync.edu or STU-2024-889"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs font-medium text-white placeholder-slate-600 focus:outline-none focus:border-brand-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Security Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-10 py-3 text-xs font-medium text-white placeholder-slate-600 focus:outline-none focus:border-brand-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-slate-500 hover:text-slate-300"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="rounded bg-slate-950 border-slate-800 text-brand-500 focus:ring-0"
                  />
                  <span>Remember session on this browser</span>
                </label>
                <a href="#forgot" onClick={e => { e.preventDefault(); alert("Use example password 'student123' or 1-click auto-fill!"); }} className="text-brand-400 hover:underline">
                  Forgot Password?
                </a>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold text-xs shadow-xl shadow-brand-500/25 flex items-center justify-center space-x-2 transition-all"
              >
                <span>Authenticate & Open Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* REGISTER FORM */}
          {mode === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={e => setRegName(e.target.value)}
                    placeholder="e.g. Samantha Vance"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs font-medium text-white placeholder-slate-600 focus:outline-none focus:border-brand-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Campus Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={e => setRegEmail(e.target.value)}
                      placeholder="samantha@campusync.edu"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs font-medium text-white placeholder-slate-600 focus:outline-none focus:border-brand-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Department
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
                    <input
                      type="text"
                      required
                      value={regDept}
                      onChange={e => setRegDept(e.target.value)}
                      placeholder="Computer Science & Engg"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs font-medium text-white placeholder-slate-600 focus:outline-none focus:border-brand-500"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Create Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
                  <input
                    type="password"
                    required
                    value={regPassword}
                    onChange={e => setRegPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs font-medium text-white placeholder-slate-600 focus:outline-none focus:border-brand-500"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300 font-mono flex items-center justify-between">
                <span>Auto-Generated Campus ID:</span>
                <span className="font-bold text-white">
                  {regRole === 'student'
                    ? 'STU-2026-XXXX'
                    : regRole === 'faculty'
                    ? 'FAC-CS-XX'
                    : 'ADM-OPS-XX'}
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-xl shadow-emerald-500/25 flex items-center justify-center space-x-2 transition-all"
              >
                <span>Register Account & Log In</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </form>
          )}

        </div>

      </div>

    </div>
  );
};
