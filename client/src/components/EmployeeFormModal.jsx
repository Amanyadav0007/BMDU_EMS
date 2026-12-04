import { useEffect, useState } from 'react';
import Modal from './Modal';
import { validateEmployee } from '../utils/validateEmployee';
import { toDateInputValue } from '../utils/formatDate';
import { parseApiError } from '../services/employeeService';

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  department: '',
  designation: '',
  joiningDate: '',
  status: 'Active',
};

const EmployeeFormModal = ({ isOpen, onClose, employee, onSubmit }) => {
  const isEditing = Boolean(employee);
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [apiMessage, setApiMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setErrors({});
    setApiMessage('');
    if (employee) {
      setValues({
        name: employee.name || '',
        email: employee.email || '',
        phone: employee.phone || '',
        department: employee.department || '',
        designation: employee.designation || '',
        joiningDate: toDateInputValue(employee.joiningDate),
        status: employee.status || 'Active',
      });
    } else {
      setValues(EMPTY_FORM);
    }
  }, [isOpen, employee]);

  const handleChange = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (apiMessage) setApiMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateEmployee(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setApiMessage('');
    try {
      await onSubmit({
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        department: values.department.trim(),
        designation: values.designation.trim(),
        joiningDate: values.joiningDate,
        status: values.status,
      });
      onClose();
    } catch (error) {
      const parsed = parseApiError(error);
      setApiMessage(parsed.message);
      if (Object.keys(parsed.errors).length > 0) {
        setErrors(parsed.errors);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (field) =>
    `mt-1 w-full rounded-lg border px-3 py-2 text-sm text-slate-900 focus:ring-2 focus:outline-none ${
      errors[field]
        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
        : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'
    }`;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Employee' : 'Add Employee'}
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {apiMessage && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
            {apiMessage}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={values.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Aarav Sharma"
              className={inputClass('name')}
            />
            {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Email <span className="text-rose-500">*</span>
            </label>
            <input
              type="email"
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="aarav@example.com"
              className={inputClass('email')}
            />
            {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Phone (10 digits) <span className="text-rose-500">*</span>
            </label>
            <input
              type="tel"
              maxLength={10}
              value={values.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="9876543210"
              className={inputClass('phone')}
            />
            {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Department <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={values.department}
              onChange={(e) => handleChange('department', e.target.value)}
              placeholder="Engineering"
              className={inputClass('department')}
            />
            {errors.department && (
              <p className="mt-1 text-xs text-rose-600">{errors.department}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Designation <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={values.designation}
              onChange={(e) => handleChange('designation', e.target.value)}
              placeholder="Backend Developer"
              className={inputClass('designation')}
            />
            {errors.designation && (
              <p className="mt-1 text-xs text-rose-600">{errors.designation}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Joining Date <span className="text-rose-500">*</span>
            </label>
            <input
              type="date"
              value={values.joiningDate}
              onChange={(e) => handleChange('joiningDate', e.target.value)}
              className={inputClass('joiningDate')}
            />
            {errors.joiningDate && (
              <p className="mt-1 text-xs text-rose-600">{errors.joiningDate}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">Status</label>
          <select
            value={values.status}
            onChange={(e) => handleChange('status', e.target.value)}
            className={inputClass('status')}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          {errors.status && <p className="mt-1 text-xs text-rose-600">{errors.status}</p>}
        </div>

        <div className="flex justify-end gap-2 border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting
              ? 'Saving...'
              : isEditing
                ? 'Save Changes'
                : 'Create Employee'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default EmployeeFormModal;

