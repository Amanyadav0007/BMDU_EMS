import { Users, UserCheck, UserX } from 'lucide-react';

const SummaryCards = ({ total, active, inactive }) => {
  const cards = [
    {
      label: 'Total Employees',
      value: total,
      icon: Users,
      iconBg: 'bg-indigo-50 text-indigo-600',
      border: 'border-indigo-100',
    },
    {
      label: 'Active Employees',
      value: active,
      icon: UserCheck,
      iconBg: 'bg-emerald-50 text-emerald-600',
      border: 'border-emerald-100',
    },
    {
      label: 'Inactive Employees',
      value: inactive,
      icon: UserX,
      iconBg: 'bg-rose-50 text-rose-600',
      border: 'border-rose-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map(({ label, value, icon: Icon, iconBg, border }) => (
        <div
          key={label}
          className={`flex items-center justify-between rounded-xl border ${border} bg-white p-5 shadow-xs`}
        >
          <div>
            <p className="text-sm font-medium text-slate-500">{label}</p>
            <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
              {value}
            </p>
          </div>
          <div className={`rounded-xl p-3 ${iconBg}`}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;

