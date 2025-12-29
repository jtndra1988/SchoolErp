
import { Student, AdmissionInquiry, FeeRecord, StudentStatus, AdmissionStatus, Staff, ExamSchedule, LibraryBook, TransportRoute, Notice, HostelRoom, InventoryItem, Vendor, DisciplineIncident, SchoolEvent, PayrollRecord, LeaveRequest } from './types';

export const SCHOOL_NAME = "IEM PUBLIC SCHOOL";
export const SCHOOL_LOGO_URL = "https://picsum.photos/id/4/200/200"; // Placeholder
export const CURRENT_SESSION = "2024-2025";

export const STUDENTS_DATA: Student[] = [
  { id: '1', admissionNo: 'IEM-2024-001', name: 'Aarav Sharma', class: 'X', section: 'A', guardian: 'Rajesh Sharma', contact: '+91 9876543210', balance: 0, attendance: 98, status: StudentStatus.Active, avatar: 'https://picsum.photos/id/1005/100/100' },
  { id: '2', admissionNo: 'IEM-2024-002', name: 'Ishita Patel', class: 'X', section: 'A', guardian: 'Suresh Patel', contact: '+91 9876543211', balance: 5000, attendance: 85, status: StudentStatus.Active, avatar: 'https://picsum.photos/id/1011/100/100', riskScore: 15 },
  { id: '3', admissionNo: 'IEM-2024-003', name: 'Rohan Gupta', class: 'IX', section: 'B', guardian: 'Amit Gupta', contact: '+91 9876543212', balance: 12000, attendance: 65, status: StudentStatus.Active, avatar: 'https://picsum.photos/id/1012/100/100', riskScore: 85 }, // High risk
  { id: '4', admissionNo: 'IEM-2024-004', name: 'Ananya Singh', class: 'XI', section: 'Science', guardian: 'Vikram Singh', contact: '+91 9876543213', balance: 0, attendance: 92, status: StudentStatus.Active, avatar: 'https://picsum.photos/id/1027/100/100' },
  { id: '5', admissionNo: 'IEM-2024-005', name: 'Kabir Das', class: 'VIII', section: 'C', guardian: 'Mohit Das', contact: '+91 9876543214', balance: 0, attendance: 95, status: StudentStatus.Active, avatar: 'https://picsum.photos/id/1025/100/100' },
];

export const ADMISSIONS_DATA: AdmissionInquiry[] = [
  { id: '101', applicantName: 'Vihaan Verma', gradeApplied: 'Nursery', parentName: 'Kunal Verma', phone: '9988776655', email: 'kunal@example.com', status: AdmissionStatus.New, inquiryDate: '2024-03-10', aiConversionProbability: 92 },
  { id: '102', applicantName: 'Myra Kapoor', gradeApplied: 'I', parentName: 'Sania Kapoor', phone: '9988776644', email: 'sania@example.com', status: AdmissionStatus.InterviewScheduled, inquiryDate: '2024-03-08', aiConversionProbability: 78 },
  { id: '103', applicantName: 'Arjun Reddy', gradeApplied: 'XI', parentName: 'Prakash Reddy', phone: '9988776633', email: 'prakash@example.com', status: AdmissionStatus.InReview, inquiryDate: '2024-03-12', aiConversionProbability: 45 },
  { id: '104', applicantName: 'Sia Malhotra', gradeApplied: 'VI', parentName: 'Rohit Malhotra', phone: '9988776622', email: 'rohit@example.com', status: AdmissionStatus.Selected, inquiryDate: '2024-03-01', aiConversionProbability: 98 },
];

export const FEES_DATA: FeeRecord[] = [
  { id: 'F001', studentId: '1', studentName: 'Aarav Sharma', type: 'Tuition Fee - Q1', amount: 15000, dueDate: '2024-04-10', status: 'Paid', paymentDate: '2024-04-05' },
  { id: 'F002', studentId: '2', studentName: 'Ishita Patel', type: 'Tuition Fee - Q1', amount: 15000, dueDate: '2024-04-10', status: 'Pending' },
  { id: 'F003', studentId: '3', studentName: 'Rohan Gupta', type: 'Transport Fee - Q1', amount: 5000, dueDate: '2024-04-10', status: 'Overdue' },
  { id: 'F004', studentId: '3', studentName: 'Rohan Gupta', type: 'Tuition Fee - Q1', amount: 15000, dueDate: '2024-04-10', status: 'Pending' },
  { id: 'F005', studentId: '4', studentName: 'Ananya Singh', type: 'Lab Fee', amount: 3000, dueDate: '2024-04-15', status: 'Paid', paymentDate: '2024-04-12' },
];

export const ATTENDANCE_STATS = [
  { name: 'Mon', present: 95, absent: 5 },
  { name: 'Tue', present: 92, absent: 8 },
  { name: 'Wed', present: 96, absent: 4 },
  { name: 'Thu', present: 89, absent: 11 },
  { name: 'Fri', present: 94, absent: 6 },
];

