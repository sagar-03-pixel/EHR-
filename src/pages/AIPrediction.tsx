import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { ConfidenceGauge } from '@/components/shared/ConfidenceGauge';
import { RiskBadge } from '@/components/shared/RiskBadge';
import { GaugeSkeleton } from '@/components/shared/Skeleton';
import { MOCK_PATIENTS, AI_CONTRIBUTING_FACTORS, AI_RECOMMENDATIONS } from '@/lib/mock-data';
import { staggerContainer, slideUp } from '@/lib/motion-variants';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

export const AIPredictionPage: React.FC = () => {
  const [selectedPatientId, setSelectedPatientId] = useState(MOCK_PATIENTS[0].id);
  const [loading, setLoading] = useState(false);
  const [confidence, setConfidence] = useState(87);
  const [showResults, setShowResults] = useState(true);

  const patient = MOCK_PATIENTS.find((p) => p.id === selectedPatientId) || MOCK_PATIENTS[0];

  const runPrediction = async () => {
    setLoading(true);
    setShowResults(false);
    await new Promise((r) => setTimeout(r, 2000));
    setConfidence(Math.floor(Math.random() * 30) + 70);
    setLoading(false);
    setShowResults(true);
  };

  const factorChart = {
    labels: AI_CONTRIBUTING_FACTORS.map((f) => f.factor),
    datasets: [{
      label: 'Importance %',
      data: AI_CONTRIBUTING_FACTORS.map((f) => f.importance),
      backgroundColor: AI_CONTRIBUTING_FACTORS.map((f) =>
        f.importance > 80 ? '#ef4444' : f.importance > 60 ? '#f59e0b' : '#3b82f6'
      ),
      borderRadius: 6,
      barThickness: 16
    }]
  };

  return (
    <div>
      <PageHeader
        title="AI Prediction"
        description="AI-assisted risk assessment and clinical decision support"
        breadcrumbs={[{ label: 'Home' }, { label: 'AI Prediction' }]}
        action={{ label: 'Run New Prediction', icon: <RefreshCw className="w-4 h-4" />, onClick: runPrediction, variant: 'primary' }}
      />

      {/* Patient Selector */}
      <div className="mb-6">
        <label className="text-xs font-medium text-text-secondary mb-1.5 block">Select Patient</label>
        <select
          value={selectedPatientId}
          onChange={(e) => setSelectedPatientId(e.target.value)}
          className="w-full max-w-md px-4 py-2.5 rounded-xl border border-border dark:border-border-dark bg-surface dark:bg-surface-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          {MOCK_PATIENTS.map((p) => (
            <option key={p.id} value={p.id}>{p.name} ({p.id}) — {p.condition}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gauge + Risk */}
        <div className="bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl p-8 shadow-soft flex flex-col items-center">
          {loading ? (
            <GaugeSkeleton />
          ) : showResults ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center">
              <ConfidenceGauge value={confidence} label={`${confidence}% Confidence — Diabetes Risk`} size={260} />
              <div className="mt-4 flex items-center gap-3">
                <RiskBadge level={patient.riskLevel} />
                <span className="text-sm text-text-secondary">{patient.name}</span>
              </div>
            </motion.div>
          ) : null}
        </div>

        {/* Contributing Factors */}
        <div className="bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl p-6 shadow-soft">
          <h3 className="text-lg font-bold mb-4">Contributing Factors</h3>
          {loading ? (
            <div className="h-64 flex items-center justify-center">
              <RefreshCw className="w-8 h-8 text-primary-500 animate-spin" />
            </div>
          ) : (
            <div className="h-64">
              <Bar
                data={factorChart}
                options={{
                  indexAxis: 'y' as const,
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { display: false } },
                  scales: {
                    x: { max: 100, grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { color: '#64748b' } },
                    y: { grid: { display: false }, ticks: { color: '#64748b', font: { size: 11 } } }
                  },
                  animation: { duration: 1200, easing: 'easeOutQuart' }
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Recommendations */}
      {!loading && showResults && (
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="mt-6 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl p-6 shadow-soft"
        >
          <h3 className="text-lg font-bold mb-4">AI Recommendations</h3>
          <div className="space-y-2">
            {AI_RECOMMENDATIONS.map((rec, i) => (
              <motion.div
                key={i}
                variants={slideUp}
                className="flex items-start gap-3 p-3 rounded-xl bg-background dark:bg-background-dark border border-border dark:border-border-dark"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm">{rec}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Disclaimer */}
      <div className="mt-6 flex items-start gap-2 p-4 rounded-xl bg-amber-500/5 border border-amber-500/20">
        <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-text-secondary">
          This AI-assisted analysis is for clinical decision support only and does not constitute a medical diagnosis.
          Always verify results with clinical judgment and established protocols.
        </p>
      </div>
    </div>
  );
};
