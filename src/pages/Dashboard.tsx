import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import { Users, Calendar, AlertTriangle, Clock, ArrowRight } from 'lucide-react';
import { KpiCard } from '@/components/shared/KpiCard';
import { DataTable, Column } from '@/components/shared/DataTable';
import { CardSkeleton, ChartSkeleton } from '@/components/shared/Skeleton';
import { staggerContainer } from '@/lib/motion-variants';
import { MOCK_PATIENTS, MOCK_APPOINTMENTS, CHART_VISITS_TREND, CHART_DEPARTMENT_DIST, Patient } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Filler, Tooltip, Legend);

const STATUS_COLORS: Record<string, string> = {
  Confirmed: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  'In Progress': 'bg-primary-500/10 text-primary-600 dark:text-primary-400',
  Waiting: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Scheduled: 'bg-slate-500/10 text-slate-600 dark:text-slate-400'
};

export const DashboardPage: React.FC = () => {
  const [loading, setLoading] = useState(true);

const [dashboard, setDashboard] = useState({
  patients: 0,
  doctors: 0,
  records: 0,
  predictions: 0,
});


useEffect(() => {
  fetch("http://127.0.0.1:5000/api/dashboard", {
    credentials: "include",
  })
    .then((res) => res.json())
    .then((data) => {
      setDashboard(data);
      setLoading(false);
    })
    .catch((err) => {
      console.error(err);
      setLoading(false);
    });
}, []);

  const columns: Column<Patient>[] = [
    {
      key: 'name',
      header: 'Patient',
      sortable: true,
      render: (p) => (
        <div className="flex items-center gap-3">
          <img src={p.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
          <div>
            <p className="font-semibold">{p.name}</p>
            <p className="text-xs text-text-secondary">{p.id}</p>
          </div>
        </div>
      )
    },
    { key: 'department', header: 'Department', sortable: true },
    { key: 'lastVisit', header: 'Last Visit', sortable: true },
    {
      key: 'status',
      header: 'Status',
      render: (p) => (
        <span className={cn(
          'inline-flex px-2 py-0.5 rounded-lg text-xs font-semibold',
          p.status === 'Critical' ? 'bg-red-500/10 text-red-600' : p.status === 'Stable' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-primary-500/10 text-primary-600'
        )}>
          {p.status}
        </span>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : (
        <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <KpiCard label="Total Patients" value={dashboard.patients} icon={Users} trend={{ value: 8.2, isUpward: true, timeframe: 'last month' }} iconColor="bg-primary-500/10 text-primary-500" />
          <KpiCard label="Appointments Today" value={dashboard.doctors} icon={Calendar} trend={{ value: 3.1, isUpward: true, timeframe: 'yesterday' }} iconColor="bg-emerald-500/10 text-emerald-500" />
          <KpiCard label="Critical Alerts" value={dashboard.records} icon={AlertTriangle} trend={{ value: 12, isUpward: false, timeframe: 'last week' }} iconColor="bg-red-500/10 text-red-500" />
          <KpiCard label="Avg. Wait Time" value={dashboard.predictions} suffix=" min" icon={Clock} trend={{ value: 15, isUpward: true, timeframe: 'last month' }} iconColor="bg-amber-500/10 text-amber-500" />
        </motion.div>
      )}

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {loading ? (
          <>
            <ChartSkeleton height="h-72" />
            <div className="lg:col-span-1"><ChartSkeleton height="h-72" /></div>
          </>
        ) : (
          <>
            <div className="lg:col-span-2 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl p-6 shadow-soft">
              <h3 className="text-lg font-bold text-text-primary dark:text-text-primary-dark mb-4">Patient Visits Trend</h3>
              <div className="h-56">
                <Line
                  data={CHART_VISITS_TREND}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                      y: { grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { color: '#64748b' } },
                      x: { grid: { display: false }, ticks: { color: '#64748b' } }
                    }
                  }}
                />
              </div>
            </div>
            <div className="bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl p-6 shadow-soft">
              <h3 className="text-lg font-bold text-text-primary dark:text-text-primary-dark mb-4">Department Distribution</h3>
              <div className="h-56 flex items-center justify-center">
                <Doughnut
                  data={CHART_DEPARTMENT_DIST}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, padding: 12, color: '#64748b' } } },
                    cutout: '65%'
                  }}
                />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Recent Patients + Appointments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold text-text-primary dark:text-text-primary-dark">Recent Patients</h3>
            <Link to="/patients" className="text-xs font-semibold text-primary-600 dark:text-primary-400 flex items-center gap-1 hover:underline">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <DataTable data={MOCK_PATIENTS} columns={columns} isLoading={loading} pageSize={5} />
        </div>

        <div className="bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl p-6 shadow-soft">
          <h3 className="text-lg font-bold text-text-primary dark:text-text-primary-dark mb-4">Upcoming Appointments</h3>
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 animate-pulse">
                  <div className="w-10 h-10 rounded-full bg-border/60" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-32 bg-border/60 rounded" />
                    <div className="h-2 w-20 bg-border/60 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {MOCK_APPOINTMENTS.map((apt) => (
                <div key={apt.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-background dark:hover:bg-background-dark transition-colors">
                  <img src={apt.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-text-primary dark:text-text-primary-dark truncate">{apt.patientName}</p>
                    <p className="text-xs text-text-secondary">{apt.time} · {apt.department}</p>
                  </div>
                  <span className={cn('px-2 py-0.5 rounded-lg text-[10px] font-semibold', STATUS_COLORS[apt.status])}>
                    {apt.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
