import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Students from './components/Students';
import Admissions from './components/Admissions';
import Fees from './components/Fees';
import Attendance from './components/Attendance';
import Academics from './components/Academics';
import Exams from './components/Exams';
import HRMS from './components/HRMS';
import Transport from './components/Transport';
import Library from './components/Library';
import Communication from './components/Communication';
import Hostel from './components/Hostel';
import Inventory from './components/Inventory';
import Discipline from './components/Discipline';
import Events from './components/Events';
import Admin from './components/Admin';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'students':
        return <Students />;
      case 'admissions':
        return <Admissions />;
      case 'fees':
        return <Fees />;
      case 'attendance':
        return <Attendance />;
      case 'academics':
        return <Academics />;
      case 'exams':
        return <Exams />;
      case 'hrms':
        return <HRMS />;
      case 'transport':
        return <Transport />;
      case 'hostel':
        return <Hostel />;
      case 'inventory':
        return <Inventory />;
      case 'discipline':
        return <Discipline />;
      case 'library':
        return <Library />;
      case 'events':
        return <Events />;
      case 'communication':
        return <Communication />;
      case 'admin':
        return <Admin />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
