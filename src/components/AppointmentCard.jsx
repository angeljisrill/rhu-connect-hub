export default function AppointmentCard({ appointment }) {
  const statusColors = {
    pending: 'status-pending',
    approved: 'status-approved',
    disapproved: 'status-disapproved',
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className={`appointment-card ${statusColors[appointment.status]}`} id={`appointment-${appointment.id}`}>
      <div className="appointment-header">
        <div>
          <h3 className="appointment-concern">{appointment.concern}</h3>
          <p className="appointment-name">{appointment.fullname}</p>
        </div>
        <span className={`status-badge ${statusColors[appointment.status]}`}>
          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
        </span>
      </div>

      <div className="appointment-details">
        <div className="detail-item">
          <span className="detail-icon">📅</span>
          <span>{formatDate(appointment.date)}</span>
        </div>
        <div className="detail-item">
          <span className="detail-icon">🕐</span>
          <span>{appointment.updated_time || appointment.time}</span>
          {appointment.updated_time && appointment.updated_time !== appointment.time && (
            <span className="rescheduled-tag">Rescheduled</span>
          )}
        </div>
        <div className="detail-item">
          <span className="detail-icon">📱</span>
          <span>{appointment.contact}</span>
        </div>
        <div className="detail-item">
          <span className="detail-icon">📍</span>
          <span>{appointment.address}</span>
        </div>
      </div>

      {appointment.admin_feedback && (
        <div className="appointment-feedback">
          <strong>Admin Feedback:</strong>
          <p>{appointment.admin_feedback}</p>
        </div>
      )}
    </div>
  );
}
