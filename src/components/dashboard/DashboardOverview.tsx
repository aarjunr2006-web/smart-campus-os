"use client";

import React from 'react';
import { useApp } from '@/context/AppContext';
import {
  QrCode,
  BookOpenCheck,
  AlertTriangle,
  Utensils,
  CalendarRange,
  ArrowUpRight,
  TrendingUp,
  CheckCircle2,
  Clock,
  Sparkles,
  Award,
  Users,
  ShieldAlert,
  ChevronRight,
  MapPin
} from 'lucide-react';
import { motion } from 'framer-motion';

export const DashboardOverview: React.FC = () => {
  const {
    role,
    user,
    setActiveTab,
    activeSession,
    assignments,
    grievances,
    orders,
    events,
    attendanceRecords,
  } = useApp();

  const pendingAssignmentsCount = assignments.filter(a => a.status === 'pending').length;
  const openGrievancesCount = grievances.filter(g => g.status !== 'Resolved').length;
  const activeOrder = orders.find(o => o.status !== 'Completed');

  return (
    <div className="space-y-6">
      
      {/* Hero Welcome Card with Gradient Glass Accent */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600 p-6 sm:p-8 text-white shadow-2xl shadow-brand-500/20"
      >
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-20 top-0 w-32 h-32 bg-cyan-400/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Campus Operating System Active • {user.department}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, {user.name}!
            </h1>
            <p className="text-sm text-indigo-100 max-w-xl leading-relaxed">
              {role === 'student' &&
                'Your semester progress is looking great (3.88 GPA). You have 1 pending assignment due this week and 1 active canteen token.'}
              {role === 'faculty' &&
                'You are currently logged in as Faculty. You can launch dynamic TOTP QR code sessions for classroom attendance and manage grades.'}
              {role === 'admin' &&
                'Admin Facilities Dashboard: Monitor campus maintenance tickets via Kanban, review canteen order throughput, and manage geo-fencing nodes.'}
            </p>
          </div>

          {/* Quick Primary Call-To-Action Button */}
          <div className="flex flex-wrap items-center gap-3">
            {role === 'student' && (
              <button
                onClick={() => setActiveTab('attendance')}
                className="px-5 py-3 rounded-2xl bg-white text-brand-700 font-bold text-xs hover:bg-slate-100 transition-all duration-200 shadow-xl flex items-center space-x-2 group"
              >
                <QrCode className="w-4 h-4 text-brand-600" />
                <span>Scan Attendance QR</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            )}

            {role === 'faculty' && (
              <button
                onClick={() => setActiveTab('attendance')}
                className="px-5 py-3 rounded-2xl bg-emerald-400 text-slate-950 font-bold text-xs hover:bg-emerald-300 transition-all duration-200 shadow-xl flex items-center space-x-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Launch QR Class Session</span>
              </button>
            )}

            {role === 'admin' && (
              <button
                onClick={() => setActiveTab('grievance')}
                className="px-5 py-3 rounded-2xl bg-rose-500 text-white font-bold text-xs hover:bg-rose-600 transition-all duration-200 shadow-xl flex items-center space-x-2"
              >
                <AlertTriangle className="w-4 h-4" />
                <span>View Kanban Tickets ({openGrievancesCount})</span>
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        
        {/* Card 1: Attendance Rate / Session status */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800 relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {role === 'student' ? 'Attendance Rate' : 'Class Session'}
            </span>
            <span className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <QrCode className="w-5 h-5" />
            </span>
          </div>
          <div className="mt-4 flex items-baseline space-x-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {role === 'student' ? '89.2%' : activeSession?.active ? 'LIVE' : 'Ready'}
            </span>
            {role === 'student' && (
              <span className="text-xs font-bold text-emerald-500 flex items-center">
                <TrendingUp className="w-3 h-3 mr-0.5" /> +2.4%
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {role === 'student'
              ? '32 / 36 classes verified via GPS'
              : activeSession?.active
              ? `Session active: ${activeSession.courseCode}`
              : 'No active session broadcasted'}
          </p>
        </motion.div>

        {/* Card 2: Academics / Assignments */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800 relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Pending Tasks
            </span>
            <span className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <BookOpenCheck className="w-5 h-5" />
            </span>
          </div>
          <div className="mt-4 flex items-baseline space-x-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {pendingAssignmentsCount}
            </span>
            <span className="text-xs font-semibold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full">
              Due in 2 days
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Red-Black Tree Algorithms Lab Report
          </p>
        </motion.div>

        {/* Card 3: Grievance Tickets */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800 relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Campus Tickets
            </span>
            <span className="p-2.5 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
              <AlertTriangle className="w-5 h-5" />
            </span>
          </div>
          <div className="mt-4 flex items-baseline space-x-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {openGrievancesCount}
            </span>
            <span className="text-xs font-semibold text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded-full">
              Active
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            1 Critical (Wi-Fi AP Library 2F)
          </p>
        </motion.div>

        {/* Card 4: Canteen Prep Order Status */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800 relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Canteen Token
            </span>
            <span className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <Utensils className="w-5 h-5" />
            </span>
          </div>
          <div className="mt-4 flex items-baseline space-x-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {activeOrder ? activeOrder.token : 'None'}
            </span>
            {activeOrder && (
              <span className="text-xs font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full animate-pulse">
                ~{activeOrder.prepMinutesRemaining}m left
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 truncate">
            {activeOrder ? activeOrder.items[0]?.name : 'No pending canteen order'}
          </p>
        </motion.div>

      </div>

      {/* Module Shortcuts Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-extrabold text-lg text-slate-900 dark:text-white flex items-center space-x-2">
            <span>Quick OS Modules</span>
          </h3>
          <span className="text-xs text-slate-400 font-medium">Click to navigate</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          
          {/* Module 1 */}
          <div
            onClick={() => setActiveTab('attendance')}
            className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 cursor-pointer transition-all duration-200 group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white shadow-md">
                <QrCode className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-brand-600 dark:text-brand-400 flex items-center group-hover:translate-x-1 transition-transform">
                Open <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
              </span>
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">
              Geo-Fenced QR Attendance
            </h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Dynamic TOTP code refreshed every 10s. Verifies student GPS location within 20 meters of classroom.
            </p>
          </div>

          {/* Module 2 */}
          <div
            onClick={() => setActiveTab('academics')}
            className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 cursor-pointer transition-all duration-200 group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-600 text-white shadow-md">
                <BookOpenCheck className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center group-hover:translate-x-1 transition-transform">
                Open <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
              </span>
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">
              Academics & Assignment Hub
            </h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Semester progress visualizer, report file upload workspace, live countdowns, and faculty grading.
            </p>
          </div>

          {/* Module 3 */}
          <div
            onClick={() => setActiveTab('grievance')}
            className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-rose-500/50 cursor-pointer transition-all duration-200 group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 rounded-xl bg-gradient-to-tr from-rose-600 to-pink-600 text-white shadow-md">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-rose-600 dark:text-rose-400 flex items-center group-hover:translate-x-1 transition-transform">
                Open <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
              </span>
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">
              Civic-Tech Maintenance Ticketing
            </h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Upload photo issues with campus location tag. Admin Kanban resolution dashboard (Open, In Progress, Resolved).
            </p>
          </div>

          {/* Module 4 */}
          <div
            onClick={() => setActiveTab('canteen')}
            className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-amber-500/50 cursor-pointer transition-all duration-200 group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 text-white shadow-md">
                <Utensils className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 flex items-center group-hover:translate-x-1 transition-transform">
                Open <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
              </span>
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">
              Canteen Pre-Order & Tokens
            </h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Interactive gourmet menu, live cart, instant digital token generation, and preparation timer countdown.
            </p>
          </div>

          {/* Module 5 */}
          <div
            onClick={() => setActiveTab('events')}
            className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 cursor-pointer transition-all duration-200 group lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 text-white shadow-md">
                <CalendarRange className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 flex items-center group-hover:translate-x-1 transition-transform">
                Open <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
              </span>
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">
              Events & Sports Trials Hub
            </h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Tech & Cultural fest RSVP passes generator + Real-time Sports/PTI department trial selection feed.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};
