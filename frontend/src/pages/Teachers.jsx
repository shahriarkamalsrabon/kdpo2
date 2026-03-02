import React, { useState, useEffect } from 'react';
import { usersAPI, attendanceAPI, salaryAPI } from '../utils/api';
import { UserPlus, Clock, DollarSign, Calendar, LogIn, LogOut, Coffee, Users, Eye, TrendingUp, AlertTriangle, CheckCircle, XCircle, ChevronLeft, ChevronRight, Plus, CreditCard, BarChart3, Timer, CalendarDays, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from '../components/Modal';
import DataTable from '../components/DataTable';
import { t } from '../utils/translations';

// ─── Attendance Card (Overview Tab) ─────────────────────────────────
const AttendanceCard = ({ teacher }) => {
  const [todayStatus, setTodayStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchTodayStatus(); }, [teacher._id]);

  const fetchTodayStatus = async () => {
    try {
      const response = await attendanceAPI.getTodayStatus({ employeeId: teacher._id });
      setTodayStatus(response.data);
    } catch (error) { 
      console.error('Failed to fetch today status:', error);
      setTodayStatus(null);
    }
  };

  const handleAction = async (action, successMsg, errorMsg) => {
    setLoading(true);
    try {
      await action({ employeeId: teacher._id });
      toast.success(successMsg);
      fetchTodayStatus();
    } catch (error) {
      toast.error(error.response?.data?.message || errorMsg);
    } finally { setLoading(false); }
  };

  const fmt = (d) => new Date(d).toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const fmtH = (h) => { const t = Math.round(h * 3600); return `${Math.floor(t / 3600)}h ${Math.floor((t % 3600) / 60)}m ${t % 60}s`; };

  const statusStyles = {
    present: { bg: 'linear-gradient(135deg, #10b981, #059669)', color: '#fff' },
    on_break: { bg: 'linear-gradient(135deg, #f59e0b, #d97706)', color: '#fff' },
    checked_out: { bg: 'linear-gradient(135deg, #6366f1, #4f46e5)', color: '#fff' },
  };
  const st = todayStatus ? statusStyles[todayStatus.status] || {} : {};

  return (
    <div style={{ background: '#fff', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.04)', transition: 'all 0.3s', position: 'relative', overflow: 'hidden' }}>
      {todayStatus && <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: st.bg }} />}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '14px', fontWeight: 700 }}>
            {teacher.name?.charAt(0)?.toUpperCase()}
          </div>
          <h4 style={{ fontWeight: 600, color: '#1e293b', fontSize: '14px' }}>{teacher.name}</h4>
        </div>
        <span style={{ padding: '4px 10px', fontSize: '11px', fontWeight: 600, borderRadius: '20px', background: todayStatus ? st.bg : '#f1f5f9', color: todayStatus ? st.color : '#64748b', letterSpacing: '0.5px' }}>
          {todayStatus ? todayStatus.status.replace('_', ' ').toUpperCase() : 'ABSENT'}
        </span>
      </div>
      {todayStatus && (
        <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '12px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 12px', marginBottom: '8px' }}>
            <span>🕐 In: {fmt(todayStatus.checkIn)}</span>
            <span>{todayStatus.checkOut ? `🕐 Out: ${fmt(todayStatus.checkOut)}` : '🕐 Out: —'}</span>
            <span>⏱️ Work: {fmtH(todayStatus.netWorkingHours || todayStatus.currentWorkingHours || 0)}</span>
            <span>☕ Break: {fmtH(todayStatus.totalBreakTime || 0)}</span>
          </div>
          {todayStatus.breaks && todayStatus.breaks.length > 0 && (
            <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '6px' }}>
              <div style={{ fontSize: '10px', fontWeight: 600, color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase' }}>Break Times</div>
              {todayStatus.breaks.map((b, i) => (
                <div key={i} style={{ fontSize: '11px', color: '#64748b', marginBottom: '2px' }}>
                  ☕ {fmt(b.breakOut)} - {b.breakIn ? fmt(b.breakIn) : 'ongoing'}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      <div style={{ display: 'flex', gap: '6px' }}>
        {!todayStatus ? (
          <button onClick={() => handleAction(attendanceAPI.checkIn, 'checkedIn', 'checkInFailed')} disabled={loading}
            style={{ flex: 1, padding: '8px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #10b981, #059669)', color: '#fff', fontSize: '12px', fontWeight: 600, cursor: 'pointer', opacity: loading ? 0.5 : 1 }}>
            <LogIn style={{ width: 14, height: 14, display: 'inline', marginRight: 4, verticalAlign: 'middle' }} /> Check In
          </button>
        ) : (<>
          {todayStatus.status === 'present' && (<>
            <button onClick={() => handleAction(attendanceAPI.breakOut, 'breakStarted', 'breakFailed')} disabled={loading}
              style={{ flex: 1, padding: '8px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: '#fff', fontSize: '12px', fontWeight: 600, cursor: 'pointer', opacity: loading ? 0.5 : 1 }}>
              <Coffee style={{ width: 14, height: 14, display: 'inline', marginRight: 4, verticalAlign: 'middle' }} /> Break
            </button>
            {!todayStatus.checkOut && (
              <button onClick={() => handleAction(attendanceAPI.checkOut, 'checkedOutSuccess', 'checkOutFailed')} disabled={loading}
                style={{ flex: 1, padding: '8px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #6366f1, #4f46e5)', color: '#fff', fontSize: '12px', fontWeight: 600, cursor: 'pointer', opacity: loading ? 0.5 : 1 }}>
                <LogOut style={{ width: 14, height: 14, display: 'inline', marginRight: 4, verticalAlign: 'middle' }} /> Check Out
              </button>
            )}
          </>)}
          {todayStatus.status === 'on_break' && (
            <button onClick={() => handleAction(attendanceAPI.breakIn, 'breakEnded', 'breakEndFailed')} disabled={loading}
              style={{ flex: 1, padding: '8px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #10b981, #059669)', color: '#fff', fontSize: '12px', fontWeight: 600, cursor: 'pointer', opacity: loading ? 0.5 : 1 }}>
              <LogIn style={{ width: 14, height: 14, display: 'inline', marginRight: 4, verticalAlign: 'middle' }} /> Back to Work
            </button>
          )}
        </>)}
      </div>
    </div>
  );
};

const TeacherForm = ({ teacher, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    qualification: '',
    experience: '',
    specialization: '',
    salary: '',
    joiningDate: '',
    password: '',
    ...teacher
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const submitData = { ...formData, role: 'teacher' };
    // Remove password if empty (for updates)
    if (!submitData.password) {
      delete submitData.password;
    }
    onSubmit(submitData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="form-grid">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('name')} *</label>
          <input
            type="text"
            required
            className="input-field"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('email')} *</label>
          <input
            type="email"
            required
            className="input-field"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('phone')} *</label>
          <input
            type="tel"
            required
            className="input-field"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>
        {!teacher && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t('password')} *</label>
            <input
              type="password"
              required={!teacher}
              className="input-field"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder={teacher ? t('leaveBlankToKeepPassword') : t('enterPassword')}
            />
          </div>
        )}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('qualification')}</label>
          <input
            type="text"
            className="input-field"
            value={formData.qualification}
            onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('experienceYears')}</label>
          <input
            type="number"
            className="input-field"
            value={formData.experience}
            onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('specialization')}</label>
          <input
            type="text"
            className="input-field"
            value={formData.specialization}
            onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('salary')}</label>
          <input
            type="number"
            className="input-field"
            value={formData.salary}
            onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('joiningDate')}</label>
          <input
            type="date"
            className="input-field"
            value={formData.joiningDate}
            onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })}
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('address')}</label>
        <textarea
          className="input-field"
          rows={3}
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
        />
      </div>
      <div className="flex justify-end space-x-3">
        <button type="button" onClick={onCancel} className="btn-secondary">
          {t('cancel')}
        </button>
        <button type="submit" className="btn-primary">
          {teacher ? t('update') : t('create')} {t('teachers').slice(0, -3)}
        </button>
      </div>
    </form>
  );
};

