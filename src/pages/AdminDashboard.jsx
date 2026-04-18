import { useState, useEffect } from 'react';
import { api } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const timeSlots = [
  '08:00 AM', '08:30 AM', '09:00 AM', '09:30 AM',
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
];

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [modal, setModal] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [newTime, setNewTime] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const data = await api.get('/appointments');
      setAppointments(data);
    } catch (err) {
      console.error('Failed to fetch appointments:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (id, status) => {
    setActionLoading(true);
    try {
      const body = { status };
      if (feedback) body.admin_feedback = feedback;
      if (newTime) body.updated_time = newTime;

      await api.patch(`/appointments/${id}`, body);
      await fetchAppointments();
      setModal(null);
      setFeedback('');
      setNewTime('');
    } catch (err) {
      console.error('Action failed:', err);
    } finally {
      setActionLoading(false);
    }
  };

  const quickAction = async (id, status) => {
    setActionLoading(true);
    try {
      await api.patch(`/appointments/${id}`, { status });
      await fetchAppointments();
    } catch (err) {
      console.error('Quick action failed:', err);
    } finally {
      setActionLoading(false);
    }
  };

  const filtered = filter === 'all'
    ? appointments
    : appointments.filter(a => a.status === filter);

  const stats = {
    total: appointments.length,
    pending: appointments.filter(a => a.status === 'pending').length,
    approved: appointments.filter(a => a.status === 'approved').length,
    disapproved: appointments.filter(a => a.status === 'disapproved').length,
  };

  if (loading) return <LoadingSpinner message="Loading admin dashboard..." />;

  return (
    <div className="dashboard-page admin-dashboard" id="admin-dashboard">
      <div className="dashboard-container">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">Admin Dashboard</h1>
            <p className="dashboard-subtitle">Manage patient appointments and schedules</p>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card" onClick={() => setFilter('all')}>
            <div className="stat-card-icon total">📊</div>
            <div className="stat-card-info">
              <span className="stat-card-number">{stats.total}</span>
              <span className="stat-card-label">Total</span>
            </div>
          </div>
          <div className="stat-card" onClick={() => setFilter('pending')}>
            <div className="stat-card-icon pending">⏳</div>
            <div className="stat-card-info">
              <span className="stat-card-number">{stats.pending}</span>
              <span className="stat-card-label">Pending</span>
            </div>
          </div>
          <div className="stat-card" onClick={() => setFilter('approved')}>
            <div className="stat-card-icon approved">✅</div>
            <div className="stat-card-info">
              <span className="stat-card-number">{stats.approved}</span>
              <span className="stat-card-label">Approved</span>
            </div>
          </div>
          <div className="stat-card" onClick={() => setFilter('disapproved')}>
            <div className="stat-card-icon disapproved">❌</div>
            <div className="stat-card-info">
              <span className="stat-card-number">{stats.disapproved}</span>
              <span className="stat-card-label">Disapproved</span>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">All Appointments</h2>
            <div className="tab-group">
              {['all', 'pending', 'approved', 'disapproved'].map(tab => (
                <button
                  key={tab}
                  className={`tab-btn ${filter === tab ? 'active' : ''}`}
                  onClick={() => setFilter(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  {tab !== 'all' && (
                    <span className="tab-count">{stats[tab]}</span>
                  )}
                </button>
              ))}
            </div>
          </div>
          <div className="panel-body">
            {filtered.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📋</div>
                <h3>No appointments found</h3>
                <p>{filter === 'all' ? 'No appointments have been booked yet.' : `No ${filter} appointments.`}</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="data-table" id="appointments-table">
                  <thead>
                    <tr>
                      <th>Patient</th>
                      <th>Concern</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Contact</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(appt => (
                      <tr key={appt.id} id={`admin-appt-${appt.id}`}>
                        <td>
                          <div className="patient-cell">
                            <strong>{appt.fullname}</strong>
                            <span className="patient-detail">{appt.gender} • {appt.address}</span>
                          </div>
                        </td>
                        <td><span className="concern-tag">{appt.concern}</span></td>
                        <td>{new Date(appt.date).toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' })}</td>
                        <td>
                          {appt.updated_time || appt.time}
                          {appt.updated_time && appt.updated_time !== appt.time && (
                            <span className="rescheduled-tag">Rescheduled</span>
                          )}
                        </td>
                        <td>{appt.contact}</td>
                        <td>
                          <span className={`status-badge status-${appt.status}`}>
                            {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                          </span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            {appt.status === 'pending' && (
                              <>
                                <button
                                  className="btn btn-success btn-xs"
                                  onClick={() => quickAction(appt.id, 'approved')}
                                  disabled={actionLoading}
                                >
                                  ✓ Approve
                                </button>
                                <button
                                  className="btn btn-danger btn-xs"
                                  onClick={() => quickAction(appt.id, 'disapproved')}
                                  disabled={actionLoading}
                                >
                                  ✕ Decline
                                </button>
                              </>
                            )}
                            <button
                              className="btn btn-outline btn-xs"
                              onClick={() => {
                                setModal(appt);
                                setFeedback(appt.admin_feedback || '');
                                setNewTime(appt.updated_time || appt.time);
                              }}
                            >
                              ✎ Details
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)} id="admin-modal">
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Appointment Details</h2>
              <button className="modal-close" onClick={() => setModal(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="modal-info-grid">
                <div className="modal-info-item">
                  <label>Patient Name</label>
                  <p>{modal.fullname}</p>
                </div>
                <div className="modal-info-item">
                  <label>Gender</label>
                  <p>{modal.gender}</p>
                </div>
                <div className="modal-info-item">
                  <label>Birthdate</label>
                  <p>{new Date(modal.birthdate).toLocaleDateString('en-US', { month:'long', day:'numeric', year:'numeric' })}</p>
                </div>
                <div className="modal-info-item">
                  <label>Contact</label>
                  <p>{modal.contact}</p>
                </div>
                <div className="modal-info-item">
                  <label>Address</label>
                  <p>{modal.address}</p>
                </div>
                <div className="modal-info-item">
                  <label>Concern</label>
                  <p className="concern-tag">{modal.concern}</p>
                </div>
                <div className="modal-info-item">
                  <label>Requested Date</label>
                  <p>{new Date(modal.date).toLocaleDateString('en-US', { month:'long', day:'numeric', year:'numeric' })}</p>
                </div>
                <div className="modal-info-item">
                  <label>Current Status</label>
                  <p>
                    <span className={`status-badge status-${modal.status}`}>
                      {modal.status.charAt(0).toUpperCase() + modal.status.slice(1)}
                    </span>
                  </p>
                </div>
              </div>

              <div className="modal-form">
                <div className="form-group">
                  <label className="form-label">Reschedule Time</label>
                  <select
                    className="form-input form-select"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                  >
                    {timeSlots.map(slot => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Admin Feedback / Message</label>
                  <textarea
                    className="form-input form-textarea"
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    rows={3}
                    placeholder="Add feedback or reason for the patient..."
                  />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button
                className="btn btn-success"
                onClick={() => handleAction(modal.id, 'approved')}
                disabled={actionLoading}
              >
                {actionLoading ? 'Processing...' : '✓ Approve'}
              </button>
              <button
                className="btn btn-danger"
                onClick={() => handleAction(modal.id, 'disapproved')}
                disabled={actionLoading}
              >
                {actionLoading ? 'Processing...' : '✕ Disapprove'}
              </button>
              <button className="btn btn-outline" onClick={() => setModal(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
