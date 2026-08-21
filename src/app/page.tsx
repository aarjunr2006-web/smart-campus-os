"use client";

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { DashboardOverview } from '@/components/dashboard/DashboardOverview';
import { AttendanceModule } from '@/components/attendance/AttendanceModule';
import { AcademicsModule } from '@/components/academics/AcademicsModule';
import { GrievanceModule } from '@/components/grievance/GrievanceModule';
import { CanteenModule } from '@/components/canteen/CanteenModule';
import { EventsSportsModule } from '@/components/events/EventsSportsModule';
import { AuthModule } from '@/components/auth/AuthModule';
import {
  LayoutDashboard,
  QrCode,
  BookOpenCheck,
  AlertTriangle,
  Utensils,
  CalendarRange
} from 'lucide-react';

export default function Home() {
  const { activeTab, setActiveTab, isAuthenticated } = useApp();

  if (!isAuthenticated) {
    return <AuthModule />;
  }

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-200">
      
      {/* Top Fixed Header */}
      <Navbar />

      {/* Main Container Layout */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 flex-1 flex gap-6">
        
        {/* Left Desktop Sidebar */}
        <Sidebar />

        {/* Dynamic Center Main Workspace */}
        <main className="flex-1 min-w-0 space-y-6 pb-20 md:pb-6">
          {activeTab === 'dashboard' && <DashboardOverview />}
          {activeTab === 'attendance' && <AttendanceModule />}
          {activeTab === 'academics' && <AcademicsModule />}
          {activeTab === 'grievance' && <GrievanceModule />}
          {activeTab === 'canteen' && <CanteenModule />}
          {activeTab === 'events' && <EventsSportsModule />}
        </main>

      </div>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 glass-panel border-t border-slate-200 dark:border-slate-800 p-2 flex items-center justify-around">
        {[
          { id: 'dashboard', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Home' },
          { id: 'attendance', icon: <QrCode className="w-5 h-5" />, label: 'Attendance' },
          { id: 'academics', icon: <BookOpenCheck className="w-5 h-5" />, label: 'Academics' },
          { id: 'grievance', icon: <AlertTriangle className="w-5 h-5" />, label: 'Tickets' },
          { id: 'canteen', icon: <Utensils className="w-5 h-5" />, label: 'Canteen' },
          { id: 'events', icon: <CalendarRange className="w-5 h-5" />, label: 'Events' },
        ].map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center space-y-1 p-2 rounded-xl text-[10px] font-bold ${
              activeTab === item.id
                ? 'text-brand-600 dark:text-brand-400 bg-brand-500/10'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>

    </div>
  );
}
