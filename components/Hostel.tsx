import React from 'react';
import { HOSTEL_DATA } from '../constants';
import { Home, Users, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

const Hostel: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Hostel Management</h1>
          <p className="text-slate-500">Room allocation, occupancy status, and maintenance.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm">
          + Allocate Room
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {HOSTEL_DATA.map((room) => (
            <div key={room.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
                        <Home className="w-6 h-6" />
                    </div>
                    <span className={`px-2 py-1 text-xs font-bold rounded-full border
                        ${room.status === 'Available' ? 'bg-green-50 text-green-700 border-green-100' :
                          room.status === 'Full' ? 'bg-red-50 text-red-700 border-red-100' : 
                          'bg-amber-50 text-amber-700 border-amber-100'}`}>
                        {room.status}
                    </span>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-800 mb-1">Room {room.roomNumber}</h3>
                <p className="text-sm text-slate-500 mb-4">{room.building} • {room.type}</p>
                
                <div className="w-full bg-slate-100 rounded-full h-2 mb-2 overflow-hidden">
                    <div 
                        className={`h-full rounded-full ${room.status === 'Full' ? 'bg-red-500' : 'bg-green-500'}`}
                        style={{ width: `${(room.occupied / room.capacity) * 100}%` }}
                    ></div>
                </div>
                <div className="flex justify-between items-center text-xs font-medium text-slate-600">
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> Occupancy</span>
                    <span>{room.occupied} / {room.capacity}</span>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-50 flex gap-2">
                    <button className="flex-1 text-xs bg-slate-900 text-white py-2 rounded hover:bg-slate-800">
                        View Details
                    </button>
                </div>
            </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-800 mb-4">Floor Requests & Complaints</h3>
              <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                      <div className="flex items-center gap-3">
                          <AlertTriangle className="w-5 h-5 text-amber-500" />
                          <div>
                              <p className="text-sm font-semibold text-slate-800">Fan not working - Room 102</p>
                              <p className="text-xs text-slate-500">Reported today by Warden</p>
                          </div>
                      </div>
                      <button className="text-xs text-blue-600 font-medium hover:underline">Resolve</button>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};

export default Hostel;
