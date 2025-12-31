
import React from 'react';
import { Calendar, LayoutDashboard, Settings, UserCircle, LogOut, X } from 'lucide-react';
import styles from './sideBar.module.css';

export default function Sidebar({ isOpen, onClose }) {
  return (
    <aside className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ''}`}>
      <div className={styles.sidebarLogo}>
        <div className={styles.logoIcon}><Calendar size={20} color="white" /></div>
        <span>Cliniva</span>
        <button className={styles.closeBtn} onClick={onClose}>
          <X size={20} />
        </button>
      </div>

      <div className={styles.sidebarUser}>
        <img src="https://picsum.photos/seed/doctor/100/100" className={styles.userAvatar} alt="Dr. Ashton" />
        <h3 className={styles.userName}>Ashton Cox</h3>
        <p className={styles.userRole}>Doctor</p>
      </div>

      <nav className={styles.navSection}>
        <p className={styles.navLabel}>Main</p>
        <button className={`${styles.navItem} ${styles.active}`} onClick={onClose}>
          <Calendar size={18} />
          <span>Appointments</span>
        </button>
        <button className={styles.navItem} onClick={onClose}>
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </button>
        <button className={styles.navItem} onClick={onClose}>
          <UserCircle size={18} />
          <span>Staff</span>
        </button>
        <button className={styles.navItem} onClick={onClose}>
          <Settings size={18} />
          <span>Settings</span>
        </button>
      </nav>

      <div className={styles.logoutSection}>
        <button className={`${styles.navItem} ${styles.logoutBtn}`}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
