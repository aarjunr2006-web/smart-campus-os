"use client";

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { CampusEvent, SportsTrial } from '@/types';
import { QRCodeSVG } from 'qrcode.react';
import confetti from 'canvas-confetti';
import {
  CalendarRange,
  Trophy,
  MapPin,
  Clock,
  Users,
  CheckCircle2,
  Sparkles,
  QrCode,
  ArrowRight,
  ShieldCheck,
  Zap,
  Activity,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const EventsSportsModule: React.FC = () => {
  const { events, sportsTrials, toggleRSVP, registerSportsTrial } = useApp();

  const [activeTab, setActiveTab] = useState<'events' | 'sports'>('events');
  const [selectedPassEvent, setSelectedPassEvent] = useState<CampusEvent | null>(null);
  const [selectedTrialForReg, setSelectedTrialForReg] = useState<SportsTrial | null>(null);
  const [selectedPosition, setSelectedPosition] = useState<string>('Main Squad');

  const handleRSVPClick = (e: CampusEvent) => {
    toggleRSVP(e.id);
    if (!e.isRSVPed) {
      setSelectedPassEvent({
        ...e,
        isRSVPed: true,
        rsvpPassCode: `PASS-${e.title.substring(0, 4).toUpperCase()}-99012`,
      });
      confetti({ particleCount: 75, spread: 60, origin: { y: 0.6 } });
    }
  };

  const handleSportsRegistrationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTrialForReg) return;
    registerSportsTrial(selectedTrialForReg.id, selectedPosition);
    confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    setSelectedTrialForReg(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Module Header */}
      <div className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-semibold">
            <CalendarRange className="w-3.5 h-3.5" />
            <span>Campus Fests, Workshops & PTI Sports Trials</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Campus Events & Sports Hub
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            RSVP for Tech/Cultural fests, generate digital entry passes, and register for inter-college sports trials.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setActiveTab('events')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
              activeTab === 'events'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <CalendarRange className="w-4 h-4" />
            <span>Events & Fests</span>
          </button>
          <button
            onClick={() => setActiveTab('sports')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
              activeTab === 'sports'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>Sports Trials Portal</span>
          </button>
        </div>
      </div>

      {/* EVENTS & FESTS TAB */}
      {activeTab === 'events' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map(evt => (
            <div
              key={evt.id}
              className="glass-card p-5 rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-4 hover:border-cyan-500/40 transition-all"
            >
              <div className="space-y-3">
                <div className="relative rounded-2xl overflow-hidden h-44 bg-slate-900">
                  <img
                    src={evt.image}
                    alt={evt.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-slate-950/80 backdrop-blur-md text-cyan-300 font-bold text-xs">
                    {evt.type}
                  </div>
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-xl bg-slate-950/80 backdrop-blur-md text-white text-[11px] font-semibold flex items-center space-x-1">
                    <Users className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{evt.attendeesCount} Attending</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white leading-snug">
                    {evt.title}
                  </h4>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {evt.description}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-3.5 h-3.5 text-cyan-500" />
                    <span>{evt.date} • {evt.time}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-3.5 h-3.5 text-rose-500" />
                    <span className="truncate">{evt.venue}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleRSVPClick(evt)}
                    className={`flex-1 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center space-x-1.5 ${
                      evt.isRSVPed
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                        : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                    }`}
                  >
                    {evt.isRSVPed ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>RSVP Confirmed</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>1-Click RSVP</span>
                      </>
                    )}
                  </button>

                  {evt.isRSVPed && (
                    <button
                      onClick={() => setSelectedPassEvent(evt)}
                      className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                      title="View Pass QR"
                    >
                      <QrCode className="w-4 h-4 text-cyan-500" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SPORTS TRIALS TAB */}
      {activeTab === 'sports' && (
        <div className="space-y-6">
          
          <div className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center space-x-2 font-extrabold text-slate-900 dark:text-white text-base">
              <Activity className="w-5 h-5 text-emerald-500 animate-pulse" />
              <span>Real-Time PTI Department Trial Feed</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {sportsTrials.map(trial => (
                <div
                  key={trial.id}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-extrabold border border-emerald-500/20">
                        {trial.sport}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold">
                        {trial.category}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-extrabold text-sm text-slate-900 dark:text-white leading-snug">
                        {trial.title}
                      </h4>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        Eligibility: {trial.eligibility}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
                    <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                      <div className="flex items-center space-x-1.5">
                        <Clock className="w-3.5 h-3.5 text-emerald-500" />
                        <span>{trial.date} at {trial.time}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <MapPin className="w-3.5 h-3.5 text-rose-500" />
                        <span className="truncate">{trial.venue}</span>
                      </div>
                    </div>

                    {trial.isRegistered ? (
                      <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center justify-between">
                        <span className="flex items-center space-x-1">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Slot Confirmed ({trial.positionSelected})</span>
                        </span>
                      </div>
                    ) : (
                      <button
                        onClick={() => setSelectedTrialForReg(trial)}
                        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center justify-center space-x-1.5 transition-all"
                      >
                        <Trophy className="w-4 h-4" />
                        <span>Register for Trial</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* RSVP Pass Modal */}
      <AnimatePresence>
        {selectedPassEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm glass-card p-6 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 text-center space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <span className="font-extrabold text-xs text-cyan-500 uppercase tracking-wider">
                  Event Gate Pass
                </span>
                <button
                  onClick={() => setSelectedPassEvent(null)}
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1">
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {selectedPassEvent.title}
                </h3>
                <p className="text-xs text-slate-500">{selectedPassEvent.venue}</p>
              </div>

              <div className="p-4 rounded-2xl bg-white flex flex-col items-center justify-center space-y-2 shadow-inner">
                <QRCodeSVG
                  value={selectedPassEvent.rsvpPassCode || 'CAMPUS-PASS-VERIFIED'}
                  size={160}
                />
                <span className="font-mono text-[10px] font-bold text-slate-800">
                  {selectedPassEvent.rsvpPassCode}
                </span>
              </div>

              <div className="text-[11px] text-slate-400">
                Present this QR pass at entrance gate for instant check-in.
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Sports Registration Modal */}
      <AnimatePresence>
        {selectedTrialForReg && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md glass-card p-6 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center space-x-2">
                  <Trophy className="w-5 h-5 text-emerald-500" />
                  <span>Sports Trial Registration</span>
                </h3>
                <button
                  onClick={() => setSelectedTrialForReg(null)}
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSportsRegistrationSubmit} className="space-y-4">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 space-y-1 text-xs">
                  <div className="font-extrabold text-slate-900 dark:text-white">
                    {selectedTrialForReg.sport}: {selectedTrialForReg.title}
                  </div>
                  <div className="text-slate-500">
                    Date: {selectedTrialForReg.date} at {selectedTrialForReg.time} ({selectedTrialForReg.venue})
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">
                    Preferred Playing Position / Event
                  </label>
                  <select
                    value={selectedPosition}
                    onChange={e => setSelectedPosition(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-medium text-slate-900 dark:text-white"
                  >
                    <option value="Point Guard / Playmaker">Point Guard / Playmaker</option>
                    <option value="Power Forward / Center">Power Forward / Center</option>
                    <option value="Fast Bowler / All-Rounder">Fast Bowler / All-Rounder</option>
                    <option value="Singles Specialist">Singles Specialist</option>
                    <option value="Doubles Partner">Doubles Partner</option>
                  </select>
                </div>

                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-700 dark:text-emerald-300">
                  Medical clearance & student ID card verified automatically.
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs shadow-xl transition-all"
                >
                  Confirm Trial Registration Slot
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
