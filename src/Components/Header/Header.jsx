
import React from 'react';
import { Menu, Maximize2, Bell, ChevronRight, Home } from 'lucide-react';
import styles from './Header.module.css';

const Header = ({ view, onMenuClick }) => {
  return (
    <header className={styles.header}>
      <div className={styles.headerLeft}>
        <button className={styles.iconBtn} onClick={onMenuClick}>
          <Menu size={20} />
        </button>
        
        <nav className={styles.breadcrumb}>
          <Home size={14} className={styles.homeIcon} />
          <ChevronRight size={12} className={styles.separator} />
          <span className={styles.breadcrumbItem}>Appointment</span>
          <ChevronRight size={12} className={styles.separator} />
          <span className={`${styles.breadcrumbItem} ${styles.active}`}>
            {view === 'list' ? 'View' : 'Patient Consult'}
          </span>
        </nav>
      </div>

      <div className={styles.headerRight}>
        <button className={`${styles.iconBtn} ${styles.desktopOnly}`}>
          <Maximize2 size={18} />
        </button>
        
        <button className={`${styles.iconBtn} ${styles.notificationBtn}`}>
          <Bell size={18} />
          <span className={styles.badge}>3</span>
        </button>

        <div className={styles.userProfile}>
          <div className={styles.userDetails}>
            <p className={styles.userName}>Ella Jones</p>
            <p className={styles.userRole}>Nurse</p>
          </div>
          <img 
            src="https://picsum.photos/seed/nurse/40/40" 
            alt="Nurse Ella" 
            className={styles.avatar}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
