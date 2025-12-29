import React, { useState } from 'react';
import { ADMISSIONS_DATA } from '../constants';
import { AdmissionStatus, AdmissionInquiry } from '../types';
import { 
  Phone, 
  Mail, 
  BrainCircuit, 
  Plus, 
  X, 
  Calendar, 
  CheckCircle, 
  ArrowRight, 
  Clock, 
  UserCheck,
  Ban,
  FileText
} from 'lucide-react';

// --- Components ---

interface KanbanColumnProps {
  title: string;
  count: number;
  children: React.ReactNode;
  color: string;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ title, count, children, color }) => (
  <div className="flex-1 min-w-[300px] bg-slate-50/50 rounded-xl p-3 border border-slate-200 h-full flex flex-col">
    <div className={`flex items-center justify-between mb-3 px-2 pb-3 border-b-2 ${color} bg-white rounded-t-lg pt-3`}>
      <h3 className="font-bold text-slate-700 text-sm uppercase tracking-wide">{title}</h3>
      <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-xs font-bold border border-slate-200">{count}</span>
    </div>
    <div className="space-y-3 overflow-y-auto flex-1 pr-1 custom-scrollbar">
      {children}
    </div>
  </div>
);

interface LeadCardProps {
  lead: AdmissionInquiry;
  onAction: (lead: AdmissionInquiry, action: 'review' | 'schedule' | 'accept' | 'reject' | 'enroll') => void;
}

const LeadCard: React.FC<LeadCardProps> = ({ lead, onAction }) => {
  const isHighProb = lead.aiConversionProbability >= 80;

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-all group relative">
      <div className="flex justify-between items-start mb-3">
        <div>
           <h4 className="font-bold text-slate-800 text-base">{lead.applicantName}</h4>
           <div className="flex items-center gap-2 mt-1">
             <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-100">
               Grade {lead.gradeApplied}
             </span>
             {isHighProb && (
                <span className="text-[10px] font-bold bg-green-50 text-green-700 px-1.5 py-0.5 rounded border border-green-100 flex items-center gap-1">
                  <BrainCircuit className="w-3 h-3" /> Top Pick
                </span>
             )}
           </div>
        </div>
      </div>
      
      <div className="text-xs text-slate-500 space-y-1 mb-4">
         <p className="flex items-center gap-2"><UserCheck className="w-3.5 h-3.5" /> {lead.parentName}</p>
         <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> {lead.phone}</p>
      </div>

      {/* Action Area */}
      <div className="pt-3 border-t border-slate-50 flex gap-2">
        {lead.status === AdmissionStatus.New && (
            <button 
                onClick={() => onAction(lead, 'review')}
                className="flex-1 bg-blue-50 text-blue-600 text-xs font-semibold py-2 rounded-lg hover:bg-blue-100 transition-colors flex items-center justify-center gap-1"
            >
                Start Review <ArrowRight className="w-3 h-3" />
            </button>
        )}

        {lead.status === AdmissionStatus.InReview && (
            <div className="flex flex-1 gap-2">
                 <button 
                    onClick={() => onAction(lead, 'reject')}
                    className="p-2 text-red-500 bg-red-50 rounded-lg hover:bg-red-100" title="Reject"
                >
                    <Ban className="w-4 h-4" />
                </button>
                <button 
                    onClick={() => onAction(lead, 'schedule')}
                    className="flex-1 bg-purple-50 text-purple-600 text-xs font-semibold py-2 rounded-lg hover:bg-purple-100 transition-colors flex items-center justify-center gap-1"
                >
                    <Calendar className="w-3 h-3" /> Schedule Interview
                </button>
            </div>
        )}

        {lead.status === AdmissionStatus.InterviewScheduled && (
            <div className="flex flex-1 gap-2">
                 <button 
                    onClick={() => onAction(lead, 'reject')}
                    className="p-2 text-red-500 bg-red-50 rounded-lg hover:bg-red-100" title="Reject"
                >
                    <Ban className="w-4 h-4" />
                </button>
                <button 
                    onClick={() => onAction(lead, 'accept')}
                    className="flex-1 bg-green-50 text-green-600 text-xs font-semibold py-2 rounded-lg hover:bg-green-100 transition-colors flex items-center justify-center gap-1"
                >
                    <CheckCircle className="w-3 h-3" /> Select
                </button>
            </div>
        )}

        {lead.status === AdmissionStatus.Selected && (
            <button 
                onClick={() => onAction(lead, 'enroll')}
                className="flex-1 bg-slate-900 text-white text-xs font-semibold py-2 rounded-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-1 shadow-sm"
            >
                <FileText className="w-3 h-3" /> Finalize Enrollment
            </button>
        )}
      </div>
    </div>
  );
};

// --- Main Container ---

