import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Printer, Upload, Search } from 'lucide-react';
import { toast } from 'sonner';
import { PageHeader } from '@/components/shared/PageHeader';
import { Modal } from '@/components/shared/Modal';
import { MOCK_RECORDS, MedicalRecordItem } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const RECORD_TYPES = ['All', 'Lab', 'Prescription', 'Imaging', 'Visit Note'] as const;

const TYPE_COLORS: Record<string, string> = {
  Lab: 'bg-emerald-500/10 text-emerald-600',
  Prescription: 'bg-primary-500/10 text-primary-600',
  Imaging: 'bg-purple-500/10 text-purple-600',
  'Visit Note': 'bg-amber-500/10 text-amber-600'
};

export const RecordsPage: React.FC = () => {
  const [records] = useState(MOCK_RECORDS);
  const [selected, setSelected] = useState<MedicalRecordItem | null>(MOCK_RECORDS[0]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [uploadOpen, setUploadOpen] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const filtered = useMemo(() => {
    return records.filter((r) => {
      const matchSearch = !search || r.title.toLowerCase().includes(search.toLowerCase()) || r.patientName.toLowerCase().includes(search.toLowerCase());
      const matchType = typeFilter === 'All' || r.type === typeFilter;
      return matchSearch && matchType;
    });
  }, [records, search, typeFilter]);

  const handleUpload = () => {
    toast.success('Record uploaded successfully');
    setUploadOpen(false);
  };

  return (
    <div>
      <PageHeader
        title="Medical Records"
        description="Browse, preview, and manage patient medical records"
        breadcrumbs={[{ label: 'Home' }, { label: 'Records' }]}
        action={{ label: 'Upload Record', icon: <Upload className="w-4 h-4" />, onClick: () => setUploadOpen(true) }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 h-[calc(100vh-220px)] min-h-[500px]">
        {/* Left Panel — Record List */}
        <div className="lg:col-span-2 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl shadow-soft flex flex-col overflow-hidden">
          <div className="p-4 border-b border-border dark:border-border-dark space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search records..."
                className="w-full pl-9 pr-4 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div className="flex gap-1 overflow-x-auto">
              {RECORD_TYPES.map((t) => (
                <button
                  key={t}
                  onClick={() => setTypeFilter(t)}
                  className={cn(
                    'px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors',
                    typeFilter === t ? 'bg-primary-500 text-white' : 'bg-background dark:bg-background-dark text-text-secondary hover:text-text-primary'
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filtered.map((record) => (
              <button
                key={record.id}
                onClick={() => setSelected(record)}
                className="relative w-full text-left p-3 rounded-xl transition-colors"
              >
                {selected?.id === record.id && (
                  <motion.div
                    layoutId="record-highlight"
                    className="absolute inset-0 bg-primary-500/10 dark:bg-primary-500/20 rounded-xl border border-primary-500/20"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={cn('px-2 py-0.5 rounded-md text-[10px] font-semibold', TYPE_COLORS[record.type])}>
                      {record.type}
                    </span>
                    <span className="text-[10px] text-text-secondary">{record.date}</span>
                  </div>
                  <p className="text-sm font-semibold text-text-primary dark:text-text-primary-dark line-clamp-1">{record.title}</p>
                  <p className="text-xs text-text-secondary mt-0.5">{record.patientName}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Panel — Detail */}
        <div className="lg:col-span-3 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl shadow-soft flex flex-col overflow-hidden">
          {selected ? (
            <>
              <div className="p-6 border-b border-border dark:border-border-dark">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className={cn('inline-flex px-2 py-0.5 rounded-md text-xs font-semibold mb-2', TYPE_COLORS[selected.type])}>
                      {selected.type}
                    </span>
                    <h2 className="text-xl font-bold text-text-primary dark:text-text-primary-dark">{selected.title}</h2>
                    <p className="text-sm text-text-secondary mt-1">{selected.patientName} · {selected.doctor} · {selected.date}</p>
                  </div>
                  <div className="flex gap-2">
                    <button aria-label="Download" className="p-2 rounded-xl border border-border dark:border-border-dark hover:bg-background transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                    <button aria-label="Print" className="p-2 rounded-xl border border-border dark:border-border-dark hover:bg-background transition-colors">
                      <Printer className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex-1 p-6 overflow-y-auto">
                <div className="bg-background dark:bg-background-dark border border-border dark:border-border-dark rounded-xl p-6 mb-4">
                  <div className="flex items-center gap-3 mb-4">
                    <FileText className="w-8 h-8 text-primary-500" />
                    <div>
                      <p className="text-sm font-semibold">Document Preview</p>
                      <p className="text-xs text-text-secondary">{selected.fileSize || 'N/A'}</p>
                    </div>
                  </div>
                  <p className="text-sm text-text-primary dark:text-text-primary-dark leading-relaxed">{selected.summary}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selected.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-primary-500/10 text-primary-600 dark:text-primary-400">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
              <FileText className="w-16 h-16 text-text-secondary/30 mb-4" />
              <p className="text-lg font-semibold text-text-secondary">No record selected</p>
              <p className="text-sm text-text-secondary/70 mt-1">Select a record from the list to view details</p>
            </div>
          )}
        </div>
      </div>

      {/* Upload Modal */}
      <Modal
        isOpen={uploadOpen}
        onClose={() => setUploadOpen(false)}
        title="Upload Medical Record"
        description="Drag and drop a file or click to browse"
        footer={
          <>
            <button onClick={() => setUploadOpen(false)} className="px-4 py-2 rounded-xl text-sm border border-border dark:border-border-dark hover:bg-background transition-colors">Cancel</button>
            <button onClick={handleUpload} className="px-4 py-2 rounded-xl text-sm font-semibold bg-primary-500 text-white hover:bg-primary-600">Upload</button>
          </>
        }
      >
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); handleUpload(); }}
          className={cn(
            'border-2 border-dashed rounded-2xl p-12 text-center transition-colors cursor-pointer',
            dragOver ? 'border-primary-500 bg-primary-500/5' : 'border-border dark:border-border-dark hover:border-primary-500/50'
          )}
        >
          <Upload className="w-10 h-10 text-text-secondary mx-auto mb-3" />
          <p className="text-sm font-medium text-text-primary dark:text-text-primary-dark">Drop files here or click to browse</p>
          <p className="text-xs text-text-secondary mt-1">PDF, DICOM, JPEG up to 25MB</p>
        </div>
      </Modal>
    </div>
  );
};
