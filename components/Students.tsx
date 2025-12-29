import React, { useState, useEffect } from 'react';
import { 
  Search, Filter, MoreHorizontal, Eye, AlertCircle, Plus, X, 
  Trash2, Edit, Save, User, Book, CreditCard, Calendar, Phone, Mail, MapPin, 
  GraduationCap, Activity 
} from 'lucide-react';
import { STUDENTS_DATA } from '../constants';
import { Student, StudentStatus } from '../types';

// --- Types for Local State ---
interface StudentFormState {
  name: string;
  admissionNo: string;
  class: string;
  section: string;
  guardian: string;
  contact: string;
  status: StudentStatus;
}

const INITIAL_FORM_STATE: StudentFormState = {
  name: '',
  admissionNo: '',
  class: '',
  section: '',
  guardian: '',
  contact: '',
  status: StudentStatus.Active,
};

const Students: React.FC = () => {
  const [students, setStudents] = useState<Student[]>(STUDENTS_DATA);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [viewingStudent, setViewingStudent] = useState<Student | null>(null);
  const [activeViewTab, setActiveViewTab] = useState<'overview' | 'academics' | 'fees'>('overview');
  
  const [actionMenuOpenId, setActionMenuOpenId] = useState<string | null>(null);
  const [formData, setFormData] = useState<StudentFormState>(INITIAL_FORM_STATE);

  // --- Helpers ---
  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.admissionNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const resetForm = () => {
    setFormData(INITIAL_FORM_STATE);
    setEditingId(null);
    setIsFormOpen(false);
  };

  const handleEditClick = (student: Student) => {
    setFormData({
      name: student.name,
      admissionNo: student.admissionNo,
      class: student.class,
      section: student.section,
      guardian: student.guardian,
      contact: student.contact,
      status: student.status,
    });
    setEditingId(student.id);
    setIsFormOpen(true);
    setActionMenuOpenId(null);
  };

  const handleViewClick = (student: Student) => {
    setViewingStudent(student);
    setActiveViewTab('overview');
    setIsViewOpen(true);
    setActionMenuOpenId(null);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this student record? This action cannot be undone.')) {
      setStudents(students.filter(s => s.id !== id));
    }
    setActionMenuOpenId(null);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingId) {
      // Update existing
      setStudents(prev => prev.map(s => s.id === editingId ? {
        ...s,
        ...formData,
        avatar: `https://ui-avatars.com/api/?name=${formData.name.replace(' ', '+')}&background=random`
      } : s));
    } else {
      // Create new
      const newStudent: Student = {
        id: (Math.random() * 10000).toString(),
        admissionNo: `IEM-2024-${Math.floor(Math.random() * 900) + 100}`, // Auto-gen if empty or strictly managed
        name: formData.name,
        class: formData.class,
        section: formData.section,
        guardian: formData.guardian,
        contact: formData.contact,
        balance: 0,
        attendance: 0,
        status: formData.status,
        avatar: `https://ui-avatars.com/api/?name=${formData.name.replace(' ', '+')}&background=random`,
        riskScore: 0
      };
      setStudents([newStudent, ...students]);
    }
    resetForm();
  };

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setActionMenuOpenId(null);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Student Directory</h1>
          <p className="text-slate-500">Manage student profiles, academic records, and status.</p>
        </div>
        <button 
          onClick={() => { resetForm(); setIsFormOpen(true); }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add New Student
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by name, roll no, or class..." 
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button className="flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 font-medium">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 font-medium">
            Export CSV
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden min-h-[400px]">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">ID / Class</th>
                <th className="px-6 py-4">Guardian</th>
                <th className="px-6 py-4">Attendance</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Risk Level</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.length === 0 ? (
                <tr>
                    <td colSpan={7} className="px-6 py-10 text-center text-slate-500">
                        No students found matching your search.
                    </td>
                </tr>
              ) : filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                      <div>
                        <div className="font-semibold text-slate-800">{student.name}</div>
                        <div className="text-xs text-slate-500">{student.contact}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-slate-800">{student.admissionNo}</div>
                    <div className="text-xs text-slate-500">Class {student.class}-{student.section}</div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{student.guardian}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${student.attendance >= 90 ? 'bg-green-500' : student.attendance >= 75 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                          style={{ width: `${student.attendance}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-medium text-slate-600">{student.attendance}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                      ${student.status === 'Active' ? 'bg-green-100 text-green-800' : 
                        student.status === 'Suspended' ? 'bg-red-100 text-red-800' : 'bg-slate-100 text-slate-600'}`}>
                      {student.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                     {student.riskScore && student.riskScore > 50 ? (
                       <span className="inline-flex items-center gap-1 text-xs font-medium text-red-600 bg-red-50 px-2 py-1 rounded">
                         <AlertCircle className="w-3 h-3" /> High Risk
                       </span>
                     ) : (
                       <span className="inline-flex items-center gap-1 text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                         Low Risk
                       </span>
                     )}
                  </td>
                  <td className="px-6 py-4 text-right relative">
                    <button 
                        onClick={(e) => { e.stopPropagation(); setActionMenuOpenId(actionMenuOpenId === student.id ? null : student.id); }}
                        className="text-slate-400 hover:text-blue-600 transition-colors p-1 rounded-full hover:bg-slate-100"
                    >
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                    
                    {/* Dropdown Menu */}
                    {actionMenuOpenId === student.id && (
                        <div className="absolute right-8 top-8 mt-2 w-48 bg-white rounded-lg shadow-xl border border-slate-100 z-50 py-1 text-left animate-in fade-in zoom-in-95 duration-200 origin-top-right">
                            <button onClick={() => handleViewClick(student)} className="w-full px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2">
                                <Eye className="w-4 h-4" /> View Profile
                            </button>
                            <button onClick={() => handleEditClick(student)} className="w-full px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2">
                                <Edit className="w-4 h-4" /> Edit Details
                            </button>
                            <div className="h-px bg-slate-100 my-1"></div>
                            <button onClick={() => handleDelete(student.id)} className="w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                                <Trash2 className="w-4 h-4" /> Delete Student
                            </button>
                        </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
          <div>Showing {filteredStudents.length} of {students.length} students</div>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50">Previous</button>
            <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50">Next</button>
          </div>
        </div>
      </div>

      {/* --- ADD / EDIT STUDENT MODAL --- */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
                <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50 shrink-0">
                    <h3 className="font-bold text-lg text-slate-800">{editingId ? 'Edit Student Details' : 'Add New Student'}</h3>
                    <button onClick={resetForm} className="text-slate-400 hover:text-slate-600">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="p-6 overflow-y-auto">
                    <form id="studentForm" onSubmit={handleSave} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                                <input required type="text" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                    value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="e.g. Rahul Verma" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Class</label>
                                <select required className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                    value={formData.class} onChange={(e) => setFormData({...formData, class: e.target.value})}>
                                    <option value="">Select</option>
                                    <option value="X">X</option>
                                    <option value="IX">IX</option>
                                    <option value="VIII">VIII</option>
                                    <option value="VII">VII</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Section</label>
                                <select required className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                    value={formData.section} onChange={(e) => setFormData({...formData, section: e.target.value})}>
                                    <option value="">Select</option>
                                    <option value="A">A</option>
                                    <option value="B">B</option>
                                    <option value="C">C</option>
                                </select>
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-slate-700 mb-1">Guardian Name</label>
                                <input required type="text" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                    value={formData.guardian} onChange={(e) => setFormData({...formData, guardian: e.target.value})} placeholder="Parent's Name" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Contact Number</label>
                                <input required type="tel" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                    value={formData.contact} onChange={(e) => setFormData({...formData, contact: e.target.value})} placeholder="+91 98765 43210" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                                <select className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                    value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value as StudentStatus})}>
                                    <option value={StudentStatus.Active}>Active</option>
                                    <option value={StudentStatus.Inactive}>Inactive</option>
                                    <option value={StudentStatus.Suspended}>Suspended</option>
                                    <option value={StudentStatus.Alumni}>Alumni</option>
                                </select>
                            </div>
                        </div>
                    </form>
                </div>
                <div className="p-4 border-t border-slate-100 bg-slate-50 flex gap-3 shrink-0">
                    <button type="button" onClick={resetForm} className="flex-1 px-4 py-2 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 font-medium">Cancel</button>
                    <button type="submit" form="studentForm" className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm flex items-center justify-center gap-2">
                        <Save className="w-4 h-4" /> Save Details
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* --- VIEW PROFILE MODAL --- */}
      {isViewOpen && viewingStudent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
              <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
                  {/* Profile Header */}
                  <div className="relative bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white shrink-0">
                      <button onClick={() => setIsViewOpen(false)} className="absolute top-4 right-4 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-1 rounded-full">
                          <X className="w-5 h-5" />
                      </button>
                      <div className="flex items-start gap-6">
                          <img src={viewingStudent.avatar} alt={viewingStudent.name} className="w-24 h-24 rounded-full border-4 border-white/30 shadow-md" />
                          <div className="pt-2">
                              <h2 className="text-2xl font-bold">{viewingStudent.name}</h2>
                              <p className="text-blue-100 flex items-center gap-2 mt-1">
                                  <GraduationCap className="w-4 h-4" /> Class {viewingStudent.class}-{viewingStudent.section}
                              </p>
                              <div className="flex items-center gap-3 mt-3">
                                  <span className="text-xs bg-white/20 px-2 py-1 rounded font-medium">Roll No: {viewingStudent.admissionNo.split('-')[2]}</span>
                                  <span className={`text-xs px-2 py-1 rounded font-bold ${viewingStudent.status === 'Active' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                                      {viewingStudent.status}
                                  </span>
                              </div>
                          </div>
                      </div>
                  </div>

                  {/* Tabs */}
                  <div className="flex border-b border-slate-200 px-6 shrink-0">
                      <button onClick={() => setActiveViewTab('overview')} className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeViewTab === 'overview' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>Overview</button>
                      <button onClick={() => setActiveViewTab('academics')} className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeViewTab === 'academics' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>Academic Records</button>
                      <button onClick={() => setActiveViewTab('fees')} className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeViewTab === 'fees' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>Fee History</button>
                  </div>

                  {/* Tab Content */}
                  <div className="p-6 overflow-y-auto">
                      {activeViewTab === 'overview' && (
                          <div className="space-y-6">
                              <div className="grid grid-cols-2 gap-6">
                                  <div className="space-y-4">
                                      <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2 flex items-center gap-2">
                                          <User className="w-4 h-4 text-slate-500" /> Personal Details
                                      </h4>
                                      <div className="space-y-3 text-sm">
                                          <div><span className="text-slate-500 block">Date of Birth</span> <span className="text-slate-800 font-medium">12 Aug 2008</span></div>
                                          <div><span className="text-slate-500 block">Gender</span> <span className="text-slate-800 font-medium">Male</span></div>
                                          <div><span className="text-slate-500 block">Blood Group</span> <span className="text-slate-800 font-medium">B+</span></div>
                                          <div><span className="text-slate-500 block">Address</span> <span className="text-slate-800 font-medium">12/4, Park Street, Kolkata</span></div>
                                      </div>
                                  </div>
                                  <div className="space-y-4">
                                      <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2 flex items-center gap-2">
                                          <Phone className="w-4 h-4 text-slate-500" /> Guardian Info
                                      </h4>
                                      <div className="space-y-3 text-sm">
                                          <div><span className="text-slate-500 block">Father's Name</span> <span className="text-slate-800 font-medium">{viewingStudent.guardian}</span></div>
                                          <div><span className="text-slate-500 block">Contact</span> <span className="text-slate-800 font-medium">{viewingStudent.contact}</span></div>
                                          <div><span className="text-slate-500 block">Email</span> <span className="text-slate-800 font-medium">parent@example.com</span></div>
                                          <div><span className="text-slate-500 block">Emergency</span> <span className="text-slate-800 font-medium">+91 98765 11223</span></div>
                                      </div>
                                  </div>
                              </div>
                          </div>
                      )}

                      {activeViewTab === 'academics' && (
                          <div className="space-y-4">
                              <div className="flex items-center justify-between">
                                  <h4 className="font-bold text-slate-800">Recent Performance</h4>
                                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-bold">CGPA: 8.8</span>
                              </div>
                              <div className="border border-slate-200 rounded-lg overflow-hidden">
                                  <table className="w-full text-sm text-left">
                                      <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                                          <tr>
                                              <th className="px-4 py-2">Subject</th>
                                              <th className="px-4 py-2">Mid-Term</th>
                                              <th className="px-4 py-2">Finals</th>
                                              <th className="px-4 py-2">Grade</th>
                                          </tr>
                                      </thead>
                                      <tbody className="divide-y divide-slate-100">
                                          <tr><td className="px-4 py-2">Mathematics</td><td className="px-4 py-2">85</td><td className="px-4 py-2">92</td><td className="px-4 py-2 text-green-600 font-bold">A+</td></tr>
                                          <tr><td className="px-4 py-2">Science</td><td className="px-4 py-2">78</td><td className="px-4 py-2">85</td><td className="px-4 py-2 text-blue-600 font-bold">A</td></tr>
                                          <tr><td className="px-4 py-2">English</td><td className="px-4 py-2">88</td><td className="px-4 py-2">90</td><td className="px-4 py-2 text-green-600 font-bold">A+</td></tr>
                                          <tr><td className="px-4 py-2">History</td><td className="px-4 py-2">70</td><td className="px-4 py-2">75</td><td className="px-4 py-2 text-slate-600 font-bold">B+</td></tr>
                                      </tbody>
                                  </table>
                              </div>
                              <div className="bg-blue-50 p-4 rounded-lg flex items-start gap-3">
                                  <Activity className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                                  <div>
                                      <p className="text-sm font-bold text-blue-900">Teacher's Remark</p>
                                      <p className="text-xs text-blue-700 mt-1">Showing consistent improvement in Science. Needs to focus more on History dates and events.</p>
                                  </div>
                              </div>
                          </div>
                      )}

                      {activeViewTab === 'fees' && (
                          <div className="space-y-4">
                              <div className="flex gap-4 mb-4">
                                  <div className="flex-1 bg-red-50 p-3 rounded-lg border border-red-100">
                                      <p className="text-xs text-red-600 font-medium">Outstanding Balance</p>
                                      <p className="text-xl font-bold text-red-700">₹{viewingStudent.balance.toLocaleString()}</p>
                                  </div>
                                  <div className="flex-1 bg-green-50 p-3 rounded-lg border border-green-100">
                                      <p className="text-xs text-green-600 font-medium">Last Payment</p>
                                      <p className="text-xl font-bold text-green-700">12 Apr 2024</p>
                                  </div>
                              </div>
                              <div className="border border-slate-200 rounded-lg overflow-hidden">
                                  <table className="w-full text-sm text-left">
                                      <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                                          <tr>
                                              <th className="px-4 py-2">Invoice ID</th>
                                              <th className="px-4 py-2">Description</th>
                                              <th className="px-4 py-2">Amount</th>
                                              <th className="px-4 py-2">Status</th>
                                          </tr>
                                      </thead>
                                      <tbody className="divide-y divide-slate-100">
                                          <tr>
                                              <td className="px-4 py-3 font-mono text-slate-500">INV-2024-001</td>
                                              <td className="px-4 py-3">Tuition Fee - Q1</td>
                                              <td className="px-4 py-3">₹15,000</td>
                                              <td className="px-4 py-3"><span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-bold">Paid</span></td>
                                          </tr>
                                          <tr>
                                              <td className="px-4 py-3 font-mono text-slate-500">INV-2024-055</td>
                                              <td className="px-4 py-3">Transport Fee - Q1</td>
                                              <td className="px-4 py-3">₹5,000</td>
                                              <td className="px-4 py-3"><span className="bg-red-100 text-red-700 px-2 py-0.5 rounded text-xs font-bold">Overdue</span></td>
                                          </tr>
                                      </tbody>
                                  </table>
                              </div>
                          </div>
                      )}
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default Students;