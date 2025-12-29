import React, { useState } from 'react';
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  FileText, 
  ChevronDown, 
  ChevronRight, 
  CheckCircle, 
  Plus, 
  Edit2, 
  Save, 
  X, 
  MoreHorizontal,
  Trash2,
  Users
} from 'lucide-react';

// --- Types ---

interface TimeSlot {
  id: string;
  day: string;
  timeIndex: number;
  subject: string;
  teacher: string;
  type: 'Lecture' | 'Lab' | 'Break' | 'Activity';
}

interface Topic {
  id: string;
  name: string;
  status: 'Pending' | 'Completed';
}

interface SubjectSyllabus {
  id: string;
  name: string;
  teacher: string;
  color: string;
  topics: Topic[];
}

interface LessonPlan {
  id: string;
  date: string;
  subject: string;
  topic: string;
  status: 'Planned' | 'Completed';
}

// --- Initial Data ---

const INITIAL_TIMETABLE: TimeSlot[] = [
  { id: '1', day: 'Mon', timeIndex: 0, subject: 'Mathematics', teacher: 'R. Kumar', type: 'Lecture' },
  { id: '2', day: 'Mon', timeIndex: 1, subject: 'Physics', teacher: 'P. Singh', type: 'Lecture' },
  { id: '3', day: 'Mon', timeIndex: 2, subject: 'Chemistry', teacher: 'S. Das', type: 'Lecture' },
  { id: '4', day: 'Mon', timeIndex: 4, subject: 'English', teacher: 'A. Roy', type: 'Lecture' },
  { id: '5', day: 'Tue', timeIndex: 0, subject: 'Physics', teacher: 'P. Singh', type: 'Lab' },
  { id: '6', day: 'Tue', timeIndex: 1, subject: 'Physics', teacher: 'P. Singh', type: 'Lab' },
];

const INITIAL_SYLLABUS: SubjectSyllabus[] = [
  {
    id: 's1', name: 'Mathematics', teacher: 'Mr. Rajesh Kumar', color: 'bg-blue-500',
    topics: [
      { id: 't1', name: 'Real Numbers', status: 'Completed' },
      { id: 't2', name: 'Polynomials', status: 'Completed' },
      { id: 't3', name: 'Quadratic Equations', status: 'Pending' },
      { id: 't4', name: 'Arithmetic Progressions', status: 'Pending' },
    ]
  },
  {
    id: 's2', name: 'Physics', teacher: 'Ms. Priya Singh', color: 'bg-purple-500',
    topics: [
      { id: 'p1', name: 'Light - Reflection and Refraction', status: 'Completed' },
      { id: 'p2', name: 'The Human Eye', status: 'Pending' },
      { id: 'p3', name: 'Electricity', status: 'Pending' },
    ]
  },
  {
    id: 's3', name: 'Computer Science', teacher: 'Mr. Amit Vernon', color: 'bg-emerald-500',
    topics: [
      { id: 'c1', name: 'Introduction to Python', status: 'Completed' },
      { id: 'c2', name: 'Control Flow', status: 'Completed' },
      { id: 'c3', name: 'Functions & Modules', status: 'Completed' },
      { id: 'c4', name: 'File Handling', status: 'Pending' },
    ]
  }
];

const INITIAL_PLANS: LessonPlan[] = [
  { id: 'lp1', date: '2024-04-10', subject: 'Mathematics', topic: 'Intro to Quadratic Formula', status: 'Completed' },
  { id: 'lp2', date: '2024-04-11', subject: 'Physics', topic: 'Refraction through prisms', status: 'Planned' },
  { id: 'lp3', date: '2024-04-11', subject: 'English', topic: 'Poetry Comprehension', status: 'Planned' },
];

const TIMES = ['08:00', '09:00', '10:00', '11:00', '11:30', '12:30', '01:30'];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

// --- Component ---

