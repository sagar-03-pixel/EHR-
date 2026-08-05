import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, MoreHorizontal, Eye, Pencil, Trash2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { PageHeader } from '@/components/shared/PageHeader';
import { SearchFilterBar } from '@/components/shared/SearchFilterBar';
import { DataTable, Column } from '@/components/shared/DataTable';
import { Modal } from '@/components/shared/Modal';
import { MOCK_PATIENTS, Patient } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const patientSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  age: z.coerce.number().min(1).max(120),
  gender: z.enum(['Male', 'Female', 'Other']),
  department: z.string().min(1, 'Department is required'),
  condition: z.string().min(1, 'Condition is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(10, 'Phone is required')
});

type PatientForm = z.infer<typeof patientSchema>;

export const PatientsPage: React.FC = () => {
  const navigate = useNavigate();
  const [patients, setPatients] = useState(MOCK_PATIENTS);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [actionMenu, setActionMenu] = useState<string | null>(null);

  const form = useForm<PatientForm>({
    resolver: zodResolver(patientSchema),
    defaultValues: { name: '', age: 30, gender: 'Male', department: '', condition: '', email: '', phone: '' }
  });

  const filtered = useMemo(() => {
    return patients.filter((p) => {
      const q = search.toLowerCase();
      const matchSearch = !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q);
      const matchDept = !filters.department || p.department === filters.department;
      const matchStatus = !filters.status || p.status === filters.status;
      const matchGender = !filters.gender || p.gender === filters.gender;
      return matchSearch && matchDept && matchStatus && matchGender;
    });
  }, [patients, search, filters]);

  const handleSearch = useCallback((q: string) => setSearch(q), []);
  const handleFilterChange = useCallback((f: Record<string, string>) => setFilters(f), []);

  const openAdd = () => {
    setEditingPatient(null);
    form.reset({ name: '', age: 30, gender: 'Male', department: '', condition: '', email: '', phone: '' });
    setModalOpen(true);
  };

  const openEdit = (p: Patient) => {
    setEditingPatient(p);
    form.reset({ name: p.name, age: p.age, gender: p.gender, department: p.department, condition: p.condition, email: p.email, phone: p.phone });
    setModalOpen(true);
    setActionMenu(null);
  };

  const handleDelete = (id: string) => {
    setPatients((prev) => prev.filter((p) => p.id !== id));
    toast.success('Patient deleted successfully');
    setActionMenu(null);
  };

  const onSubmit = async (data: PatientForm) => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    if (editingPatient) {
      setPatients((prev) => prev.map((p) => p.id === editingPatient.id ? { ...p, ...data } : p));
      toast.success('Patient updated successfully');
    } else {
      const newPatient: Patient = {
        ...data,
        id: `PAT-${1000 + patients.length + 1}`,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=3b82f6&color=fff`,
        bloodType: 'O+',
        address: 'New York, NY',
        lastVisit: new Date().toISOString().split('T')[0],
        status: 'Active',
        riskLevel: 'Low',
        vitals: { bp: '120/80', pulse: 72, glucose: 100, temp: 98.6, weight: 70, height: 170 }
      };
      setPatients((prev) => [newPatient, ...prev]);
      toast.success('Patient added successfully');
    }
    setSubmitting(false);
    setModalOpen(false);
  };

  const columns: Column<Patient>[] = [
    {
      key: 'name',
      header: 'Patient',
      sortable: true,
      render: (p) => (
        <div className="flex items-center gap-3">
          <img src={p.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
          <div>
            <p className="font-semibold">{p.name}</p>
            <p className="text-xs text-text-secondary">{p.id}</p>
          </div>
        </div>
      )
    },
    {
      key: 'age',
      header: 'Age/Gender',
      sortable: true,
      render: (p) => <span>{p.age} / {p.gender}</span>
    },
    { key: 'lastVisit', header: 'Last Visit', sortable: true },
    {
      key: 'condition',
      header: 'Condition',
      render: (p) => (
        <span className="inline-flex px-2 py-0.5 rounded-lg text-xs font-medium bg-primary-500/10 text-primary-600 dark:text-primary-400">
          {p.condition}
        </span>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (p) => (
        <span className={cn(
          'inline-flex px-2 py-0.5 rounded-lg text-xs font-semibold',
          p.status === 'Critical' ? 'bg-red-500/10 text-red-600' : p.status === 'Stable' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-primary-500/10 text-primary-600'
        )}>
          {p.status}
        </span>
      )
    },
    {
      key: 'actions',
      header: '',
      className: 'w-12',
      render: (p) => (
        <div className="relative">
          <button
            onClick={(e) => { e.stopPropagation(); setActionMenu(actionMenu === p.id ? null : p.id); }}
            aria-label="Actions"
            className="p-1.5 rounded-lg hover:bg-background dark:hover:bg-background-dark transition-colors"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
          {actionMenu === p.id && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setActionMenu(null)} />
              <div className="absolute right-0 top-full mt-1 w-36 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-xl shadow-soft-hover z-50 py-1">
                <button onClick={(e) => { e.stopPropagation(); navigate(`/patients/${p.id}`); }} className="flex items-center gap-2 w-full px-3 py-2 text-xs hover:bg-background dark:hover:bg-background-dark">
                  <Eye className="w-3.5 h-3.5" /> View
                </button>
                <button onClick={(e) => { e.stopPropagation(); openEdit(p); }} className="flex items-center gap-2 w-full px-3 py-2 text-xs hover:bg-background dark:hover:bg-background-dark">
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
                <button onClick={(e) => { e.stopPropagation(); handleDelete(p.id); }} className="flex items-center gap-2 w-full px-3 py-2 text-xs text-danger-500 hover:bg-red-50 dark:hover:bg-red-950/20">
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </>
          )}
        </div>
      )
    }
  ];

  return (
    <div>
      <PageHeader
        title="Patient Management"
        description="Manage and monitor all registered patients"
        breadcrumbs={[{ label: 'Home' }, { label: 'Patients' }]}
        action={{ label: 'Add Patient', icon: <Plus className="w-4 h-4" />, onClick: openAdd }}
      />

      <SearchFilterBar
        onSearch={handleSearch}
        onFilterChange={handleFilterChange}
        filters={[
          { key: 'department', label: 'Department', options: ['Cardiology', 'Endocrinology', 'Neurology', 'Pulmonology', 'Obstetrics'].map((d) => ({ label: d, value: d })) },
          { key: 'status', label: 'Status', options: ['Active', 'Critical', 'Stable', 'Discharged'].map((s) => ({ label: s, value: s })) },
          { key: 'gender', label: 'Gender', options: ['Male', 'Female', 'Other'].map((g) => ({ label: g, value: g })) }
        ]}
        className="mb-6"
      />

      <DataTable
        data={filtered}
        columns={columns}
        onRowClick={(p) => navigate(`/patients/${p.id}`)}
        pageSize={8}
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingPatient ? 'Edit Patient' : 'Add New Patient'}
        description="Fill in the patient details below"
        maxWidth="lg"
        footer={
          <>
            <button onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl text-sm font-medium border border-border dark:border-border-dark hover:bg-background transition-colors">
              Cancel
            </button>
            <button
              onClick={form.handleSubmit(onSubmit)}
              disabled={submitting}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-primary-500 text-white hover:bg-primary-600 flex items-center gap-2 disabled:opacity-70"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {editingPatient ? 'Save Changes' : 'Add Patient'}
            </button>
          </>
        }
      >
        <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {([
            { name: 'name' as const, label: 'Full Name', type: 'text' },
            { name: 'email' as const, label: 'Email', type: 'email' },
            { name: 'phone' as const, label: 'Phone', type: 'tel' },
            { name: 'age' as const, label: 'Age', type: 'number' },
            { name: 'department' as const, label: 'Department', type: 'text' },
            { name: 'condition' as const, label: 'Condition', type: 'text' }
          ]).map((field) => (
            <div key={field.name} className={field.name === 'name' || field.name === 'condition' ? 'sm:col-span-2' : ''}>
              <label className="text-xs font-medium text-text-secondary mb-1 block">{field.label}</label>
              <input
                {...form.register(field.name)}
                type={field.type}
                className="w-full px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              {form.formState.errors[field.name] && (
                <p className="text-xs text-danger-500 mt-1">{form.formState.errors[field.name]?.message}</p>
              )}
            </div>
          ))}
          <div>
            <label className="text-xs font-medium text-text-secondary mb-1 block">Gender</label>
            <select {...form.register('gender')} className="w-full px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </form>
      </Modal>
    </div>
  );
};
