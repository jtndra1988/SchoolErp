import React from 'react';
import { SCHOOL_NAME } from '../constants';
import { Settings, Shield, Database, Activity, Save } from 'lucide-react';

const Admin: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">System Administration</h1>
          <p className="text-slate-500">Global settings, user roles, and system health.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="space-y-2">
              <button className="w-full flex items-center gap-3 px-4 py-3 bg-white border border-slate-200 rounded-lg text-left font-medium text-slate-700 shadow-sm ring-2 ring-blue-500 ring-offset-2">
                  <Settings className="w-5 h-5 text-blue-600" /> General Settings
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 bg-white border border-slate-200 rounded-lg text-left font-medium text-slate-600 hover:bg-slate-50">
                  <Shield className="w-5 h-5 text-slate-400" /> Role & Permissions
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 bg-white border border-slate-200 rounded-lg text-left font-medium text-slate-600 hover:bg-slate-50">
                  <Database className="w-5 h-5 text-slate-400" /> Data Management
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 bg-white border border-slate-200 rounded-lg text-left font-medium text-slate-600 hover:bg-slate-50">
                  <Activity className="w-5 h-5 text-slate-400" /> Audit Logs
              </button>
          </div>

          <div className="lg:col-span-3">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                  <h3 className="font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">General Configuration</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">School Name</label>
                          <input type="text" defaultValue={SCHOOL_NAME} className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm" />
                      </div>
                      <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Affiliation Code</label>
                          <input type="text" defaultValue="CBSE-2024-X99" className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm" />
                      </div>
                      <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Current Academic Session</label>
                          <select className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm">
                              <option>2024-2025</option>
                              <option>2025-2026</option>
                          </select>
                      </div>
                      <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Language</label>
                          <select className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm">
                              <option>English (UK)</option>
                              <option>Hindi</option>
                          </select>
                      </div>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                      <p className="text-xs text-slate-500">Last updated on April 10, 2024 by Super Admin</p>
                      <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg font-medium shadow-sm hover:bg-blue-700">
                          <Save className="w-4 h-4" /> Save Changes
                      </button>
                  </div>
              </div>

              <div className="mt-6 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                  <h3 className="font-bold text-slate-800 mb-4">System Status</h3>
                  <div className="grid grid-cols-3 gap-4">
                      <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                          <p className="text-xs font-semibold text-green-700 uppercase">Database</p>
                          <p className="text-lg font-bold text-green-900">Operational</p>
                      </div>
                      <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                          <p className="text-xs font-semibold text-green-700 uppercase">AI Services</p>
                          <p className="text-lg font-bold text-green-900">Connected</p>
                      </div>
                      <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                          <p className="text-xs font-semibold text-green-700 uppercase">SMS Gateway</p>
                          <p className="text-lg font-bold text-green-900">Active</p>
                      </div>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};

export default Admin;
