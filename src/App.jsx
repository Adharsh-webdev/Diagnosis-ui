
import React, { useState } from 'react';
import Sidebar from './Components/SideBar/sideBar.jsx';
import Header from './Components/Header/Header.jsx';
import AppointmentList from './pages/Appointments/Appointments.jsx';
import PatientDetail from './pages/PatientView/PatientView.jsx';
import styles from './App.module.css';

export default function App() {
  const [view, setView] = useState('list');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleViewDetails = (patient) => {
    setSelectedPatient(patient);
    setView('detail');
  };

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className={styles.appContainer}>
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
      
      {/* Mobile Backdrop Overlay */}
      {isSidebarOpen && <div className={styles.overlay} onClick={closeSidebar} />}

      <div className={styles.mainContent}>
        <Header view={view} onMenuClick={toggleSidebar} />

        <main className={styles.scrollArea}>
          {view === 'list' ? (
            <>
              <div className={styles.titleArea}>
                <h1 className={styles.title}>View Appointment</h1>
                <div className={styles.divider}></div>
                <p className={styles.subtitle}>Manage your patient schedule</p>
              </div>
              <AppointmentList onViewDetails={handleViewDetails} />
            </>
          ) : (
            selectedPatient && (
              <PatientDetail 
                appointment={selectedPatient} 
                onBack={() => setView('list')} 
              />
            )
          )}
        </main>
      </div>
    </div>
  );
}