export const REVENUE_STATS = [
  { name: 'Jan', collected: 400000, pending: 20000 },
  { name: 'Feb', collected: 300000, pending: 45000 },
  { name: 'Mar', collected: 550000, pending: 10000 },
  { name: 'Apr', collected: 450000, pending: 80000 },
  { name: 'May', collected: 200000, pending: 10000 },
];

export const STAFF_DATA: Staff[] = [
  { id: 'S001', name: 'Dr. Anita Roy', role: 'Principal', department: 'Administration', email: 'principal@iem.edu', phone: '9876543200', status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Anita+Roy&background=random', salary: 120000, joinDate: '2015-06-01' },
  { id: 'S002', name: 'Mr. Rajesh Kumar', role: 'Teacher', department: 'Mathematics', email: 'rajesh.k@iem.edu', phone: '9876543201', status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Rajesh+Kumar&background=random', salary: 60000, joinDate: '2018-04-15' },
  { id: 'S003', name: 'Ms. Priya Singh', role: 'Teacher', department: 'Science', email: 'priya.s@iem.edu', phone: '9876543202', status: 'On Leave', avatar: 'https://ui-avatars.com/api/?name=Priya+Singh&background=random', salary: 58000, joinDate: '2019-02-10' },
  { id: 'S004', name: 'Mr. Vikram Das', role: 'Transport Mgr', department: 'Transport', email: 'vikram.d@iem.edu', phone: '9876543203', status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Vikram+Das&background=random', salary: 45000, joinDate: '2020-01-20' },
];

export const EXAMS_DATA: ExamSchedule[] = [
  { id: 'E001', examName: 'Mid-Term Examinations', class: 'X', startDate: '2024-09-15', endDate: '2024-09-25', status: 'Completed' },
  { id: 'E002', examName: 'Unit Test 2', class: 'IX', startDate: '2024-11-10', endDate: '2024-11-15', status: 'Completed' },
  { id: 'E003', examName: 'Final Board Prep', class: 'X', startDate: '2025-01-20', endDate: '2025-01-30', status: 'Upcoming' },
  { id: 'E004', examName: 'Annual Examinations', class: 'All', startDate: '2025-03-01', endDate: '2025-03-15', status: 'Upcoming' },
];

export const BOOKS_DATA: LibraryBook[] = [
  { id: 'B001', title: 'Concepts of Physics', author: 'H.C. Verma', category: 'Physics', isbn: '978-8177091878', status: 'Available' },
  { id: 'B002', title: 'Mathematics for Class X', author: 'R.D. Sharma', category: 'Mathematics', isbn: '978-8193663008', status: 'Issued', dueDate: '2024-04-20' },
  { id: 'B003', title: 'The Alchemist', author: 'Paulo Coelho', category: 'Fiction', isbn: '978-0062315007', status: 'Available' },
  { id: 'B004', title: 'Organic Chemistry', author: 'Morrison & Boyd', category: 'Chemistry', isbn: '978-8131704813', status: 'Lost' },
];

export const TRANSPORT_ROUTES: TransportRoute[] = [
  { id: 'R01', routeName: 'Route 1: City Center', vehicleNumber: 'WB-02-1234', driverName: 'Ramesh Yadav', driverContact: '9090909090', capacity: 40, occupied: 35, status: 'On Route' },
  { id: 'R02', routeName: 'Route 2: Salt Lake', vehicleNumber: 'WB-02-5678', driverName: 'Suresh Das', driverContact: '9090909091', capacity: 40, occupied: 38, status: 'Garage' },
  { id: 'R03', routeName: 'Route 3: New Town', vehicleNumber: 'WB-02-9012', driverName: 'Abdul Karim', driverContact: '9090909092', capacity: 30, occupied: 25, status: 'On Route' },
];

export const NOTICES_DATA: Notice[] = [
  { id: 'N001', title: 'Annual Sports Day 2024', date: '2024-04-15', type: 'Event', content: 'The Annual Sports Day will be held on 25th April at the main playground.', audience: 'All' },
  { id: 'N002', title: 'Summer Vacation', date: '2024-05-01', type: 'Holiday', content: 'School will remain closed for summer vacation from 15th May to 15th June.', audience: 'All' },
  { id: 'N003', title: 'Parent-Teacher Meeting', date: '2024-04-20', type: 'Urgent', content: 'PTM for Class X will be held on Saturday, 22nd April regarding Board Prep.', audience: 'Parents (Class X)' },
];

export const HOSTEL_DATA: HostelRoom[] = [
  { id: 'H101', roomNumber: '101', building: 'Boys Hostel A', type: 'Non-AC', capacity: 4, occupied: 4, status: 'Full' },
  { id: 'H102', roomNumber: '102', building: 'Boys Hostel A', type: 'Non-AC', capacity: 4, occupied: 2, status: 'Available' },
  { id: 'H201', roomNumber: '201', building: 'Girls Hostel B', type: 'AC', capacity: 2, occupied: 2, status: 'Full' },
  { id: 'H202', roomNumber: '202', building: 'Girls Hostel B', type: 'AC', capacity: 2, occupied: 0, status: 'Maintenance' },
];

export const INVENTORY_DATA: InventoryItem[] = [
  { id: 'I001', itemName: 'Whiteboard Marker (Black)', category: 'Stationery', quantity: 150, unit: 'Pieces', minStockLevel: 50, lastRestocked: '2024-03-20', status: 'In Stock' },
  { id: 'I002', itemName: 'A4 Printer Paper', category: 'Stationery', quantity: 20, unit: 'Reams', minStockLevel: 30, lastRestocked: '2024-02-15', status: 'Low Stock' },
  { id: 'I003', itemName: 'Football', category: 'Sports', quantity: 12, unit: 'Pieces', minStockLevel: 10, lastRestocked: '2024-01-10', status: 'In Stock' },
  { id: 'I004', itemName: 'H2SO4 (Sulphuric Acid)', category: 'Lab Chemicals', quantity: 0, unit: 'Liters', minStockLevel: 2, lastRestocked: '2023-12-05', status: 'Out of Stock' },
];

export const VENDORS_DATA: Vendor[] = [
  { id: 'V001', name: 'Global Stationery Supply', category: 'Stationery', contactPerson: 'Amit Roy', phone: '9876543210', email: 'orders@globalstat.com', address: '12 Park St, Kolkata', status: 'Active', rating: 4.5 },
  { id: 'V002', name: 'Tech Solutions Ltd', category: 'IT Equipment', contactPerson: 'Sarah Khan', phone: '9876543211', email: 'support@techsol.com', address: '45 Salt Lake, Kolkata', status: 'Active', rating: 4.8 },
  { id: 'V003', name: 'School Uniforms Hub', category: 'Uniforms', contactPerson: 'Rajiv Das', phone: '9876543212', email: 'rajiv@uniforms.com', address: '88 MG Road, Kolkata', status: 'Inactive', rating: 3.2 },
];

export const DISCIPLINE_DATA: DisciplineIncident[] = [
  { id: 'D001', studentName: 'Rohan Gupta', class: 'IX-B', incidentType: 'Bullying', severity: 'High', date: '2024-04-02', status: 'Open', actionTaken: 'Parents informed, counseling scheduled' },
  { id: 'D002', studentName: 'Kabir Das', class: 'VIII-C', incidentType: 'Late Arrival', severity: 'Low', date: '2024-04-05', status: 'Resolved', actionTaken: 'Verbal Warning' },
];

export const EVENTS_DATA: SchoolEvent[] = [
  { id: 'EV01', title: 'Annual Science Exhibition', date: '2024-04-28', time: '09:00 AM', category: 'Academic', location: 'School Auditorium' },
  { id: 'EV02', title: 'Inter-House Football Match', date: '2024-05-05', time: '02:00 PM', category: 'Sports', location: 'Main Ground' },
  { id: 'EV03', title: 'Rabindra Jayanti Celebration', date: '2024-05-09', time: '10:00 AM', category: 'Cultural', location: 'School Auditorium' },
];

export const PAYROLL_DATA: PayrollRecord[] = [
  { id: 'PR001', staffId: 'S001', staffName: 'Dr. Anita Roy', role: 'Principal', month: 'March', year: 2024, basicSalary: 80000, allowances: 20000, deductions: 5000, netSalary: 95000, status: 'Paid', paymentDate: '2024-03-31' },
  { id: 'PR002', staffId: 'S002', staffName: 'Mr. Rajesh Kumar', role: 'Teacher', month: 'March', year: 2024, basicSalary: 40000, allowances: 8000, deductions: 2000, netSalary: 46000, status: 'Paid', paymentDate: '2024-03-31' },
  { id: 'PR003', staffId: 'S004', staffName: 'Mr. Vikram Das', role: 'Transport Mgr', month: 'March', year: 2024, basicSalary: 30000, allowances: 5000, deductions: 1500, netSalary: 33500, status: 'Pending' },
];

export const LEAVE_DATA: LeaveRequest[] = [
  { id: 'L001', staffId: 'S003', staffName: 'Ms. Priya Singh', type: 'Sick', startDate: '2024-04-10', endDate: '2024-04-12', days: 3, reason: 'Viral Fever', status: 'Pending' },
  { id: 'L002', staffId: 'S002', staffName: 'Mr. Rajesh Kumar', type: 'Casual', startDate: '2024-04-20', endDate: '2024-04-20', days: 1, reason: 'Personal work', status: 'Approved' },
];
