"use client";

import React from 'react';
import { useApp } from '@/context/AppContext';
import {
  LayoutDashboard,
  QrCode,
  BookOpenCheck,
  AlertTriangle,
  Utensils,
  CalendarRange,
  ChevronRight,
  ShieldCheck,
  Zap,
  MapPin,
  Sparkles
} from 'lucide-react';

interface SidebarItemProps {
  id: string;
  label: string;
  badge?: string;
  icon: React.ReactNode;
  active: boolean;
  onClick: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({
  label,
  badge,
  icon,
  active,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-semibold transition-all duration-200 group ${
        active
          ? 'bg-gradient-to-r from-brand-600 to-indigo-600 text-white shadow-lg shadow-brand-500/20'
          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
      }`}
    >
      <div className="flex items-center space-x-3">
        <span
          className={`p-1.5 rounded-lg ${
            active
              ? 'bg-white/20 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:text-brand-500'
          }`}
        >
          {icon}
        </span>
        <span className="truncate tracking-wide">{label}</span>
      </div>

      <div className="flex items-center space-x-1.5">
        {badge && (
          <span
            className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
              active
                ? 'bg-white/20 text-white'
                : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20'
            }`}
          >
            {badge}
          </span>
        )}
        <ChevronRight
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            active ? 'text-white translate-x-0.5' : 'text-slate-400 opacity-0 group-hover:opacity-100'
          }`}
        />
      </div>
    </button>
  );
};

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, role, activeSession, cart, grievances } = useApp();

  const openGrievancesCount = grievances.filter(g => g.status !== 'Resolved').length;

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard Overview',
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: 'attendance',
      label: 'Geo-QR Attendance',
      badge: activeSession?.active ? 'LIVE' : undefined,
      icon: <QrCode className="w-4 h-4" />,
    },
    {
      id: 'academics',
      label: 'Academics & Reports',
      icon: <BookOpenCheck className="w-4 h-4" />,
    },
    {
      id: 'grievance',
      label: 'Campus Grievances',
      badge: openGrievancesCount > 0 ? `${openGrievancesCount}` : undefined,
      icon: <AlertTriangle className="w-4 h-4" />,
    },
    {
      id: 'canteen',
      label: 'Canteen Pre-Orders',
      badge: cart.length > 0 ? `${cart.length}` : undefined,
      icon: <Utensils className="w-4 h-4" />,
    },
    {
      id: 'events',
      label: 'Events & Sports Hub',
      icon: <CalendarRange className="w-4 h-4" />,
    },
  ];

  return (
    <aside className="w-64 flex-shrink-0 hidden md:block">
      <div className="sticky top-20 glass-panel rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 space-y-6">
        
        {/* Navigation Section */}
        <div>
          <div className="px-3 mb-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
            <span>Modules</span>
            <Zap className="w-3 h-3 text-brand-500 animate-pulse" />
          </div>
          <nav className="space-y-1.5">
            {menuItems.map(item => (
              <SidebarItem
                key={item.id}
                id={item.id}
                label={item.label}
                badge={item.badge}
                icon={item.icon}
                active={activeTab === item.id}
                onClick={() => setActiveTab(item.id)}
              />
            ))}
          </nav>
        </div>

        {/* Geo Status Card Widget */}
        <div className="p-3.5 rounded-xl bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-cyan-500/10 border border-indigo-500/20 text-xs">
          <div className="flex items-center space-x-2 font-bold text-indigo-900 dark:text-indigo-300 mb-1">
            <MapPin className="w-3.5 h-3.5 text-indigo-500" />
            <span>Geo-Fence Radar</span>
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-normal">
            Precision distance calculation active via Haversine formula (Max radius: 20m).
          </p>
          <div className="mt-2.5 flex items-center justify-between text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold bg-white/60 dark:bg-slate-800/60 p-1.5 rounded-lg border border-indigo-200/50 dark:border-indigo-800/40">
            <span>GPS Status:</span>
            <span className="flex items-center space-x-1 text-emerald-600 dark:text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              <span>Acquired</span>
            </span>
          </div>
        </div>

        {/* Active Role Quick Indicator */}
        <div className="pt-2 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span className="text-[11px] font-medium">Active Mode:</span>
          <span className="font-bold text-slate-800 dark:text-slate-200 uppercase text-[10px] tracking-wide px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
            {role}
          </span>
        </div>

      </div>
    </aside>
  );
};
