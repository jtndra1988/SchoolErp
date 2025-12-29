import React from 'react';
import { NOTICES_DATA } from '../constants';
import { Bell, Calendar, Megaphone, Users, MoreHorizontal } from 'lucide-react';

const Communication: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Communication Center</h1>
          <p className="text-slate-500">Announcements, notices, and messages.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm flex items-center gap-2">
          <Megaphone className="w-4 h-4" /> Post Notice
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
            {NOTICES_DATA.map((notice) => (
                <div key={notice.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex gap-4">
                    <div className={`p-3 rounded-xl h-fit shrink-0 
                        ${notice.type === 'Urgent' ? 'bg-red-100 text-red-600' : 
                          notice.type === 'Holiday' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                        {notice.type === 'Urgent' ? <Bell className="w-6 h-6" /> : <Calendar className="w-6 h-6" />}
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-start">
                            <h3 className="font-bold text-slate-800 text-lg">{notice.title}</h3>
                            <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal className="w-5 h-5" /></button>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-slate-500 my-2">
                             <span>{notice.date}</span>
                             <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {notice.audience}</span>
                             <span className={`px-2 py-0.5 rounded-full font-medium ${notice.type === 'Urgent' ? 'bg-red-50 text-red-700' : 'bg-slate-100 text-slate-600'}`}>{notice.type}</span>
                        </div>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            {notice.content}
                        </p>
                    </div>
                </div>
            ))}
        </div>

        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h3 className="font-bold text-slate-800 mb-4">Quick SMS / WhatsApp</h3>
                <div className="space-y-4">
                    <div>
                        <label className="text-xs font-semibold text-slate-700 block mb-1">Target Audience</label>
                        <select className="w-full text-sm border-slate-200 rounded-lg p-2.5 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-100">
                            <option>Class X Parents</option>
                            <option>Teaching Staff</option>
                        </select>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-700 block mb-1">Message</label>
                        <textarea className="w-full text-sm border-slate-200 rounded-lg p-2.5 bg-slate-50 h-24 outline-none focus:ring-2 focus:ring-blue-100 resize-none" placeholder="Type your message here..."></textarea>
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-500">
                         <span>124 recipients</span>
                         <button className="bg-slate-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-slate-800">Send Now</button>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Communication;
