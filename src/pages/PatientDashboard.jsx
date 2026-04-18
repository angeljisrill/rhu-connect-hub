import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../services/authContext';
import AppointmentCard from '../components/AppointmentCard';
import LoadingSpinner from '../components/LoadingSpinner';

export default function PatientDashboard() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [appts, notifs] = await Promise.all([
        api.get('/appointments'),
        api.get('/notifications')
      ]);
      setAppointments(appts);
      setNotifications(notifs);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredAppointments = activeTab === 'all'
    ? appointments
    : appointments.filter(a => a.status === activeTab);

  const stats = {
    total: appointments.length,
    pending: appointments.filter(a => a.status === 'pending').length,
    approved: appointments.filter(a => a.status === 'approved').length,
    disapproved: appointments.filter(a => a.status === 'disapproved').length,
  };

  const unreadNotifications = notifications.filter(n => !n.is_read);

  const markAsRead = async (id) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      setNotifications(prev =>
        prev.map(n => (n.id === id ? { ...n, is_read: true } : n))
      );
    } catch (err) {
      console.error('Failed to mark notification as read:', err);
    }
  };

  if (loading) return <LoadingSpinner message="Loading your dashboard..." />;

  return (
    <div className="dashboard-page" id="patient-dashboard">
      <div className="dashboard-container">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">Welcome, {user?.name}! 👋</h1>
            <p className="dashboard-subtitle">Manage your appointments and health records</p>
          </div>
          <Link to="/book" className="btn btn-primary" id="book-appointment-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Book Appointment
          </Link>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card" onClick={() => setActiveTab('all')}>
            <div className="stat-card-icon total">📋</div>
            <div className="stat-card-info">
              <span className="stat-card-number">{stats.total}</span>
              <span className="stat-card-label">Total</span>
            </div>
          </div>
          <div className="stat-card" onClick={() => setActiveTab('pending')}>
            <div className="stat-card-icon pending">⏳</div>
            <div className="stat-card-info">
              <span className="stat-card-number">{stats.pending}</span>
              <span className="stat-card-label">Pending</span>
            </div>
          </div>
          <div className="stat-card" onClick={() => setActiveTab('approved')}>
            <div className="stat-card-icon approved">✅</div>
            <div className="stat-card-info">
              <span className="stat-card-number">{stats.approved}</span>
              <span className="stat-card-label">Approved</span>
            </div>
          </div>
          <div className="stat-card" onClick={() => setActiveTab('disapproved')}>
            <div className="stat-card-icon disapproved">❌</div>
            <div className="stat-card-info">
              <span className="stat-card-number">{stats.disapproved}</span>
              <span className="stat-card-label">Disapproved</span>
            </div>
          </div>
        </div>

        <div className="dashboard-grid">
          {/* Appointments */}
          <div className="dashboard-main">
            <div className="panel">
              <div className="panel-header">
                <h2 className="panel-title">My Appointments</h2>
                <div className="tab-group">
                  {['all', 'pending', 'approved', 'disapproved'].map(tab => (
                    <button
                      key={tab}
                      className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                      onClick={() => setActiveTab(tab)}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="panel-body">
                {filteredAppointments.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-icon">📅</div>
                    <h3>No appointments found</h3>
                    <p>
                      {activeTab === 'all'
                        ? "You haven't booked any appointments yet."
                        : `No ${activeTab} appointments.`}
                    </p>
                    {activeTab === 'all' && (
                      <Link to="/book" className="btn btn-primary btn-sm">
                        Book Your First Appointment
                      </Link>
                    )}
                  </div>
                ) : (
                  <div className="appointments-list">
                    {filteredAppointments.map(appt => (
                      <AppointmentCard key={appt.id} appointment={appt} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Notifications Sidebar */}
          <div className="dashboard-sidebar">
            <div className="panel">
              <div className="panel-header">
                <h2 className="panel-title">
                  Notifications
                  {unreadNotifications.length > 0 && (
                    <span className="badge-count">{unreadNotifications.length}</span>
                  )}
                </h2>
              </div>
              <div className="panel-body">
                {notifications.length === 0 ? (
                  <div className="empty-state small">
                    <div className="empty-icon">🔔</div>
                    <p>No notifications yet</p>
                  </div>
                ) : (
                  <div className="notification-list-sidebar">
                    {notifications.slice(0, 15).map(n => (
                      <div
                        key={n.id}
                        className={`notification-sidebar-item ${!n.is_read ? 'unread' : ''}`}
                        onClick={() => !n.is_read && markAsRead(n.id)}
                      >
                        <div className="notif-dot-wrapper">
                          {!n.is_read && <span className="notif-dot"></span>}
                        </div>
                        <div className="notif-content">
                          <p className="notif-message">{n.message}</p>
                          <span className="notif-time">
                            {new Date(n.created_at).toLocaleDateString('en-US', {
                              month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                            })}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
