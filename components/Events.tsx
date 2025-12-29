import React from 'react';
import { EVENTS_DATA } from '../constants';
import { Calendar as CalendarIcon, MapPin, Clock } from 'lucide-react';

const Events: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">School Calendar & Events</h1>
          <p className="text-slate-500">Upcoming academic and extracurricular activities.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm flex items-center gap-2">
          <CalendarIcon className="w-4 h-4" /> Create Event
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
             <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                 <h3 className="font-bold text-slate-800 mb-6">Upcoming Events</h3>
                 <div className="space-y-4">
                     {EVENTS_DATA.map((event) => (
                         <div key={event.id} className="flex gap-4 p-4 border border-slate-100 rounded-xl hover:border-blue-200 transition-colors group">
                             <div className="flex flex-col items-center justify-center bg-blue-50 w-16 h-16 rounded-lg text-blue-700 shrink-0">
                                 <span className="text-xs font-bold uppercase">{new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
                                 <span className="text-xl font-bold">{new Date(event.date).getDate()}</span>
                             </div>
                             <div className="flex-1">
                                 <div className="flex justify-between items-start">
                                     <h4 className="font-bold text-slate-800 text-lg group-hover:text-blue-600 transition-colors">{event.title}</h4>
                                     <span className="text-[10px] uppercase font-bold tracking-wide text-slate-400 border border-slate-200 px-2 py-0.5 rounded-full">{event.category}</span>
                                 </div>
                                 <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                                     <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {event.time}</span>
                                     <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {event.location}</span>
                                 </div>
                             </div>
                         </div>
                     ))}
                 </div>
             </div>
          </div>
          
          <div>
              <div className="bg-gradient-to-b from-slate-800 to-slate-900 text-white p-6 rounded-xl shadow-lg">
                  <h3 className="font-bold text-lg mb-4">Academic Calendar</h3>
                  <div className="space-y-2">
                      <div className="flex justify-between items-center text-sm py-2 border-b border-white/10">
                          <span>Session Start</span>
                          <span className="text-blue-300">April 1</span>
                      </div>
                      <div className="flex justify-between items-center text-sm py-2 border-b border-white/10">
                          <span>Summer Break</span>
                          <span className="text-blue-300">May 15 - Jun 15</span>
                      </div>
                      <div className="flex justify-between items-center text-sm py-2 border-b border-white/10">
                          <span>Half-Yearly Exams</span>
                          <span className="text-blue-300">Sept 10 - Sept 25</span>
                      </div>
                      <div className="flex justify-between items-center text-sm py-2 border-b border-white/10">
                          <span>Winter Break</span>
                          <span className="text-blue-300">Dec 25 - Jan 2</span>
                      </div>
                  </div>
                  <button className="w-full mt-6 bg-white/10 hover:bg-white/20 py-2 rounded text-sm font-medium transition-colors">Download PDF</button>
              </div>
          </div>
      </div>
    </div>
  );
};

export default Events;
