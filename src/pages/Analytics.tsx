import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { Download, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { CardSkeleton, ChartSkeleton } from '@/components/shared/Skeleton';
import { CHART_ANALYTICS, ANALYTICS_KPIS } from '@/lib/mock-data';
import { scaleIn, staggerContainer } from '@/lib/motion-variants';
import { cn } from '@/lib/utils';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend);

export const AnalyticsPage: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('this-month');
  const [department, setDepartment] = useState('all');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: '#64748b', boxWidth: 12 } } },
    scales: {
      y: { grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { color: '#64748b' } },
      x: { grid: { display: false }, ticks: { color: '#64748b' } }
    }
  };

  const charts = [
    { title: 'Visits Over Time', component: <Line data={CHART_ANALYTICS.visitsOverTime} options={chartOptions} /> },
    { title: 'Revenue by Department', component: <Bar data={CHART_ANALYTICS.revenueByDept} options={{ ...chartOptions, plugins: { legend: { display: false } } }} /> },
    { title: 'Patient Demographics', component: <Doughnut data={CHART_ANALYTICS.demographics} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' as const, labels: { color: '#64748b', boxWidth: 12 } } }, cutout: '60%' }} /> },
    { title: 'Appointment Types', component: <Bar data={CHART_ANALYTICS.appointmentTypes} options={{ ...chartOptions, scales: { ...chartOptions.scales, x: { ...chartOptions.scales.x, stacked: true }, y: { ...chartOptions.scales.y, stacked: true } } }} /> }
  ];

  return (
    <div>
      <PageHeader
        title="Analytics Dashboard"
        description="Comprehensive insights into clinical operations and performance"
        breadcrumbs={[{ label: 'Home' }, { label: 'Analytics' }]}
      />

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <select
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          className="px-4 py-2 rounded-xl border border-border dark:border-border-dark bg-surface dark:bg-surface-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="this-month">This Month</option>
          <option value="last-month">Last Month</option>
          <option value="this-quarter">This Quarter</option>
          <option value="this-year">This Year</option>
        </select>
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="px-4 py-2 rounded-xl border border-border dark:border-border-dark bg-surface dark:bg-surface-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">All Departments</option>
          {['Cardiology', 'Endocrinology', 'Neurology', 'Pulmonology', 'Obstetrics'].map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>

      {/* KPI Strip */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : (
        <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {ANALYTICS_KPIS.map((kpi) => (
            <motion.div
              key={kpi.label}
              variants={scaleIn}
              className="bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl p-5 shadow-soft"
            >
              <p className="text-xs font-medium text-text-secondary">{kpi.label}</p>
              <p className="text-2xl font-extrabold mt-1">
                {kpi.prefix || ''}{kpi.value.toLocaleString()}{kpi.suffix || ''}
              </p>
              <div className={cn(
                'inline-flex items-center gap-0.5 mt-2 text-xs font-semibold',
                kpi.isUp ? 'text-emerald-600' : 'text-rose-600'
              )}>
                {kpi.isUp ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                {Math.abs(kpi.change)}% vs last month
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Chart Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <ChartSkeleton key={i} height="h-72" />)
          : charts.map((chart) => (
            <motion.div
              key={chart.title}
              variants={scaleIn}
              initial="initial"
              animate="animate"
              className="bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl p-6 shadow-soft"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">{chart.title}</h3>
                <button aria-label={`Export ${chart.title}`} className="p-2 rounded-lg hover:bg-background dark:hover:bg-background-dark transition-colors">
                  <Download className="w-4 h-4 text-text-secondary" />
                </button>
              </div>
              <div className="h-56">{chart.component}</div>
            </motion.div>
          ))
        }
      </div>
    </div>
  );
};
