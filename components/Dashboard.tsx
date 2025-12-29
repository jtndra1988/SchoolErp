import React from 'react';
import { 
  Users, 
  GraduationCap, 
  DollarSign, 
  TrendingUp, 
  AlertTriangle,
  BrainCircuit,
  Calendar
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  Legend
} from 'recharts';
import { ATTENDANCE_STATS, REVENUE_STATS, ADMISSIONS_DATA } from '../constants';
import { AdmissionStatus } from '../types';

const StatCard = ({ title, value, icon: Icon, color, trend, trendValue }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start justify-between hover:shadow-md transition-shadow">
    <div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <h3 className="text-2xl font-bold text-slate-800 mt-2">{value}</h3>
      {trend && (
        <p className={`text-xs font-medium mt-2 flex items-center ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
          {trend === 'up' ? '↑' : '↓'} {trendValue} from last month
        </p>
      )}
    </div>
    <div className={`p-3 rounded-lg ${color}`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
  </div>
);

const AIDashboardWidget = () => (
  <div className="bg-gradient-to-br from-indigo-900 to-purple-800 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
    <div className="absolute top-0 right-0 p-4 opacity-10">
      <BrainCircuit className="w-32 h-32" />
    </div>
    <div className="relative z-10">
      <div className="flex items-center space-x-2 mb-4">
        <BrainCircuit className="w-5 h-5 text-purple-300" />
        <h3 className="font-semibold text-lg">AI Insights & Alerts</h3>
      </div>
      <div className="space-y-4">
        <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/10 flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-sm">Retention Risk Detected</p>
            <p className="text-xs text-indigo-200 mt-1">3 students in Class IX-B show patterns consistent with early dropout risk (Attendance &lt; 70%).</p>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/10 flex items-start space-x-3">
          <TrendingUp className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-sm">Fee Collection Forecast</p>
            <p className="text-xs text-indigo-200 mt-1">Projected 92% collection by month-end based on current payment behaviors.</p>
          </div>
        </div>
      </div>
      <button className="mt-4 w-full bg-white/20 hover:bg-white/30 text-xs font-semibold py-2 rounded transition-colors">
        View Full AI Report
      </button>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Principal's Dashboard</h1>
        <p className="text-slate-500">Welcome back! Here's what's happening at IEM Public School today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Students" 
          value="2,543" 
          icon={Users} 
          color="bg-blue-600"
          trend="up"
          trendValue="12%"
        />
        <StatCard 
          title="Total Staff" 
          value="185" 
          icon={GraduationCap} 
          color="bg-emerald-500"
          trend="up"
          trendValue="4%"
        />
        <StatCard 
          title="Revenue (Apr)" 
          value="₹4.5L" 
          icon={DollarSign} 
          color="bg-amber-500"
          trend="down"
          trendValue="2%"
        />
        <StatCard 
          title="Avg. Attendance" 
          value="94.2%" 
          icon={Calendar} 
          color="bg-purple-500"
          trend="up"
          trendValue="0.5%"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-4">Attendance Trends (Weekly)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ATTENDANCE_STATS}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="present" name="Present %" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div>
           <AIDashboardWidget />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-800">Recent Admissions Inquiries</h3>
            <button className="text-blue-600 text-sm font-medium hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {ADMISSIONS_DATA.slice(0, 3).map((lead) => (
              <div key={lead.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                <div>
                  <h4 className="font-medium text-slate-800">{lead.applicantName}</h4>
                  <p className="text-xs text-slate-500">Grade: {lead.gradeApplied} • {lead.inquiryDate}</p>
                </div>
                <div className="flex flex-col items-end">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium 
                    ${lead.status === AdmissionStatus.New ? 'bg-blue-100 text-blue-700' : 
                      lead.status === AdmissionStatus.Selected ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-700'}`}>
                    {lead.status}
                  </span>
                  <span className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                    <BrainCircuit className="w-3 h-3" /> {lead.aiConversionProbability}% Conv. Prob.
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-4">Fee Collection Analysis</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={REVENUE_STATS}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip 
                   contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Legend />
                <Line type="monotone" dataKey="collected" name="Collected" stroke="#10b981" strokeWidth={2} dot={{r: 4}} activeDot={{r: 6}} />
                <Line type="monotone" dataKey="pending" name="Pending" stroke="#ef4444" strokeWidth={2} dot={{r: 4}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
