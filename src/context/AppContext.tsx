"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserRole,
  ThemeMode,
  UserProfile,
  AttendanceCourse,
  AttendanceSession,
  AttendanceRecord,
  Assignment,
  GrievanceTicket,
  CanteenItem,
  CartItem,
  CanteenOrder,
  CampusEvent,
  SportsTrial,
  NotificationItem
} from '@/types';
import { calculateHaversineDistance, generateTOTPCode } from '@/lib/haversine';

interface AppContextType {
  isAuthenticated: boolean;
  login: (identifier: string, role: UserRole) => void;
  logout: () => void;
  registerUser: (profile: UserProfile) => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  user: UserProfile;
  activeTab: string;
  setActiveTab: (tab: string) => void;

  // Attendance
  courses: AttendanceCourse[];
  activeSession: AttendanceSession | null;
  attendanceRecords: AttendanceRecord[];
  startAttendanceSession: (courseId: string, radiusMeters: number, lat?: number, lng?: number) => void;
  endAttendanceSession: () => void;
  markStudentAttendance: (
    totpInput: string,
    studentLat: number,
    studentLng: number
  ) => { success: boolean; message: string; distance?: number };

  // Academics
  assignments: Assignment[];
  submitAssignment: (assignmentId: string, fileName: string) => void;

  // Grievance
  grievances: GrievanceTicket[];
  submitGrievance: (ticket: Omit<GrievanceTicket, 'id' | 'createdAt' | 'submittedBy' | 'status'>) => void;
  updateGrievanceStatus: (id: string, status: 'Open' | 'In Progress' | 'Resolved') => void;

  // Canteen
  canteenItems: CanteenItem[];
  cart: CartItem[];
  orders: CanteenOrder[];
  addToCart: (item: CanteenItem) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, qty: number) => void;
  clearCart: () => void;
  placeOrder: () => CanteenOrder | null;

  // Events & Sports
  events: CampusEvent[];
  sportsTrials: SportsTrial[];
  toggleRSVP: (eventId: string) => void;
  registerSportsTrial: (trialId: string, position: string) => void;

  // Notifications
  notifications: NotificationItem[];
  markNotificationAsRead: (id: string) => void;
  clearAllNotifications: () => void;
}

const defaultUserProfiles: Record<UserRole, UserProfile> = {
  student: {
    id: 'stu_101',
    name: 'Alex Rivera',
    role: 'student',
    email: 'alex.rivera@campusync.edu',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    identifier: 'STU-2024-889',
    department: 'Computer Science & Engg',
    semester: 6,
  },
  faculty: {
    id: 'fac_202',
    name: 'Prof. Marcus Vance',
    role: 'faculty',
    email: 'marcus.vance@campusync.edu',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    identifier: 'FAC-CS-04',
    department: 'Computer Science Dept',
  },
  admin: {
    id: 'adm_303',
    name: 'Sarah Jenkins',
    role: 'admin',
    email: 'sarah.jenkins@campusync.edu',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    identifier: 'ADM-OPS-01',
    department: 'Campus Infrastructure & Ops',
  },
};

const initialCourses: AttendanceCourse[] = [
  {
    id: 'c1',
    code: 'CS-301',
    name: 'Data Structures & Algorithms',
    facultyName: 'Prof. Marcus Vance',
    classroom: 'Lecture Hall 402 (North Block)',
    defaultLat: 28.61393,
    defaultLng: 77.20902,
    totalClasses: 36,
    attendedClasses: 32,
  },
  {
    id: 'c2',
    code: 'CS-304',
    name: 'Web Systems Architecture',
    facultyName: 'Dr. Elena Rostova',
    classroom: 'Software Lab 305',
    defaultLat: 28.61410,
    defaultLng: 77.20925,
    totalClasses: 30,
    attendedClasses: 28,
  },
  {
    id: 'c3',
    code: 'CS-308',
    name: 'Artificial Intelligence & Neural Nets',
    facultyName: 'Prof. Alan Turing Jr.',
    classroom: 'AI Research Lab 201',
    defaultLat: 28.61380,
    defaultLng: 77.20880,
    totalClasses: 28,
    attendedClasses: 25,
  },
];

