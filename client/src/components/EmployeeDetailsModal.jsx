import { Mail, Phone, Building2, Briefcase, Calendar, Clock } from 'lucide-react';
import Modal from './Modal';
import { formatDate, formatDateTime } from '../utils/formatDate';

const EmployeeDetailsModal = ({ isOpen, onClose, employee, onEdit }) => {
  if (!employee) return null;

  const initials = employee.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  const fields = [
    { icon: Mail, label: 'Email', value: employee.email },
    { icon: Phone, label: 'Phone', value: employee.phone },
    { icon: Building2, label: 'Department', value: employee.department },
    { icon: Briefcase, label: 'Designation', value: employee.designation },
    { icon: Calendar, label: 'Joining Date', value: formatDate(employee.joiningDate) },
    { icon: Clock, label: 'Last Updated', value: formatDateTime(employee.updatedAt) },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Employee Details" maxWidth="max-w-lg">
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-4 rounded-xl bg-slate-50 p-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-base font-bold text-white">
              {initials || 'EM'}
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">{employee.name}</h3>
              <p className="text-sm text-slate-500">{employee.designation}</p>
            </div>
          </div>
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
              employee.status === 'Active'
                ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20'
                : 'bg-rose-50 text-rose-700 ring-1 ring-rose-600/20'
            }`}
          >
            {employee.status}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {fields.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex items-start gap-2.5 rounded-lg border border-slate-200 p-3"
            >
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">{label}</p>
                <p className="truncate text-sm font-medium text-slate-900">{value}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-400">
          Created on {formatDateTime(employee.createdAt)}
        </p>

        <div className="flex justify-end gap-2 border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onEdit(employee);
            }}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Edit Employee
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default EmployeeDetailsModal;

