"use client";

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { QRCodeSVG } from 'qrcode.react';
import confetti from 'canvas-confetti';
import {
  QrCode,
  MapPin,
  Clock,
  ShieldCheck,
  AlertOctagon,
  RefreshCw,
  Camera,
  Compass,
  CheckCircle2,
  XCircle,
  UserCheck,
  Sparkles,
  Sliders,
  Play,
  StopCircle,
  Navigation
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AttendanceModule: React.FC = () => {
  const {
    role,
    user,
    courses,
    activeSession,
    attendanceRecords,
    startAttendanceSession,
    endAttendanceSession,
    markStudentAttendance,
  } = useApp();

  const [selectedCourseId, setSelectedCourseId] = useState<string>(courses[0].id);
  const [radiusInput, setRadiusInput] = useState<number>(20);
  const [classroomLat, setClassroomLat] = useState<number>(courses[0].defaultLat);
  const [classroomLng, setClassroomLng] = useState<number>(courses[0].defaultLng);

  // Student Scan State
  const [scannedTotp, setScannedTotp] = useState<string>('');
  const [isScanningCamera, setIsScanningCamera] = useState<boolean>(false);
  const [simulatedStudentLat, setSimulatedStudentLat] = useState<number>(courses[0].defaultLat + 0.00004); // ~4.5 meters away
  const [simulatedStudentLng, setSimulatedStudentLng] = useState<number>(courses[0].defaultLng + 0.00003);
  const [verificationResult, setVerificationResult] = useState<{
    success: boolean;
    message: string;
    distance?: number;
  } | null>(null);

  // TOTP 10-second countdown wheel simulation
  const [totpCountdown, setTotpCountdown] = useState<number>(10);

  useEffect(() => {
    const timer = setInterval(() => {
      setTotpCountdown(prev => (prev > 1 ? prev - 1 : 10));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Update selected course default location when changed in faculty dropdown
  const handleCourseChange = (id: string) => {
    setSelectedCourseId(id);
    const selected = courses.find(c => c.id === id);
    if (selected) {
      setClassroomLat(selected.defaultLat);
      setClassroomLng(selected.defaultLng);
      setSimulatedStudentLat(selected.defaultLat + 0.00004);
      setSimulatedStudentLng(selected.defaultLng + 0.00003);
    }
  };

  // Get real HTML5 device geolocation
  const handleGetRealDeviceGPS = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          setSimulatedStudentLat(pos.coords.latitude);
          setSimulatedStudentLng(pos.coords.longitude);
        },
        err => {
          alert(`GPS error: ${err.message}. Defaulting to active classroom coordinates.`);
        }
      );
    } else {
      alert('Geolocation API not supported by browser.');
    }
  };

  // Student Submits Scan
  const handleStudentScanSubmit = (totpToSubmit?: string) => {
    const code = totpToSubmit || scannedTotp;
    if (!code) {
      alert('Please enter or scan the TOTP code from classroom screen!');
      return;
    }
    const res = markStudentAttendance(code, simulatedStudentLat, simulatedStudentLng);
    setVerificationResult(res);

    if (res.success) {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    }
  };

  const currentCourseObj = courses.find(c => c.id === selectedCourseId) || courses[0];

  return (
    <div className="space-y-6">
      
      {/* Module Header */}
      <div className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-semibold">
            <QrCode className="w-3.5 h-3.5" />
            <span>TOTP Security + Haversine Geofencing</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Geo-Fenced Dynamic QR Attendance
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Faculty generates encrypted 10-second refreshed TOTP QR codes. Students scan and verify proximity (&le; 20m).
          </p>
        </div>

        {/* Status Badge */}
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center space-x-2 border border-slate-200 dark:border-slate-700">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Geo-Fence Threshold: {activeSession?.radiusMeters || 20}m</span>
          </div>
        </div>
      </div>

      {/* FACULTY VIEW */}
      {(role === 'faculty' || role === 'admin') && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Faculty Controls & Setup */}
          <div className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-5">
            <div className="flex items-center space-x-2 font-bold text-slate-900 dark:text-white text-base">
              <Sliders className="w-5 h-5 text-brand-500" />
              <span>Classroom Session Config</span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  Select Subject / Class
                </label>
                <select
                  value={selectedCourseId}
                  onChange={e => handleCourseChange(e.target.value)}
                  disabled={activeSession?.active}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500"
                >
                  {courses.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.code} - {c.name} ({c.classroom})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  Allowed Geo-Fence Radius (Meters)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[15, 20, 30].map(r => (
                    <button
                      key={r}
                      onClick={() => setRadiusInput(r)}
                      disabled={activeSession?.active}
                      className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                        radiusInput === r
                          ? 'bg-brand-600 text-white border-brand-600 shadow-md'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {r} Meters
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                <div className="flex items-center justify-between font-semibold text-slate-700 dark:text-slate-300">
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-500" />
                    <span>Classroom GPS:</span>
                  </span>
                  <span className="font-mono text-[11px] text-brand-600 dark:text-brand-400">
                    {classroomLat.toFixed(5)}, {classroomLng.toFixed(5)}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Target: {currentCourseObj.classroom}
                </p>
              </div>

              {/* Start / Stop Session Button */}
              {!activeSession || !activeSession.active ? (
                <button
                  onClick={() =>
                    startAttendanceSession(
                      selectedCourseId,
                      radiusInput,
                      classroomLat,
                      classroomLng
                    )
                  }
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-bold text-xs shadow-xl shadow-brand-500/25 flex items-center justify-center space-x-2 transition-all"
                >
                  <Play className="w-4 h-4" />
                  <span>Start Live Attendance Broadcast</span>
                </button>
              ) : (
                <button
                  onClick={endAttendanceSession}
                  className="w-full py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-xl flex items-center justify-center space-x-2 transition-all"
                >
                  <StopCircle className="w-4 h-4" />
                  <span>End Classroom Session</span>
                </button>
              )}
            </div>
          </div>

          {/* Dynamic TOTP QR Display Screen */}
          <div className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center space-y-4 relative overflow-hidden">
            {activeSession && activeSession.active ? (
              <>
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold border border-emerald-500/20">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span>Broadcasting Live TOTP QR</span>
                </div>

                {/* QR Code Container with Glowing Frame */}
                <div className="relative p-6 rounded-3xl bg-white shadow-2xl ring-4 ring-brand-500/30">
                  <QRCodeSVG
                    value={`CAMPUSYNC:${activeSession.courseCode}:${activeSession.totpCode}:${activeSession.classroomLat}:${activeSession.classroomLng}`}
                    size={200}
                    level="H"
                    includeMargin
                  />
                  {/* Overlay TOTP Badge */}
                  <div className="mt-3 px-3 py-1 rounded-lg bg-slate-900 text-white font-mono font-bold text-xs tracking-widest">
                    TOTP: {activeSession.totpCode}
                  </div>
                </div>

                {/* 10s Timer Wheel Ticker */}
                <div className="flex items-center space-x-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                  <Clock className="w-4 h-4 text-brand-500 animate-spin" />
                  <span>Refreshes in {totpCountdown}s</span>
                  <div className="w-16 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand-500 transition-all duration-1000"
                      style={{ width: `${(totpCountdown / 10) * 100}%` }}
                    />
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Display this screen on classroom projector. Code resets every 10s to prevent proxy attendance.
                </p>
              </>
            ) : (
              <div className="py-12 flex flex-col items-center space-y-3">
                <div className="p-4 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400">
                  <QrCode className="w-12 h-12" />
                </div>
                <h4 className="font-bold text-slate-800 dark:text-slate-200">
                  No Active Broadcast
                </h4>
                <p className="text-xs text-slate-400 max-w-xs">
                  Configure your course parameters on the left and click "Start Live Attendance Broadcast".
                </p>
              </div>
            )}
          </div>

          {/* Live Student Check-In Log */}
          <div className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 font-bold text-slate-900 dark:text-white text-base">
                <UserCheck className="w-5 h-5 text-emerald-500" />
                <span>Checked-In Students</span>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                {attendanceRecords.length} Verified
              </span>
            </div>

            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {attendanceRecords.length === 0 ? (
                <div className="py-12 text-center text-slate-400 text-xs">
                  No students checked in yet.
                </div>
              ) : (
                attendanceRecords.map(rec => (
                  <div
                    key={rec.id}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">
                        {rec.studentName}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {rec.studentId} • {rec.timestamp}
                      </div>
                    </div>

                    <div className="text-right">
                      <span
                        className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          rec.status === 'verified'
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                            : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'
                        }`}
                      >
                        {rec.status === 'verified' ? (
                          <>
                            <CheckCircle2 className="w-3 h-3" />
                            <span>{rec.distanceMeters}m Verified</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3 h-3" />
                            <span>{rec.distanceMeters}m Rejected</span>
                          </>
                        )}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      )}

      {/* STUDENT VIEW */}
      {(role === 'student' || role === 'admin') && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Scanner & Geo Verification Form */}
          <div className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 font-bold text-slate-900 dark:text-white text-base">
                <Camera className="w-5 h-5 text-brand-500" />
                <span>Student QR & Geo Scanner</span>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-brand-500/10 text-brand-600 dark:text-brand-400">
                Student Mode
              </span>
            </div>

            {/* Camera / Interactive Simulation Scanner Box */}
            <div className="relative rounded-2xl bg-slate-900 overflow-hidden min-h-[220px] flex flex-col items-center justify-center text-white p-6 border border-slate-800 shadow-inner">
              {isScanningCamera ? (
                <div className="w-full text-center space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full border-4 border-brand-500 border-t-transparent animate-spin" />
                  <p className="text-xs text-slate-300 font-mono">
                    Accessing device camera... Align classroom TOTP QR code.
                  </p>
                  {activeSession?.active && (
                    <button
                      onClick={() => {
                        setScannedTotp(activeSession.totpCode);
                        setIsScanningCamera(false);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs"
                    >
                      Simulate Camera Auto-Detect TOTP ({activeSession.totpCode})
                    </button>
                  )}
                </div>
              ) : (
                <div className="text-center space-y-3">
                  <div className="p-4 rounded-full bg-slate-800/80 text-brand-400 mx-auto w-16 h-16 flex items-center justify-center shadow-lg">
                    <QrCode className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold text-sm text-slate-200">
                    Scan Classroom Projector QR
                  </h4>
                  <p className="text-[11px] text-slate-400 max-w-xs">
                    Tap camera scanner below or auto-fill current active session TOTP.
                  </p>
                  <div className="flex flex-wrap justify-center gap-2 pt-1">
                    <button
                      onClick={() => setIsScanningCamera(true)}
                      className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs flex items-center space-x-1.5"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>Start Camera Scanner</span>
                    </button>
                    {activeSession?.active && (
                      <button
                        onClick={() => setScannedTotp(activeSession.totpCode)}
                        className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center space-x-1.5 border border-slate-700"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        <span>Auto-Fill Code ({activeSession.totpCode})</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* TOTP Manual Input */}
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                Scanned TOTP Security Code
              </label>
              <input
                type="text"
                value={scannedTotp}
                onChange={e => setScannedTotp(e.target.value)}
                placeholder="e.g. 849201"
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm font-mono font-bold tracking-widest text-slate-900 dark:text-white"
              />
            </div>

            {/* Student Geo-Location Distance Simulation Bar */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-1">
                  <Compass className="w-4 h-4 text-brand-500" />
                  <span>Student GPS Location Radar</span>
                </span>
                <button
                  onClick={handleGetRealDeviceGPS}
                  className="text-[11px] text-brand-600 dark:text-brand-400 font-bold hover:underline"
                >
                  Use Real GPS
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => {
                    const c = activeSession || currentCourseObj;
                    const lat = 'classroomLat' in c ? c.classroomLat : c.defaultLat;
                    const lng = 'classroomLng' in c ? c.classroomLng : c.defaultLng;
                    setSimulatedStudentLat(lat + 0.00004); // ~5m
                    setSimulatedStudentLng(lng + 0.00003);
                  }}
                  className="py-1.5 px-2 text-[10px] font-bold rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20"
                >
                  Inside Room (~5m)
                </button>

                <button
                  onClick={() => {
                    const c = activeSession || currentCourseObj;
                    const lat = 'classroomLat' in c ? c.classroomLat : c.defaultLat;
                    const lng = 'classroomLng' in c ? c.classroomLng : c.defaultLng;
                    setSimulatedStudentLat(lat + 0.00015); // ~18m
                    setSimulatedStudentLng(lng + 0.00012);
                  }}
                  className="py-1.5 px-2 text-[10px] font-bold rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 hover:bg-amber-500/20"
                >
                  At Door (~18m)
                </button>

                <button
                  onClick={() => {
                    const c = activeSession || currentCourseObj;
                    const lat = 'classroomLat' in c ? c.classroomLat : c.defaultLat;
                    const lng = 'classroomLng' in c ? c.classroomLng : c.defaultLng;
                    setSimulatedStudentLat(lat + 0.00085); // ~95m away
                    setSimulatedStudentLng(lng + 0.00075);
                  }}
                  className="py-1.5 px-2 text-[10px] font-bold rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 hover:bg-rose-500/20"
                >
                  Outside (~95m)
                </button>
              </div>

              <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                Current Student Coords: {simulatedStudentLat.toFixed(5)}, {simulatedStudentLng.toFixed(5)}
              </div>
            </div>

            {/* Submit Verification Button */}
            <button
              onClick={() => handleStudentScanSubmit()}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs shadow-xl shadow-emerald-500/20 flex items-center justify-center space-x-2 transition-all"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Verify Geo-Distance & Mark Attendance</span>
            </button>

            {/* Precision Verification Output Banner */}
            <AnimatePresence>
              {verificationResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-2xl border text-xs font-semibold space-y-1 ${
                    verificationResult.success
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-900 dark:text-emerald-200'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-900 dark:text-rose-200'
                  }`}
                >
                  <div className="flex items-center space-x-2 font-bold text-sm">
                    {verificationResult.success ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                        <span>Geo-Fence Verified Present</span>
                      </>
                    ) : (
                      <>
                        <AlertOctagon className="w-5 h-5 text-rose-500" />
                        <span>Geo-Fence Verification Failed</span>
                      </>
                    )}
                  </div>
                  <p className="leading-relaxed">{verificationResult.message}</p>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* Student Courses & History Overview */}
          <div className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 dark:text-white text-base">
                Course Attendance Breakdown
              </h3>
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                Target: &ge; 75%
              </span>
            </div>

            <div className="space-y-4">
              {courses.map(course => {
                const percentage = Math.round(
                  (course.attendedClasses / course.totalClasses) * 100
                );
                return (
                  <div
                    key={course.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                          {course.code}: {course.name}
                        </span>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {course.facultyName} • {course.classroom}
                        </div>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          percentage >= 85
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                            : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                        }`}
                      >
                        {percentage}%
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] text-slate-400">
                        <span>Attended: {course.attendedClasses} / {course.totalClasses}</span>
                        <span>{course.totalClasses - course.attendedClasses} Absences</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            percentage >= 85 ? 'bg-emerald-500' : 'bg-amber-500'
                          }`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
