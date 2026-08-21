"use client";

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { GrievanceTicket } from '@/types';
import {
  AlertTriangle,
  PlusCircle,
  Filter,
  Image as ImageIcon,
  MapPin,
  Clock,
  User,
  CheckCircle2,
  AlertOctagon,
  ArrowRight,
  ShieldCheck,
  Zap,
  Wrench,
  X,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const GrievanceModule: React.FC = () => {
  const { grievances, submitGrievance, updateGrievanceStatus, role, user } = useApp();

  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<GrievanceTicket | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<GrievanceTicket['category']>('Infrastructure');
  const [location, setLocation] = useState('North Block - Hall 4B');
  const [priority, setPriority] = useState<GrievanceTicket['priority']>('High');
  const [photoUrl, setPhotoUrl] = useState('https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=80');

  // Filter State
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) {
      alert('Please fill out ticket title and description.');
      return;
    }

    submitGrievance({
      title,
      description,
      category,
      location,
      priority,
      photoUrl,
    });

    setShowSubmitModal(false);
    setTitle('');
    setDescription('');
  };

  const filteredTickets = grievances.filter(t => {
    const matchesCategory =
      categoryFilter === 'All' ? true : t.category === categoryFilter;
    const matchesSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const columns: ('Open' | 'In Progress' | 'Resolved')[] = ['Open', 'In Progress', 'Resolved'];

  const categoryIcons: Record<GrievanceTicket['category'], React.ReactNode> = {
    Electricity: <Zap className="w-4 h-4 text-amber-500" />,
    Water: <Wrench className="w-4 h-4 text-cyan-500" />,
    Infrastructure: <AlertTriangle className="w-4 h-4 text-rose-500" />,
    'Wi-Fi/IT': <Zap className="w-4 h-4 text-indigo-500" />,
    Hygiene: <ShieldCheck className="w-4 h-4 text-emerald-500" />,
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-semibold">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Civic-Tech Maintenance & Rapid Response</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Campus Grievance & Maintenance Ticketing
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Submit facility defects with photo evidence and location tags. Track live Kanban status resolution.
          </p>
        </div>

        <button
          onClick={() => setShowSubmitModal(true)}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white font-bold text-xs shadow-xl shadow-rose-500/20 flex items-center space-x-2 transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Report New Maintenance Issue</span>
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="glass-card p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-2 w-full md:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
            Categories:
          </span>
          <div className="flex flex-wrap gap-1">
            {['All', 'Infrastructure', 'Wi-Fi/IT', 'Electricity', 'Water', 'Hygiene'].map(cat => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all ${
                  categoryFilter === cat
                    ? 'bg-rose-500 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search ticket ID or location..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white"
          />
        </div>
      </div>

      {/* Kanban Board Display */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map(col => {
          const colTickets = filteredTickets.filter(t => t.status === col);

          return (
            <div
              key={col}
              className="glass-card p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 min-h-[500px] flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Column Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center space-x-2 font-extrabold text-sm text-slate-900 dark:text-white">
                    <span
                      className={`w-3 h-3 rounded-full ${
                        col === 'Open'
                          ? 'bg-rose-500'
                          : col === 'In Progress'
                          ? 'bg-amber-500'
                          : 'bg-emerald-500'
                      }`}
                    />
                    <span>{col}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                    {colTickets.length}
                  </span>
                </div>

                {/* Column Cards Stream */}
                <div className="space-y-3">
                  {colTickets.length === 0 ? (
                    <div className="py-12 text-center text-slate-400 text-xs italic">
                      No tickets in {col}
                    </div>
                  ) : (
                    colTickets.map(t => (
                      <motion.div
                        layout
                        key={t.id}
                        onClick={() => setSelectedTicket(t)}
                        className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 hover:border-rose-500/40 cursor-pointer shadow-sm hover:shadow-md transition-all space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-mono font-bold text-slate-400">
                            #{t.id}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                              t.priority === 'Critical'
                                ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/30 animate-pulse'
                                : t.priority === 'High'
                                ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                                : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            {t.priority}
                          </span>
                        </div>

                        <div>
                          <h4 className="font-bold text-xs text-slate-900 dark:text-white leading-snug">
                            {t.title}
                          </h4>
                          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                            {t.description}
                          </p>
                        </div>

                        <div className="flex items-center space-x-1.5 text-[10px] text-slate-400">
                          <MapPin className="w-3 h-3 text-rose-500" />
                          <span className="truncate">{t.location}</span>
                        </div>

                        {/* Status Shift Buttons for Admin or Quick Action */}
                        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                          <span className="text-[10px] text-slate-400 flex items-center space-x-1">
                            {categoryIcons[t.category]}
                            <span>{t.category}</span>
                          </span>

                          <div className="flex items-center space-x-1" onClick={e => e.stopPropagation()}>
                            {col === 'Open' && (
                              <button
                                onClick={() => updateGrievanceStatus(t.id, 'In Progress')}
                                className="px-2 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 text-[10px] font-bold"
                              >
                                Start Tech
                              </button>
                            )}
                            {col === 'In Progress' && (
                              <button
                                onClick={() => updateGrievanceStatus(t.id, 'Resolved')}
                                className="px-2 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold"
                              >
                                Resolve
                              </button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Ticket Details & Photo Inspection Modal */}
      <AnimatePresence>
        {selectedTicket && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xl glass-card p-6 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 space-y-5 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-xs font-bold text-rose-500">
                    #{selectedTicket.id}
                  </span>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                    {selectedTicket.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedTicket(null)}
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {selectedTicket.photoUrl && (
                <div className="relative rounded-2xl overflow-hidden h-48 bg-slate-900 border border-slate-800">
                  <img
                    src={selectedTicket.photoUrl}
                    alt={selectedTicket.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-lg bg-slate-950/80 text-white text-[10px] font-semibold flex items-center space-x-1">
                    <ImageIcon className="w-3 h-3 text-rose-400" />
                    <span>Uploaded Photo Inspection Evidence</span>
                  </div>
                </div>
              )}

              <div className="space-y-2 text-xs">
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedTicket.description}
                </p>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      Campus Location
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {selectedTicket.location}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      Category & Priority
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {selectedTicket.category} • {selectedTicket.priority}
                    </span>
                  </div>
                </div>
              </div>

              {/* Status Update Action Bar */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                  Kanban Status Shift:
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(['Open', 'In Progress', 'Resolved'] as const).map(st => (
                    <button
                      key={st}
                      onClick={() => {
                        updateGrievanceStatus(selectedTicket.id, st);
                        setSelectedTicket(prev => (prev ? { ...prev, status: st } : null));
                      }}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                        selectedTicket.status === st
                          ? 'bg-rose-600 text-white border-rose-600 shadow-md'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Ticket Creation Modal */}
      <AnimatePresence>
        {showSubmitModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg glass-card p-6 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-rose-500" />
                  <span>Report Maintenance Issue</span>
                </h3>
                <button
                  onClick={() => setShowSubmitModal(false)}
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">
                    Issue Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Water leak near Computer Science Lab 305"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-medium text-slate-900 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={e => setCategory(e.target.value as any)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-medium text-slate-900 dark:text-white"
                    >
                      <option value="Infrastructure">Infrastructure</option>
                      <option value="Wi-Fi/IT">Wi-Fi/IT</option>
                      <option value="Electricity">Electricity</option>
                      <option value="Water">Water</option>
                      <option value="Hygiene">Hygiene</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">
                      Priority Level
                    </label>
                    <select
                      value={priority}
                      onChange={e => setPriority(e.target.value as any)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-medium text-slate-900 dark:text-white"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                      <option value="Critical">Critical</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">
                    Campus Location
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. North Block - Hall 4B"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-medium text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">
                    Detailed Description
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Describe what is broken or malfunctioning..."
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-medium text-slate-900 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 text-white font-bold text-xs shadow-xl transition-all"
                >
                  Submit Ticket to Operations Team
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
