import React, { useState, useMemo } from 'react';
import { ATTENDANCE_STATS, STUDENTS_DATA } from '../constants';
import { 
  Calendar as CalendarIcon, 
  Check, 
  X, 
  Clock, 
  Users, 
  Filter, 
  Download, 
  ChevronLeft, 
  ChevronRight,
  Search,
  Save,
  PieChart,
  ArrowLeft
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  Pie, 
  PieChart as RechartsPieChart,
  Legend
} from 'recharts';
import { Student } from '../types';

// --- Types ---
type AttendanceStatus = 'Present' | 'Absent' | 'Late' | 'On Leave';
type ViewMode = 'dashboard' | 'mark' | 'report';

interface AttendanceRecord {
  [studentId: string]: AttendanceStatus;
}

interface DailyAttendance {
  [dateIso: string]: {
    [classId: string]: AttendanceRecord;
  };
}

// --- Mock Data Generators ---
// We need more students to make the attendance list look realistic for a class
const generateClassStudents = (className: string, section: string, baseCount: number): Student[] => {
  const students: Student[] = [];
  // Add existing students if they match
  const existing = STUDENTS_DATA.filter(s => s.class === className && s.section === section);
  students.push(...existing);

  // Generate filler students
  for (let i = students.length; i < baseCount; i++) {
    students.push({
      id: `gen-${className}-${section}-${i}`,
      admissionNo: `IEM-2024-${className}${section}-${100 + i}`,
      name: `Student ${i + 1}`,
      class: className,
      section: section,
      guardian: `Parent ${i + 1}`,
      contact: '9876543210',
      balance: 0,
      attendance: 85 + Math.floor(Math.random() * 15),
      status: 'Active' as any,
      avatar: `https://ui-avatars.com/api/?name=Student+${i+1}&background=random`
    });
  }
  return students;
};

// --- Component ---

