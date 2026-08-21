"use client";

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Assignment } from '@/types';
import confetti from 'canvas-confetti';
import {
  BookOpenCheck,
  Award,
  Clock,
  UploadCloud,
  FileText,
  CheckCircle2,
  AlertCircle,
  FileCode,
  GraduationCap,
  Sparkles,
  ChevronRight,
  X,
  Search,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AcademicsModule: React.FC = () => {
  const { assignments, submitAssignment, role } = useApp();

  const [activeFilter, setActiveFilter] = useState<'all' | 'pending' | 'submitted' | 'graded'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState('');

  const filteredAssignments = assignments.filter(a => {
    const matchesFilter =
      activeFilter === 'all' ? true : a.status === activeFilter;
    const matchesSearch =
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.courseCode.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleFileUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssignment || !uploadedFileName) return;

    submitAssignment(selectedAssignment.id, uploadedFileName);
    confetti({ particleCount: 70, spread: 50, origin: { y: 0.6 } });
    setSelectedAssignment(null);
    setUploadedFileName('');
  };

  return (
    <div className="space-y-6">
      
      {/* Semester GPA & Progress Hero Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-cyan-500/10 flex items-center space-x-4">
          <div className="p-4 rounded-2xl bg-indigo-600 text-white shadow-xl shadow-indigo-500/30">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Cumulative GPA
            </div>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
              3.88 <span className="text-xs font-semibold text-emerald-500">/ 4.0</span>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Rank #4 in Computer Science Dept
            </div>
          </div>
        </div>

        <div className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
            <span>Semester 6 Completion</span>
            <span className="text-brand-600 dark:text-brand-400">78%</span>
          </div>
          <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-brand-600 to-indigo-500 rounded-full" style={{ width: '78%' }} />
          </div>
          <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 font-medium pt-1">
            <span>18 Earned Credits</span>
            <span>23 Target Credits</span>
          </div>
        </div>

        <div className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-slate-800 flex items-center space-x-4">
          <div className="p-4 rounded-2xl bg-emerald-500 text-white shadow-xl shadow-emerald-500/30">
            <GraduationCap className="w-8 h-8" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Lab & Report Status
            </div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
              2 Submissions
            </div>
            <div className="text-xs text-emerald-500 font-bold">
              1 Graded (96%) • 1 Pending Review
            </div>
          </div>
        </div>

      </div>

      {/* Main Assignment Hub Workspace */}
      <div className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
              <BookOpenCheck className="w-5 h-5 text-brand-500" />
              <span>Assignment & Lab Report Submissions</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Track deadlines, upload report zips/PDFs, and review faculty grade rubrics.
            </p>
          </div>

          {/* Search & Status Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-48">
              <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none"
              />
            </div>

            <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
              {(['all', 'pending', 'submitted', 'graded'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg capitalize transition-all ${
                    activeFilter === f
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Assignment Cards List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAssignments.map(asg => {
            const isPending = asg.status === 'pending';
            const isSubmitted = asg.status === 'submitted';
            const isGraded = asg.status === 'graded';

            return (
              <div
                key={asg.id}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 hover:border-brand-500/40 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-bold border border-indigo-500/20">
                      {asg.courseCode}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${
                        isPending
                          ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                          : isSubmitted
                          ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20'
                          : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                      }`}
                    >
                      {asg.status}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-extrabold text-slate-900 dark:text-white text-sm leading-snug">
                      {asg.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                      {asg.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>Due: {new Date(asg.dueDate).toLocaleDateString()}</span>
                    </span>
                    <span className="font-bold text-slate-700 dark:text-slate-300">
                      {asg.totalMarks} Marks
                    </span>
                  </div>

                  {isGraded && (
                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs space-y-1">
                      <div className="flex items-center justify-between font-extrabold text-emerald-700 dark:text-emerald-300">
                        <span>Grade Awarded:</span>
                        <span className="text-base">{asg.grade} / {asg.totalMarks}</span>
                      </div>
                      {asg.feedback && (
                        <p className="text-[11px] text-emerald-800 dark:text-emerald-400 italic">
                          "{asg.feedback}"
                        </p>
                      )}
                    </div>
                  )}

                  {isSubmitted && asg.fileName && (
                    <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-mono flex items-center justify-between text-slate-700 dark:text-slate-300">
                      <span className="flex items-center space-x-1.5 truncate">
                        <FileCode className="w-4 h-4 text-cyan-500" />
                        <span className="truncate">{asg.fileName}</span>
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    </div>
                  )}

                  {isPending && (
                    <button
                      onClick={() => setSelectedAssignment(asg)}
                      className="w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-lg shadow-brand-500/20 flex items-center justify-center space-x-1.5 transition-all"
                    >
                      <UploadCloud className="w-4 h-4" />
                      <span>Submit Report File</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Submission Modal */}
      <AnimatePresence>
        {selectedAssignment && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg glass-card p-6 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <div>
                  <span className="text-xs font-bold text-brand-500 uppercase tracking-wider">
                    Upload Submission
                  </span>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                    {selectedAssignment.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedAssignment(null)}
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleFileUpload} className="space-y-4">
                <div
                  onDragOver={e => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={e => {
                    e.preventDefault();
                    setDragActive(false);
                    if (e.dataTransfer.files?.[0]) {
                      setUploadedFileName(e.dataTransfer.files[0].name);
                    }
                  }}
                  className={`p-8 rounded-2xl border-2 border-dashed text-center transition-all ${
                    dragActive
                      ? 'border-brand-500 bg-brand-500/10'
                      : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50'
                  }`}
                >
                  <UploadCloud className="w-10 h-10 mx-auto text-brand-500 mb-2" />
                  <h4 className="font-bold text-xs text-slate-800 dark:text-slate-200">
                    Drag & Drop report file here
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Supports .ZIP, .PDF, .PY, .IPYNB, .DOCX (Max 25MB)
                  </p>

                  <div className="mt-4">
                    <label className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold cursor-pointer hover:bg-slate-300 dark:hover:bg-slate-700">
                      Browse File
                      <input
                        type="file"
                        className="hidden"
                        onChange={e => {
                          if (e.target.files?.[0]) {
                            setUploadedFileName(e.target.files[0].name);
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>

                {uploadedFileName && (
                  <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs flex items-center justify-between font-mono text-indigo-700 dark:text-indigo-300">
                    <span className="flex items-center space-x-2 truncate">
                      <FileText className="w-4 h-4" />
                      <span>{uploadedFileName}</span>
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!uploadedFileName}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-bold text-xs shadow-xl disabled:opacity-50 transition-all"
                >
                  Confirm Assignment Upload
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