const initialAssignments: Assignment[] = [
  {
    id: 'asg_1',
    courseCode: 'CS-301',
    courseName: 'Data Structures & Algorithms',
    title: 'Red-Black Tree & B-Tree Balanced Search Engine',
    description: 'Implement a self-balancing search tree in C++ or Python with benchmark memory profile tests.',
    dueDate: '2026-08-25T23:59:00',
    totalMarks: 100,
    status: 'pending',
  },
  {
    id: 'asg_2',
    courseCode: 'CS-304',
    courseName: 'Web Systems Architecture',
    title: 'Distributed Microservices & WebSockets Pub/Sub',
    description: 'Design a resilient fault-tolerant notification queue with Next.js & Redis simulation.',
    dueDate: '2026-08-28T23:59:00',
    totalMarks: 100,
    status: 'submitted',
    fileName: 'alex_rivera_cs304_pubsub.zip',
    submittedAt: '2026-08-20T14:30:00',
  },
  {
    id: 'asg_3',
    courseCode: 'CS-308',
    courseName: 'Artificial Intelligence',
    title: 'Transformer Architecture & Fine-Tuning Benchmarks',
    description: 'Analyze self-attention mechanisms and compare perplexity metrics across dataset splits.',
    dueDate: '2026-08-18T23:59:00',
    totalMarks: 100,
    grade: 96,
    feedback: 'Exceptional visual charts and clear mathematical derivations of scaled dot-product attention!',
    status: 'graded',
    fileName: 'alex_rivera_transformer_report.pdf',
    submittedAt: '2026-08-17T18:45:00',
  },
];

const initialGrievances: GrievanceTicket[] = [
  {
    id: 'TICK-108',
    title: 'Air Conditioning Failure in Lecture Hall 4B',
    description: 'The central AC unit is making loud rattling noise and not cooling the room during afternoon lectures.',
    category: 'Infrastructure',
    location: 'North Block - Hall 4B',
    priority: 'High',
    status: 'Open',
    submittedBy: 'Alex Rivera (STU-2024-889)',
    createdAt: '2026-08-21T08:15:00',
    photoUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=80',
    updates: [
      { time: '2026-08-21T08:15:00', text: 'Ticket logged automatically via CampuSync Mobile', by: 'Alex Rivera' }
    ]
  },
  {
    id: 'TICK-104',
    title: 'High-Speed Wi-Fi Access Point 3 Offline',
    description: 'Students in the 2nd Floor Library quiet area cannot connect to Campus-5G mesh.',
    category: 'Wi-Fi/IT',
    location: 'Central Library - 2nd Floor',
    priority: 'Critical',
    status: 'In Progress',
    submittedBy: 'David Chen (STU-2024-712)',
    assignedTo: 'Network Admin Ops',
    createdAt: '2026-08-20T11:20:00',
    photoUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=500&auto=format&fit=crop&q=80',
    updates: [
      { time: '2026-08-20T11:20:00', text: 'Ticket received', by: 'System' },
      { time: '2026-08-20T14:00:00', text: 'Technician assigned & router firmware upgrade triggered', by: 'IT Ops' }
    ]
  },
  {
    id: 'TICK-099',
    title: 'Water Purifier Filter Warning Light Active',
    description: 'Filter replacement indicator is red near the indoor sports complex changing rooms.',
    category: 'Water',
    location: 'Sports Complex - East Wing',
    priority: 'Medium',
    status: 'Resolved',
    submittedBy: 'Maria Garcia (STU-2024-501)',
    assignedTo: 'Facilities Maint.',
    createdAt: '2026-08-19T09:30:00',
    photoUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=500&auto=format&fit=crop&q=80',
    updates: [
      { time: '2026-08-19T16:00:00', text: 'New UV multi-stage filter installed & water tested clean.', by: 'Maint Team' }
    ]
  }
];

