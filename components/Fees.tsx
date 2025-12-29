import React, { useState, useMemo } from 'react';
import { FEES_DATA, STUDENTS_DATA } from '../constants';
import { FeeRecord } from '../types';
import { 
  DollarSign, 
  Download, 
  CreditCard, 
  AlertCircle, 
  Plus, 
  Search, 
  Filter, 
  FileText, 
  CheckCircle, 
  X,
  Printer,
  Calendar
} from 'lucide-react';

// --- Types ---

type FeeStatus = 'Paid' | 'Pending' | 'Overdue';

// --- Component ---

const Fees: React.FC = () => {
  // State
  const [invoices, setInvoices] = useState<FeeRecord[]>(FEES_DATA);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<FeeStatus | 'All'>('All');
  
  // Modal States
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<FeeRecord | null>(null);

  // Form States
  const [newInvoice, setNewInvoice] = useState({
    studentId: '',
    type: 'Tuition Fee',
    amount: '',
    dueDate: ''
  });

  const [paymentMode, setPaymentMode] = useState('Cash');

  // --- Calculations ---

  const stats = useMemo(() => {
    return invoices.reduce((acc, inv) => {
      if (inv.status === 'Paid') {
        acc.collected += inv.amount;
      } else if (inv.status === 'Pending') {
        acc.pending += inv.amount;
      } else if (inv.status === 'Overdue') {
        acc.overdue += inv.amount;
      }
      return acc;
    }, { collected: 0, pending: 0, overdue: 0 });
  }, [invoices]);

  const filteredInvoices = useMemo(() => {
    return invoices.filter(inv => {
      const matchesSearch = inv.studentName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            inv.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || inv.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [invoices, searchTerm, statusFilter]);

  // --- Handlers ---

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const student = STUDENTS_DATA.find(s => s.id === newInvoice.studentId);
    if (!student) return;

    const invoice: FeeRecord = {
      id: `INV-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000)}`,
      studentId: student.id,
      studentName: student.name,
      type: newInvoice.type,
      amount: parseFloat(newInvoice.amount),
      dueDate: newInvoice.dueDate,
      status: 'Pending'
    };

    setInvoices([invoice, ...invoices]);
    setIsCreateModalOpen(false);
    setNewInvoice({ studentId: '', type: 'Tuition Fee', amount: '', dueDate: '' });
  };

  const initiatePayment = (invoice: FeeRecord) => {
    setSelectedInvoice(invoice);
    setIsPayModalOpen(true);
  };

  const confirmPayment = () => {
    if (!selectedInvoice) return;
    
    setInvoices(prev => prev.map(inv => 
      inv.id === selectedInvoice.id 
        ? { ...inv, status: 'Paid', paymentDate: new Date().toISOString().split('T')[0] } 
        : inv
    ));
    
    setIsPayModalOpen(false);
    setSelectedInvoice(null);
    alert(`Payment of ₹${selectedInvoice.amount} received via ${paymentMode}. Receipt Generated.`);
  };

  const downloadReceipt = (invoice: FeeRecord) => {
    alert(`Downloading Receipt for Invoice #${invoice.id}...`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Fee Management</h1>
          <p className="text-slate-500">Track invoices, collections, and dues.</p>
        </div>
        <div className="flex gap-2">
            <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-slate-50 flex items-center gap-2">
                <FileText className="w-4 h-4" /> Reports
            </button>
            <button 
                onClick={() => setIsCreateModalOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm flex items-center gap-2"
            >
                <Plus className="w-4 h-4" /> Create Invoice
            </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                <DollarSign className="w-6 h-6" />
            </div>
            <div>
                <p className="text-sm text-slate-500 font-medium">Total Collected</p>
                <h3 className="text-2xl font-bold text-slate-800">₹{stats.collected.toLocaleString()}</h3>
            </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-amber-100 text-amber-600 rounded-lg">
                <AlertCircle className="w-6 h-6" />
            </div>
            <div>
                <p className="text-sm text-slate-500 font-medium">Pending Dues</p>
                <h3 className="text-2xl font-bold text-slate-800">₹{stats.pending.toLocaleString()}</h3>
            </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-red-100 text-red-600 rounded-lg">
                <Calendar className="w-6 h-6" />
            </div>
            <div>
                <p className="text-sm text-slate-500 font-medium">Overdue Amount</p>
                <h3 className="text-2xl font-bold text-slate-800">₹{stats.overdue.toLocaleString()}</h3>
            </div>
        </div>
      </div>

      {/* Filters & Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col min-h-[500px]">
        {/* Filters */}
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-4 justify-between bg-slate-50/50">
             <div className="relative max-w-sm w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                    type="text" 
                    placeholder="Search invoice or student..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
             </div>
             <div className="flex gap-2">
                 {['All', 'Paid', 'Pending', 'Overdue'].map((status) => (
                     <button
                        key={status}
                        onClick={() => setStatusFilter(status as any)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border
                            ${statusFilter === status 
                                ? 'bg-slate-800 text-white border-slate-800' 
                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                     >
                         {status}
                     </button>
                 ))}
             </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Invoice ID</th>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Fee Type</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Due Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredInvoices.length === 0 ? (
                  <tr>
                      <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                          No invoices found matching your filters.
                      </td>
                  </tr>
              ) : filteredInvoices.map((fee) => (
                <tr key={fee.id} className="hover:bg-slate-50 group">
                  <td className="px-6 py-4 font-mono text-slate-500 text-xs">{fee.id}</td>
                  <td className="px-6 py-4 font-medium text-slate-800">{fee.studentName}</td>
                  <td className="px-6 py-4 text-slate-600">{fee.type}</td>
                  <td className="px-6 py-4 font-bold text-slate-800">₹{fee.amount.toLocaleString()}</td>
                  <td className="px-6 py-4 text-slate-600">
                      {fee.dueDate}
                      {fee.status === 'Overdue' && <span className="text-xs text-red-500 block">Late</span>}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold 
                        ${fee.status === 'Paid' ? 'bg-green-100 text-green-700' : 
                          fee.status === 'Overdue' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                      {fee.status === 'Paid' && <CheckCircle className="w-3 h-3" />}
                      {fee.status === 'Overdue' && <AlertCircle className="w-3 h-3" />}
                      {fee.status}
                    </span>
                    {fee.paymentDate && <div className="text-[10px] text-slate-400 mt-1">Pd: {fee.paymentDate}</div>}
                  </td>
                  <td className="px-6 py-4 text-right">
                    {fee.status !== 'Paid' ? (
                         <button 
                            onClick={() => initiatePayment(fee)}
                            className="bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white font-medium text-xs border border-blue-200 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 ml-auto"
                         >
                            <CreditCard className="w-3 h-3" /> Collect
                         </button>
                    ) : (
                        <button 
                            onClick={() => downloadReceipt(fee)}
                            className="text-slate-400 hover:text-slate-600 bg-slate-50 hover:bg-slate-100 p-2 rounded-lg transition-colors"
                            title="Download Receipt"
                        >
                            <Download className="w-4 h-4" />
                        </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- CREATE INVOICE MODAL --- */}
      {isCreateModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
              <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                     <h3 className="font-bold text-lg text-slate-800">Create New Invoice</h3>
                     <button onClick={() => setIsCreateModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
                 </div>
                 <form onSubmit={handleCreateInvoice} className="p-6 space-y-4">
                      <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Select Student</label>
                          <select 
                             required
                             className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                             value={newInvoice.studentId}
                             onChange={(e) => setNewInvoice({...newInvoice, studentId: e.target.value})}
                          >
                              <option value="">-- Search Student --</option>
                              {STUDENTS_DATA.map(s => (
                                  <option key={s.id} value={s.id}>{s.name} ({s.class}-{s.section})</option>
                              ))}
                          </select>
                      </div>
                      <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Fee Type</label>
                          <select 
                             className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                             value={newInvoice.type}
                             onChange={(e) => setNewInvoice({...newInvoice, type: e.target.value})}
                          >
                              <option>Tuition Fee</option>
                              <option>Transport Fee</option>
                              <option>Lab Charges</option>
                              <option>Annual Development Fee</option>
                              <option>Exam Fee</option>
                              <option>Fine / Penalty</option>
                          </select>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                              <label className="block text-sm font-medium text-slate-700 mb-1">Amount (₹)</label>
                              <input 
                                 required type="number" min="0"
                                 className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                 value={newInvoice.amount}
                                 onChange={(e) => setNewInvoice({...newInvoice, amount: e.target.value})}
                                 placeholder="0.00"
                              />
                          </div>
                          <div>
                              <label className="block text-sm font-medium text-slate-700 mb-1">Due Date</label>
                              <input 
                                 required type="date"
                                 className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                 value={newInvoice.dueDate}
                                 onChange={(e) => setNewInvoice({...newInvoice, dueDate: e.target.value})}
                              />
                          </div>
                      </div>
                      <button type="submit" className="w-full py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm flex items-center justify-center gap-2 mt-2">
                          <Plus className="w-4 h-4" /> Generate Invoice
                      </button>
                 </form>
              </div>
          </div>
      )}

      {/* --- PAYMENT MODAL --- */}
      {isPayModalOpen && selectedInvoice && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
              <div className="bg-white rounded-xl shadow-xl w-full max-w-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                     <h3 className="font-bold text-lg text-slate-800">Collect Fee</h3>
                     <button onClick={() => setIsPayModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
                 </div>
                 <div className="p-6">
                     <div className="text-center mb-6">
                         <p className="text-slate-500 text-sm">Amount Due</p>
                         <h2 className="text-4xl font-bold text-slate-800 my-1">₹{selectedInvoice.amount.toLocaleString()}</h2>
                         <p className="text-xs bg-slate-100 inline-block px-2 py-1 rounded text-slate-600 mt-2">{selectedInvoice.type}</p>
                     </div>
                     
                     <div className="space-y-4">
                         <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                             <div className="flex justify-between text-sm mb-1">
                                 <span className="text-slate-500">Student:</span>
                                 <span className="font-medium text-slate-700">{selectedInvoice.studentName}</span>
                             </div>
                             <div className="flex justify-between text-sm">
                                 <span className="text-slate-500">Invoice ID:</span>
                                 <span className="font-mono text-slate-700">{selectedInvoice.id}</span>
                             </div>
                         </div>

                         <div>
                             <label className="block text-sm font-medium text-slate-700 mb-2">Payment Mode</label>
                             <div className="grid grid-cols-3 gap-2">
                                 {['Cash', 'UPI', 'Cheque'].map(mode => (
                                     <button 
                                        key={mode}
                                        onClick={() => setPaymentMode(mode)}
                                        className={`py-2 rounded-lg text-sm font-medium border ${paymentMode === mode ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                                     >
                                         {mode}
                                     </button>
                                 ))}
                             </div>
                         </div>

                         <button onClick={confirmPayment} className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-bold shadow-sm flex items-center justify-center gap-2 text-lg">
                             <CheckCircle className="w-5 h-5" /> Confirm Payment
                         </button>
                     </div>
                 </div>
              </div>
          </div>
      )}

    </div>
  );
};

export default Fees;
