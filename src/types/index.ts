export type UserRole = 'student' | 'faculty' | 'admin';
export type ThemeMode = 'dark' | 'light';

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  avatar: string;
  identifier: string; // e.g. "STU-2024-889" or "FAC-CS-04"
  department: string;
  semester?: number;
}

export interface AttendanceCourse {
  id: string;
  code: string;
  name: string;
  facultyName: string;
  classroom: string;
  defaultLat: number;
  defaultLng: number;
  totalClasses: number;
  attendedClasses: number;
}

export interface AttendanceSession {
  id: string;
  courseId: string;
  courseCode: string;
  courseName: string;
  classroom: string;
  classroomLat: number;
  classroomLng: number;
  radiusMeters: number;
  totpCode: string;
  createdAt: number;
  expiresAt: number;
  active: boolean;
}

export interface AttendanceRecord {
  id: string;
  sessionId: string;
  courseCode: string;
  courseName: string;
  studentId: string;
  studentName: string;
  timestamp: string;
  studentLat: number;
  studentLng: number;
  distanceMeters: number;
  status: 'verified' | 'rejected_distance' | 'expired';
}

export interface Assignment {
  id: string;
  courseCode: string;
  courseName: string;
  title: string;
  description: string;
  dueDate: string;
  totalMarks: number;
  grade?: number;
  feedback?: string;
  status: 'pending' | 'submitted' | 'graded';
  fileUrl?: string;
  fileName?: string;
  submittedAt?: string;
}

export interface GrievanceTicket {
  id: string;
  title: string;
  description: string;
  category: 'Electricity' | 'Water' | 'Infrastructure' | 'Wi-Fi/IT' | 'Hygiene';
  location: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Open' | 'In Progress' | 'Resolved';
  photoUrl?: string;
  createdAt: string;
  submittedBy: string;
  assignedTo?: string;
  updates?: { time: string; text: string; by: string }[];
}

export interface CanteenItem {
  id: string;
  name: string;
  category: 'Breakfast' | 'Lunch' | 'Snacks' | 'Beverages';
  price: number;
  isVeg: boolean;
  prepTimeMinutes: number;
  image: string;
  calories: number;
}

export interface CartItem {
  item: CanteenItem;
  quantity: number;
}

export interface CanteenOrder {
  id: string;
  token: string;
  items: { name: string; quantity: number; price: number }[];
  totalAmount: number;
  status: 'Placed' | 'In Kitchen' | 'Ready for Pickup' | 'Completed';
  createdAt: string;
  prepMinutesRemaining: number;
  qrCodeValue: string;
}

export interface CampusEvent {
  id: string;
  title: string;
  type: 'Tech Fest' | 'Cultural' | 'Workshop' | 'Hackathon';
  date: string;
  time: string;
  venue: string;
  description: string;
  image: string;
  isRSVPed: boolean;
  rsvpPassCode?: string;
  attendeesCount: number;
}

export interface SportsTrial {
  id: string;
  sport: 'Basketball' | 'Football' | 'Cricket' | 'Badminton' | 'Athletics';
  title: string;
  category: 'District' | 'State' | 'Inter-College';
  date: string;
  time: string;
  venue: string;
  eligibility: string;
  isRegistered: boolean;
  positionSelected?: string;
  applicantCount: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'attendance' | 'grievance' | 'canteen' | 'sports' | 'academic';
  read: boolean;
}
