import { useCallback, useEffect, useRef, useState } from 'react';
import { Building2, AlertCircle } from 'lucide-react';
import SummaryCards from './components/SummaryCards';
import FilterBar from './components/FilterBar';
import EmployeeTable from './components/EmployeeTable';
import EmployeeFormModal from './components/EmployeeFormModal';
import EmployeeDetailsModal from './components/EmployeeDetailsModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import ToastContainer from './components/ToastContainer';
import {
  createEmployee,
  deleteEmployee,
  getEmployeeById,
  getEmployees,
  parseApiError,
  updateEmployee,
} from './services/employeeService';

const computeCounts = (list) => ({
  total: list.length,
  active: list.filter((emp) => emp.status === 'Active').length,
  inactive: list.filter((emp) => emp.status === 'Inactive').length,
});

function App() {
  const [employees, setEmployees] = useState([]);
  const [summary, setSummary] = useState({ total: 0, active: 0, inactive: 0 });
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');
  const [toasts, setToasts] = useState([]);
  const toastTimersRef = useRef({});

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [status, setStatus] = useState('All');

  const [formOpen, setFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [viewingEmployee, setViewingEmployee] = useState(null);
  const [deletingEmployee, setDeletingEmployee] = useState(null);

  // Debounce search input so typing doesn't spam the API
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 250);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const timers = toastTimersRef.current;
    return () => {
      Object.values(timers).forEach(clearTimeout);
    };
  }, []);

  const dismissToast = useCallback((id) => {
    if (toastTimersRef.current[id]) {
      clearTimeout(toastTimersRef.current[id]);
      delete toastTimersRef.current[id];
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (message, type = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      toastTimersRef.current[id] = setTimeout(() => {
        dismissToast(id);
      }, 3500);
    },
    [dismissToast]
  );

  const loadSummary = useCallback(async () => {
    const res = await getEmployees();
    setSummary(computeCounts(res.data || []));
  }, []);

  const loadEmployees = useCallback(async () => {
    setLoading(true);
    setFetchError('');
    try {
      const res = await getEmployees({ search: debouncedSearch, status });
      const list = res.data || [];
      setEmployees(list);

      if (!debouncedSearch.trim() && status === 'All') {
        setSummary(computeCounts(list));
      }
    } catch (error) {
      const message = parseApiError(error).message;
      setFetchError(message);
      addToast(message, 'error');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, status, addToast]);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  useEffect(() => {
    if (debouncedSearch.trim() || status !== 'All') {
      loadSummary().catch(() => {});
    }
  }, [debouncedSearch, status, loadSummary]);

  const refreshAll = async () => {
    await loadEmployees();
    if (debouncedSearch.trim() || status !== 'All') {
      await loadSummary();
    }
  };

  const handleOpenAdd = () => {
    setEditingEmployee(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (employee) => {
    setEditingEmployee(employee);
    setFormOpen(true);
  };

  const handleViewDetails = async (employee) => {
    setViewingEmployee(employee);
    try {
      const res = await getEmployeeById(employee._id);
      if (res.data) {
        setViewingEmployee(res.data);
      }
    } catch {
      addToast('Could not refresh latest employee details.', 'error');
    }
  };

  const handleFormSubmit = async (payload) => {
    try {
      if (editingEmployee) {
        await updateEmployee(editingEmployee._id, payload);
        addToast('Employee updated successfully.', 'success');
      } else {
        await createEmployee(payload);
        addToast('Employee created successfully.', 'success');
      }
      await refreshAll();
    } catch (error) {
      addToast(parseApiError(error).message, 'error');
      throw error;
    }
  };

  const handleDeleteConfirm = async (id) => {
    try {
      await deleteEmployee(id);
      addToast('Employee deleted successfully.', 'success');
      await refreshAll();
    } catch (error) {
      addToast(parseApiError(error).message, 'error');
      throw error;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                Employee Management System
              </h1>
              <p className="text-xs text-slate-500">
                Manage team records, roles, and active status
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {fetchError && (
          <div className="flex items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{fetchError}</span>
            </div>
            <button
              type="button"
              onClick={loadEmployees}
              className="font-semibold underline hover:no-underline"
            >
              Retry
            </button>
          </div>
        )}

        <SummaryCards
          total={summary.total}
          active={summary.active}
          inactive={summary.inactive}
        />

        <FilterBar
          search={search}
          onSearchChange={setSearch}
          status={status}
          onStatusChange={setStatus}
          onAddClick={handleOpenAdd}
        />

        <EmployeeTable
          employees={employees}
          loading={loading}
          onView={handleViewDetails}
          onEdit={handleOpenEdit}
          onDelete={setDeletingEmployee}
        />
      </main>

      <EmployeeFormModal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        employee={editingEmployee}
        onSubmit={handleFormSubmit}
      />

      <EmployeeDetailsModal
        isOpen={Boolean(viewingEmployee)}
        onClose={() => setViewingEmployee(null)}
        employee={viewingEmployee}
        onEdit={handleOpenEdit}
      />

      <DeleteConfirmModal
        isOpen={Boolean(deletingEmployee)}
        onClose={() => setDeletingEmployee(null)}
        employee={deletingEmployee}
        onConfirm={handleDeleteConfirm}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default App;

