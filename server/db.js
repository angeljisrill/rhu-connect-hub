import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, 'data.json');

const defaultData = {
  users: [],
  appointments: [],
  notifications: [],
  _counters: { users: 0, appointments: 0, notifications: 0 }
};

function readDB() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      fs.writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2));
      return structuredClone(defaultData);
    }
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
  } catch {
    fs.writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2));
    return structuredClone(defaultData);
  }
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// --- Users ---
export function findUserByEmail(email) {
  const db = readDB();
  return db.users.find(u => u.email === email) || null;
}

export function findUserById(id) {
  const db = readDB();
  return db.users.find(u => u.id === id) || null;
}

export function createUser({ name, email, password, phone, role = 'patient' }) {
  const db = readDB();
  db._counters.users += 1;
  const user = {
    id: db._counters.users,
    name,
    email,
    password,
    phone: phone || '',
    role,
    created_at: new Date().toISOString()
  };
  db.users.push(user);
  writeDB(db);
  return user;
}

// --- Appointments ---
export function createAppointment(data) {
  const db = readDB();
  db._counters.appointments += 1;
  const appointment = {
    id: db._counters.appointments,
    user_id: data.user_id,
    fullname: data.fullname,
    birthdate: data.birthdate,
    gender: data.gender,
    contact: data.contact,
    address: data.address,
    date: data.date,
    time: data.time,
    concern: data.concern,
    status: 'pending',
    admin_feedback: '',
    updated_time: '',
    created_at: new Date().toISOString()
  };
  db.appointments.push(appointment);
  writeDB(db);
  return appointment;
}

export function getAppointmentsByUser(userId) {
  const db = readDB();
  return db.appointments.filter(a => a.user_id === userId);
}

export function getAllAppointments() {
  const db = readDB();
  return db.appointments;
}

export function getAppointmentById(id) {
  const db = readDB();
  return db.appointments.find(a => a.id === id) || null;
}

export function updateAppointment(id, updates) {
  const db = readDB();
  const idx = db.appointments.findIndex(a => a.id === id);
  if (idx === -1) return null;
  db.appointments[idx] = { ...db.appointments[idx], ...updates };
  writeDB(db);
  return db.appointments[idx];
}

// --- Notifications ---
export function createNotification({ user_id, appointment_id, message }) {
  const db = readDB();
  db._counters.notifications += 1;
  const notification = {
    id: db._counters.notifications,
    user_id,
    appointment_id: appointment_id || null,
    message,
    is_read: false,
    created_at: new Date().toISOString()
  };
  db.notifications.push(notification);
  writeDB(db);
  return notification;
}

export function getNotificationsByUser(userId) {
  const db = readDB();
  return db.notifications
    .filter(n => n.user_id === userId)
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

export function markNotificationRead(id) {
  const db = readDB();
  const idx = db.notifications.findIndex(n => n.id === id);
  if (idx === -1) return null;
  db.notifications[idx].is_read = true;
  writeDB(db);
  return db.notifications[idx];
}

// --- Seed Admin ---
export async function seedAdmin() {
  const existing = findUserByEmail('admin@rhu.com');
  if (!existing) {
    const hashed = await bcrypt.hash('admin123', 10);
    createUser({
      name: 'Admin',
      email: 'admin@rhu.com',
      password: hashed,
      phone: '',
      role: 'admin'
    });
    console.log('✅ Default admin seeded: admin@rhu.com / admin123');
  }
}
