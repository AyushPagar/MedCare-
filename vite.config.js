import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Calendar, Settings, LogOut, Activity } from 'lucide-react';
import styles from './Dashboard.module.css';

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className={styles.dashboardContainer}>
      <div className={styles.dashboardHeader}>
        <div className={styles.welcomeInfo}>
          <h2>Welcome, {user?.name || user?.email || 'Guest'}!</h2>
          <p>Manage your health profile, track vitals, and view upcoming appointments.</p>
        </div>
        <div className={styles.healthStatus}>
          <div className={styles.statusBadge}>
            <Activity size={20} />
            <span>Health Status: <strong>Excellent</strong></span>
          </div>
        </div>
      </div>

      <div className={styles.dashboardContent}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <User size={20} color="#0EA5E9" />
            <h3>Patient Profile</h3>
          </div>
          <div className={styles.profileDetails}>
            <p><strong>Email:</strong> {user?.email || 'N/A'}</p>
            {user?.name && <p><strong>Name:</strong> {user.name}</p>}
            <p><strong>Patient ID:</strong> #MC-2024-0892</p>
          </div>
          <button className={styles.editBtn}><Settings size={16} /> Edit Profile</button>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <Calendar size={20} color="#0EA5E9" />
            <h3>Upcoming Appointments</h3>
          </div>
          <div className={styles.emptyOrders}>
            <p>No upcoming appointments found. Stay proactive about your health!</p>
            <button className="btn btn-outline">Schedule New</button>
          </div>
        </div>

        <div className={styles.actions}>
          <button onClick={logout} className={`btn ${styles.logoutBtn}`}>
            <LogOut size={18} /> Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