const Academics: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'timetable' | 'syllabus' | 'planning'>('timetable');
  const [selectedClass, setSelectedClass] = useState('Class X - Section A');
  
  // State
  const [timetable, setTimetable] = useState<TimeSlot[]>(INITIAL_TIMETABLE);
  const [syllabus, setSyllabus] = useState<SubjectSyllabus[]>(INITIAL_SYLLABUS);
  const [lessonPlans, setLessonPlans] = useState<LessonPlan[]>(INITIAL_PLANS);
  
  // UI State
  const [expandedSubject, setExpandedSubject] = useState<string | null>('s1');
  const [isSlotModalOpen, setIsSlotModalOpen] = useState(false);
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  
  // Edit State
  const [editingSlot, setEditingSlot] = useState<{day: string, timeIndex: number} | null>(null);
  const [slotForm, setSlotForm] = useState({ subject: '', teacher: '', type: 'Lecture' });
  const [planForm, setPlanForm] = useState({ date: '', subject: '', topic: '' });

  // --- Timetable Logic ---
  
  const getSlot = (day: string, timeIndex: number) => {
    return timetable.find(s => s.day === day && s.timeIndex === timeIndex);
  };

  const handleSlotClick = (day: string, timeIndex: number) => {
    if (timeIndex === 3) return; // Break time
    const existing = getSlot(day, timeIndex);
    setEditingSlot({ day, timeIndex });
    setSlotForm({
      subject: existing?.subject || '',
      teacher: existing?.teacher || '',
      type: existing?.type || 'Lecture'
    });
    setIsSlotModalOpen(true);
  };

  const saveSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlot) return;

    setTimetable(prev => {
      // Remove existing for this slot if any
      const filtered = prev.filter(s => !(s.day === editingSlot.day && s.timeIndex === editingSlot.timeIndex));
      if (!slotForm.subject) return filtered; // Delete if empty
      
      return [...filtered, {
        id: Math.random().toString(),
        day: editingSlot.day,
        timeIndex: editingSlot.timeIndex,
        subject: slotForm.subject,
        teacher: slotForm.teacher,
        type: slotForm.type as any
      }];
    });
    setIsSlotModalOpen(false);
  };

  // --- Syllabus Logic ---

  const toggleTopic = (subjectId: string, topicId: string) => {
    setSyllabus(prev => prev.map(sub => {
      if (sub.id !== subjectId) return sub;
      return {
        ...sub,
        topics: sub.topics.map(t => t.id === topicId ? { ...t, status: t.status === 'Completed' ? 'Pending' : 'Completed' } : t)
      };
    }));
  };

  const calculateProgress = (topics: Topic[]) => {
    if (topics.length === 0) return 0;
    const completed = topics.filter(t => t.status === 'Completed').length;
    return Math.round((completed / topics.length) * 100);
  };

  // --- Lesson Plan Logic ---

  const addPlan = (e: React.FormEvent) => {
    e.preventDefault();
    const newPlan: LessonPlan = {
      id: Math.random().toString(),
      date: planForm.date,
      subject: planForm.subject,
      topic: planForm.topic,
      status: 'Planned'
    };
    setLessonPlans([newPlan, ...lessonPlans]);
    setIsPlanModalOpen(false);
    setPlanForm({ date: '', subject: '', topic: '' });
  };

  const togglePlanStatus = (id: string) => {
    setLessonPlans(prev => prev.map(p => p.id === id ? { ...p, status: p.status === 'Completed' ? 'Planned' : 'Completed' } : p));
  };

  const deletePlan = (id: string) => {
    if (confirm('Delete this lesson plan?')) {
        setLessonPlans(prev => prev.filter(p => p.id !== id));
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Academics Management</h1>
          <p className="text-slate-500">Manage timetables, syllabus coverage, and lesson plans.</p>
        </div>
        <div className="flex gap-3">
            <div className="relative">
                <select 
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="appearance-none bg-white border border-slate-200 text-slate-700 px-4 py-2 pr-8 rounded-lg font-medium shadow-sm outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option>Class X - Section A</option>
                    <option>Class IX - Section B</option>
                    <option>Class VIII - Section A</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
            {activeTab === 'planning' && (
                <button onClick={() => setIsPlanModalOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Add Lesson Plan
                </button>
            )}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200">
          <nav className="flex gap-6">
              <button 
                onClick={() => setActiveTab('timetable')}
                className={`pb-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'timetable' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
              >
                  <Calendar className="w-4 h-4" /> Class Timetable
              </button>
              <button 
                onClick={() => setActiveTab('syllabus')}
                className={`pb-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'syllabus' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
              >
                  <BookOpen className="w-4 h-4" /> Syllabus Tracker
              </button>
              <button 
                onClick={() => setActiveTab('planning')}
                className={`pb-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'planning' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
              >
                  <FileText className="w-4 h-4" /> Lesson Planning
              </button>
          </nav>
      </div>

      {/* --- CONTENT: TIMETABLE --- */}
      {activeTab === 'timetable' && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
             <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                        <tr>
                            <th className="px-4 py-4 text-left w-24 border-r border-slate-200 bg-slate-50 sticky left-0 z-10">Time</th>
                            {DAYS.map(day => <th key={day} className="px-4 py-4 min-w-[140px]">{day}</th>)}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {TIMES.map((time, tIndex) => (
                            <tr key={time} className="group hover:bg-slate-50/50">
                                <td className="px-4 py-4 font-bold text-slate-600 border-r border-slate-200 bg-white group-hover:bg-slate-50 sticky left-0 z-10">
                                    {time}
                                </td>
                                {DAYS.map(day => {
                                    const slot = getSlot(day, tIndex);
                                    const isBreak = tIndex === 3; // Hardcoded break at 11:00 for demo
                                    
                                    if (isBreak) {
                                        return <td key={day+time} className="bg-slate-50 p-1"><div className="w-full h-full flex items-center justify-center text-xs font-bold text-slate-300 tracking-widest uppercase">Break</div></td>;
                                    }

                                    return (
                                        <td key={day+time} className="p-2 relative">
                                            <div 
                                                onClick={() => handleSlotClick(day, tIndex)}
                                                className={`w-full h-24 rounded-lg border p-3 cursor-pointer transition-all hover:shadow-md hover:scale-[1.02] flex flex-col justify-between
                                                ${!slot ? 'border-dashed border-slate-200 bg-slate-50/50 hover:bg-slate-100 hover:border-slate-300' : 
                                                  slot.type === 'Lab' ? 'bg-purple-50 border-purple-100 text-purple-700' : 
                                                  slot.type === 'Activity' ? 'bg-amber-50 border-amber-100 text-amber-700' :
                                                  'bg-white border-slate-200 text-slate-700 shadow-sm'}`}
                                            >
                                                {slot ? (
                                                    <>
                                                        <div>
                                                            <div className="font-bold text-sm mb-1">{slot.subject}</div>
                                                            <div className="text-xs opacity-80 flex items-center gap-1"><Users className="w-3 h-3" /> {slot.teacher}</div>
                                                        </div>
                                                        <div className="flex justify-between items-end">
                                                            <span className="text-[10px] font-bold uppercase tracking-wide opacity-70">{slot.type}</span>
                                                        </div>
                                                    </>
                                                ) : (
                                                    <div className="flex items-center justify-center h-full text-slate-300">
                                                        <Plus className="w-6 h-6" />
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>
          </div>
      )}

      {/* --- CONTENT: SYLLABUS --- */}
      {activeTab === 'syllabus' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {syllabus.map((subject) => {
                  const progress = calculateProgress(subject.topics);
                  const isExpanded = expandedSubject === subject.id;

                  return (
                      <div key={subject.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden self-start">
                          <div 
                              className="p-4 cursor-pointer hover:bg-slate-50 transition-colors"
                              onClick={() => setExpandedSubject(isExpanded ? null : subject.id)}
                          >
                              <div className="flex justify-between items-start mb-2">
                                  <div className="flex items-center gap-3">
                                      <div className={`w-10 h-10 rounded-lg ${subject.color} flex items-center justify-center text-white`}>
                                          <BookOpen className="w-5 h-5" />
                                      </div>
                                      <div>
                                          <h3 className="font-bold text-slate-800">{subject.name}</h3>
                                          <p className="text-xs text-slate-500">{subject.teacher}</p>
                                      </div>
                                  </div>
                                  {isExpanded ? <ChevronDown className="w-5 h-5 text-slate-400" /> : <ChevronRight className="w-5 h-5 text-slate-400" />}
                              </div>
                              <div className="mt-3">
                                  <div className="flex justify-between text-xs mb-1 font-medium">
                                      <span className="text-slate-600">{progress}% Completed</span>
                                      <span className="text-slate-400">{subject.topics.filter(t => t.status === 'Completed').length}/{subject.topics.length} Topics</span>
                                  </div>
                                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                      <div className={`h-full rounded-full transition-all duration-500 ${subject.color}`} style={{ width: `${progress}%` }}></div>
                                  </div>
                              </div>
                          </div>

                          {isExpanded && (
                              <div className="border-t border-slate-100 bg-slate-50/50">
                                  {subject.topics.map((topic) => (
                                      <div 
                                          key={topic.id} 
                                          className="p-3 border-b border-slate-100 last:border-0 flex items-center gap-3 hover:bg-white transition-colors cursor-pointer"
                                          onClick={() => toggleTopic(subject.id, topic.id)}
                                      >
                                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors
                                              ${topic.status === 'Completed' ? 'bg-green-500 border-green-500' : 'border-slate-300 bg-white'}`}>
                                              {topic.status === 'Completed' && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                                          </div>
                                          <span className={`text-sm ${topic.status === 'Completed' ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                                              {topic.name}
                                          </span>
                                      </div>
                                  ))}
                                  <button className="w-full py-2 text-xs font-medium text-blue-600 hover:bg-blue-50 transition-colors">
                                      + Add Topic
                                  </button>
                              </div>
                          )}
                      </div>
                  );
              })}
          </div>
      )}

      {/* --- CONTENT: LESSON PLANNING --- */}
      {activeTab === 'planning' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div className="lg:col-span-3 space-y-4">
                  {lessonPlans.length === 0 ? (
                      <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
                          <p className="text-slate-400">No lesson plans scheduled.</p>
                      </div>
                  ) : lessonPlans.map((plan) => (
                      <div key={plan.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4 group hover:shadow-md transition-all">
                           <div className="flex flex-col items-center justify-center bg-slate-50 w-16 h-16 rounded-lg text-slate-500 shrink-0 border border-slate-100">
                               <span className="text-xs font-bold uppercase text-slate-400">{new Date(plan.date).toLocaleString('default', { month: 'short' })}</span>
                               <span className="text-xl font-bold text-slate-700">{new Date(plan.date).getDate()}</span>
                           </div>
                           <div className="flex-1">
                               <div className="flex justify-between items-start">
                                   <h4 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{plan.topic}</h4>
                                   <div className="flex gap-2">
                                       <button onClick={() => togglePlanStatus(plan.id)} className={`p-1.5 rounded-full ${plan.status === 'Completed' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-400 hover:bg-green-50 hover:text-green-500'}`}>
                                           <CheckCircle className="w-4 h-4" />
                                       </button>
                                       <button onClick={() => deletePlan(plan.id)} className="p-1.5 rounded-full bg-slate-100 text-slate-400 hover:bg-red-50 hover:text-red-500">
                                           <Trash2 className="w-4 h-4" />
                                       </button>
                                   </div>
                               </div>
                               <div className="flex items-center gap-3 mt-1">
                                   <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100">{plan.subject}</span>
                                   <span className={`text-xs font-medium ${plan.status === 'Completed' ? 'text-green-600' : 'text-amber-600'}`}>
                                       {plan.status === 'Completed' ? 'Completed' : 'Planned'}
                                   </span>
                               </div>
                           </div>
                      </div>
                  ))}
              </div>
              
              <div className="space-y-6">
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                      <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                         <Clock className="w-5 h-5 text-blue-600" /> Quick Stats
                      </h3>
                      <div className="space-y-4">
                          <div className="flex justify-between items-center text-sm">
                              <span className="text-slate-500">Total Plans</span>
                              <span className="font-bold text-slate-800">{lessonPlans.length}</span>
                          </div>
                          <div className="flex justify-between items-center text-sm">
                              <span className="text-slate-500">Completed</span>
                              <span className="font-bold text-green-600">{lessonPlans.filter(p => p.status === 'Completed').length}</span>
                          </div>
                          <div className="flex justify-between items-center text-sm">
                              <span className="text-slate-500">Pending</span>
                              <span className="font-bold text-amber-600">{lessonPlans.filter(p => p.status === 'Planned').length}</span>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      )}

      {/* --- MODALS --- */}

      {/* Edit Slot Modal */}
      {isSlotModalOpen && editingSlot && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
             <div className="bg-white rounded-xl shadow-xl w-full max-w-sm overflow-hidden">
                 <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="font-bold text-lg text-slate-800">Edit Schedule</h3>
                    <button onClick={() => setIsSlotModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
                </div>
                <form onSubmit={saveSlot} className="p-6 space-y-4">
                     <div>
                         <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">{editingSlot.day} • {TIMES[editingSlot.timeIndex]}</span>
                     </div>
                     <div>
                         <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                         <select 
                            className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                            value={slotForm.subject} onChange={e => setSlotForm({...slotForm, subject: e.target.value})}
                         >
                             <option value="">-- Free Period --</option>
                             <option value="Mathematics">Mathematics</option>
                             <option value="Physics">Physics</option>
                             <option value="Chemistry">Chemistry</option>
                             <option value="Biology">Biology</option>
                             <option value="English">English</option>
                             <option value="Computer Science">Computer Science</option>
                             <option value="History">History</option>
                         </select>
                     </div>
                     <div>
                         <label className="block text-sm font-medium text-slate-700 mb-1">Teacher</label>
                         <input 
                            type="text" placeholder="Teacher Name"
                            className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                            value={slotForm.teacher} onChange={e => setSlotForm({...slotForm, teacher: e.target.value})}
                         />
                     </div>
                     <div>
                         <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                         <div className="flex gap-2">
                             {['Lecture', 'Lab', 'Activity'].map(type => (
                                 <button
                                    key={type} type="button"
                                    onClick={() => setSlotForm({...slotForm, type: type})}
                                    className={`flex-1 py-2 rounded-lg text-xs font-bold border ${slotForm.type === type ? 'bg-blue-600 text-white border-blue-600' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                                 >
                                     {type}
                                 </button>
                             ))}
                         </div>
                     </div>
                     <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm flex items-center justify-center gap-2">
                         <Save className="w-4 h-4" /> Save Schedule
                     </button>
                </form>
             </div>
         </div>
      )}

      {/* Add Plan Modal */}
      {isPlanModalOpen && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
             <div className="bg-white rounded-xl shadow-xl w-full max-w-sm overflow-hidden">
                 <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="font-bold text-lg text-slate-800">New Lesson Plan</h3>
                    <button onClick={() => setIsPlanModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
                </div>
                <form onSubmit={addPlan} className="p-6 space-y-4">
                     <div>
                         <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                         <input 
                            required type="date"
                            className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                            value={planForm.date} onChange={e => setPlanForm({...planForm, date: e.target.value})}
                         />
                     </div>
                     <div>
                         <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                         <select 
                            required
                            className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                            value={planForm.subject} onChange={e => setPlanForm({...planForm, subject: e.target.value})}
                         >
                             <option value="">Select Subject</option>
                             <option value="Mathematics">Mathematics</option>
                             <option value="Physics">Physics</option>
                             <option value="Chemistry">Chemistry</option>
                             <option value="English">English</option>
                         </select>
                     </div>
                     <div>
                         <label className="block text-sm font-medium text-slate-700 mb-1">Topic / Objective</label>
                         <input 
                            required type="text" placeholder="e.g. Thermodynamics Intro"
                            className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                            value={planForm.topic} onChange={e => setPlanForm({...planForm, topic: e.target.value})}
                         />
                     </div>
                     <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm flex items-center justify-center gap-2">
                         <Plus className="w-4 h-4" /> Add to Planner
                     </button>
                </form>
             </div>
         </div>
      )}
    </div>
  );
};

export default Academics;
