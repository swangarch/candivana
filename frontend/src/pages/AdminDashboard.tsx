import { useState, useEffect } from 'react';
import type { ElementType } from 'react';
import { ArrowLeft, Users, FileText, HardDrive, Activity, Shield, RefreshCw } from 'lucide-react';
import axios from 'axios';

interface AdminDashboardProps {
    onBack: () => void;
}

interface AdminStats {
    users: { total: number; newThisWeek: number; active: number };
    applications: { total: number; byStatus: Record<string, number> };
    resumes: { total: number; storageMB: number };
}

interface SystemInfo {
    database: { sizeMB: number };
    uploads: { sizeMB: number };
    memory: { usedMB: number; totalMB: number };
    uptime: number;
    nodeVersion: string;
}

interface AdminUser {
    id: number;
    email: string;
    name: string | null;
    isAdmin: boolean;
    createdAt: string;
    _count: { applications: number; resumes: number };
}

interface AdminLog {
    id: number;
    action: string;
    details: string | null;
    ip: string;
    createdAt: string;
    admin: { email: string };
}

const BRAND = '#0e5a6e';

const card = 'bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/70 shadow-card';
const th = 'px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wide';
const td = 'px-5 py-3.5 text-[12.5px] text-slate-600';

export function AdminDashboard({ onBack }: AdminDashboardProps) {
    const [stats, setStats] = useState<AdminStats | null>(null);
    const [systemInfo, setSystemInfo] = useState<SystemInfo | null>(null);
    const [users, setUsers] = useState<AdminUser[]>([]);
    const [logs, setLogs] = useState<AdminLog[]>([]);
    const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'logs'>('overview');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            const [statsRes, systemRes, usersRes, logsRes] = await Promise.all([
                axios.get('/api/admin/stats'),
                axios.get('/api/admin/system'),
                axios.get('/api/admin/users'),
                axios.get('/api/admin/logs')
            ]);
            setStats(statsRes.data);
            setSystemInfo(systemRes.data);
            setUsers(usersRes.data);
            setLogs(logsRes.data);
        } catch (err: any) {
            setError(err.response?.data?.error || 'Failed to load admin data');
        } finally {
            setLoading(false);
        }
    };

    const formatUptime = (seconds: number) => {
        const days = Math.floor(seconds / 86400);
        const hours = Math.floor((seconds % 86400) / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        if (days > 0) return `${days}d ${hours}h`;
        if (hours > 0) return `${hours}h ${mins}m`;
        return `${mins}m`;
    };

    if (error) {
        return (
            <div className="h-full overflow-y-auto board-surface">
                <div className="max-w-3xl mx-auto px-6 py-8">
                    <div className={`${card} p-8 text-center animate-fade-in`}>
                        <div className="w-11 h-11 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center mx-auto mb-4">
                            <Shield className="w-[20px] h-[20px] text-rose-500" />
                        </div>
                        <h2 className="text-[15px] font-semibold text-slate-800 mb-1">Access Denied</h2>
                        <p className="text-[12.5px] text-slate-500 mb-5">{error}</p>
                        <button
                            onClick={onBack}
                            className="px-4 py-2 text-[12.5px] bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg font-medium transition-colors"
                        >
                            Go Back
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full overflow-y-auto board-surface">
            <div className="max-w-6xl mx-auto px-6 py-8">
                {/* Header */}
                <div className="mb-6 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={onBack}
                            className="p-2 rounded-lg bg-white/80 hover:bg-white border border-slate-200/70 hover:border-[#9fcdd6] transition-all"
                        >
                            <ArrowLeft className="w-4 h-4 text-slate-600" />
                        </button>
                        <div>
                            <h1 className="text-xl font-semibold text-[#0e4a58] flex items-center gap-2">
                                <Shield className="w-[18px] h-[18px]" style={{ color: BRAND }} />
                                Admin Dashboard
                            </h1>
                            <p className="text-slate-500 text-[12.5px]">System monitoring and user management</p>
                        </div>
                    </div>
                    <button
                        onClick={fetchData}
                        disabled={loading}
                        className="flex items-center gap-1.5 px-4 py-2 text-[12.5px] bg-[#0e5a6e] hover:bg-[#0c4c5d] text-white rounded-lg font-medium transition-colors disabled:opacity-50"
                    >
                        <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                        Refresh
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-5">
                    {(['overview', 'users', 'logs'] as const).map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-3.5 py-2 rounded-lg text-[12.5px] font-medium transition-all ${activeTab === tab
                                ? 'bg-[#0e5a6e] text-white'
                                : 'bg-white/80 border border-slate-200/70 text-slate-600 hover:bg-white'
                                }`}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div
                            className="animate-spin w-7 h-7 border-[3px] border-t-transparent rounded-full"
                            style={{ borderColor: BRAND, borderTopColor: 'transparent' }}
                        />
                    </div>
                ) : (
                    <>
                        {activeTab === 'overview' && stats && systemInfo && (
                            <div className="space-y-5 animate-fade-in">
                                {/* Stats Cards */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                    <StatCard icon={Users} label="Total Users" value={stats.users.total} sub={`+${stats.users.newThisWeek} this week`} tone="brand" />
                                    <StatCard icon={FileText} label="Applications" value={stats.applications.total} sub={`${stats.users.active} active users`} tone="slate" />
                                    <StatCard icon={HardDrive} label="Storage Used" value={`${stats.resumes.storageMB} MB`} sub={`${stats.resumes.total} files`} tone="emerald" />
                                    <StatCard icon={Activity} label="Uptime" value={formatUptime(systemInfo.uptime)} sub={`Node ${systemInfo.nodeVersion}`} tone="amber" />
                                </div>

                                {/* System Info */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                                    <div className={`${card} p-5`}>
                                        <h3 className="text-[15px] font-semibold text-slate-800 mb-4">Application Status Distribution</h3>
                                        <div className="space-y-2.5">
                                            {Object.entries(stats.applications.byStatus).map(([status, count]) => (
                                                <div key={status} className="flex items-center justify-between gap-3">
                                                    <span className="text-[12.5px] text-slate-600">{status}</span>
                                                    <div className="flex items-center gap-2.5">
                                                        <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                            <div
                                                                className="h-full rounded-full"
                                                                style={{
                                                                    width: `${stats.applications.total ? (count / stats.applications.total) * 100 : 0}%`,
                                                                    backgroundColor: BRAND,
                                                                }}
                                                            />
                                                        </div>
                                                        <span className="text-[12px] text-slate-400 w-6 text-right tabular-nums">{count}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className={`${card} p-5`}>
                                        <h3 className="text-[15px] font-semibold text-slate-800 mb-4">System Resources</h3>
                                        <div className="space-y-3.5">
                                            <ResourceBar label="Memory" used={systemInfo.memory.usedMB} total={systemInfo.memory.totalMB} unit="MB" />
                                            <ResourceBar label="Database" used={systemInfo.database.sizeMB} total={200} unit="MB" />
                                            <ResourceBar label="Uploads" used={systemInfo.uploads.sizeMB} total={200} unit="MB" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'users' && (
                            <div className={`${card} overflow-hidden animate-fade-in`}>
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-slate-50/80 border-b border-slate-200/70">
                                            <tr>
                                                <th className={th}>User</th>
                                                <th className={th}>Role</th>
                                                <th className={th}>Applications</th>
                                                <th className={th}>Resumes</th>
                                                <th className={th}>Joined</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {users.map(user => (
                                                <tr key={user.id} className="hover:bg-slate-50/70 transition-colors">
                                                    <td className="px-5 py-3.5">
                                                        <div className="text-[13px] font-medium text-slate-800">{user.name || 'No name'}</div>
                                                        <div className="text-[12px] text-slate-500">{user.email}</div>
                                                    </td>
                                                    <td className="px-5 py-3.5">
                                                        <span className={`px-2 py-0.5 rounded-md text-[11px] font-medium ${user.isAdmin
                                                            ? 'bg-[#e8f6f9] text-[#0e4a58] border border-[#bfe0e6]'
                                                            : 'bg-slate-100 text-slate-600 border border-slate-200'
                                                            }`}>
                                                            {user.isAdmin ? 'Admin' : 'User'}
                                                        </span>
                                                    </td>
                                                    <td className={`${td} tabular-nums`}>{user._count.applications}</td>
                                                    <td className={`${td} tabular-nums`}>{user._count.resumes}</td>
                                                    <td className={`${td} text-slate-400`}>{new Date(user.createdAt).toLocaleDateString()}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {activeTab === 'logs' && (
                            <div className={`${card} overflow-hidden animate-fade-in`}>
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-slate-50/80 border-b border-slate-200/70">
                                            <tr>
                                                <th className={th}>Time</th>
                                                <th className={th}>Admin</th>
                                                <th className={th}>Action</th>
                                                <th className={th}>IP</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {logs.map(log => (
                                                <tr key={log.id} className="hover:bg-slate-50/70 transition-colors">
                                                    <td className={`${td} text-slate-400 whitespace-nowrap`}>
                                                        {new Date(log.createdAt).toLocaleString()}
                                                    </td>
                                                    <td className={td}>{log.admin.email}</td>
                                                    <td className="px-5 py-3.5">
                                                        <span className="px-2 py-0.5 bg-slate-100 border border-slate-200 rounded-md text-slate-600 text-[11px] font-mono">
                                                            {log.action}
                                                        </span>
                                                    </td>
                                                    <td className={`${td} font-mono text-slate-400`}>{log.ip}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

/** Soft tinted chips instead of the old gradient cards — the theme deliberately avoids colored glows. */
const TONES: Record<string, string> = {
    brand: 'bg-[#e8f6f9] text-[#0e5a6e] border-[#bfe0e6]',
    slate: 'bg-slate-100 text-slate-600 border-slate-200',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    amber: 'bg-amber-50 text-amber-600 border-amber-100',
};

function StatCard({ icon: Icon, label, value, sub, tone }: {
    icon: ElementType; label: string; value: string | number; sub: string; tone: keyof typeof TONES | string;
}) {
    return (
        <div className={`${card} p-5`}>
            <div className="flex items-start justify-between mb-3">
                <span className="text-[12px] font-medium text-slate-500">{label}</span>
                <div className={`w-8 h-8 rounded-lg border flex items-center justify-center ${TONES[tone] ?? TONES.slate}`}>
                    <Icon className="w-4 h-4" />
                </div>
            </div>
            <div className="text-[24px] font-semibold text-slate-800 tracking-tight tabular-nums leading-none mb-1.5">{value}</div>
            <div className="text-[12px] text-slate-400">{sub}</div>
        </div>
    );
}

function ResourceBar({ label, used, total, unit }: { label: string; used: number; total: number; unit: string }) {
    const percent = total ? Math.min((used / total) * 100, 100) : 0;
    const fill = percent > 80 ? 'bg-rose-500' : percent > 60 ? 'bg-amber-500' : 'bg-emerald-500';
    return (
        <div>
            <div className="flex justify-between text-[12.5px] mb-1.5">
                <span className="text-slate-600">{label}</span>
                <span className="text-slate-400 tabular-nums">{used} / {total} {unit}</span>
            </div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${fill}`} style={{ width: `${percent}%` }} />
            </div>
        </div>
    );
}
