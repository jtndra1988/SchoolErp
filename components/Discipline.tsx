import React from 'react';
import { DISCIPLINE_DATA } from '../constants';
import { ShieldAlert, CheckCircle, Gavel, FileWarning } from 'lucide-react';

const Discipline: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Discipline & Wellbeing</h1>
          <p className="text-slate-500">Track incidents, counseling, and behavioral records.</p>
        </div>
        <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm flex items-center gap-2">
          <FileWarning className="w-4 h-4" /> Report Incident
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DISCIPLINE_DATA.map((incident) => (
              <div key={incident.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col gap-4 border-l-4 border-l-red-500">
                  <div className="flex justify-between items-start">
                      <div>
                          <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-bold text-slate-800 text-lg">{incident.studentName}</h3>
                              <span className="text-sm bg-slate-100 text-slate-600 px-2 rounded">{incident.class}</span>
                          </div>
                          <p className="text-slate-500 text-sm">{incident.date}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold 
                          ${incident.status === 'Open' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                          {incident.status}
                      </span>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                           <ShieldAlert className="w-4 h-4 text-slate-600" />
                           <span className="font-semibold text-slate-700">{incident.incidentType}</span>
                           <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded
                               ${incident.severity === 'Critical' ? 'bg-red-600 text-white' : 
                                 incident.severity === 'High' ? 'bg-red-500 text-white' : 
                                 'bg-amber-400 text-white'}`}>
                               {incident.severity} Priority
                           </span>
                      </div>
                      <div className="flex items-start gap-2 text-sm text-slate-600">
                           <Gavel className="w-4 h-4 mt-0.5" />
                           <p>Action: {incident.actionTaken}</p>
                      </div>
                  </div>
                  
                  {incident.status === 'Open' && (
                      <div className="flex gap-2">
                          <button className="flex-1 bg-white border border-slate-200 text-slate-600 py-2 rounded-lg text-sm font-medium hover:bg-slate-50">Add Note</button>
                          <button className="flex-1 bg-slate-900 text-white py-2 rounded-lg text-sm font-medium hover:bg-slate-800">Close Case</button>
                      </div>
                  )}
              </div>
          ))}
      </div>
    </div>
  );
};

export default Discipline;
