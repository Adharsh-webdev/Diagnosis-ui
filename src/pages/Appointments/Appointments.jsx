
import React, { useState } from 'react';
import { Search, Download, MoreVertical, ChevronLeft, ChevronRight } from 'lucide-react';
import { mockAppointments } from '../../data/appointments';
import styles from './Appointment.module.css';

export default function AppointmentList({ onViewDetails }) {
  const [search, setSearch] = useState('');

  const filtered = mockAppointments.filter(app => 
    app.patientName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.tableCard}>
      <div className={styles.tableHeader}>
        <div style={{display: 'flex', alignItems: 'center', gap: '1.5rem'}}>
          <h2 className={styles.headerTitle}>Appointments</h2>
          <div className={styles.searchWrapper}>
            <Search size={16} className={styles.searchIcon} />
            <input 
              className={styles.searchInput} 
              placeholder="Search patients..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <button className={styles.downloadBtn} title="Download Report">
          <Download size={20} />
        </button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.dataTable}>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Date</th>
              <th>Time</th>
              <th>Gender</th>
              <th>Status</th>
              <th>Disease</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(app => (
              <tr key={app.id} onClick={() => onViewDetails(app)}>
                <td>
                  <div className={styles.patientCell}>
                    <img src={app.patientAvatar} className={styles.avatar} alt="" />
                    <span className={styles.patientName}>{app.patientName}</span>
                  </div>
                </td>
                <td>{app.date}</td>
                <td className={styles.timeCell}>⌚ {app.time}</td>
                <td>
                  <span className={styles.badge} style={{
                    background: app.gender === 'female' ? '#f5f3ff' : '#eff6ff',
                    color: app.gender === 'female' ? '#7c3aed' : '#2563eb'
                  }}>{app.gender}</span>
                </td>
                <td>
                  <span className={styles.statusBadge} style={{
                    background: app.status === 'Completed' ? '#f0fdf4' : '#eff6ff',
                    color: app.status === 'Completed' ? '#16a34a' : '#2563eb'
                  }}>{app.status}</span>
                </td>
                <td>{app.disease}</td>
                <td><MoreVertical size={16} color="#94a3b8" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.pagination}>
        <span>Items per page: 10</span>
        <div className={styles.pageControls}>
          <span>1 - {filtered.length} of {filtered.length}</span>
          <div style={{display: 'flex', gap: '0.5rem'}}>
            <button className={styles.iconBtn}><ChevronLeft size={18} /></button>
            <button className={styles.iconBtn}><ChevronRight size={18} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
