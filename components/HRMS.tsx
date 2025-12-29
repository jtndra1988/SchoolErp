import React, { useState } from 'react';
import { STAFF_DATA, PAYROLL_DATA, LEAVE_DATA } from '../constants';
import { Staff, PayrollRecord, LeaveRequest } from '../types';
import { 
  User, 
  Briefcase, 
  Mail, 
  Phone, 
  MoreVertical, 
  DollarSign, 
  Calendar, 
  FileText, 
  CheckCircle, 
  X, 
  Plus, 
  Search,
  Filter,
  Check,
  XCircle,
  Trash2,
  Edit
} from 'lucide-react';

const HRMS: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'staff' | 'payroll' | 'leave'>('staff');

  // --- STATE ---
  const [staffList, setStaffList] = useState<Staff[]>(STAFF_DATA);
  const [payrollList, setPayrollList] = useState<PayrollRecord[]>(PAYROLL_DATA);
  const [leaveList, setLeaveList] = useState<LeaveRequest[]>(LEAVE_DATA);

  const [searchTerm, setSearchTerm] = useState('');
  
  // Modals
  const [isAddStaffOpen, setIsAddStaffOpen] = useState(false);
  const [isPayrollModalOpen, setIsPayrollModalOpen] = useState(false);
  
  // Form Data
  const [newStaff, setNewStaff] = useState<Partial<Staff>>({ status: 'Active', avatar: '' });
  const [payrollMonth, setPayrollMonth] = useState({ month: 'April', year: 2024 });

  // --- STAFF ACTIONS ---
  
  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    const staff: Staff = {
      id: `S${Math.floor(Math.random() * 1000)}`,
      name: newStaff.name || 'Unknown',
      role: newStaff.role || 'Staff',
      department: newStaff.department || 'General',
      email: newStaff.email || '',
      phone: newStaff.phone || '',
      status: 'Active',
      salary: newStaff.salary ? Number(newStaff.salary) : 0,
      joinDate: new Date().toISOString().split('T')[0],
      avatar: `https://ui-avatars.com/api/?name=${newStaff.name?.replace(' ', '+')}&background=random`
    };
    setStaffList([...staffList, staff]);
    setIsAddStaffOpen(false);
    setNewStaff({ status: 'Active' });
  };

  const handleDeleteStaff = (id: string) => {
      if(confirm('Are you sure you want to remove this staff member?')) {
          setStaffList(staffList.filter(s => s.id !== id));
      }
  };

  // --- PAYROLL ACTIONS ---

  const handleProcessPayroll = (e: React.FormEvent) => {
      e.preventDefault();
      // Generate dummy payroll for all active staff
      const newRecords: PayrollRecord[] = staffList
        .filter(s => s.status === 'Active')
        .map(s => {
            const basic = s.salary || 0;
            const allowances = basic * 0.2; // Mock calculation
            const deductions = basic * 0.05;
            return {
                id: `PR-${Date.now()}-${s.id}`,
                staffId: s.id,
                staffName: s.name,
                role: s.role,
                month: payrollMonth.month,
                year: payrollMonth.year,
                basicSalary: basic,
                allowances: allowances,
                deductions: deductions,
                netSalary: basic + allowances - deductions,
                status: 'Pending'
            };
        });
      
      setPayrollList([...newRecords, ...payrollList]);
      setIsPayrollModalOpen(false);
      alert(`Payroll processed for ${newRecords.length} employees.`);
  };

  const handleMarkPaid = (id: string) => {
      setPayrollList(payrollList.map(p => 
          p.id === id ? { ...p, status: 'Paid', paymentDate: new Date().toISOString().split('T')[0] } : p
      ));
  };

  // --- LEAVE ACTIONS ---

  const handleLeaveAction = (id: string, status: 'Approved' | 'Rejected') => {
      setLeaveList(leaveList.map(l => l.id === id ? { ...l, status } : l));
  };

  // --- RENDERERS ---

  const filteredStaff = staffList.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">HR Management System</h1>
          <p className="text-slate-500">Manage staff, payroll, and leave requests.</p>
        </div>
        <div className="flex bg-white rounded-lg p-1 border border-slate-200 shadow-sm">
            {['staff', 'payroll', 'leave'].map(tab => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-all capitalize
                        ${activeTab === tab ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                >
                    {tab}
                </button>
            ))}
        </div>
      </div>

      {/* --- STAFF DIRECTORY --- */}
      {activeTab === 'staff' && (
          <>
            <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <div className="relative max-w-sm w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                        type="text" 
                        placeholder="Search staff..." 
                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div>
                <button onClick={() => setIsAddStaffOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Add Staff
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredStaff.map((staff) => (
                    <div key={staff.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-all group relative">
                        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => handleDeleteStaff(staff.id)} className="p-2 text-slate-400 hover:text-red-600 bg-white rounded-full shadow-sm border border-slate-100">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="p-6 flex flex-col items-center text-center">
                            <img src={staff.avatar} alt={staff.name} className="w-20 h-20 rounded-full border-4 border-slate-50 mb-3" />
                            <h3 className="font-bold text-slate-800 text-lg">{staff.name}</h3>
                            <p className="text-sm text-slate-500 font-medium mb-1">{staff.role}</p>
                            <span className="inline-block px-2 py-0.5 rounded text-xs bg-slate-100 text-slate-600">{staff.department}</span>
                            
                            <div className="mt-6 w-full space-y-3">
                                <div className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-2 rounded">
                                    <Mail className="w-4 h-4 text-slate-400" />
                                    <span className="truncate">{staff.email}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-2 rounded">
                                    <Phone className="w-4 h-4 text-slate-400" />
                                    <span>{staff.phone}</span>
                                </div>
                            </div>
                        </div>
                        <div className="bg-slate-50 p-3 border-t border-slate-100 flex justify-between items-center px-6">
                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${staff.status === 'Active' ? 'text-green-600 bg-green-100' : 'text-amber-600 bg-amber-100'}`}>
                                {staff.status}
                            </span>
                            <span className="text-xs font-bold text-slate-500">
                                Salary: ₹{(staff.salary || 0).toLocaleString()}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
          </>
      )}

      {/* --- PAYROLL --- */}
      {activeTab === 'payroll' && (
          <div className="space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                     <p className="text-slate-500 text-sm mb-1">Total Payout Pending</p>
                     <h3 className="text-3xl font-bold text-slate-800">
                         ₹{payrollList.filter(p => p.status === 'Pending').reduce((acc, curr) => acc + curr.netSalary, 0).toLocaleString()}
                     </h3>
                 </div>
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                     <p className="text-slate-500 text-sm mb-1">Paid This Month</p>
                     <h3 className="text-3xl font-bold text-green-600">
                         ₹{payrollList.filter(p => p.status === 'Paid').reduce((acc, curr) => acc + curr.netSalary, 0).toLocaleString()}
                     </h3>
                 </div>
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-center">
                     <button 
                        onClick={() => setIsPayrollModalOpen(true)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold shadow-md flex items-center gap-2"
                     >
                         <DollarSign className="w-5 h-5" /> Process Payroll
                     </button>
                 </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                  <div className="p-4 border-b border-slate-100 bg-slate-50">
                      <h3 className="font-bold text-slate-800">Salary Disbursement History</h3>
                  </div>
                  <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-500 font-medium">
                          <tr>
                              <th className="px-6 py-3">Employee</th>
                              <th className="px-6 py-3">Period</th>
                              <th className="px-6 py-3">Basic</th>
                              <th className="px-6 py-3">Net Pay</th>
                              <th className="px-6 py-3">Status</th>
                              <th className="px-6 py-3 text-right">Action</th>
                          </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                          {payrollList.map(record => (
                              <tr key={record.id} className="hover:bg-slate-50">
                                  <td className="px-6 py-4">
                                      <div className="font-medium text-slate-800">{record.staffName}</div>
                                      <div className="text-xs text-slate-500">{record.role}</div>
                                  </td>
                                  <td className="px-6 py-4 text-slate-600">{record.month} {record.year}</td>
                                  <td className="px-6 py-4 text-slate-600">₹{record.basicSalary.toLocaleString()}</td>
                                  <td className="px-6 py-4 font-bold text-slate-800">₹{record.netSalary.toLocaleString()}</td>
                                  <td className="px-6 py-4">
                                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${record.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                          {record.status}
                                      </span>
                                  </td>
                                  <td className="px-6 py-4 text-right">
                                      {record.status === 'Pending' ? (
                                          <button 
                                            onClick={() => handleMarkPaid(record.id)}
                                            className="text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded hover:bg-blue-100 font-medium"
                                          >
                                              Mark Paid
                                          </button>
                                      ) : (
                                          <span className="text-xs text-slate-400 flex items-center justify-end gap-1">
                                              <CheckCircle className="w-3 h-3" /> {record.paymentDate}
                                          </span>
                                      )}
                                  </td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
          </div>
      )}

      {/* --- LEAVE MANAGEMENT --- */}
      {activeTab === 'leave' && (
          <div className="space-y-6">
               <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                   <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                       <p className="text-xs text-slate-500 uppercase font-bold">Pending</p>
                       <p className="text-2xl font-bold text-amber-500">{leaveList.filter(l => l.status === 'Pending').length}</p>
                   </div>
                   <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                       <p className="text-xs text-slate-500 uppercase font-bold">Approved</p>
                       <p className="text-2xl font-bold text-green-500">{leaveList.filter(l => l.status === 'Approved').length}</p>
                   </div>
               </div>

               <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                   <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                       <h3 className="font-bold text-slate-800">Leave Requests</h3>
                       <button className="text-sm text-blue-600 font-medium hover:underline">+ Apply Leave</button>
                   </div>
                   <table className="w-full text-sm text-left">
                       <thead className="bg-slate-50 text-slate-500 font-medium">
                           <tr>
                               <th className="px-6 py-3">Staff</th>
                               <th className="px-6 py-3">Type</th>
                               <th className="px-6 py-3">Duration</th>
                               <th className="px-6 py-3">Reason</th>
                               <th className="px-6 py-3">Status</th>
                               <th className="px-6 py-3 text-right">Actions</th>
                           </tr>
                       </thead>
                       <tbody className="divide-y divide-slate-100">
                           {leaveList.map(leave => (
                               <tr key={leave.id} className="hover:bg-slate-50">
                                   <td className="px-6 py-4 font-medium text-slate-800">{leave.staffName}</td>
                                   <td className="px-6 py-4">
                                       <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-xs">{leave.type}</span>
                                   </td>
                                   <td className="px-6 py-4 text-slate-600">
                                       {leave.startDate} <span className="text-slate-400 text-xs">to</span> {leave.endDate}
                                       <div className="text-xs text-slate-400 font-medium">({leave.days} days)</div>
                                   </td>
                                   <td className="px-6 py-4 text-slate-600 italic">"{leave.reason}"</td>
                                   <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold 
                                            ${leave.status === 'Approved' ? 'bg-green-100 text-green-700' : 
                                              leave.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                                            {leave.status}
                                        </span>
                                   </td>
                                   <td className="px-6 py-4 text-right">
                                       {leave.status === 'Pending' && (
                                           <div className="flex justify-end gap-2">
                                               <button onClick={() => handleLeaveAction(leave.id, 'Approved')} className="p-1.5 bg-green-50 text-green-600 rounded hover:bg-green-100" title="Approve">
                                                   <Check className="w-4 h-4" />
                                               </button>
                                               <button onClick={() => handleLeaveAction(leave.id, 'Rejected')} className="p-1.5 bg-red-50 text-red-600 rounded hover:bg-red-100" title="Reject">
                                                   <X className="w-4 h-4" />
                                               </button>
                                           </div>
                                       )}
                                   </td>
                               </tr>
                           ))}
                       </tbody>
                   </table>
               </div>
          </div>
      )}

      {/* --- MODALS --- */}

      {/* Add Staff Modal */}
      {isAddStaffOpen && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
             <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden">
                 <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="font-bold text-lg text-slate-800">Add New Staff Member</h3>
                    <button onClick={() => setIsAddStaffOpen(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
                </div>
                <form onSubmit={handleAddStaff} className="p-6 space-y-4">
                     <div className="grid grid-cols-2 gap-4">
                         <div className="col-span-2">
                             <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                             <input required type="text" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                 value={newStaff.name || ''} onChange={e => setNewStaff({...newStaff, name: e.target.value})} placeholder="e.g. John Doe" />
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                             <select className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                 value={newStaff.role || ''} onChange={e => setNewStaff({...newStaff, role: e.target.value})}>
                                 <option value="">Select Role</option>
                                 <option value="Teacher">Teacher</option>
                                 <option value="Admin">Admin</option>
                                 <option value="Principal">Principal</option>
                                 <option value="Support">Support Staff</option>
                                 <option value="Driver">Driver</option>
                             </select>
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
                             <input type="text" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                 value={newStaff.department || ''} onChange={e => setNewStaff({...newStaff, department: e.target.value})} placeholder="e.g. Science" />
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                             <input required type="email" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                 value={newStaff.email || ''} onChange={e => setNewStaff({...newStaff, email: e.target.value})} />
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                             <input required type="tel" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                 value={newStaff.phone || ''} onChange={e => setNewStaff({...newStaff, phone: e.target.value})} />
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-slate-700 mb-1">Base Salary (₹)</label>
                             <input required type="number" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                 value={newStaff.salary || ''} onChange={e => setNewStaff({...newStaff, salary: Number(e.target.value)})} />
                         </div>
                     </div>
                     <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm flex items-center justify-center gap-2 mt-4">
                         <Plus className="w-4 h-4" /> Add Staff Member
                     </button>
                </form>
             </div>
         </div>
      )}

      {/* Process Payroll Modal */}
      {isPayrollModalOpen && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
             <div className="bg-white rounded-xl shadow-xl w-full max-w-sm overflow-hidden">
                 <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="font-bold text-lg text-slate-800">Process Payroll</h3>
                    <button onClick={() => setIsPayrollModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
                </div>
                <form onSubmit={handleProcessPayroll} className="p-6 space-y-4">
                     <div className="text-center mb-4">
                         <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
                             <DollarSign className="w-6 h-6" />
                         </div>
                         <p className="text-sm text-slate-500">Calculate and generate payslips for all active employees.</p>
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                         <div>
                             <label className="block text-sm font-medium text-slate-700 mb-1">Month</label>
                             <select className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                 value={payrollMonth.month} onChange={e => setPayrollMonth({...payrollMonth, month: e.target.value})}>
                                 {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map(m => (
                                     <option key={m}>{m}</option>
                                 ))}
                             </select>
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-slate-700 mb-1">Year</label>
                             <input type="number" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                 value={payrollMonth.year} onChange={e => setPayrollMonth({...payrollMonth, year: Number(e.target.value)})} />
                         </div>
                     </div>
                     <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm flex items-center justify-center gap-2">
                         Run Payroll Batch
                     </button>
                </form>
             </div>
         </div>
      )}

    </div>
  );
};

export default HRMS;
