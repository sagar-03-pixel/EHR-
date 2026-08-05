import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import {
  Pencil,
  Pill,
  Calendar,
  Phone,
  Mail,
  MapPin,
  BrainCircuit,
  Stethoscope,
  Activity,
  Syringe
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { TimelineItem } from '@/components/shared/TimelineItem';
import { RiskBadge } from '@/components/shared/RiskBadge';
import { MOCK_PATIENTS, MEDICAL_HISTORY } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip);

const TABS = ['Overview', 'Medical History', 'Prescriptions', 'Lab Results', 'Documents'] as const;
type Tab = typeof TABS[number];

const TIMELINE_ICONS = {
  diagnosis: Stethoscope,
  visit: Activity,
  procedure: Syringe
};

const TIMELINE_COLORS = {
  diagnosis: 'bg-red-500 text-white',
  visit: 'bg-primary-500 text-white',
  procedure: 'bg-emerald-500 text-white'
};

export const PatientProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('Overview');

  const patient = MOCK_PATIENTS.find((p) => p.id === id);

  if (!patient) {
    return (
      <div className="text-center py-20">
        <p className="text-text-secondary">Patient not found.</p>
        <Link to="/patients" className="text-primary-600 text-sm font-semibold mt-2 inline-block hover:underline">Back to Patients</Link>
      </div>
    );
  }

  const vitalsChart = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Glucose (mg/dL)',
      data: [180, 195, 210, 205, 198, 215, patient.vitals.glucose],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59,130,246,0.1)',
      fill: true,
      tension: 0.4,
      pointRadius: 0
    }]
  };

  return (
    <div>
      <PageHeader
        title={patient.name}
        breadcrumbs={[{ label: 'Home' }, { label: 'Patients', href: '/patients' }, { label: patient.name }]}
      />

      {/* Header Card */}
      <div className="bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl p-6 shadow-soft mb-6">
        <div className="flex flex-col md:flex-row gap-6">
          <img src={patient.avatar} alt="" className="w-24 h-24 rounded-2xl object-cover ring-4 ring-primary-500/10" />
          <div className="flex-1">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-extrabold text-text-primary dark:text-text-primary-dark">{patient.name}</h2>
                <p className="text-sm text-text-secondary mt-1">
                  {patient.age} years · {patient.gender} · Blood Type {patient.bloodType} · {patient.id}
                </p>
                <div className="flex flex-wrap gap-4 mt-3 text-xs text-text-secondary">
                  <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {patient.phone}</span>
                  <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {patient.email}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {patient.address}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-border dark:border-border-dark hover:bg-background transition-colors">
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
                <button className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-border dark:border-border-dark hover:bg-background transition-colors">
                  <Pill className="w-3.5 h-3.5" /> New Prescription
                </button>
                <button className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-primary-500 text-white hover:bg-primary-600 transition-colors">
                  <Calendar className="w-3.5 h-3.5" /> Schedule
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto mb-6 bg-background dark:bg-background-dark p-1 rounded-xl">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all',
              activeTab === tab
                ? 'bg-surface dark:bg-surface-dark text-primary-600 dark:text-primary-400 shadow-sm'
                : 'text-text-secondary hover:text-text-primary'
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'Overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Vitals */}
          <div className="lg:col-span-2 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl p-6 shadow-soft">
            <h3 className="text-lg font-bold mb-4">Vitals — Glucose Trend</h3>
            <div className="h-48">
              <Line data={vitalsChart} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { grid: { color: 'rgba(148,163,184,0.1)' } }, x: { grid: { display: false } } } }} />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
              {[
                { label: 'BP', value: patient.vitals.bp },
                { label: 'Pulse', value: `${patient.vitals.pulse} bpm` },
                { label: 'Glucose', value: `${patient.vitals.glucose} mg/dL` },
                { label: 'Temp', value: `${patient.vitals.temp}°F` }
              ].map((v) => (
                <div key={v.label} className="bg-background dark:bg-background-dark rounded-xl p-3 text-center">
                  <p className="text-xs text-text-secondary">{v.label}</p>
                  <p className="text-sm font-bold mt-0.5">{v.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* AI Risk Summary */}
          <div
            onClick={() => navigate('/ai-prediction')}
            className="bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl p-6 shadow-soft cursor-pointer hover:shadow-soft-hover transition-all group"
          >
            <div className="flex items-center gap-2 mb-4">
              <BrainCircuit className="w-5 h-5 text-primary-500" />
              <h3 className="text-lg font-bold">AI Risk Summary</h3>
            </div>
            <RiskBadge level={patient.riskLevel} className="mb-3" />
            <p className="text-sm text-text-secondary">{patient.condition}</p>
            <p className="text-xs text-primary-600 dark:text-primary-400 font-semibold mt-4 group-hover:underline">
              View full AI prediction →
            </p>
          </div>
        </div>
      )}

      {activeTab === 'Medical History' && (
        <div className="bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl p-6 shadow-soft">
          {MEDICAL_HISTORY.map((item, i) => (
            <TimelineItem
              key={item.id}
              title={item.title}
              subtitle={item.subtitle}
              date={item.date}
              icon={TIMELINE_ICONS[item.type as keyof typeof TIMELINE_ICONS]}
              iconBg={TIMELINE_COLORS[item.type as keyof typeof TIMELINE_COLORS]}
              isLast={i === MEDICAL_HISTORY.length - 1}
            >
              {item.detail}
            </TimelineItem>
          ))}
        </div>
      )}

      {activeTab === 'Prescriptions' && (
        <div className="bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl p-6 shadow-soft">
          <div className="space-y-3">
            {['Metformin 1000mg — BID', 'Insulin Glargine 10 units — Bedtime', 'Lisinopril 10mg — Daily'].map((rx, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }} className="flex items-center gap-3 p-4 rounded-xl bg-background dark:bg-background-dark border border-border dark:border-border-dark">
                <Pill className="w-5 h-5 text-primary-500" />
                <span className="text-sm font-medium">{rx}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'Lab Results' && (
        <div className="bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl p-6 shadow-soft">
          <div className="space-y-3">
            {[
              { test: 'HbA1c', value: '8.9%', range: '4.0–5.6%', status: 'High' },
              { test: 'Fasting Glucose', value: '210 mg/dL', range: '70–100 mg/dL', status: 'Critical' },
              { test: 'Serum Creatinine', value: '1.4 mg/dL', range: '0.6–1.2 mg/dL', status: 'Elevated' }
            ].map((lab, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-background dark:bg-background-dark border border-border dark:border-border-dark">
                <div>
                  <p className="text-sm font-semibold">{lab.test}</p>
                  <p className="text-xs text-text-secondary">Normal: {lab.range}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">{lab.value}</p>
                  <span className={cn('text-xs font-semibold', lab.status === 'Critical' ? 'text-red-500' : 'text-amber-500')}>{lab.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'Documents' && (
        <div className="bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl p-12 shadow-soft text-center">
          <p className="text-text-secondary text-sm">No documents uploaded yet.</p>
          <button className="mt-3 text-sm font-semibold text-primary-600 hover:underline">Upload Document</button>
        </div>
      )}
    </div>
  );
};