const initialCanteenItems: CanteenItem[] = [
  {
    id: 'cant_1',
    name: 'Smoked Avocado & Poached Egg Toast',
    category: 'Breakfast',
    price: 6.50,
    isVeg: true,
    prepTimeMinutes: 8,
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&auto=format&fit=crop&q=80',
    calories: 340
  },
  {
    id: 'cant_2',
    name: 'Artisanal Iced Matcha Oat Latte',
    category: 'Beverages',
    price: 4.20,
    isVeg: true,
    prepTimeMinutes: 5,
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&auto=format&fit=crop&q=80',
    calories: 180
  },
  {
    id: 'cant_3',
    name: 'Truffle Oil & Rosemary Loaded Fries',
    category: 'Snacks',
    price: 5.50,
    isVeg: true,
    prepTimeMinutes: 10,
    image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?w=400&auto=format&fit=crop&q=80',
    calories: 420
  },
  {
    id: 'cant_4',
    name: 'Grilled Pesto Chicken & Mozzarella Panini',
    category: 'Lunch',
    price: 8.90,
    isVeg: false,
    prepTimeMinutes: 12,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&auto=format&fit=crop&q=80',
    calories: 550
  },
  {
    id: 'cant_5',
    name: 'Fresh Wild Berry Organic Acai Bowl',
    category: 'Breakfast',
    price: 7.20,
    isVeg: true,
    prepTimeMinutes: 6,
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&auto=format&fit=crop&q=80',
    calories: 290
  },
  {
    id: 'cant_6',
    name: 'Double Gourmet Smash Cheeseburger',
    category: 'Lunch',
    price: 9.80,
    isVeg: false,
    prepTimeMinutes: 15,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&auto=format&fit=crop&q=80',
    calories: 710
  }
];

const initialEvents: CampusEvent[] = [
  {
    id: 'evt_1',
    title: 'HackCampus 2026: 24-Hour AI & Web3 Sprint',
    type: 'Hackathon',
    date: '2026-08-28',
    time: '09:00 AM',
    venue: 'Campus Innovation Center Main Arena',
    description: 'Build futuristic decentralised or GenAI powered smart apps. Prize pool $10,000 + VC Mentorship.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&auto=format&fit=crop&q=80',
    isRSVPed: true,
    rsvpPassCode: 'PASS-HACK-88912',
    attendeesCount: 248
  },
  {
    id: 'evt_2',
    title: 'AuraFest 2026: Annual Cultural & EDM Night',
    type: 'Cultural',
    date: '2026-09-12',
    time: '06:30 PM',
    venue: 'Grand Open Air Amphitheatre',
    description: 'Featuring celebrity DJ line-up, battle of bands, dance showcases, and gourmet food trucks.',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80',
    isRSVPed: false,
    attendeesCount: 1420
  },
  {
    id: 'evt_3',
    title: 'Quantum Computing & Cryptography Keynote',
    type: 'Workshop',
    date: '2026-09-02',
    time: '02:00 PM',
    venue: 'Auditorium Block C',
    description: 'Hands-on Qiskit session led by visiting Research Director from MIT Quantum Labs.',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&auto=format&fit=crop&q=80',
    isRSVPed: false,
    attendeesCount: 95
  }
];

const initialSportsTrials: SportsTrial[] = [
  {
    id: 'spt_1',
    sport: 'Basketball',
    title: 'Inter-College Championship Team Tryouts',
    category: 'Inter-College',
    date: '2026-08-25',
    time: '04:30 PM',
    venue: 'Outdoor Court 1 (Sports Complex)',
    eligibility: 'All Full-Time Students (Point Guard & Power Forward needed)',
    isRegistered: true,
    positionSelected: 'Point Guard',
    applicantCount: 42
  },
  {
    id: 'spt_2',
    sport: 'Cricket',
    title: 'District Premier League Fast Bowler & All-Rounder Trials',
    category: 'District',
    date: '2026-08-29',
    time: '03:00 PM',
    venue: 'Main Turf Pitch Ground',
    eligibility: 'Under-23 Age Category',
    isRegistered: false,
    applicantCount: 68
  },
  {
    id: 'spt_3',
    sport: 'Badminton',
    title: 'State University Championship Singles & Doubles',
    category: 'State',
    date: '2026-09-04',
    time: '10:00 AM',
    venue: 'Air-Conditioned Indoor Sports Arena',
    eligibility: 'Open Category (Racket rating >= 3)',
    isRegistered: false,
    applicantCount: 24
  }
];

