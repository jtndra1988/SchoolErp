import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  CreditCard, 
  CalendarCheck, 
  Bell, 
  Search, 
  Menu,
  X,
  Settings,
  LogOut,
  GraduationCap,
  Briefcase,
  FileText,
  Bus,
  Library,
  MessageSquare,
  ClipboardList,
  Home,
  Package,
  ShieldAlert,
  Calendar
} from 'lucide-react';
import { SCHOOL_NAME } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const SidebarItem = ({ icon: Icon, label, active, onClick }: any) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group
      ${active 
        ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20' 
        : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
  >
    <Icon className={`w-5 h-5 ${active ? 'text-white' : 'text-slate-500 group-hover:text-white'}`} />
    <span className="font-medium">{label}</span>
  </button>
);

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:inset-0 flex flex-col
      `}>
        <div className="h-full flex flex-col">
          {/* Logo Area */}
          <div className="h-16 flex items-center px-6 border-b border-slate-800 shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight truncate">{SCHOOL_NAME}</span>
            </div>
            <button 
              className="ml-auto lg:hidden text-slate-400"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Nav Items */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            <SidebarItem 
              icon={LayoutDashboard} 
              label="Dashboard" 
              active={activeTab === 'dashboard'} 
              onClick={() => setActiveTab('dashboard')} 
            />
            <SidebarItem 
              icon={Users} 
              label="Students" 
              active={activeTab === 'students'} 
              onClick={() => setActiveTab('students')} 
            />
            <SidebarItem 
              icon={BookOpen} 
              label="Admissions" 
              active={activeTab === 'admissions'} 
              onClick={() => setActiveTab('admissions')} 
            />
            <SidebarItem 
              icon={FileText} 
              label="Academics" 
              active={activeTab === 'academics'} 
              onClick={() => setActiveTab('academics')} 
            />
            <SidebarItem 
              icon={ClipboardList} 
              label="Exams" 
              active={activeTab === 'exams'} 
              onClick={() => setActiveTab('exams')} 
            />
            <SidebarItem 
              icon={CalendarCheck} 
              label="Attendance" 
              active={activeTab === 'attendance'} 
              onClick={() => setActiveTab('attendance')} 
            />
            <SidebarItem 
              icon={CreditCard} 
              label="Fees & Finance" 
              active={activeTab === 'fees'} 
              onClick={() => setActiveTab('fees')} 
            />
            <SidebarItem 
              icon={Briefcase} 
              label="HRMS" 
              active={activeTab === 'hrms'} 
              onClick={() => setActiveTab('hrms')} 
            />
            <SidebarItem 
              icon={Bus} 
              label="Transport" 
              active={activeTab === 'transport'} 
              onClick={() => setActiveTab('transport')} 
            />
            <SidebarItem 
              icon={Home} 
              label="Hostel" 
              active={activeTab === 'hostel'} 
              onClick={() => setActiveTab('hostel')} 
            />
            <SidebarItem 
              icon={Package} 
              label="Inventory" 
              active={activeTab === 'inventory'} 
              onClick={() => setActiveTab('inventory')} 
            />
            <SidebarItem 
              icon={ShieldAlert} 
              label="Discipline" 
              active={activeTab === 'discipline'} 
              onClick={() => setActiveTab('discipline')} 
            />
            <SidebarItem 
              icon={Library} 
              label="Library" 
              active={activeTab === 'library'} 
              onClick={() => setActiveTab('library')} 
            />
            <SidebarItem 
              icon={Calendar} 
              label="Events" 
              active={activeTab === 'events'} 
              onClick={() => setActiveTab('events')} 
            />
            <SidebarItem 
              icon={MessageSquare} 
              label="Communication" 
              active={activeTab === 'communication'} 
              onClick={() => setActiveTab('communication')} 
            />
            <SidebarItem 
              icon={Settings} 
              label="Admin" 
              active={activeTab === 'admin'} 
              onClick={() => setActiveTab('admin')} 
            />
          </nav>

          {/* User Profile Snippet */}
          <div className="p-4 border-t border-slate-800 shrink-0">
            <div className="flex items-center gap-3">
              <img 
                src="https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff" 
                alt="User" 
                className="w-10 h-10 rounded-full border border-slate-600"
              />
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-white truncate">System Admin</p>
                <p className="text-xs text-slate-400 truncate">admin@iem.edu</p>
              </div>
              <button className="ml-auto text-slate-400 hover:text-white">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shrink-0">
          <button 
            className="lg:hidden text-slate-500 hover:text-slate-700"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Search Bar */}
          <div className="hidden md:flex items-center max-w-md w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 ml-4">
            <Search className="w-4 h-4 text-slate-400 mr-2" />
            <input 
              type="text" 
              placeholder="Search students, staff, or documents..." 
              className="bg-transparent border-none outline-none text-sm w-full text-slate-700 placeholder-slate-400"
            />
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors" onClick={() => setActiveTab('admin')}>
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