const Admissions: React.FC = () => {
  const [admissions, setAdmissions] = useState<AdmissionInquiry[]>(ADMISSIONS_DATA);
  const [activeModal, setActiveModal] = useState<'add' | 'interview' | 'enroll' | null>(null);
  const [selectedLead, setSelectedLead] = useState<AdmissionInquiry | null>(null);

  // Form States
  const [formData, setFormData] = useState({
    applicantName: '', gradeApplied: '', parentName: '', phone: '', email: ''
  });
  
  const [interviewData, setInterviewData] = useState({ date: '', time: '', interviewer: 'Principal' });

  // -- Handlers --

  const handleAction = (lead: AdmissionInquiry, action: string) => {
    setSelectedLead(lead);

    if (action === 'review') {
        updateStatus(lead.id, AdmissionStatus.InReview);
    } else if (action === 'schedule') {
        setActiveModal('interview');
    } else if (action === 'reject') {
        if(confirm(`Are you sure you want to reject ${lead.applicantName}?`)) {
             updateStatus(lead.id, AdmissionStatus.Rejected);
        }
    } else if (action === 'accept') {
        updateStatus(lead.id, AdmissionStatus.Selected);
    } else if (action === 'enroll') {
        setActiveModal('enroll');
    }
  };

  const updateStatus = (id: string, status: AdmissionStatus) => {
    setAdmissions(prev => prev.map(lead => lead.id === id ? { ...lead, status } : lead));
  };

  const handleAddInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const newInquiry: AdmissionInquiry = {
      id: (Math.random() * 10000).toString(),
      applicantName: formData.applicantName,
      gradeApplied: formData.gradeApplied,
      parentName: formData.parentName,
      phone: formData.phone,
      email: formData.email,
      status: AdmissionStatus.New,
      inquiryDate: new Date().toISOString().split('T')[0],
      aiConversionProbability: Math.floor(Math.random() * 30) + 60
    };
    setAdmissions([newInquiry, ...admissions]);
    setActiveModal(null);
    setFormData({ applicantName: '', gradeApplied: '', parentName: '', phone: '', email: '' });
  };

  const handleScheduleInterview = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedLead) {
        updateStatus(selectedLead.id, AdmissionStatus.InterviewScheduled);
        setActiveModal(null);
        // Reset interview data or keep for next time? Resetting.
        setInterviewData({ date: '', time: '', interviewer: 'Principal' });
    }
  };

  const handleEnrollment = () => {
      if (selectedLead) {
          updateStatus(selectedLead.id, AdmissionStatus.Enrolled);
          setActiveModal(null);
          alert(`Successfully Enrolled ${selectedLead.applicantName}! Student ID: IEM-2024-${Math.floor(Math.random()*1000)}`);
      }
  }

  // Filter lists
  const newLeads = admissions.filter(l => l.status === AdmissionStatus.New);
  const reviewLeads = admissions.filter(l => l.status === AdmissionStatus.InReview);
  const interviewLeads = admissions.filter(l => l.status === AdmissionStatus.InterviewScheduled);
  const selectedLeads = admissions.filter(l => l.status === AdmissionStatus.Selected);

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col animate-in fade-in duration-500 relative">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 shrink-0">
        <div>
           <h1 className="text-2xl font-bold text-slate-800">Admissions Pipeline</h1>
           <p className="text-slate-500">Manage applicant journey from inquiry to enrollment.</p>
        </div>
        <div className="flex gap-3">
             <div className="bg-white border border-slate-200 px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm">
                 <span className="text-xs font-semibold text-slate-500 uppercase">Conversion Rate</span>
                 <span className="text-sm font-bold text-green-600">12%</span>
             </div>
             <button 
                onClick={() => setActiveModal('add')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm flex items-center gap-2"
             >
                <Plus className="w-4 h-4" /> New Inquiry
            </button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex gap-4 overflow-x-auto pb-4 flex-1 items-start h-full">
        <KanbanColumn title="New Inquiries" count={newLeads.length} color="border-blue-500">
          {newLeads.map(lead => <LeadCard key={lead.id} lead={lead} onAction={handleAction} />)}
        </KanbanColumn>

        <KanbanColumn title="In Review" count={reviewLeads.length} color="border-amber-500">
          {reviewLeads.map(lead => <LeadCard key={lead.id} lead={lead} onAction={handleAction} />)}
        </KanbanColumn>

        <KanbanColumn title="Interview Scheduled" count={interviewLeads.length} color="border-purple-500">
          {interviewLeads.map(lead => <LeadCard key={lead.id} lead={lead} onAction={handleAction} />)}
        </KanbanColumn>

        <KanbanColumn title="Selected" count={selectedLeads.length} color="border-green-500">
          {selectedLeads.map(lead => <LeadCard key={lead.id} lead={lead} onAction={handleAction} />)}
        </KanbanColumn>
      </div>

      {/* --- MODALS --- */}

      {/* Add Inquiry Modal */}
      {activeModal === 'add' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="font-bold text-lg text-slate-800">New Admission Inquiry</h3>
                    <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
                </div>
                <form onSubmit={handleAddInquiry} className="p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Applicant Name</label>
                            <input required type="text" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                value={formData.applicantName} onChange={(e) => setFormData({...formData, applicantName: e.target.value})} placeholder="Child's Name" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Grade</label>
                            <select required className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                value={formData.gradeApplied} onChange={(e) => setFormData({...formData, gradeApplied: e.target.value})}>
                                <option value="">Select</option>
                                <option value="Nursery">Nursery</option> <option value="KG">KG</option> <option value="I">Class I</option>
                                <option value="V">Class V</option> <option value="VI">Class VI</option> <option value="IX">Class IX</option> <option value="XI">Class XI</option>
                            </select>
                        </div>
                         <div className="col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Parent Name</label>
                            <input required type="text" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                value={formData.parentName} onChange={(e) => setFormData({...formData, parentName: e.target.value})} placeholder="Parent's Name" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                            <input required type="tel" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} placeholder="Mobile" />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                            <input required type="email" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="Email" />
                        </div>
                    </div>
                    <div className="pt-4 flex gap-3">
                        <button type="button" onClick={() => setActiveModal(null)} className="flex-1 px-4 py-2 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 font-medium">Cancel</button>
                        <button type="submit" className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm">Create Inquiry</button>
                    </div>
                </form>
            </div>
        </div>
      )}

      {/* Schedule Interview Modal */}
      {activeModal === 'interview' && selectedLead && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
             <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
                 <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="font-bold text-lg text-slate-800">Schedule Interview</h3>
                    <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
                </div>
                <form onSubmit={handleScheduleInterview} className="p-6 space-y-4">
                     <div className="bg-blue-50 p-3 rounded-lg flex items-center gap-3 mb-4">
                         <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                             {selectedLead.applicantName.charAt(0)}
                         </div>
                         <div>
                             <p className="font-bold text-slate-800">{selectedLead.applicantName}</p>
                             <p className="text-xs text-slate-500">Applying for Grade {selectedLead.gradeApplied}</p>
                         </div>
                     </div>
                     <div>
                         <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                         <input required type="date" className="w-full border border-slate-200 rounded-lg px-3 py-2"
                             value={interviewData.date} onChange={e => setInterviewData({...interviewData, date: e.target.value})} />
                     </div>
                     <div>
                         <label className="block text-sm font-medium text-slate-700 mb-1">Time</label>
                         <input required type="time" className="w-full border border-slate-200 rounded-lg px-3 py-2"
                             value={interviewData.time} onChange={e => setInterviewData({...interviewData, time: e.target.value})} />
                     </div>
                     <div>
                         <label className="block text-sm font-medium text-slate-700 mb-1">Interviewer</label>
                         <select className="w-full border border-slate-200 rounded-lg px-3 py-2"
                             value={interviewData.interviewer} onChange={e => setInterviewData({...interviewData, interviewer: e.target.value})}>
                             <option>Principal (Dr. Anita Roy)</option>
                             <option>Vice Principal</option>
                             <option>Senior Teacher</option>
                         </select>
                     </div>
                     <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium mt-2">Confirm Schedule</button>
                </form>
             </div>
         </div>
      )}

      {/* Enrollment Modal */}
      {activeModal === 'enroll' && selectedLead && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
             <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden text-center">
                 <div className="p-8">
                     <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                         <CheckCircle className="w-8 h-8" />
                     </div>
                     <h3 className="text-xl font-bold text-slate-800 mb-2">Confirm Enrollment?</h3>
                     <p className="text-slate-500 mb-6">
                         You are about to enroll <span className="font-bold text-slate-800">{selectedLead.applicantName}</span> into Class {selectedLead.gradeApplied}. 
                         This will generate a student ID and fee structure.
                     </p>
                     
                     <div className="bg-slate-50 p-4 rounded-lg text-left mb-6 border border-slate-100">
                         <div className="flex justify-between text-sm mb-2">
                             <span className="text-slate-500">Admission Fee:</span>
                             <span className="font-bold text-slate-800">₹25,000</span>
                         </div>
                         <div className="flex justify-between text-sm mb-2">
                             <span className="text-slate-500">Tuition Fee (Q1):</span>
                             <span className="font-bold text-slate-800">₹15,000</span>
                         </div>
                         <div className="border-t border-slate-200 my-2 pt-2 flex justify-between font-bold">
                             <span className="text-slate-700">Total Due:</span>
                             <span className="text-blue-600">₹40,000</span>
                         </div>
                     </div>

                     <div className="flex gap-3">
                         <button onClick={() => setActiveModal(null)} className="flex-1 px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 font-medium">Cancel</button>
                         <button onClick={handleEnrollment} className="flex-1 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 font-medium">Confirm & Enroll</button>
                     </div>
                 </div>
             </div>
         </div>
      )}

    </div>
  );
};

export default Admissions;