const Attendance: React.FC = () => {
  const [view, setView] = useState<ViewMode>('dashboard');
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedClass, setSelectedClass] = useState('X-A');
  
  // State for attendance records (In-memory persistence for demo)
  const [attendanceData, setAttendanceData] = useState<DailyAttendance>({});
  
  // Helpers
  const formatDate = (date: Date) => date.toISOString().split('T')[0];
  const dateKey = formatDate(selectedDate);
  
  // Get active class students
  const [cls, sec] = selectedClass.split('-');
  const studentsList = useMemo(() => generateClassStudents(cls, sec, 20), [selectedClass]);

  // Initialize attendance for the day if not exists
  const currentRecords = useMemo(() => {
    return attendanceData[dateKey]?.[selectedClass] || {};
  }, [attendanceData, dateKey, selectedClass]);

  // Derived Stats
  const getStats = () => {
    const total = studentsList.length;
    let present = 0;
    let absent = 0;
    let late = 0;
    let leave = 0;

    // If records exist, calculate. If not, assume un-marked (or 0 for dashboard purposes)
    if (attendanceData[dateKey]?.[selectedClass]) {
      const records = attendanceData[dateKey][selectedClass];
      Object.values(records).forEach(status => {
        if (status === 'Present') present++;
        else if (status === 'Absent') absent++;
        else if (status === 'Late') late++;
        else if (status === 'On Leave') leave++;
      });
    } else {
        // Default state for dashboard visualization before marking
        // We'll return 0s to indicate "Not Marked"
    }

    return { total, present, absent, late, leave, marked: present + absent + late + leave > 0 };
  };

  const stats = getStats();
  const overallPresence = stats.marked ? Math.round(((stats.present + stats.late) / stats.total) * 100) : 0;

  // Handlers
  const handleMarkAttendance = (studentId: string, status: AttendanceStatus) => {
    setAttendanceData(prev => ({
      ...prev,
      [dateKey]: {
        ...(prev[dateKey] || {}),
        [selectedClass]: {
          ...(prev[dateKey]?.[selectedClass] || {}),
          [studentId]: status
        }
      }
    }));
  };

  const markAll = (status: AttendanceStatus) => {
    const newRecords: AttendanceRecord = {};
    studentsList.forEach(s => {
      newRecords[s.id] = status;
    });
    
    setAttendanceData(prev => ({
      ...prev,
      [dateKey]: {
        ...(prev[dateKey] || {}),
        [selectedClass]: newRecords
      }
    }));
  };

  const changeDate = (days: number) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(selectedDate.getDate() + days);
    setSelectedDate(newDate);
  };

  // --- Renderers ---

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Attendance Manager</h1>
          <p className="text-slate-500">Track daily attendance, view analytics and manage leaves.</p>
        </div>
        
        <div className="flex items-center gap-3 bg-white p-1.5 rounded-lg border border-slate-200 shadow-sm">
            <button onClick={() => changeDate(-1)} className="p-1 hover:bg-slate-100 rounded text-slate-500">
                <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 px-2 text-sm font-medium text-slate-700 min-w-[140px] justify-center">
                <CalendarIcon className="w-4 h-4 text-slate-400" />
                {selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
            <button onClick={() => changeDate(1)} className="p-1 hover:bg-slate-100 rounded text-slate-500">
                <ChevronRight className="w-5 h-5" />
            </button>
        </div>
      </div>

      {/* Tabs / Navigation */}
      {view !== 'dashboard' && (
          <button onClick={() => setView('dashboard')} className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </button>
      )}

      {/* --- DASHBOARD VIEW --- */}
      {view === 'dashboard' && (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Stats Overview */}
                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Users className="w-5 h-5" /></div>
                            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">Today</span>
                        </div>
                        <div className="mt-4">
                            <h3 className="text-3xl font-bold text-slate-800">94.5%</h3>
                            <p className="text-xs text-slate-500 mt-1">Overall Presence</p>
                        </div>
                    </div>
                    <div 
                        onClick={() => { setView('report'); }}
                        className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-between cursor-pointer hover:border-amber-300 transition-all"
                    >
                        <div className="flex justify-between items-start">
                            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><Clock className="w-5 h-5" /></div>
                            <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded-full">Action Needed</span>
                        </div>
                        <div className="mt-4">
                            <h3 className="text-3xl font-bold text-slate-800">28</h3>
                            <p className="text-xs text-slate-500 mt-1">Late Arrivals Today</p>
                        </div>
                    </div>
                    <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                            <div className="p-2 bg-red-50 text-red-600 rounded-lg"><X className="w-5 h-5" /></div>
                        </div>
                        <div className="mt-4">
                            <h3 className="text-3xl font-bold text-slate-800">14</h3>
                            <p className="text-xs text-slate-500 mt-1">Unexcused Absences</p>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-center gap-3">
                    <h3 className="font-bold text-slate-800 mb-2">Manage Attendance</h3>
                    <select 
                        value={selectedClass}
                        onChange={(e) => setSelectedClass(e.target.value)}
                        className="w-full p-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="X-A">Class X - Section A</option>
                        <option value="X-B">Class X - Section B</option>
                        <option value="IX-A">Class IX - Section A</option>
                        <option value="VIII-A">Class VIII - Section A</option>
                    </select>
                    <button 
                        onClick={() => setView('mark')}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors"
                    >
                        <Check className="w-4 h-4" /> Mark Attendance
                    </button>
                    <button 
                        onClick={() => setView('report')}
                        className="w-full bg-white border border-slate-200 text-slate-700 font-medium py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors"
                    >
                        <Clock className="w-4 h-4" /> View Late List
                    </button>
                </div>
            </div>

            {/* Charts Area */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="font-bold text-slate-800 mb-6">Weekly Trends</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={ATTENDANCE_STATS} barSize={30}>
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                            <YAxis hide />
                            <Tooltip 
                                contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                                cursor={{fill: '#f8fafc'}}
                            />
                            <Bar dataKey="present" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                     <h3 className="font-bold text-slate-800 mb-6">Class Breakdown (Today)</h3>
                     <div className="grid grid-cols-2 gap-4">
                        {['X-A', 'X-B', 'IX-A', 'VIII-C'].map(c => (
                            <div key={c} className="p-3 border border-slate-100 rounded-lg flex items-center justify-between hover:bg-slate-50">
                                <div>
                                    <p className="text-sm font-bold text-slate-700">{c}</p>
                                    <p className="text-xs text-slate-400">Total: 40</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-green-600">96%</p>
                                    <p className="text-[10px] text-slate-400">Present</p>
                                </div>
                            </div>
                        ))}
                     </div>
                </div>
            </div>
        </div>
      )}

      {/* --- MARK ATTENDANCE VIEW --- */}
      {view === 'mark' && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
              <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                      <div className="bg-white border border-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-2">
                          <Users className="w-4 h-4 text-slate-400" />
                          <span className="font-bold text-slate-700">{selectedClass}</span>
                      </div>
                      <div className="h-6 w-px bg-slate-300 hidden sm:block"></div>
                      <div className="flex gap-2 text-sm">
                          <span className="text-slate-500">Total: <b className="text-slate-800">{stats.total}</b></span>
                          <span className="text-green-600">Present: <b>{stats.present}</b></span>
                          <span className="text-red-600">Absent: <b>{stats.absent}</b></span>
                      </div>
                  </div>
                  <div className="flex gap-2">
                      <button 
                        onClick={() => markAll('Present')}
                        className="text-xs font-medium bg-white border border-slate-200 text-slate-700 px-3 py-2 rounded-lg hover:bg-slate-50"
                      >
                          Mark All Present
                      </button>
                      <button className="text-xs font-medium bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-1 shadow-sm">
                          <Save className="w-3.5 h-3.5" /> Save Records
                      </button>
                  </div>
              </div>

              <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-500 font-medium">
                          <tr>
                              <th className="px-6 py-3 w-20">Roll No</th>
                              <th className="px-6 py-3">Student Name</th>
                              <th className="px-6 py-3 text-center">Status</th>
                              <th className="px-6 py-3">Remarks</th>
                          </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                          {studentsList.map((student) => {
                              const status = currentRecords[student.id]; // undefined if not marked
                              return (
                                  <tr key={student.id} className="hover:bg-slate-50">
                                      <td className="px-6 py-3 font-mono text-slate-500 text-xs">{student.admissionNo.split('-').pop()}</td>
                                      <td className="px-6 py-3">
                                          <div className="flex items-center gap-3">
                                              <img src={student.avatar} className="w-8 h-8 rounded-full bg-slate-100" alt="" />
                                              <span className="font-medium text-slate-700">{student.name}</span>
                                          </div>
                                      </td>
                                      <td className="px-6 py-3">
                                          <div className="flex justify-center gap-2 bg-slate-100 p-1 rounded-lg w-fit mx-auto">
                                              <button 
                                                onClick={() => handleMarkAttendance(student.id, 'Present')}
                                                className={`p-1.5 rounded-md transition-all ${status === 'Present' ? 'bg-green-500 text-white shadow-sm' : 'text-slate-400 hover:text-green-600'}`} title="Present"
                                              >
                                                  <Check className="w-4 h-4" />
                                              </button>
                                              <button 
                                                onClick={() => handleMarkAttendance(student.id, 'Absent')}
                                                className={`p-1.5 rounded-md transition-all ${status === 'Absent' ? 'bg-red-500 text-white shadow-sm' : 'text-slate-400 hover:text-red-600'}`} title="Absent"
                                              >
                                                  <X className="w-4 h-4" />
                                              </button>
                                              <button 
                                                onClick={() => handleMarkAttendance(student.id, 'Late')}
                                                className={`p-1.5 rounded-md transition-all ${status === 'Late' ? 'bg-amber-400 text-white shadow-sm' : 'text-slate-400 hover:text-amber-500'}`} title="Late"
                                              >
                                                  <Clock className="w-4 h-4" />
                                              </button>
                                          </div>
                                      </td>
                                      <td className="px-6 py-3">
                                          <input type="text" placeholder="Add note..." className="w-full bg-transparent border-b border-transparent focus:border-blue-300 outline-none text-xs text-slate-600 placeholder-slate-300" />
                                      </td>
                                  </tr>
                              );
                          })}
                      </tbody>
                  </table>
              </div>
          </div>
      )}

      {/* --- LATE ARRIVALS / REPORT VIEW --- */}
      {view === 'report' && (
          <div className="space-y-6">
              <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex items-start gap-3">
                  <div className="p-2 bg-amber-100 text-amber-600 rounded-full shrink-0">
                      <Clock className="w-5 h-5" />
                  </div>
                  <div>
                      <h3 className="font-bold text-amber-800">Late Arrivals Report</h3>
                      <p className="text-sm text-amber-700">Showing all students marked as "Late" for {selectedDate.toDateString()}.</p>
                  </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                  <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-500 font-medium">
                          <tr>
                              <th className="px-6 py-3">Student</th>
                              <th className="px-6 py-3">Class</th>
                              <th className="px-6 py-3">Time</th>
                              <th className="px-6 py-3">Reason</th>
                              <th className="px-6 py-3 text-right">Action</th>
                          </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                          {/* Mocking some late arrivals for the view since we might not have marked any yet */}
                          {[1, 2, 3].map((i) => (
                              <tr key={i} className="hover:bg-slate-50">
                                  <td className="px-6 py-4">
                                      <div className="flex items-center gap-3">
                                          <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-xs">
                                              S{i}
                                          </div>
                                          <div>
                                              <div className="font-bold text-slate-700">Student Name {i}</div>
                                              <div className="text-xs text-slate-400">ID: 2024-00{i}</div>
                                          </div>
                                      </div>
                                  </td>
                                  <td className="px-6 py-4 text-slate-600">Class X-A</td>
                                  <td className="px-6 py-4 font-mono text-slate-500">08:45 AM</td>
                                  <td className="px-6 py-4 text-slate-500 italic">Traffic Delay</td>
                                  <td className="px-6 py-4 text-right">
                                      <button className="text-blue-600 font-medium text-xs hover:underline">Excused</button>
                                  </td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
                  <div className="p-4 border-t border-slate-100 text-center">
                      <button className="text-slate-500 text-sm font-medium hover:text-slate-800 flex items-center justify-center gap-2 mx-auto">
                          <Download className="w-4 h-4" /> Download Full Report
                      </button>
                  </div>
              </div>
          </div>
      )}

    </div>
  );
};

export default Attendance;