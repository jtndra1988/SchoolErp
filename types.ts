
export enum StudentStatus {
  Active = 'Active',
  Inactive = 'Inactive',
  Alumni = 'Alumni',
  Suspended = 'Suspended'
}

export enum AdmissionStatus {
  New = 'New',
  InReview = 'In Review',
  InterviewScheduled = 'Interview',
  Selected = 'Selected',
  Enrolled = 'Enrolled',
  Rejected = 'Rejected'
}

export interface Student {
  id: string;
  admissionNo: string;
  name: string;
  class: string;
  section: string;
  guardian: string;
  contact: string;
  balance: number;
  attendance: number;
  status: StudentStatus;
  avatar: string;
  riskScore?: number; // AI Generated risk score
}

export interface AdmissionInquiry {
  id: string;
  applicantName: string;
  gradeApplied: string;
  parentName: string;
  phone: string;
  email: string;
  status: AdmissionStatus;
  inquiryDate: string;
  aiConversionProbability: number; // AI Feature
}

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  type: string;
  amount: number;
  dueDate: string;
  status: 'Paid' | 'Pending' | 'Overdue';
  paymentDate?: string;
}

export interface DashboardStat {
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon: any;
  color: string;
}

export interface Staff {
  id: string;
  name: string;
  role: string; // Teacher, Admin, Driver, etc.
  department: string;
  email: string;
  phone: string;
  status: 'Active' | 'On Leave' | 'Terminated';
  avatar: string;
  salary?: number;
  joinDate?: string;
}

export interface ExamSchedule {
  id: string;
  examName: string;
  class: string;
  startDate: string;
  endDate: string;
  status: 'Upcoming' | 'Ongoing' | 'Completed';
}

export interface LibraryBook {
  id: string;
  title: string;
  author: string;
  category: string;
  isbn: string;
  status: 'Available' | 'Issued' | 'Lost';
  dueDate?: string;
}

export interface TransportRoute {
  id: string;
  routeName: string;
  vehicleNumber: string;
  driverName: string;
  driverContact: string;
  capacity: number;
  occupied: number;
  status: 'On Route' | 'Stopped' | 'Garage';
}

export interface Notice {
  id: string;
  title: string;
  date: string;
  type: 'General' | 'Urgent' | 'Event' | 'Holiday';
  content: string;
  audience: string; // Parents, Students, Staff, All
}

// --- NEW TYPES ---

export interface HostelRoom {
  id: string;
  roomNumber: string;
  building: string;
  type: 'AC' | 'Non-AC';
  capacity: number;
  occupied: number;
  status: 'Available' | 'Full' | 'Maintenance';
}

export interface InventoryItem {
  id: string;
  itemName: string;
  category: string;
  quantity: number;
  unit: string;
  minStockLevel: number;
  lastRestocked: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

export interface Vendor {
  id: string;
  name: string;
  category: string; // e.g., Stationery, Furniture, IT
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  status: 'Active' | 'Inactive' | 'Blacklisted';
  rating: number; // 1-5 stars
}

export interface DisciplineIncident {
  id: string;
  studentName: string;
  class: string;
  incidentType: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  date: string;
  status: 'Open' | 'Resolved';
  actionTaken: string;
}

export interface SchoolEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  category: 'Academic' | 'Sports' | 'Cultural' | 'Holiday';
  location: string;
}

export interface PayrollRecord {
  id: string;
  staffId: string;
  staffName: string;
  role: string;
  month: string;
  year: number;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  status: 'Paid' | 'Pending';
  paymentDate?: string;
}

export interface LeaveRequest {
  id: string;
  staffId: string;
  staffName: string;
  type: 'Sick' | 'Casual' | 'Earned' | 'Unpaid';
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}