const initialNotifications: NotificationItem[] = [
  {
    id: 'notif_1',
    title: 'Geo-Attendance Verified',
    message: 'Your attendance for CS-301 Data Structures was verified (Distance: 6.4m).',
    time: '10 mins ago',
    type: 'attendance',
    read: false,
  },
  {
    id: 'notif_2',
    title: 'Canteen Order Preparing',
    message: 'Order #T-4091 (Artisanal Matcha Latte) is now in kitchen preparation.',
    time: '25 mins ago',
    type: 'canteen',
    read: false,
  },
  {
    id: 'notif_3',
    title: 'Assignment Graded',
    message: 'Prof. Alan Turing Jr. graded your AI report: 96/100.',
    time: '2 hours ago',
    type: 'academic',
    read: true,
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [role, setRoleState] = useState<UserRole>('student');
  const [theme, setThemeState] = useState<ThemeMode>('dark');
  const [user, setUser] = useState<UserProfile>(defaultUserProfiles.student);
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  const [courses] = useState<AttendanceCourse[]>(initialCourses);
  const [activeSession, setActiveSession] = useState<AttendanceSession | null>(null);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);

  const [assignments, setAssignments] = useState<Assignment[]>(initialAssignments);
  const [grievances, setGrievances] = useState<GrievanceTicket[]>(initialGrievances);

  const [canteenItems] = useState<CanteenItem[]>(initialCanteenItems);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<CanteenOrder[]>([
    {
      id: 'ord_901',
      token: 'T-4091',
      items: [
        { name: 'Artisanal Iced Matcha Oat Latte', quantity: 1, price: 4.20 },
        { name: 'Smoked Avocado Toast', quantity: 1, price: 6.50 }
      ],
      totalAmount: 10.70,
      status: 'In Kitchen',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      prepMinutesRemaining: 7,
      qrCodeValue: 'TOKEN-CAMPUSYNC-T4091-SECURE'
    }
  ]);

  const [events, setEvents] = useState<CampusEvent[]>(initialEvents);
  const [sportsTrials, setSportsTrials] = useState<SportsTrial[]>(initialSportsTrials);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);

  // Load from localStorage on mount & dark mode class toggle
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('cs_theme') as ThemeMode;
      if (savedTheme) {
        setThemeState(savedTheme);
      }
      const savedRole = localStorage.getItem('cs_role') as UserRole;
      if (savedRole) {
        setRoleState(savedRole);
        setUser(defaultUserProfiles[savedRole]);
      }
    } catch {
      // LocalStorage fallback
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('cs_theme', theme);
  }, [theme]);

  // Auth Methods
  const login = (identifier: string, targetRole: UserRole) => {
    setRoleState(targetRole);
    setUser({
      ...defaultUserProfiles[targetRole],
      email: identifier.includes('@') ? identifier : defaultUserProfiles[targetRole].email,
    });
    setIsAuthenticated(true);
    localStorage.setItem('cs_role', targetRole);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const registerUser = (profile: UserProfile) => {
    setRoleState(profile.role);
    setUser(profile);
    setIsAuthenticated(true);
    localStorage.setItem('cs_role', profile.role);
  };

  // Handle Dynamic TOTP ticker if active session
  useEffect(() => {
    if (!activeSession || !activeSession.active) return;
    const interval = setInterval(() => {
      const now = Date.now();
      if (now > activeSession.expiresAt) {
        setActiveSession(prev => prev ? { ...prev, active: false } : null);
      } else {
        const updatedTotp = generateTOTPCode(activeSession.courseId, now);
        setActiveSession(prev => prev ? { ...prev, totpCode: updatedTotp } : null);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [activeSession]);

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    setUser(defaultUserProfiles[newRole]);
    localStorage.setItem('cs_role', newRole);
  };

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
  };

  const toggleTheme = () => {
    setThemeState(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Attendance logic
  const startAttendanceSession = (courseId: string, radiusMeters: number, lat?: number, lng?: number) => {
    const course = courses.find(c => c.id === courseId) || courses[0];
    const now = Date.now();
    const classroomLat = lat ?? course.defaultLat;
    const classroomLng = lng ?? course.defaultLng;

    const newSession: AttendanceSession = {
      id: `sess_${Math.floor(Math.random() * 90000) + 10000}`,
      courseId: course.id,
      courseCode: course.code,
      courseName: course.name,
      classroom: course.classroom,
      classroomLat,
      classroomLng,
      radiusMeters,
      totpCode: generateTOTPCode(course.id, now),
      createdAt: now,
      expiresAt: now + 15 * 60 * 1000,
      active: true,
    };

    setActiveSession(newSession);

    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      title: `Live Attendance Started: ${course.code}`,
      message: `Dynamic QR attendance active for ${course.name} (${radiusMeters}m geo-fence).`,
      time: 'Just now',
      type: 'attendance',
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const endAttendanceSession = () => {
    setActiveSession(prev => (prev ? { ...prev, active: false } : null));
  };

  const markStudentAttendance = (
    totpInput: string,
    studentLat: number,
    studentLng: number
  ) => {
    if (!activeSession || !activeSession.active) {
      return { success: false, message: 'No active attendance session found!' };
    }

    if (totpInput.trim() !== activeSession.totpCode) {
      return { success: false, message: 'Invalid or expired QR security TOTP code!' };
    }

    const distMeters = calculateHaversineDistance(
      studentLat,
      studentLng,
      activeSession.classroomLat,
      activeSession.classroomLng
    );

    const isWithinFence = distMeters <= activeSession.radiusMeters;
    const record: AttendanceRecord = {
      id: `rec_${Date.now()}`,
      sessionId: activeSession.id,
      courseCode: activeSession.courseCode,
      courseName: activeSession.courseName,
      studentId: user.identifier,
      studentName: user.name,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      studentLat,
      studentLng,
      distanceMeters: distMeters,
      status: isWithinFence ? 'verified' : 'rejected_distance',
    };

    setAttendanceRecords(prev => [record, ...prev]);

    if (isWithinFence) {
      const newNotif: NotificationItem = {
        id: `notif_${Date.now()}`,
        title: 'Geo-Fence Verified Present!',
        message: `Attendance marked for ${activeSession.courseCode} (${distMeters}m from classroom).`,
        time: 'Just now',
        type: 'attendance',
        read: false,
      };
      setNotifications(prev => [newNotif, ...prev]);
      return {
        success: true,
        message: `Attendance verified! You are ${distMeters}m from classroom (within ${activeSession.radiusMeters}m threshold).`,
        distance: distMeters,
      };
    } else {
      return {
        success: false,
        message: `Geo-fence check failed! You are ${distMeters}m away from classroom (maximum allowed: ${activeSession.radiusMeters}m).`,
        distance: distMeters,
      };
    }
  };

  // Academic submit
  const submitAssignment = (assignmentId: string, fileName: string) => {
    setAssignments(prev =>
      prev.map(a =>
        a.id === assignmentId
          ? {
              ...a,
              status: 'submitted',
              fileName,
              submittedAt: new Date().toISOString(),
            }
          : a
      )
    );
    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      title: 'Assignment Submitted',
      message: `File "${fileName}" uploaded successfully.`,
      time: 'Just now',
      type: 'academic',
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Grievances
  const submitGrievance = (
    data: Omit<GrievanceTicket, 'id' | 'createdAt' | 'submittedBy' | 'status'>
  ) => {
    const newId = `TICK-${Math.floor(Math.random() * 900) + 100}`;
    const newTicket: GrievanceTicket = {
      ...data,
      id: newId,
      status: 'Open',
      submittedBy: `${user.name} (${user.identifier})`,
      createdAt: new Date().toISOString(),
      updates: [
        {
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          text: 'Ticket submitted via CampuSync Portal',
          by: user.name,
        },
      ],
    };
    setGrievances(prev => [newTicket, ...prev]);
    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      title: 'Grievance Ticket Created',
      message: `Ticket #${newId} (${data.category}) logged for review.`,
      time: 'Just now',
      type: 'grievance',
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const updateGrievanceStatus = (
    id: string,
    status: 'Open' | 'In Progress' | 'Resolved'
  ) => {
    setGrievances(prev =>
      prev.map(g => {
        if (g.id === id) {
          const updatedUpdates = [
            ...(g.updates || []),
            {
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              text: `Status changed to ${status}`,
              by: user.name,
            },
          ];
          return { ...g, status, updates: updatedUpdates };
        }
        return g;
      })
    );
  };

  // Canteen
  const addToCart = (item: CanteenItem) => {
    setCart(prev => {
      const existing = prev.find(ci => ci.item.id === item.id);
      if (existing) {
        return prev.map(ci =>
          ci.item.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(ci => ci.item.id !== itemId));
  };

  const updateQuantity = (itemId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(prev =>
      prev.map(ci => (ci.item.id === itemId ? { ...ci, quantity: qty } : ci))
    );
  };

  const clearCart = () => setCart([]);

  const placeOrder = (): CanteenOrder | null => {
    if (cart.length === 0) return null;
    const tokenNum = Math.floor(Math.random() * 9000) + 1000;
    const totalAmount = cart.reduce((sum, c) => sum + c.item.price * c.quantity, 0);
    const maxPrep = Math.max(...cart.map(c => c.item.prepTimeMinutes), 5);

    const newOrder: CanteenOrder = {
      id: `ord_${Date.now()}`,
      token: `T-${tokenNum}`,
      items: cart.map(c => ({
        name: c.item.name,
        quantity: c.quantity,
        price: c.item.price,
      })),
      totalAmount: Math.round(totalAmount * 100) / 100,
      status: 'Placed',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      prepMinutesRemaining: maxPrep,
      qrCodeValue: `TOKEN-CAMPUSYNC-T${tokenNum}-VERIFIED`,
    };

    setOrders(prev => [newOrder, ...prev]);
    clearCart();

    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      title: `Order Token Generated: ${newOrder.token}`,
      message: `Food pre-order placed ($${newOrder.totalAmount.toFixed(2)}). Prep time: ~${maxPrep} mins.`,
      time: 'Just now',
      type: 'canteen',
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);

    return newOrder;
  };

  // Events & Sports
  const toggleRSVP = (eventId: string) => {
    setEvents(prev =>
      prev.map(e => {
        if (e.id === eventId) {
          const nextRSVP = !e.isRSVPed;
          return {
            ...e,
            isRSVPed: nextRSVP,
            rsvpPassCode: nextRSVP ? `PASS-${e.title.substring(0, 4).toUpperCase()}-${Math.floor(Math.random() * 89999 + 10000)}` : undefined,
            attendeesCount: nextRSVP ? e.attendeesCount + 1 : e.attendeesCount - 1,
          };
        }
        return e;
      })
    );
  };

  const registerSportsTrial = (trialId: string, position: string) => {
    setSportsTrials(prev =>
      prev.map(st => {
        if (st.id === trialId) {
          return {
            ...st,
            isRegistered: true,
            positionSelected: position,
            applicantCount: st.applicantCount + 1,
          };
        }
        return st;
      })
    );

    const targetTrial = sportsTrials.find(st => st.id === trialId);
    if (targetTrial) {
      const newNotif: NotificationItem = {
        id: `notif_${Date.now()}`,
        title: `Sports Trial Slot Confirmed`,
        message: `Registered for ${targetTrial.sport} (${targetTrial.title}) as ${position}.`,
        time: 'Just now',
        type: 'sports',
        read: false,
      };
      setNotifications(prev => [newNotif, ...prev]);
    }
  };

  // Notifications
  const markNotificationAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
        registerUser,
        role,
        setRole,
        theme,
        setTheme,
        toggleTheme,
        user,
        activeTab,
        setActiveTab,
        courses,
        activeSession,
        attendanceRecords,
        startAttendanceSession,
        endAttendanceSession,
        markStudentAttendance,
        assignments,
        submitAssignment,
        grievances,
        submitGrievance,
        updateGrievanceStatus,
        canteenItems,
        cart,
        orders,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        placeOrder,
        events,
        sportsTrials,
        toggleRSVP,
        registerSportsTrial,
        notifications,
        markNotificationAsRead,
        clearAllNotifications,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
