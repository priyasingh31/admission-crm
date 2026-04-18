import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Building2,
  Calendar,
  Check,
  CheckCircle,
  ChevronRight,
  CreditCard,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  MoreVertical,
  Search,
  Settings,
  ShieldCheck,
  Trophy,
  UserPlus,
  Users,
  X,
} from 'lucide-react';

type ActiveTab =
  | 'dashboard'
  | 'applicants'
  | 'add-applicant'
  | 'matrix'
  | 'campuses'
  | 'sessions';

type Program = {
  id: string;
  name: string;
  code: string;
  type: 'UG' | 'PG';
  intake: number;
};

type QuotaType = 'KCET' | 'COMEDK' | 'Management';

type Quota = {
  programId: string;
  type: QuotaType;
  total: number;
};

type DocumentStatus = 'Pending' | 'Submitted' | 'Verified';
type FeeStatus = 'Pending' | 'Paid';

type Applicant = {
  id: string;
  name: string;
  email: string;
  phone: string;
  programId: string;
  quota: QuotaType;
  docStatus: DocumentStatus;
  feeStatus: FeeStatus;
  isAllocated: boolean;
  admissionId: string | null;
};

type NewApplicantForm = {
  name: string;
  email: string;
  phone: string;
  programId: string;
  quota: QuotaType;
};

type Notice = {
  type: 'success' | 'error' | 'info';
  message: string;
} | null;

const BRAND_COLORS = {
  primary: '#000099',
  secondary: '#FF9900',
};

const TAB_LABELS: Record<ActiveTab, string> = {
  dashboard: 'Dashboard',
  applicants: 'Applicants',
  'add-applicant': 'New Applicant',
  matrix: 'Seat Matrix',
  campuses: 'Campuses',
  sessions: 'Academic Sessions',
};

const EdumergeLogo = () => (
  <div className="flex items-center space-x-2">
    <svg
      width="40"
      height="40"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10 20L50 40L90 20V80L50 100L10 80V20Z"
        fill={BRAND_COLORS.primary}
      />
      <path
        d="M50 40L90 20L90 80L50 100V40Z"
        fill={BRAND_COLORS.secondary}
      />
      <path
        d="M50 40L10 20V80L50 100V40Z"
        fill={BRAND_COLORS.primary}
        fillOpacity="0.8"
      />
      <circle cx="50" cy="45" r="10" fill="white" fillOpacity="0.2" />
    </svg>
    <span className="text-2xl font-black tracking-tighter text-[#000099] italic">
      edumerge
    </span>
  </div>
);

type BadgeProps = {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
};

