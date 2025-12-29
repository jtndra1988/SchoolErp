import React from 'react';
import { TRANSPORT_ROUTES } from '../constants';
import { Bus, MapPin, Navigation, Phone, User } from 'lucide-react';

const Transport: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
       <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Transport & Fleet</h1>
          <p className="text-slate-500">Manage bus routes, drivers, and live tracking.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm">
          + Add Route
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
              {TRANSPORT_ROUTES.map((route) => (
                  <div key={route.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-6 items-start md:items-center">
                      <div className="p-4 bg-blue-50 text-blue-600 rounded-xl">
                          <Bus className="w-8 h-8" />
                      </div>
                      <div className="flex-1">
                          <div className="flex justify-between items-start">
                              <div>
                                  <h3 className="font-bold text-slate-800 text-lg">{route.routeName}</h3>
                                  <p className="text-slate-500 text-sm flex items-center gap-1 mt-1">
                                      <span className="font-medium bg-slate-100 px-1.5 rounded text-slate-700">{route.vehicleNumber}</span>
                                      <span>• Capacity: {route.occupied}/{route.capacity}</span>
                                  </p>
                              </div>
                              <span className={`px-3 py-1 rounded-full text-xs font-bold 
                                  ${route.status === 'On Route' ? 'bg-green-100 text-green-700 animate-pulse' : 
                                    route.status === 'Stopped' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'}`}>
                                  {route.status}
                              </span>
                          </div>
                          <div className="mt-4 flex items-center gap-6 text-sm text-slate-600">
                              <div className="flex items-center gap-2">
                                  <User className="w-4 h-4 text-slate-400" />
                                  {route.driverName}
                              </div>
                              <div className="flex items-center gap-2">
                                  <Phone className="w-4 h-4 text-slate-400" />
                                  {route.driverContact}
                              </div>
                          </div>
                      </div>
                      <div className="w-full md:w-auto flex md:flex-col gap-2">
                          <button className="flex-1 flex items-center justify-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800">
                              <Navigation className="w-4 h-4" /> Track
                          </button>
                          <button className="flex-1 border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50">
                              Details
                          </button>
                      </div>
                  </div>
              ))}
          </div>

          <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-red-500" /> Live Alerts
                  </h3>
                  <div className="space-y-4">
                      <div className="flex gap-3 items-start">
                          <div className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0"></div>
                          <div>
                              <p className="text-sm font-medium text-slate-800">Route 3 Delay</p>
                              <p className="text-xs text-slate-500">Heavy traffic at New Town crossing. Expected delay: 15 mins.</p>
                          </div>
                      </div>
                      <div className="flex gap-3 items-start">
                          <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0"></div>
                          <div>
                              <p className="text-sm font-medium text-slate-800">Maintenance Due</p>
                              <p className="text-xs text-slate-500">Bus WB-02-5678 scheduled for service tomorrow.</p>
                          </div>
                      </div>
                  </div>
              </div>

              <div className="bg-slate-900 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
                  <div className="relative z-10">
                       <h3 className="font-bold text-lg mb-1">Fuel Efficiency AI</h3>
                       <p className="text-slate-400 text-xs mb-4">Optimization suggestions available.</p>
                       <div className="flex items-end gap-2 mb-2">
                           <span className="text-3xl font-bold">12%</span>
                           <span className="text-sm text-green-400 mb-1">Savings Potential</span>
                       </div>
                       <button className="w-full bg-white/10 hover:bg-white/20 py-2 rounded text-sm font-medium transition-colors">
                           View Analysis
                       </button>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};

export default Transport;
