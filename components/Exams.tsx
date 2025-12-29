import React, { useState } from 'react';
import { EXAMS_DATA, STUDENTS_DATA } from '../constants';
import { ExamSchedule, Student } from '../types';
import { 
  ClipboardList, 
  Award, 
  TrendingUp, 
  Calendar, 
  Plus, 
  Search, 
  ArrowLeft, 
  Save, 
  FileText,
  CheckCircle,
  X,
  Printer
} from 'lucide-react';

// --- Types & Constants ---

type ViewMode = 'list' | 'marks_entry' | 'results';

interface GradeScale {
  min: number;
  label: string;
  color: string;
}

const GRADING_SCALE: GradeScale[] = [
  { min: 90, label: 'A+', color: 'text-green-600' },
  { min: 80, label: 'A', color: 'text-blue-600' },
  { min: 70, label: 'B+', color: 'text-indigo-600' },
  { min: 60, label: 'B', color: 'text-amber-600' },
  { min: 50, label: 'C', color: 'text-orange-600' },
  { min: 0, label: 'F', color: 'text-red-600' },
];

const SUBJECTS = ['Mathematics', 'Science', 'English', 'History', 'Computer Science'];

// Mock Data structure for marks: { [examId]: { [subject]: { [studentId]: { marks: number, remarks: string } } } }
// We'll initialize with some dummy data for the demo
const INITIAL_MARKS_DATA: any = {};

const calculateGrade = (marks: number): GradeScale => {
  return GRADING_SCALE.find(g => marks >= g.min) || GRADING_SCALE[GRADING_SCALE.length - 1];
};

