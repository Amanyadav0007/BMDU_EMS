import { Eye, Pencil, Trash2, Users } from 'lucide-react';
import { formatDate } from '../utils/formatDate';

const EmployeeTable = ({
  employees,
  loading,
  onView,
  onEdit,
  onDelete,
}) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white py-16 shadow-xs">
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
          Loading employees...
        </div>
      </div>
    );
  }

  if (employees.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-16 text-center shadow-xs">
        <div className="rounded-full bg-slate-100 p-3 text-slate-400">
          <Users className="h-6 w-6" />
        </div>
        <h3 className="mt-3 text-sm font-semibold text-slate-900">No employees found</h3>
        <p className="mt-1 text-sm text-slate-500">
          Try adjusting your search or status filter, or add a new employee.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold tracking-wider text-slate-500 uppercase">
            <tr>
              <th className="px-5 py-3.5">Employee</th>
              <th className="px-5 py-3.5">Phone</th>
              <th className="px-5 py-3.5">Department</th>
              <th className="px-5 py-3.5">Designation</th>
              <th className="px-5 py-3.5">Joining Date</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {employees.map((employee) => (
              <tr key={employee._id} className="transition hover:bg-slate-50/80">
                <td className="px-5 py-3.5">
                  <div className="font-medium text-slate-900">{employee.name}</div>
                  <div className="text-xs text-slate-500">{employee.email}</div>
                </td>
                <td className="px-5 py-3.5 whitespace-nowrap text-slate-600">
                  {employee.phone}
                </td>
                <td className="px-5 py-3.5 whitespace-nowrap text-slate-600">
                  {employee.department}
                </td>
                <td className="px-5 py-3.5 whitespace-nowrap text-slate-600">
                  {employee.designation}
                </td>
                <td className="px-5 py-3.5 whitespace-nowrap text-slate-600">
                  {formatDate(employee.joiningDate)}
                </td>
                <td className="px-5 py-3.5 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      employee.status === 'Active'
                        ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20'
                        : 'bg-rose-50 text-rose-700 ring-1 ring-rose-600/20'
                    }`}
                  >
                    {employee.status}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onView(employee)}
                      className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-indigo-600"
                      title="View details"
                      aria-label={`View ${employee.name}`}
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onEdit(employee)}
                      className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-amber-600"
                      title="Edit employee"
                      aria-label={`Edit ${employee.name}`}
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(employee)}
                      className="rounded-lg p-1.5 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
                      title="Delete employee"
                      aria-label={`Delete ${employee.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeTable;