const Badge = ({ children, variant = 'default' }: BadgeProps) => {
  const styles: Record<NonNullable<BadgeProps['variant']>, string> = {
    default: 'bg-slate-100 text-slate-700',
    success: 'bg-emerald-100 text-emerald-700',
    warning: 'bg-amber-100 text-amber-700',
    danger: 'bg-rose-100 text-rose-700',
    info: 'bg-blue-100 text-blue-700',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${styles[variant]}`}
    >
      {children}
    </span>
  );
};

type NavItemProps = {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  id: ActiveTab;
  activeTab: ActiveTab;
  setActiveTab: React.Dispatch<React.SetStateAction<ActiveTab>>;
};

const NavItem = ({
  icon: Icon,
  label,
  id,
  activeTab,
  setActiveTab,
}: NavItemProps) => (
  <button
    onClick={() => setActiveTab(id)}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      activeTab === id
        ? 'bg-[#000099] text-white shadow-lg shadow-blue-900/20'
        : 'text-slate-500 hover:bg-slate-100'
    }`}
    type="button"
  >
    <Icon size={20} />
    <span className="font-semibold">{label}</span>
  </button>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [notice, setNotice] = useState<Notice>(null);

  const [programs] = useState<Program[]>([
    {
      id: '1',
      name: 'Computer Science & Engineering',
      code: 'CSE',
      type: 'UG',
      intake: 180,
    },
    {
      id: '2',
      name: 'Electronics & Communication',
      code: 'ECE',
      type: 'UG',
      intake: 120,
    },
    {
      id: '3',
      name: 'Information Science',
      code: 'ISE',
      type: 'UG',
      intake: 120,
    },
  ]);

  const [quotas] = useState<Quota[]>([
    { programId: '1', type: 'KCET', total: 90 },
    { programId: '1', type: 'COMEDK', total: 54 },
    { programId: '1', type: 'Management', total: 36 },

    { programId: '2', type: 'KCET', total: 60 },
    { programId: '2', type: 'COMEDK', total: 24 },
    { programId: '2', type: 'Management', total: 36 },

    { programId: '3', type: 'KCET', total: 60 },
    { programId: '3', type: 'COMEDK', total: 24 },
    { programId: '3', type: 'Management', total: 36 },
  ]);

  const [applicants, setApplicants] = useState<Applicant[]>([
    {
      id: 'APP101',
      name: 'Arjun Mehta',
      email: 'arjun@gmail.com',
      phone: '9880123456',
      programId: '1',
      quota: 'KCET',
      docStatus: 'Verified',
      feeStatus: 'Paid',
      isAllocated: true,
      admissionId: 'INST/2026/UG/CSE/KCET/0001',
    },
    {
      id: 'APP102',
      name: 'Sarah Williams',
      email: 'sarah.w@outlook.com',
      phone: '9880654321',
      programId: '2',
      quota: 'Management',
      docStatus: 'Submitted',
      feeStatus: 'Pending',
      isAllocated: true,
      admissionId: null,
    },
    {
      id: 'APP103',
      name: 'Rahul Kumar',
      email: 'rahul.k@yahoo.com',
      phone: '7760123456',
      programId: '1',
      quota: 'KCET',
      docStatus: 'Verified',
      feeStatus: 'Paid',
      isAllocated: true,
      admissionId: 'INST/2026/UG/CSE/KCET/0002',
    },
    {
      id: 'APP104',
      name: 'Diya Nair',
      email: 'diya@gmail.com',
      phone: '9012345678',
      programId: '3',
      quota: 'COMEDK',
      docStatus: 'Pending',
      feeStatus: 'Pending',
      isAllocated: false,
      admissionId: null,
    },
  ]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 2500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const currentSession = '2026-27 (AUG)';

  const pushNotice = (type: 'success' | 'error' | 'info', message: string) => {
    setNotice({ type, message });
  };

  const getProgramById = (programId: string) =>
    programs.find((program) => program.id === programId);

  const getQuotaConfig = (programId: string, quotaType: QuotaType) =>
    quotas.find((quota) => quota.programId === programId && quota.type === quotaType);

  const getAllocatedCount = (programId: string, quotaType: QuotaType) =>
    applicants.filter(
      (applicant) =>
        applicant.programId === programId &&
        applicant.quota === quotaType &&
        applicant.isAllocated
    ).length;

  const getRemainingQuotaSeats = (programId: string, quotaType: QuotaType) => {
    const quota = getQuotaConfig(programId, quotaType);
    if (!quota) return 0;
    return quota.total - getAllocatedCount(programId, quotaType);
  };

  const stats = useMemo(() => {
    const admitted = applicants.filter((applicant) => applicant.admissionId !== null).length;
    const allocated = applicants.filter((applicant) => applicant.isAllocated).length;
    const totalIntake = programs.reduce((sum, program) => sum + program.intake, 0);

    return {
      admitted,
      allocated,
      totalIntake,
      pendingDocs: applicants.filter((applicant) => applicant.docStatus !== 'Verified')
        .length,
      pendingFees: applicants.filter((applicant) => applicant.feeStatus !== 'Paid')
        .length,
      occupancy: totalIntake > 0 ? Math.round((allocated / totalIntake) * 100) : 0,
    };
  }, [applicants, programs]);

  const addApplicant = (newApplicant: NewApplicantForm) => {
    const id = `APP${Math.floor(100 + Math.random() * 900)}`;

    setApplicants((prev) => [
      ...prev,
      {
        ...newApplicant,
        id,
        docStatus: 'Pending',
        feeStatus: 'Pending',
        isAllocated: false,
        admissionId: null,
      },
    ]);

    pushNotice('success', 'Applicant created successfully.');
    setActiveTab('applicants');
  };

  const cycleDocumentStatus = (appId: string) => {
    const order: DocumentStatus[] = ['Pending', 'Submitted', 'Verified'];

    setApplicants((prev) =>
      prev.map((applicant) => {
        if (applicant.id !== appId) return applicant;
        const currentIndex = order.indexOf(applicant.docStatus);
        const nextStatus = order[(currentIndex + 1) % order.length];
        return { ...applicant, docStatus: nextStatus };
      })
    );

    pushNotice('info', 'Document status updated.');
  };

  const updateFee = (appId: string) => {
    setApplicants((prev) =>
      prev.map((applicant) =>
        applicant.id === appId
          ? {
              ...applicant,
              feeStatus: applicant.feeStatus === 'Paid' ? 'Pending' : 'Paid',
            }
          : applicant
      )
    );

    pushNotice('info', 'Fee status updated.');
  };

  const toggleSeatAllocation = (appId: string) => {
    const applicant = applicants.find((item) => item.id === appId);
    if (!applicant) return;

    if (applicant.admissionId) {
      pushNotice('error', 'Confirmed admission cannot be unlocked.');
      return;
    }

    if (applicant.isAllocated) {
      setApplicants((prev) =>
        prev.map((item) =>
          item.id === appId ? { ...item, isAllocated: false } : item
        )
      );
      pushNotice('info', 'Seat allocation released.');
      return;
    }

    const quotaConfig = getQuotaConfig(applicant.programId, applicant.quota);
    if (!quotaConfig) {
      pushNotice('error', 'Quota configuration not found for this program.');
      return;
    }

    const remaining = getRemainingQuotaSeats(applicant.programId, applicant.quota);
    if (remaining <= 0) {
      pushNotice('error', 'Quota full. Cannot allocate more seats.');
      return;
    }

    setApplicants((prev) =>
      prev.map((item) =>
        item.id === appId ? { ...item, isAllocated: true } : item
      )
    );
    pushNotice('success', 'Seat locked successfully.');
  };

  const confirmAdmission = (appId: string) => {
    const applicant = applicants.find((item) => item.id === appId);
    if (!applicant) return;

    if (!applicant.isAllocated) {
      pushNotice('error', 'Allocate the seat before confirming admission.');
      return;
    }

    if (applicant.feeStatus !== 'Paid') {
      pushNotice('error', 'Fee must be marked as paid first.');
      return;
    }

    if (applicant.docStatus !== 'Verified') {
      pushNotice('error', 'Documents must be verified first.');
      return;
    }

    if (applicant.admissionId) {
      pushNotice('info', 'Admission number already generated.');
      return;
    }

    const program = getProgramById(applicant.programId);
    if (!program) return;

    const count = applicants.filter((item) => item.admissionId !== null).length + 1;
    const admissionNumber = `INST/2026/${program.type}/${program.code}/${applicant.quota}/${String(
      count
    ).padStart(4, '0')}`;

    setApplicants((prev) =>
      prev.map((item) =>
        item.id === appId ? { ...item, admissionId: admissionNumber } : item
      )
    );

    pushNotice('success', 'Admission confirmed and number generated.');
  };

  const DashboardView = () => {
    const pendingDocsList = applicants.filter(
      (applicant) => applicant.docStatus !== 'Verified'
    );
    const pendingFeeList = applicants.filter(
      (applicant) => applicant.feeStatus !== 'Paid'
    );

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: 'Total Admitted',
              val: stats.admitted,
              sub: `of ${stats.totalIntake}`,
              icon: ShieldCheck,
              color: 'text-blue-600',
              bg: 'bg-blue-50',
            },
            {
              label: 'Pending Docs',
              val: stats.pendingDocs,
              sub: 'Needs verification',
              icon: FileText,
              color: 'text-amber-600',
              bg: 'bg-amber-50',
            },
            {
              label: 'Fee Overdue',
              val: stats.pendingFees,
              sub: 'Blocked admissions',
              icon: CreditCard,
              color: 'text-rose-600',
              bg: 'bg-rose-50',
            },
            {
              label: 'Admission Rate',
              val: `${stats.occupancy}%`,
              sub: 'Current session',
              icon: Trophy,
              color: 'text-emerald-600',
              bg: 'bg-emerald-50',
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    {item.label}
                  </p>
                  <h3 className="text-2xl font-black text-slate-900 mt-1">
                    {item.val}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">{item.sub}</p>
                </div>
                <div className={`p-2.5 rounded-xl ${item.bg} ${item.color}`}>
                  <item.icon size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-[#000099]">Program Seat Matrix</h3>
              <Badge variant="info">Live Updates</Badge>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[720px]">
                <thead className="bg-slate-50 text-slate-500 font-bold">
                  <tr>
                    <th className="px-6 py-4 text-left uppercase tracking-tighter">
                      Program Name
                    </th>
                    <th className="px-6 py-4 text-center uppercase tracking-tighter">
                      Intake
                    </th>
                    <th className="px-6 py-4 text-center uppercase tracking-tighter">
                      Allocated
                    </th>
                    <th className="px-6 py-4 text-right uppercase tracking-tighter">
                      Availability
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {programs.map((program) => {
                    const filled = applicants.filter(
                      (applicant) =>
                        applicant.programId === program.id && applicant.isAllocated
                    ).length;
                    const percentage =
                      program.intake > 0 ? (filled / program.intake) * 100 : 0;

                    return (
                      <tr key={program.id} className="hover:bg-slate-50">
                        <td className="px-6 py-4 font-bold text-slate-800">
                          {program.name}
                          <span className="block text-[10px] text-slate-400 font-normal">
                            {program.code} • {program.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center font-mono">
                          {program.intake}
                        </td>
                        <td className="px-6 py-4 text-center font-mono">
                          {filled}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-3">
                            <div className="w-28 h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className={`h-full ${
                                  percentage > 80 ? 'bg-rose-500' : 'bg-[#FF9900]'
                                }`}
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                            <span className="text-[10px] font-bold text-slate-500">
                              {Math.round(percentage)}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-[#000099] rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-black text-xl mb-3">Admission Rule Engine</h3>
              <p className="text-blue-100 text-sm leading-relaxed mb-6">
                Seat allocation, document verification, fee clearance, and
                confirmation are now connected to the same applicant flow.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 bg-white/10 p-3 rounded-xl border border-white/10">
                  <CheckCircle size={18} className="text-[#FF9900]" />
                  <span className="text-xs font-semibold">
                    No overbooking allowed
                  </span>
                </div>

                <div className="flex items-center gap-3 bg-white/10 p-3 rounded-xl border border-white/10">
                  <AlertCircle size={18} className="text-blue-300" />
                  <span className="text-xs font-semibold">
                    Confirmation requires verified docs + paid fees
                  </span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-10 -right-8 opacity-10">
              <GraduationCap size={180} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100">
              <h3 className="font-bold text-slate-900">Pending Documents</h3>
            </div>
            <div className="divide-y divide-slate-100">
              {pendingDocsList.length === 0 ? (
                <div className="p-5 text-sm text-slate-400 font-semibold">
                  No pending documents.
                </div>
              ) : (
                pendingDocsList.map((applicant) => (
                  <div
                    key={applicant.id}
                    className="p-5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-bold text-slate-800">{applicant.name}</p>
                      <p className="text-xs text-slate-500 mt-1">{applicant.id}</p>
                    </div>
                    <Badge
                      variant={
                        applicant.docStatus === 'Submitted' ? 'info' : 'warning'
                      }
                    >
                      {applicant.docStatus}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100">
              <h3 className="font-bold text-slate-900">Fee Pending List</h3>
            </div>
            <div className="divide-y divide-slate-100">
              {pendingFeeList.length === 0 ? (
                <div className="p-5 text-sm text-slate-400 font-semibold">
                  No pending fees.
                </div>
              ) : (
                pendingFeeList.map((applicant) => (
                  <div
                    key={applicant.id}
                    className="p-5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-bold text-slate-800">{applicant.name}</p>
                      <p className="text-xs text-slate-500 mt-1">{applicant.id}</p>
                    </div>
                    <Badge variant="danger">{applicant.feeStatus}</Badge>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ApplicantsView = () => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filteredApplicants = applicants.filter((applicant) => {
      const nameMatch =
        applicant.name.toLowerCase().indexOf(normalizedQuery) !== -1;
      const idMatch =
        applicant.id.toLowerCase().indexOf(normalizedQuery) !== -1;
      const phoneMatch =
        applicant.phone.toLowerCase().indexOf(normalizedQuery) !== -1;

      return nameMatch || idMatch || phoneMatch;
    });

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900">
              Applicant Registry
            </h2>
            <p className="text-slate-500 text-sm">
              Manage documents, fees, seat allocation, and admission confirmation.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('add-applicant')}
            className="bg-[#FF9900] hover:bg-[#e68a00] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-sm"
            type="button"
          >
            <UserPlus size={18} />
            New Enrollment
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-4 border-b border-slate-100 flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search by name, ID or phone..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-[#000099]/10 focus:border-[#000099]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[1120px]">
              <thead className="bg-slate-50 text-slate-500 font-bold text-[10px] uppercase">
                <tr>
                  <th className="px-6 py-4 text-left">Candidate</th>
                  <th className="px-6 py-4 text-left">Program / Quota</th>
                  <th className="px-6 py-4 text-center">Documents</th>
                  <th className="px-6 py-4 text-center">Fees</th>
                  <th className="px-6 py-4 text-center">Seat</th>
                  <th className="px-6 py-4 text-left">Admission Number</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredApplicants.map((applicant) => {
                  const program = getProgramById(applicant.programId);
                  const remainingSeats =
                    getRemainingQuotaSeats(applicant.programId, applicant.quota) +
                    (applicant.isAllocated ? 1 : 0);

                  return (
                    <tr
                      key={applicant.id}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <span className="block font-black text-slate-800">
                          {applicant.name}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono uppercase">
                          {applicant.id} • {applicant.phone}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <span className="block font-bold text-slate-700">
                          {program?.code ?? 'N/A'}
                        </span>
                        <span className="text-[10px] text-slate-500">
                          {applicant.quota} Quota • {remainingSeats} available
                        </span>
                      </td>

                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => cycleDocumentStatus(applicant.id)}
                          type="button"
                          className="transition-transform active:scale-95"
                        >
                          <Badge
                            variant={
                              applicant.docStatus === 'Verified'
                                ? 'success'
                                : applicant.docStatus === 'Submitted'
                                ? 'info'
                                : 'warning'
                            }
                          >
                            {applicant.docStatus}
                          </Badge>
                        </button>
                      </td>

                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => updateFee(applicant.id)}
                          className="transition-transform active:scale-95"
                          type="button"
                        >
                          <Badge
                            variant={
                              applicant.feeStatus === 'Paid' ? 'success' : 'danger'
                            }
                          >
                            {applicant.feeStatus}
                          </Badge>
                        </button>
                      </td>

                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => toggleSeatAllocation(applicant.id)}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${
                            applicant.isAllocated
                              ? 'bg-blue-100 text-[#000099]'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                          type="button"
                        >
                          {applicant.isAllocated ? 'Seat Locked' : 'Allocate Seat'}
                        </button>
                      </td>

                      <td className="px-6 py-4">
                        {applicant.admissionId ? (
                          <code className="bg-blue-50 text-[#000099] px-2 py-1 rounded-lg text-[10px] font-bold border border-blue-100">
                            {applicant.admissionId}
                          </code>
                        ) : (
                          <span className="text-xs text-slate-400 font-semibold">
                            Not generated
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => confirmAdmission(applicant.id)}
                            className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#000099] text-white hover:bg-blue-900 disabled:bg-slate-200 disabled:text-slate-400"
                            disabled={!!applicant.admissionId}
                            type="button"
                          >
                            {applicant.admissionId ? 'Confirmed' : 'Confirm'}
                          </button>

                          <button
                            className="p-2 hover:bg-slate-100 rounded-lg text-slate-400"
                            type="button"
                          >
                            <MoreVertical size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}

                {filteredApplicants.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-10 text-center text-slate-400 font-semibold"
                    >
                      No applicants found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 text-xs text-slate-500">
            Click the document badge to move Pending → Submitted → Verified. Click
            the fee badge to toggle Pending / Paid. Admission confirmation works
            only after seat allocation, verified documents, and paid fees.
          </div>
        </div>
      </div>
    );
  };

  const AddApplicantView = () => {
    const [formData, setFormData] = useState<NewApplicantForm>({
      name: '',
      email: '',
      phone: '',
      programId: '1',
      quota: 'KCET',
    });

    const handleCreateApplicant = () => {
      if (
        formData.name.trim() === '' ||
        formData.email.trim() === '' ||
        formData.phone.trim() === ''
      ) {
        pushNotice('error', 'Please fill all required applicant fields.');
        return;
      }

      addApplicant(formData);
    };

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <button
          onClick={() => setActiveTab('applicants')}
          className="flex items-center gap-2 text-slate-500 font-bold text-sm hover:text-[#000099]"
          type="button"
        >
          <ChevronRight size={18} className="rotate-180" />
          Back to List
        </button>

        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
          <div className="mb-8">
            <h2 className="text-xl font-black text-slate-900">
              New Candidate Registration
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Create the applicant first, then complete actions from the registry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-500 uppercase">
                Full Name
              </label>
              <input
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#000099]/20 outline-none border-slate-200"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-slate-500 uppercase">
                Email
              </label>
              <input
                className="w-full px-4 py-3 border rounded-xl outline-none border-slate-200"
                placeholder="john@edumerge.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-slate-500 uppercase">
                Phone
              </label>
              <input
                className="w-full px-4 py-3 border rounded-xl outline-none border-slate-200"
                placeholder="+91 9000000000"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-slate-500 uppercase">
                Target Program
              </label>
              <select
                className="w-full px-4 py-3 border rounded-xl outline-none border-slate-200"
                value={formData.programId}
                onChange={(e) =>
                  setFormData({ ...formData, programId: e.target.value })
                }
              >
                {programs.map((program) => (
                  <option key={program.id} value={program.id}>
                    {program.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-xs font-black text-slate-500 uppercase">
                Quota Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(['KCET', 'COMEDK', 'Management'] as QuotaType[]).map((quota) => (
                  <button
                    key={quota}
                    type="button"
                    onClick={() => setFormData({ ...formData, quota })}
                    className={`px-4 py-3 rounded-xl border text-sm font-bold transition ${
                      formData.quota === quota
                        ? 'border-[#000099] bg-blue-50 text-[#000099]'
                        : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    {quota}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleCreateApplicant}
            className="w-full mt-8 bg-[#000099] text-white py-3.5 rounded-xl font-black hover:bg-blue-900 transition-colors uppercase tracking-widest"
            type="button"
          >
            Create Application
          </button>
        </div>
      </div>
    );
  };

  const PlaceholderView = ({
    title,
    description,
  }: {
    title: string;
    description: string;
  }) => (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500">
          <Settings size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-900">{title}</h2>
          <p className="text-slate-500 mt-2 max-w-2xl">{description}</p>
        </div>
      </div>

      <div className="mt-8 rounded-2xl bg-slate-50 border border-slate-200 p-5">
        <p className="text-sm font-semibold text-slate-700">
          This section will be completed in Step 2.
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans selection:bg-orange-100">
      {notice && (
        <div className="fixed top-4 right-4 z-[100]">
          <div
            className={`min-w-[260px] max-w-sm rounded-2xl border px-4 py-3 shadow-xl flex items-start gap-3 ${
              notice.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : notice.type === 'error'
                ? 'bg-rose-50 border-rose-200 text-rose-800'
                : 'bg-blue-50 border-blue-200 text-blue-800'
            }`}
          >
            <div className="mt-0.5">
              {notice.type === 'success' ? (
                <CheckCircle size={18} />
              ) : notice.type === 'error' ? (
                <AlertCircle size={18} />
              ) : (
                <ShieldCheck size={18} />
              )}
            </div>
            <p className="text-sm font-semibold flex-1">{notice.message}</p>
            <button
              onClick={() => setNotice(null)}
              className="opacity-70 hover:opacity-100"
              type="button"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 transform transition-transform duration-300 lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-7">
          <EdumergeLogo />

          <nav className="mt-12 space-y-2">
            <NavItem
              icon={LayoutDashboard}
              label="Dashboard"
              id="dashboard"
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
            <NavItem
              icon={Users}
              label="Applicants"
              id="applicants"
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
            <NavItem
              icon={Settings}
              label="Seat Matrix"
              id="matrix"
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />

            <div className="pt-8 pb-4">
              <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Institution Setup
              </p>
            </div>

            <NavItem
              icon={Building2}
              label="Campuses"
              id="campuses"
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
            <NavItem
              icon={Calendar}
              label="Acad. Sessions"
              id="sessions"
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
          </nav>
        </div>

        <div className="absolute bottom-0 w-full p-6 border-t border-slate-100 bg-slate-50/60">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-11 h-11 rounded-full bg-[#FF9900] flex items-center justify-center text-white font-black">
              AD
            </div>
            <div>
              <p className="text-sm font-black text-slate-900 leading-none">
                Admin Head
              </p>
              <p className="text-[10px] text-[#000099] font-bold mt-1 uppercase tracking-tighter">
                Institution Admin
              </p>
            </div>
          </div>

          <button
            className="w-full flex items-center space-x-2 px-4 py-2.5 text-rose-600 hover:bg-rose-50 rounded-xl font-bold text-sm transition-colors"
            type="button"
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <main
        className={`flex-1 transition-all duration-300 ${
          isSidebarOpen ? 'lg:ml-72' : ''
        }`}
      >
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 sm:px-10 sticky top-0 z-40">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setSidebarOpen((prev) => !prev)}
              className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 lg:hidden"
              type="button"
            >
              <Menu size={20} />
            </button>

            <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
              <span>Institution Portal</span>
              <ChevronRight size={14} />
              <span className="text-[#000099]">{TAB_LABELS[activeTab]}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveTab('sessions')}
              type="button"
              className="bg-slate-100 px-4 sm:px-5 py-2 rounded-full text-[10px] sm:text-xs font-black text-slate-600 border border-slate-200 whitespace-nowrap hover:bg-slate-200 transition"
            >
              SESSION: {currentSession}
            </button>

            <button
              onClick={() =>
                pushNotice(
                  'info',
                  `Pending Docs: ${stats.pendingDocs} • Pending Fees: ${stats.pendingFees}`
                )
              }
              type="button"
              className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-[#000099] border border-blue-200 relative hover:bg-blue-200 transition"
            >
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF9900] border-2 border-white rounded-full" />
              <Check size={18} />
            </button>
          </div>
        </header>

        <div className="p-5 sm:p-8 xl:p-10 max-w-[1400px] mx-auto">
          {activeTab === 'dashboard' && <DashboardView />}
          {activeTab === 'applicants' && <ApplicantsView />}
          {activeTab === 'add-applicant' && <AddApplicantView />}

          {activeTab === 'matrix' && (
            <PlaceholderView
              title="Seat Matrix"
              description="Step 2 will make this an editable admin screen for intake, quotas, remaining seats, and save validation."
            />
          )}

          {activeTab === 'campuses' && (
            <PlaceholderView
              title="Campuses"
              description="Step 3 will add full master setup management here."
            />
          )}

          {activeTab === 'sessions' && (
            <PlaceholderView
              title="Academic Sessions"
              description="Step 3 will make session management editable and connected to the active flow."
            />
          )}
        </div>
      </main>

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}