const Exams: React.FC = () => {
  const [exams, setExams] = useState<ExamSchedule[]>(EXAMS_DATA);
  const [view, setView] = useState<ViewMode>('list');
  const [selectedExam, setSelectedExam] = useState<ExamSchedule | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string>(SUBJECTS[0]);
  
  // Marks State
  const [marksData, setMarksData] = useState<any>(INITIAL_MARKS_DATA);
  const [tempMarks, setTempMarks] = useState<Record<string, {marks: string, remarks: string}>>({});

  // Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newExamForm, setNewExamForm] = useState({ name: '', class: 'X', start: '', end: '' });

  // Report Card State
  const [reportStudent, setReportStudent] = useState<Student | null>(null);

  // --- Helpers ---

  const handleEnterMarks = (exam: ExamSchedule) => {
    setSelectedExam(exam);
    // Initialize temp marks from saved data if available
    const saved = marksData[exam.id]?.[selectedSubject] || {};
    const initialTemp: any = {};
    STUDENTS_DATA.forEach(s => {
        if (saved[s.id]) {
            initialTemp[s.id] = saved[s.id];
        } else {
            initialTemp[s.id] = { marks: '', remarks: '' };
        }
    });
    setTempMarks(initialTemp);
    setView('marks_entry');
  };

  const handleViewResults = (exam: ExamSchedule) => {
    setSelectedExam(exam);
    setView('results');
  };

  const handleSaveMarks = () => {
    if (!selectedExam) return;
    
    setMarksData((prev: any) => ({
        ...prev,
        [selectedExam.id]: {
            ...(prev[selectedExam.id] || {}),
            [selectedSubject]: tempMarks
        }
    }));
    alert('Marks saved successfully!');
  };

  const handleMarkChange = (studentId: string, field: 'marks' | 'remarks', value: string) => {
    setTempMarks(prev => ({
        ...prev,
        [studentId]: {
            ...prev[studentId],
            [field]: value
        }
    }));
  };

  const handleCreateExam = (e: React.FormEvent) => {
      e.preventDefault();
      const newExam: ExamSchedule = {
          id: Math.random().toString(),
          examName: newExamForm.name,
          class: newExamForm.class,
          startDate: newExamForm.start,
          endDate: newExamForm.end,
          status: 'Upcoming'
      };
      setExams([...exams, newExam]);
      setIsAddModalOpen(false);
      setNewExamForm({ name: '', class: 'X', start: '', end: '' });
  };

  // --- Renderers ---

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Exams & Results</h1>
          <p className="text-slate-500">Manage schedules, marks entry, and report cards.</p>
        </div>
        {view === 'list' && (
            <div className="flex gap-2">
                <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-slate-50 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" /> Analytics
                </button>
                <button 
                    onClick={() => setIsAddModalOpen(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm flex items-center gap-2"
                >
                    <Plus className="w-4 h-4" /> Schedule Exam
                </button>
            </div>
        )}
        {view !== 'list' && (
            <button 
                onClick={() => setView('list')}
                className="text-slate-500 hover:text-slate-800 font-medium flex items-center gap-2"
            >
                <ArrowLeft className="w-4 h-4" /> Back to List
            </button>
        )}
      </div>

      {/* --- LIST VIEW --- */}
      {view === 'list' && (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {exams.map((exam) => (
                    <div key={exam.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 hover:border-blue-300 transition-all group flex flex-col h-full">
                        <div className="flex justify-between items-start mb-3">
                            <div className={`p-2 rounded-lg ${exam.status === 'Completed' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                                <Calendar className="w-5 h-5" />
                            </div>
                            <span className={`text-xs font-medium px-2 py-1 rounded-full 
                                ${exam.status === 'Completed' ? 'bg-green-50 text-green-700' : 
                                exam.status === 'Ongoing' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>
                                {exam.status}
                            </span>
                        </div>
                        <h3 className="font-bold text-slate-800 mb-1 group-hover:text-blue-600 transition-colors">{exam.examName}</h3>
                        <p className="text-xs text-slate-500 mb-4">Class: {exam.class}</p>
                        <div className="text-xs font-medium text-slate-500 bg-slate-50 p-2 rounded border border-slate-100 mt-auto">
                            {exam.startDate} — {exam.endDate}
                        </div>
                        <div className="mt-4 flex gap-2">
                            {exam.status !== 'Completed' ? (
                                <button 
                                    onClick={() => handleEnterMarks(exam)}
                                    className="flex-1 text-xs bg-slate-800 text-white py-2 rounded hover:bg-slate-700 transition-colors flex justify-center gap-1"
                                >
                                    <ClipboardList className="w-3.5 h-3.5" /> Enter Marks
                                </button>
                            ) : (
                                <button 
                                    onClick={() => handleViewResults(exam)}
                                    className="flex-1 text-xs bg-green-600 text-white py-2 rounded hover:bg-green-700 transition-colors flex justify-center gap-1"
                                >
                                    <Award className="w-3.5 h-3.5" /> View Results
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8 text-center">
                 <div className="max-w-md mx-auto">
                     <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                         <TrendingUp className="w-8 h-8" />
                     </div>
                     <h3 className="font-bold text-slate-800 text-lg mb-2">School Performance Overview</h3>
                     <p className="text-slate-500 text-sm mb-6">Class X average has improved by 4.5% in Mathematics compared to the last term.</p>
                     <button className="text-blue-600 font-medium text-sm hover:underline">View Detailed Analysis report</button>
                 </div>
            </div>
        </>
      )}

      {/* --- MARKS ENTRY VIEW --- */}
      {view === 'marks_entry' && selectedExam && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col h-[calc(100vh-200px)]">
              <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                  <div className="flex items-center gap-4">
                      <div>
                          <h3 className="font-bold text-slate-800">{selectedExam.examName}</h3>
                          <p className="text-xs text-slate-500">Marks Entry • Class {selectedExam.class}</p>
                      </div>
                      <div className="h-8 w-px bg-slate-200"></div>
                      <select 
                        value={selectedSubject}
                        onChange={(e) => {
                            setSelectedSubject(e.target.value);
                            // Re-init logic would go here in a real app to fetch new subject marks
                        }}
                        className="bg-white border border-slate-300 text-slate-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 outline-none"
                      >
                          {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                  </div>
                  <button 
                    onClick={handleSaveMarks}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium shadow-sm hover:bg-blue-700 flex items-center gap-2"
                  >
                      <Save className="w-4 h-4" /> Save All
                  </button>
              </div>
              
              <div className="flex-1 overflow-auto">
                  <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-500 font-medium sticky top-0 z-10 shadow-sm">
                          <tr>
                              <th className="px-6 py-3">ID</th>
                              <th className="px-6 py-3">Student Name</th>
                              <th className="px-6 py-3">Marks (100)</th>
                              <th className="px-6 py-3">Grade</th>
                              <th className="px-6 py-3">Remarks</th>
                          </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                          {STUDENTS_DATA.map((student) => {
                              const marks = tempMarks[student.id]?.marks || '';
                              const numMarks = parseFloat(marks);
                              const grade = marks ? calculateGrade(numMarks) : { label: '-', color: 'text-slate-400' };

                              return (
                                  <tr key={student.id} className="hover:bg-slate-50">
                                      <td className="px-6 py-3 font-mono text-slate-500 text-xs">{student.admissionNo}</td>
                                      <td className="px-6 py-3">
                                          <div className="flex items-center gap-3">
                                              <img src={student.avatar} className="w-8 h-8 rounded-full" alt="" />
                                              <span className="font-medium text-slate-700">{student.name}</span>
                                          </div>
                                      </td>
                                      <td className="px-6 py-3">
                                          <input 
                                            type="number" min="0" max="100"
                                            value={marks}
                                            onChange={(e) => handleMarkChange(student.id, 'marks', e.target.value)}
                                            className="w-20 border border-slate-300 rounded px-3 py-1.5 text-center focus:border-blue-500 outline-none font-medium" 
                                            placeholder="-" 
                                          />
                                      </td>
                                      <td className="px-6 py-3">
                                          <span className={`font-bold ${grade.color} bg-slate-100 px-2 py-1 rounded text-xs`}>{grade.label}</span>
                                      </td>
                                      <td className="px-6 py-3">
                                          <input 
                                            type="text" 
                                            value={tempMarks[student.id]?.remarks || ''}
                                            onChange={(e) => handleMarkChange(student.id, 'remarks', e.target.value)}
                                            className="w-full border border-slate-300 rounded px-3 py-1.5 focus:border-blue-500 outline-none text-xs" 
                                            placeholder="Optional remarks..." 
                                          />
                                      </td>
                                  </tr>
                              );
                          })}
                      </tbody>
                  </table>
              </div>
          </div>
      )}

      {/* --- RESULTS / REPORT CARD VIEW --- */}
      {view === 'results' && selectedExam && (
          <div className="flex gap-6 h-[calc(100vh-200px)]">
              {/* Student List Sidebar */}
              <div className="w-80 bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col overflow-hidden">
                   <div className="p-4 border-b border-slate-100 bg-slate-50">
                       <h3 className="font-bold text-slate-800">Select Student</h3>
                       <div className="mt-2 relative">
                           <Search className="absolute left-2.5 top-2 w-4 h-4 text-slate-400" />
                           <input type="text" placeholder="Search..." className="w-full pl-9 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-blue-500" />
                       </div>
                   </div>
                   <div className="flex-1 overflow-y-auto">
                       {STUDENTS_DATA.map(student => (
                           <div 
                                key={student.id} 
                                onClick={() => setReportStudent(student)}
                                className={`p-3 flex items-center gap-3 border-b border-slate-50 cursor-pointer transition-colors hover:bg-slate-50
                                    ${reportStudent?.id === student.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''}`}
                           >
                               <img src={student.avatar} className="w-8 h-8 rounded-full" alt="" />
                               <div className="overflow-hidden">
                                   <p className="text-sm font-medium text-slate-800 truncate">{student.name}</p>
                                   <p className="text-xs text-slate-500">Roll: {student.admissionNo.split('-').pop()}</p>
                               </div>
                           </div>
                       ))}
                   </div>
              </div>

              {/* Report Card Preview */}
              <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col overflow-hidden">
                   {!reportStudent ? (
                       <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                           <FileText className="w-16 h-16 mb-4 opacity-20" />
                           <p>Select a student to view report card</p>
                       </div>
                   ) : (
                       <div className="flex-1 flex flex-col">
                           <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                               <h3 className="font-bold text-slate-800">Report Card Preview</h3>
                               <button 
                                    onClick={() => alert('Printing Report Card...')}
                                    className="text-slate-600 hover:text-blue-600 flex items-center gap-2 text-sm font-medium bg-white border border-slate-200 px-3 py-1.5 rounded hover:bg-slate-50"
                               >
                                   <Printer className="w-4 h-4" /> Print
                               </button>
                           </div>
                           <div className="p-8 overflow-y-auto bg-slate-50/50">
                               <div className="bg-white border border-slate-200 p-8 shadow-sm max-w-3xl mx-auto rounded-lg">
                                    {/* Report Header */}
                                    <div className="text-center border-b-2 border-slate-800 pb-6 mb-6">
                                        <h1 className="text-3xl font-bold text-slate-900 uppercase tracking-wider">IEM Public School</h1>
                                        <p className="text-slate-500">Salt Lake City, Kolkata - 700091</p>
                                        <h2 className="text-xl font-semibold text-slate-800 mt-4 underline decoration-blue-500 underline-offset-4">{selectedExam.examName} Report</h2>
                                    </div>

                                    {/* Student Info */}
                                    <div className="grid grid-cols-2 gap-6 mb-8 text-sm">
                                        <div>
                                            <p className="text-slate-500">Student Name</p>
                                            <p className="font-bold text-slate-900 text-lg">{reportStudent.name}</p>
                                        </div>
                                        <div>
                                            <p className="text-slate-500">Roll Number</p>
                                            <p className="font-bold text-slate-900">{reportStudent.admissionNo}</p>
                                        </div>
                                        <div>
                                            <p className="text-slate-500">Class & Section</p>
                                            <p className="font-bold text-slate-900">{reportStudent.class} - {reportStudent.section}</p>
                                        </div>
                                        <div>
                                            <p className="text-slate-500">Attendance</p>
                                            <p className="font-bold text-slate-900">{reportStudent.attendance}%</p>
                                        </div>
                                    </div>

                                    {/* Marks Table */}
                                    <table className="w-full text-sm mb-8 border border-slate-200">
                                        <thead>
                                            <tr className="bg-slate-100">
                                                <th className="p-3 border border-slate-200 text-left">Subject</th>
                                                <th className="p-3 border border-slate-200 text-center">Max Marks</th>
                                                <th className="p-3 border border-slate-200 text-center">Obtained</th>
                                                <th className="p-3 border border-slate-200 text-center">Grade</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {SUBJECTS.map((sub, idx) => {
                                                // Generate slightly random marks for demo consistency per student
                                                const seed = reportStudent.id.charCodeAt(0) + idx;
                                                const marks = 60 + (seed % 35); 
                                                const grade = calculateGrade(marks);
                                                return (
                                                    <tr key={sub}>
                                                        <td className="p-3 border border-slate-200 font-medium">{sub}</td>
                                                        <td className="p-3 border border-slate-200 text-center text-slate-500">100</td>
                                                        <td className="p-3 border border-slate-200 text-center font-bold">{marks}</td>
                                                        <td className={`p-3 border border-slate-200 text-center font-bold ${grade.color}`}>{grade.label}</td>
                                                    </tr>
                                                );
                                            })}
                                            <tr className="bg-slate-50 font-bold">
                                                <td className="p-3 border border-slate-200">TOTAL</td>
                                                <td className="p-3 border border-slate-200 text-center">500</td>
                                                <td className="p-3 border border-slate-200 text-center text-blue-700">385</td>
                                                <td className="p-3 border border-slate-200 text-center text-blue-700">77%</td>
                                            </tr>
                                        </tbody>
                                    </table>

                                    {/* Footer */}
                                    <div className="grid grid-cols-2 gap-12 mt-12 pt-8">
                                        <div className="border-t border-slate-400 text-center pt-2">
                                            <p className="text-slate-600 text-sm">Class Teacher's Signature</p>
                                        </div>
                                        <div className="border-t border-slate-400 text-center pt-2">
                                            <p className="text-slate-600 text-sm">Principal's Signature</p>
                                        </div>
                                    </div>
                               </div>
                           </div>
                       </div>
                   )}
              </div>
          </div>
      )}

      {/* --- MODALS --- */}

      {/* Add Exam Modal */}
      {isAddModalOpen && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
             <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
                 <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="font-bold text-lg text-slate-800">Schedule New Exam</h3>
                    <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
                </div>
                <form onSubmit={handleCreateExam} className="p-6 space-y-4">
                     <div>
                         <label className="block text-sm font-medium text-slate-700 mb-1">Exam Name</label>
                         <input required type="text" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                             value={newExamForm.name} onChange={e => setNewExamForm({...newExamForm, name: e.target.value})} placeholder="e.g. Unit Test 3" />
                     </div>
                     <div>
                         <label className="block text-sm font-medium text-slate-700 mb-1">Class</label>
                         <select className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                             value={newExamForm.class} onChange={e => setNewExamForm({...newExamForm, class: e.target.value})}>
                             <option value="X">Class X</option>
                             <option value="IX">Class IX</option>
                             <option value="VIII">Class VIII</option>
                         </select>
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Start Date</label>
                            <input required type="date" className="w-full border border-slate-200 rounded-lg px-3 py-2"
                                value={newExamForm.start} onChange={e => setNewExamForm({...newExamForm, start: e.target.value})} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">End Date</label>
                            <input required type="date" className="w-full border border-slate-200 rounded-lg px-3 py-2"
                                value={newExamForm.end} onChange={e => setNewExamForm({...newExamForm, end: e.target.value})} />
                        </div>
                     </div>
                     <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm flex items-center justify-center gap-2">
                         <Plus className="w-4 h-4" /> Create Schedule
                     </button>
                </form>
             </div>
         </div>
      )}

    </div>
  );
};

export default Exams;