// ─── Attendance Detail Modal ────────────────────────────────
const AttendanceDetailModal = ({ teacher, isOpen, onClose }) => {
  const [report, setReport] = useState(null);
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && teacher) fetchReport();
  }, [isOpen, teacher, month, year]);

  const fetchReport = async () => {
    setLoading(true);
    try {
      const res = await attendanceAPI.getReport({ employeeId: teacher._id, month, year });
      setReport(res.data);
    } catch (e) { toast.error('Failed to load report'); }
    finally { setLoading(false); }
  };

  const fmtH = (h) => { const t = Math.round((h || 0) * 3600); return `${Math.floor(t / 3600)}h ${Math.floor((t % 3600) / 60)}m`; };
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const navMonth = (dir) => {
    let m = month + dir, y = year;
    if (m < 1) { m = 12; y--; } else if (m > 12) { m = 1; y++; }
    setMonth(m); setYear(y);
  };

  if (!isOpen) return null;

  const s = report?.summary;
  const records = report?.records || [];

  const statCard = (icon, label, value, color, subtext) => (
    <div style={{ background: '#fff', borderRadius: '14px', padding: '16px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
      <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color, flexShrink: 0 }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</div>
        <div style={{ fontSize: '20px', fontWeight: 700, color: '#1e293b', marginTop: '2px' }}>{value}</div>
        {subtext && <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '2px' }}>{subtext}</div>}
      </div>
    </div>
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`${teacher?.name} — Attendance Report`} size="xl">
      {/* Month nav */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '20px' }}>
        <button onClick={() => navMonth(-1)} style={{ background: '#f1f5f9', border: 'none', borderRadius: '10px', padding: '8px', cursor: 'pointer' }}><ChevronLeft size={18} /></button>
        <span style={{ fontWeight: 700, fontSize: '16px', color: '#1e293b', minWidth: '140px', textAlign: 'center' }}>{monthNames[month - 1]} {year}</span>
        <button onClick={() => navMonth(1)} style={{ background: '#f1f5f9', border: 'none', borderRadius: '10px', padding: '8px', cursor: 'pointer' }}><ChevronRight size={18} /></button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>Loading report...</div>
      ) : s ? (<>
        {/* Summary Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '20px' }}>
          {statCard(<CheckCircle size={20} />, 'Present', `${s.presentDays} days`, '#10b981', `of ${s.totalWorkingDays} working days`)}
          {statCard(<XCircle size={20} />, 'Absent', `${s.absentDays} days`, '#ef4444')}
          {statCard(<TrendingUp size={20} />, 'Attendance Rate', `${s.attendanceRate}%`, '#6366f1')}
          {statCard(<Timer size={20} />, 'Avg Work/Day', fmtH(s.avgWorkingHours), '#0ea5e9', `Total: ${fmtH(s.totalWorkingHours)}`)}
          {statCard(<Coffee size={20} />, 'Avg Break/Day', fmtH(s.avgBreakTime), '#f59e0b', `Total: ${fmtH(s.totalBreakTime)}`)}
          {statCard(<Clock size={20} />, 'Punctuality', `${s.onTimeCheckIns + s.earlyCheckIns}/${s.presentDays}`, '#8b5cf6', `Late: ${s.lateCheckIns}, Early: ${s.earlyCheckIns}`)}
        </div>

        {/* Punctuality Bar */}
        {s.presentDays > 0 && (
          <div style={{ background: '#f8fafc', borderRadius: '12px', padding: '14px', marginBottom: '20px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '12px', fontWeight: 600, color: '#64748b', marginBottom: '8px' }}>Punctuality Breakdown</div>
            <div style={{ display: 'flex', borderRadius: '8px', overflow: 'hidden', height: '24px' }}>
              {s.earlyCheckIns > 0 && <div style={{ width: `${(s.earlyCheckIns / s.presentDays) * 100}%`, background: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '10px', fontWeight: 700 }}>{s.earlyCheckIns} Early</div>}
              {s.onTimeCheckIns > 0 && <div style={{ width: `${(s.onTimeCheckIns / s.presentDays) * 100}%`, background: '#6366f1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '10px', fontWeight: 700 }}>{s.onTimeCheckIns} On Time</div>}
              {s.lateCheckIns > 0 && <div style={{ width: `${(s.lateCheckIns / s.presentDays) * 100}%`, background: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '10px', fontWeight: 700 }}>{s.lateCheckIns} Late</div>}
            </div>
          </div>
        )}

        {/* Daily Records Table */}
        <div style={{ borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
          <div style={{ padding: '12px 16px', background: '#f8fafc', fontWeight: 600, fontSize: '13px', color: '#475569' }}>Daily Records</div>
          <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f1f5f9' }}>
                  {['Date', 'Check In', 'Check Out', 'Breaks', 'Working', 'Break Time', 'Status'].map(h => (
                    <th key={h} style={{ padding: '8px 12px', textAlign: 'left', fontSize: '11px', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {records.map((r, i) => (
                  <tr key={i} style={{ borderTop: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '8px 12px', fontSize: '13px', color: '#334155', fontWeight: 500 }}>{new Date(r.date).toLocaleDateString('en-US', { day: '2-digit', month: 'short', weekday: 'short' })}</td>
                    <td style={{ padding: '8px 12px', fontSize: '12px', color: '#64748b' }}>{new Date(r.checkIn).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}</td>
                    <td style={{ padding: '8px 12px', fontSize: '12px', color: '#64748b' }}>{r.checkOut ? new Date(r.checkOut).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }) : '—'}</td>
                    <td style={{ padding: '8px 12px', fontSize: '11px', color: '#64748b', maxWidth: '120px' }}>
                      {r.breaks && r.breaks.length > 0 ? (
                        <div>
                          {r.breaks.map((b, bi) => {
                            const breakStart = new Date(b.breakOut).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
                            const breakEnd = b.breakIn ? new Date(b.breakIn).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }) : 'ongoing';
                            const duration = b.breakIn ? Math.round((new Date(b.breakIn) - new Date(b.breakOut)) / (1000 * 60)) : null;
                            return (
                              <div key={bi} style={{ marginBottom: '2px', fontSize: '10px' }}>
                                <div>{breakStart} - {breakEnd}</div>
                                {duration && <div style={{ color: '#94a3b8' }}>({duration}min)</div>}
                              </div>
                            );
                          })}
                        </div>
                      ) : '—'}
                    </td>
                    <td style={{ padding: '8px 12px', fontSize: '12px', color: '#334155', fontWeight: 500 }}>{fmtH(r.netWorkingHours)}</td>
                    <td style={{ padding: '8px 12px', fontSize: '12px', color: '#f59e0b' }}>{fmtH(r.totalBreakTime)}</td>
                    <td style={{ padding: '8px 12px' }}>
                      <span style={{
                        padding: '3px 8px', borderRadius: '20px', fontSize: '10px', fontWeight: 600,
                        background: r.status === 'present' ? '#dcfce7' : r.status === 'checked_out' ? '#e0e7ff' : r.status === 'on_break' ? '#fef3c7' : '#f1f5f9',
                        color: r.status === 'present' ? '#16a34a' : r.status === 'checked_out' ? '#4f46e5' : r.status === 'on_break' ? '#d97706' : '#64748b'
                      }}>{r.status?.replace('_', ' ').toUpperCase()}</span>
                    </td>
                  </tr>
                ))}
                {records.length === 0 && <tr><td colSpan={7} style={{ padding: '24px', textAlign: 'center', color: '#94a3b8', fontSize: '13px' }}>No attendance records for this month</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </>) : (
        <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>No data available</div>
      )}
    </Modal>
  );
};

// ─── Salary Generate Modal ──────────────────────────────────
const SalaryGenerateModal = ({ teacherList, isOpen, onClose, onSuccess }) => {
  const [form, setForm] = useState({ employeeId: '', month: new Date().getMonth() + 1, year: new Date().getFullYear(), bonus: 0, deductions: 0, notes: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.employeeId) return toast.error('Select a teacher');
    setLoading(true);
    try {
      await salaryAPI.generateSalary(form);
      toast.success('Salary generated successfully!');
      onSuccess();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to generate salary');
    } finally { setLoading(false); }
  };

  if (!isOpen) return null;
  const inputStyle = { width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1.5px solid #e2e8f0', fontSize: '14px', outline: 'none', transition: 'border 0.2s' };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Generate Salary" size="lg">
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          <div style={{ gridColumn: 'span 2' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>Teacher *</label>
            <select value={form.employeeId} onChange={e => setForm({ ...form, employeeId: e.target.value })} style={{ ...inputStyle, cursor: 'pointer' }} required>
              <option value="">Select Teacher</option>
              {teacherList.map(s => <option key={s._id} value={s._id}>{s.name} (৳{s.salary || 0}/mo)</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>Month *</label>
            <select value={form.month} onChange={e => setForm({ ...form, month: parseInt(e.target.value) })} style={{ ...inputStyle, cursor: 'pointer' }}>
              {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((m, i) => <option key={i} value={i + 1}>{m}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>Year *</label>
            <input type="number" value={form.year} onChange={e => setForm({ ...form, year: parseInt(e.target.value) })} style={inputStyle} min={2020} max={2030} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>Bonus (৳)</label>
            <input type="number" value={form.bonus} onChange={e => setForm({ ...form, bonus: parseFloat(e.target.value) || 0 })} style={inputStyle} min={0} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>Deductions (৳)</label>
            <input type="number" value={form.deductions} onChange={e => setForm({ ...form, deductions: parseFloat(e.target.value) || 0 })} style={inputStyle} min={0} />
          </div>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>Notes</label>
          <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} style={{ ...inputStyle, resize: 'vertical' }} rows={2} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
          <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
          <button type="submit" className="btn-primary" disabled={loading} style={{ opacity: loading ? 0.6 : 1 }}>
            {loading ? 'Generating...' : 'Generate Salary'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

// ─── Salary Pay Modal ───────────────────────────────────
const SalaryPayModal = ({ salary, isOpen, onClose, onSuccess }) => {
  const [amount, setAmount] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => { if (salary) setAmount(''); }, [salary]);

  const handlePay = async (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return toast.error('Enter valid amount');
    setLoading(true);
    try {
      await salaryAPI.paySalary(salary._id, { amount: parseFloat(amount), notes });
      toast.success('Payment recorded!');
      onSuccess();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Payment failed');
    } finally { setLoading(false); }
  };

  if (!isOpen || !salary) return null;
  const inputStyle = { width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1.5px solid #e2e8f0', fontSize: '14px', outline: 'none' };
  const quickAmounts = [
    salary.dueAmount, // Full amount
    Math.ceil(salary.dueAmount / 2), // Half
    Math.ceil(salary.dueAmount / 3), // Third
    Math.ceil(salary.dueAmount / 4), // Quarter
    1000, 2000, 3000, 5000, 10000 // Common amounts
  ].filter((v, i, arr) => v > 0 && v <= salary.dueAmount && arr.indexOf(v) === i).sort((a, b) => a - b);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Pay Salary" size="lg">
      <div style={{ background: '#f8fafc', borderRadius: '12px', padding: '14px', marginBottom: '16px', border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '13px' }}>
          <div><span style={{ color: '#94a3b8' }}>Teacher:</span> <b style={{ color: '#1e293b' }}>{salary.employee?.name}</b></div>
          <div><span style={{ color: '#94a3b8' }}>Period:</span> <b style={{ color: '#1e293b' }}>{salary.month}/{salary.year}</b></div>
          <div><span style={{ color: '#94a3b8' }}>Total:</span> <b style={{ color: '#1e293b' }}>৳{salary.totalAmount}</b></div>
          <div><span style={{ color: '#94a3b8' }}>Paid:</span> <b style={{ color: '#10b981' }}>৳{salary.paidAmount}</b></div>
          <div style={{ gridColumn: 'span 2' }}><span style={{ color: '#94a3b8' }}>Due:</span> <b style={{ color: '#ef4444', fontSize: '16px' }}>৳{salary.dueAmount}</b></div>
        </div>
      </div>
      
      {/* Payment History */}
      {salary.payments && salary.payments.length > 0 ? (
        <div style={{ background: '#f8fafc', borderRadius: '12px', padding: '14px', marginBottom: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '12px', fontWeight: 600, color: '#64748b', marginBottom: '8px' }}>Payment History ({salary.payments.length} payments)</div>
          <div style={{ maxHeight: '120px', overflowY: 'auto' }}>
            {salary.payments.map((p, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: i < salary.payments.length - 1 ? '1px solid #e2e8f0' : 'none' }}>
                <div>
                  <span style={{ fontWeight: 600, color: '#10b981' }}>৳{p.amount}</span>
                  {p.notes && <div style={{ fontSize: '11px', color: '#94a3b8' }}>{p.notes}</div>}
                </div>
                <div style={{ fontSize: '11px', color: '#64748b', textAlign: 'right' }}>
                  {new Date(p.paidDate).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: '2-digit' })}
                  <div style={{ fontSize: '10px', color: '#94a3b8' }}>{new Date(p.paidDate).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : salary.paidAmount > 0 ? (
        <div style={{ background: '#fef3c7', borderRadius: '12px', padding: '14px', marginBottom: '16px', border: '1px solid #f59e0b' }}>
          <div style={{ fontSize: '12px', fontWeight: 600, color: '#92400e' }}>⚠️ Payment history not available (৳{salary.paidAmount} paid)</div>
        </div>
      ) : null}
      
      <form onSubmit={handlePay} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>Payment Amount (৳) *</label>
          <input type="number" value={amount} onChange={e => setAmount(e.target.value)} style={inputStyle} min={1} max={salary.dueAmount} required />
          <div style={{ display: 'flex', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
            {quickAmounts.map(v => (
              <button key={v} type="button" onClick={() => setAmount(v)} style={{ padding: '4px 10px', borderRadius: '8px', border: '1px solid #e2e8f0', background: amount == v ? '#6366f1' : '#fff', color: amount == v ? '#fff' : '#64748b', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}>
                ৳{v}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>Notes</label>
          <textarea value={notes} onChange={e => setNotes(e.target.value)} style={{ ...inputStyle, resize: 'vertical' }} rows={2} placeholder="Payment notes (optional)" />
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
          <button type="submit" className="btn-primary" disabled={loading} style={{ opacity: loading ? 0.6 : 1 }}>
            {loading ? 'Processing...' : `Pay ৳${amount || 0}`}
          </button>
        </div>
      </form>
    </Modal>
  );
};

const Teachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [attendance, setAttendance] = useState([]);
  const [salaries, setSalaries] = useState([]);
  const [salaryStats, setSalaryStats] = useState(null);
  // New states
  const [attendanceDetailTeacher, setAttendanceDetailTeacher] = useState(null);
  const [showAttendanceDetail, setShowAttendanceDetail] = useState(false);
  const [showSalaryGenerate, setShowSalaryGenerate] = useState(false);
  const [payingSalary, setPayingSalary] = useState(null);
  const [attendanceFilter, setAttendanceFilter] = useState({ employeeId: '', startDate: '', endDate: '' });

  const fmt = (d) => new Date(d).toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const fmtH = (h) => { const t = Math.round((h || 0) * 3600); return `${Math.floor(t / 3600)}h ${Math.floor((t % 3600) / 60)}m ${t % 60}s`; };

  useEffect(() => {
    fetchTeachers();
    if (activeTab === 'attendance') fetchAttendance();
    if (activeTab === 'salary') fetchSalaries();
  }, [activeTab]);

  const fetchTeachers = async () => {
    try {
      const response = await usersAPI.getUsers({ role: 'teacher' });
      setTeachers(response.data.users || []);
    } catch (error) {
      toast.error(t('failedToFetchTeachers'));
    } finally {
      setLoading(false);
    }
  };

  const fetchAttendance = async () => {
    try {
      const params = { limit: 100 };
      if (attendanceFilter.employeeId) params.employeeId = attendanceFilter.employeeId;
      if (attendanceFilter.startDate) params.startDate = attendanceFilter.startDate;
      if (attendanceFilter.endDate) params.endDate = attendanceFilter.endDate;
      
      const res = await attendanceAPI.getAttendance(params);
      setAttendance(res.data.attendance || []);
    } catch (e) { 
      console.error('Failed to fetch attendance:', e);
      toast.error('Failed to load attendance records');
    }
  };

  const fetchSalaries = async () => {
    try {
      const [salRes, statsRes] = await Promise.all([salaryAPI.getSalaries(), salaryAPI.getStats()]);
      setSalaries(salRes.data.salaries || []);
      setSalaryStats(statsRes.data);
    } catch (e) { console.error('Failed to fetch salaries'); }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingTeacher) {
        await usersAPI.updateUser(editingTeacher._id, formData);
        toast.success(t('teacherUpdatedSuccess'));
      } else {
        await usersAPI.createUser(formData);
        toast.success(t('teacherCreatedSuccess'));
      }
      setShowModal(false);
      setEditingTeacher(null);
      fetchTeachers();
    } catch (error) {
      toast.error(error.response?.data?.message || t('operationFailed'));
    }
  };

  const handleEdit = (teacher) => {
    setEditingTeacher(teacher);
    setShowModal(true);
  };

  const handleDelete = async (teacher) => {
    if (window.confirm(t('confirmDeleteTeacher'))) {
      try {
        await usersAPI.deleteUser(teacher._id);
        toast.success(t('teacherDeletedSuccess'));
        fetchTeachers();
      } catch (error) {
        toast.error(t('failedToDeleteTeacher'));
      }
    }
  };

  const teacherColumns = [
    { key: 'employeeId', header: t('employeeId'), accessor: 'employeeId' },
    { key: 'name', header: t('name'), accessor: 'name' },
    { key: 'email', header: t('email'), accessor: 'email' },
    { key: 'phone', header: t('phone'), accessor: 'phone' },
    { key: 'salary', header: t('salary'), accessor: 'salary', render: (teacher) => `৳${teacher.salary || 0}` },
    {
      key: 'status', header: t('status'), accessor: 'isActive', render: (teacher) => (
        <span style={{ padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, background: teacher.isActive ? '#dcfce7' : '#fef2f2', color: teacher.isActive ? '#16a34a' : '#dc2626' }}>
          {teacher.isActive ? t('active') : t('inactive')}
        </span>
      )
    }
  ];

  const attendanceColumns = [
    { key: 'date', header: 'Date', accessor: 'date', render: (r) => new Date(r.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit', weekday: 'short' }) },
    { key: 'employee', header: 'Teacher', accessor: 'employee.name' },
    { key: 'checkIn', header: 'Check In', accessor: 'checkIn', render: (r) => fmt(r.checkIn) },
    { key: 'checkOut', header: 'Check Out', accessor: 'checkOut', render: (r) => r.checkOut ? fmt(r.checkOut) : '—' },
    { key: 'breaks', header: 'Breaks', accessor: 'breaks', render: (r) => {
      if (!r.breaks || r.breaks.length === 0) return '—';
      return (
        <div style={{ fontSize: '11px', lineHeight: '1.3' }}>
          {r.breaks.map((b, i) => (
            <div key={i} style={{ marginBottom: '2px' }}>
              {fmt(b.breakOut)} - {b.breakIn ? fmt(b.breakIn) : 'ongoing'}
            </div>
          ))}
        </div>
      );
    }},
    { key: 'workingHours', header: 'Working', accessor: 'netWorkingHours', render: (r) => fmtH(r.netWorkingHours) },
    { key: 'breakTime', header: 'Break Time', accessor: 'totalBreakTime', render: (r) => fmtH(r.totalBreakTime) },
    {
      key: 'status', header: 'Status', accessor: 'status', render: (r) => (
        <span style={{
          padding: '3px 10px', borderRadius: '20px', fontSize: '10px', fontWeight: 600,
          background: r.status === 'present' ? '#dcfce7' : r.status === 'checked_out' ? '#e0e7ff' : r.status === 'on_break' ? '#fef3c7' : '#f1f5f9',
          color: r.status === 'present' ? '#16a34a' : r.status === 'checked_out' ? '#4f46e5' : r.status === 'on_break' ? '#d97706' : '#64748b'
        }}>{r.status?.replace('_', ' ').toUpperCase()}</span>
      )
    }
  ];

  const salaryColumns = [
    { key: 'employee', header: 'Teacher', accessor: 'employee.name' },
    { key: 'month', header: 'Period', accessor: 'month', render: (s) => `${['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][s.month]} ${s.year}` },
    { key: 'baseSalary', header: 'Base', accessor: 'baseSalary', render: (s) => `৳${s.baseSalary}` },
    { key: 'bonus', header: 'Bonus', accessor: 'bonus', render: (s) => s.bonus ? <span style={{ color: '#10b981' }}>+৳{s.bonus}</span> : '—' },
    { key: 'deductions', header: 'Deductions', accessor: 'deductions', render: (s) => s.deductions ? <span style={{ color: '#ef4444' }}>-৳{s.deductions}</span> : '—' },
    { key: 'workingDays', header: 'Days', accessor: 'workingDays' },
    { key: 'totalAmount', header: 'Total', accessor: 'totalAmount', render: (s) => <b>৳{s.totalAmount}</b> },
    { key: 'paidAmount', header: 'Paid', accessor: 'paidAmount', render: (s) => {
      const payments = s.payments?.length || 0;
      return (
        <div>
          <span style={{ color: '#10b981', fontWeight: 600 }}>৳{s.paidAmount}</span>
          {payments > 0 && <div style={{ fontSize: '10px', color: '#94a3b8' }}>{payments} payment{payments > 1 ? 's' : ''}</div>}
        </div>
      );
    }},
    { key: 'dueAmount', header: 'Due', accessor: 'dueAmount', render: (s) => <span style={{ color: s.dueAmount > 0 ? '#ef4444' : '#94a3b8', fontWeight: 600 }}>৳{s.dueAmount}</span> },
    {
      key: 'status', header: 'Status', accessor: 'status', render: (s) => (
        <span style={{
          padding: '3px 10px', borderRadius: '20px', fontSize: '10px', fontWeight: 600,
          background: s.status === 'paid' ? '#dcfce7' : s.status === 'partial' ? '#fef3c7' : '#fef2f2',
          color: s.status === 'paid' ? '#16a34a' : s.status === 'partial' ? '#d97706' : '#dc2626'
        }}>{s.status?.toUpperCase()}</span>
      )
    }
  ];

  const tabStyle = (id) => ({
    display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', borderRadius: '12px', border: 'none',
    background: activeTab === id ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'transparent',
    color: activeTab === id ? '#fff' : '#64748b', fontWeight: 600, fontSize: '13px', cursor: 'pointer', transition: 'all 0.2s'
  });

  const bigStatCard = (icon, label, value, color) => (
    <div style={{ background: '#fff', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: `${color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center', color }}>{icon}</div>
        <div>
          <p style={{ fontSize: '12px', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</p>
          <p style={{ fontSize: '22px', fontWeight: 800, color: '#1e293b', marginTop: '2px' }}>{value}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{t('teachers')}</h1>
          <p className="mt-1 text-sm text-gray-600">{t('manageTeachingStaff')}</p>
        </div>
        <button onClick={() => { setEditingTeacher(null); setShowModal(true); }} className="btn-primary flex items-center space-x-2 mt-4 sm:mt-0">
          <UserPlus className="h-4 w-4" /><span>{t('addTeacher')}</span>
        </button>
      </div>

      {/* Tab Navigation */}
      <div style={{ display: 'flex', gap: '6px', background: '#f8fafc', padding: '6px', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
        {[{ id: 'overview', name: t('overview'), icon: Users }, { id: 'attendance', name: t('attendance'), icon: Clock }, { id: 'salary', name: t('salary'), icon: DollarSign }].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={tabStyle(tab.id)}>
            <tab.icon size={16} />{tab.name}
          </button>
        ))}
      </div>

      {/* ─── OVERVIEW TAB ─── */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CalendarDays size={18} style={{ color: '#6366f1' }} /> {t('todaysAttendance')}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '14px' }}>
              {teachers.map(s => <AttendanceCard key={s._id} teacher={s} />)}
            </div>
          </div>
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 className="text-lg font-medium text-gray-900">{t('teachers')}</h3>
              <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 600 }}>{teachers.length} teachers</span>
            </div>
            <DataTable data={teachers} columns={teacherColumns} onEdit={(s) => { setEditingTeacher(s); setShowModal(true); }} onDelete={handleDelete}
              customActions={[
                { icon: Eye, label: 'View Profile', onClick: (s) => { setEditingTeacher(s); setShowModal(true); } },
                { icon: Clock, label: 'View Attendance', onClick: (s) => { setAttendanceDetailTeacher(s); setShowAttendanceDetail(true); } }
              ]}
              loading={loading} />
          </div>
        </div>
      )}

      {/* ─── ATTENDANCE TAB ─── */}
      {activeTab === 'attendance' && (
        <div className="space-y-4">
          {/* Filters */}
          <div style={{ background: '#fff', borderRadius: '14px', padding: '16px', border: '1px solid #e2e8f0', display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase' }}>Teacher</label>
              <select value={attendanceFilter.employeeId} onChange={e => setAttendanceFilter({ ...attendanceFilter, employeeId: e.target.value })}
                style={{ padding: '8px 12px', borderRadius: '10px', border: '1.5px solid #e2e8f0', fontSize: '13px', minWidth: '180px' }}>
                <option value="">All Teachers</option>
                {teachers.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase' }}>From</label>
              <input type="date" value={attendanceFilter.startDate} onChange={e => setAttendanceFilter({ ...attendanceFilter, startDate: e.target.value })}
                style={{ padding: '8px 12px', borderRadius: '10px', border: '1.5px solid #e2e8f0', fontSize: '13px' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase' }}>To</label>
              <input type="date" value={attendanceFilter.endDate} onChange={e => setAttendanceFilter({ ...attendanceFilter, endDate: e.target.value })}
                style={{ padding: '8px 12px', borderRadius: '10px', border: '1.5px solid #e2e8f0', fontSize: '13px' }} />
            </div>
            <button onClick={fetchAttendance} style={{ padding: '8px 20px', borderRadius: '10px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff', border: 'none', fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}>
              Filter
            </button>
            <button onClick={() => { setAttendanceFilter({ employeeId: '', startDate: '', endDate: '' }); setTimeout(fetchAttendance, 100); }}
              style={{ padding: '8px 16px', borderRadius: '10px', background: '#f1f5f9', color: '#64748b', border: 'none', fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}>
              Reset
            </button>
          </div>

          {/* Teacher Quick View Cards */}
          <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '4px' }}>
            {teachers.map(s => (
              <button key={s._id} onClick={() => { setAttendanceDetailTeacher(s); setShowAttendanceDetail(true); }}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', borderRadius: '12px', background: '#fff', border: '1px solid #e2e8f0', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s', flexShrink: 0 }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '12px', fontWeight: 700 }}>
                  {s.name?.charAt(0)}
                </div>
                <span style={{ fontSize: '13px', fontWeight: 600, color: '#334155' }}>{s.name}</span>
                <Eye size={14} style={{ color: '#94a3b8' }} />
              </button>
            ))}
          </div>

          <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 className="text-lg font-medium text-gray-900">Attendance Records</h3>
              <button onClick={async () => {
                try {
                  await attendanceAPI.recalculate();
                  toast.success('Attendance data recalculated successfully!');
                  fetchAttendance();
                } catch (error) {
                  toast.error('Failed to recalculate attendance data');
                }
              }} style={{ padding: '6px 12px', borderRadius: '8px', background: '#f59e0b', color: '#fff', border: 'none', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
                Fix Data
              </button>
            </div>
            <DataTable data={attendance} columns={attendanceColumns} loading={loading} />
          </div>
        </div>
      )}

      {/* ─── SALARY TAB ─── */}
      {activeTab === 'salary' && (
        <div className="space-y-6">
          {salaryStats && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
              {bigStatCard(<DollarSign size={22} />, 'Total Salaries', `৳${salaryStats.overall?.totalSalaries || 0}`, '#6366f1')}
              {bigStatCard(<CheckCircle size={22} />, 'Total Paid', `৳${salaryStats.overall?.totalPaid || 0}`, '#10b981')}
              {bigStatCard(<AlertTriangle size={22} />, 'Total Due', `৳${salaryStats.overall?.totalDue || 0}`, '#ef4444')}
              {bigStatCard(<Calendar size={22} />, 'This Month', `৳${salaryStats.monthly?.monthlyTotal || 0}`, '#8b5cf6')}
            </div>
          )}
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 className="text-lg font-medium text-gray-900">Salary Records</h3>
              <button onClick={() => setShowSalaryGenerate(true)}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '10px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff', border: 'none', fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}>
                <Plus size={16} /> Generate Salary
              </button>
            </div>
            {salaries.length === 0 ? (
              <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>
                <DollarSign size={48} style={{ margin: '0 auto 16px', color: '#94a3b8' }} />
                <h4 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>No Salary Records</h4>
                <p style={{ fontSize: '14px', marginBottom: '16px' }}>Generate salary for teachers to start making payments</p>
                <button onClick={() => setShowSalaryGenerate(true)} className="btn-primary">
                  Generate First Salary
                </button>
              </div>
            ) : (
              <DataTable data={salaries} columns={salaryColumns} loading={loading}
                customActions={[{
                  icon: CreditCard, label: 'Pay Salary', onClick: (s) => { if (s.dueAmount > 0) setPayingSalary(s); else toast.error('Already fully paid'); },
                  className: 'p-2 text-green-500 hover:text-green-700 hover:bg-green-50 rounded-lg transition-all duration-200'
                }]} />
            )}
          </div>
        </div>
      )}

      {/* ─── MODALS ─── */}
      <Modal isOpen={showModal} onClose={() => { setShowModal(false); setEditingTeacher(null); }} title={editingTeacher ? 'Edit Teacher' : 'Add New Teacher'} size="lg">
        <TeacherForm teacher={editingTeacher} onSubmit={handleSubmit} onCancel={() => { setShowModal(false); setEditingTeacher(null); }} />
      </Modal>

      <AttendanceDetailModal teacher={attendanceDetailTeacher} isOpen={showAttendanceDetail} onClose={() => { setShowAttendanceDetail(false); setAttendanceDetailTeacher(null); }} />

      <SalaryGenerateModal teacherList={teachers} isOpen={showSalaryGenerate} onClose={() => setShowSalaryGenerate(false)} onSuccess={fetchSalaries} />

      <SalaryPayModal salary={payingSalary} isOpen={!!payingSalary} onClose={() => setPayingSalary(null)} onSuccess={fetchSalaries} />
    </div>
  );
};

export default Teachers;