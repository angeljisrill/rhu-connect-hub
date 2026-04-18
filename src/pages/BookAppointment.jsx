import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../services/authContext';

const concerns = [
  'General Check-up',
  'Anti-rabies',
  'Vaccination',
  'Maternal Care',
  'Child Care',
  'Laboratory Test',
  'Dental',
  'Others'
];

const timeSlots = [
  '08:00 AM', '08:30 AM', '09:00 AM', '09:30 AM',
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
];

export default function BookAppointment() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    fullname: user?.name || '',
    birthdate: '',
    gender: '',
    contact: '',
    address: '',
    date: '',
    time: '',
    concern: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const validate = () => {
    const required = ['fullname', 'birthdate', 'gender', 'contact', 'address', 'date', 'time', 'concern'];
    for (const field of required) {
      if (!form[field]) {
        return `Please fill in the ${field.replace('_', ' ')} field`;
      }
    }
    const selectedDate = new Date(form.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      return 'Please select a future date';
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      await api.post('/appointments', form);
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="booking-page">
        <div className="booking-container">
          <div className="success-card" id="booking-success">
            <div className="success-icon">✅</div>
            <h2>Appointment Booked Successfully!</h2>
            <p>Your appointment request has been submitted. You will be notified once the admin reviews it.</p>
            <p className="success-redirect">Redirecting to dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page" id="book-appointment-page">
      <div className="booking-container">
        <div className="booking-header">
          <h1 className="booking-title">Book an Appointment</h1>
          <p className="booking-subtitle">Fill in the details below to schedule your visit to the Rural Health Unit</p>
        </div>

        {error && (
          <div className="alert alert-error" id="booking-error">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>
            </svg>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="booking-form">
          {/* Personal Information */}
          <div className="form-section">
            <h3 className="form-section-title">
              <span className="section-number">1</span>
              Personal Information
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="fullname" className="form-label">Full Name <span className="required">*</span></label>
                <input
                  type="text"
                  id="fullname"
                  name="fullname"
                  value={form.fullname}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Juan Dela Cruz"
                />
              </div>
              <div className="form-group">
                <label htmlFor="birthdate" className="form-label">Birthdate <span className="required">*</span></label>
                <input
                  type="date"
                  id="birthdate"
                  name="birthdate"
                  value={form.birthdate}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="gender" className="form-label">Gender <span className="required">*</span></label>
                <select
                  id="gender"
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  className="form-input form-select"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="contact" className="form-label">Contact Number <span className="required">*</span></label>
                <input
                  type="tel"
                  id="contact"
                  name="contact"
                  value={form.contact}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="0917-123-4567"
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="address" className="form-label">Address <span className="required">*</span></label>
              <input
                type="text"
                id="address"
                name="address"
                value={form.address}
                onChange={handleChange}
                className="form-input"
                placeholder="Brgy. San Jose, Municipalidad"
              />
            </div>
          </div>

          {/* Schedule */}
          <div className="form-section">
            <h3 className="form-section-title">
              <span className="section-number">2</span>
              Schedule & Concern
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="appt-date" className="form-label">Preferred Date <span className="required">*</span></label>
                <input
                  type="date"
                  id="appt-date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className="form-input"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div className="form-group">
                <label htmlFor="time" className="form-label">Preferred Time <span className="required">*</span></label>
                <select
                  id="time"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  className="form-input form-select"
                >
                  <option value="">Select Time</option>
                  {timeSlots.map(slot => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="concern" className="form-label">Concern <span className="required">*</span></label>
              <select
                id="concern"
                name="concern"
                value={form.concern}
                onChange={handleChange}
                className="form-input form-select"
              >
                <option value="">Select Concern</option>
                {concerns.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate('/dashboard')}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              id="submit-appointment"
            >
              {loading ? (
                <span className="btn-loading">
                  <span className="btn-spinner"></span>
                  Submitting...
                </span>
              ) : (
                <>
                  Submit Appointment
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                  </svg>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
