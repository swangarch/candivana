import { ArrowLeft, Shield, Mail, Calendar, Database, Lock, Eye } from 'lucide-react';

interface PrivacyPolicyProps {
    onBack: () => void;
}

const BRAND = '#0e5a6e';

/** Shared bullet — keeps every list on these legal pages rendering identically. */
function Bullet({ children }: { children: React.ReactNode }) {
    return (
        <li className="flex items-start gap-2">
            <span className="mt-[7px] w-[3px] h-[3px] rounded-full flex-shrink-0" style={{ backgroundColor: BRAND }} />
            <span>{children}</span>
        </li>
    );
}

/** Section heading — matches the h2 pattern used across Settings/Profile. */
function SectionTitle({ icon: Icon, children }: { icon?: React.ElementType; children: React.ReactNode }) {
    return (
        <h2 className="text-[15px] font-semibold text-slate-800 flex items-center gap-2 mb-3">
            {Icon && <Icon className="w-[17px] h-[17px]" style={{ color: BRAND }} />}
            {children}
        </h2>
    );
}

export function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
    return (
        <div className="h-full overflow-y-auto board-surface">
            <div className="max-w-3xl mx-auto px-6 py-8">
                {/* Header */}
                <div className="mb-6 flex items-center gap-3">
                    <button
                        onClick={onBack}
                        className="p-2 rounded-lg bg-white/80 hover:bg-white border border-slate-200/70 hover:border-[#9fcdd6] transition-all"
                    >
                        <ArrowLeft className="w-4 h-4 text-slate-600" />
                    </button>
                    <div>
                        <h1 className="text-xl font-semibold text-[#0e4a58] flex items-center gap-2">
                            <Shield className="w-[18px] h-[18px]" style={{ color: BRAND }} />
                            Privacy Policy
                        </h1>
                        <p className="text-slate-500 text-[12.5px]">Last updated: December 4, 2025</p>
                    </div>
                </div>

                {/* Content */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/70 p-6 shadow-card space-y-7 text-[12.5px] text-slate-600 leading-relaxed">
                    {/* Introduction */}
                    <section>
                        <SectionTitle>Introduction</SectionTitle>
                        <p>
                            Welcome to Candivana. We respect your privacy and are committed to protecting your personal data.
                            This privacy policy explains how we collect, use, and safeguard your information when you use our job application tracking service.
                        </p>
                    </section>

                    {/* Data We Collect */}
                    <section>
                        <SectionTitle icon={Database}>Data We Collect</SectionTitle>
                        <div className="space-y-4">
                            <div>
                                <h3 className="text-[13px] font-semibold text-slate-700 mb-1.5">Account Information</h3>
                                <ul className="space-y-1.5">
                                    <Bullet>Email address (for authentication)</Bullet>
                                    <Bullet>Name (optional, for personalization)</Bullet>
                                    <Bullet>Password (encrypted and hashed)</Bullet>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-[13px] font-semibold text-slate-700 mb-1.5">Application Data</h3>
                                <ul className="space-y-1.5">
                                    <Bullet>Company names and job positions</Bullet>
                                    <Bullet>Application dates and statuses</Bullet>
                                    <Bullet>Notes and custom fields you create</Bullet>
                                    <Bullet>Uploaded documents (CV, cover letters)</Bullet>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-[13px] font-semibold text-slate-700 mb-1.5">Usage Data</h3>
                                <ul className="space-y-1.5">
                                    <Bullet>Login timestamps</Bullet>
                                    <Bullet>Feature usage patterns</Bullet>
                                    <Bullet>Browser type and version</Bullet>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* How We Use Your Data */}
                    <section>
                        <SectionTitle icon={Eye}>How We Use Your Data</SectionTitle>
                        <ul className="space-y-1.5">
                            <Bullet>To provide and maintain our service</Bullet>
                            <Bullet>To notify you about changes to our service</Bullet>
                            <Bullet>To provide customer support</Bullet>
                            <Bullet>To analyze usage and improve our service</Bullet>
                            <Bullet>To detect and prevent technical issues</Bullet>
                        </ul>
                    </section>

                    {/* Data Security */}
                    <section>
                        <SectionTitle icon={Lock}>Data Security</SectionTitle>
                        <p>
                            We implement appropriate technical and organizational security measures to protect your personal data against
                            unauthorized access, alteration, disclosure, or destruction. This includes:
                        </p>
                        <ul className="mt-3 space-y-1.5">
                            <Bullet>Encrypted password storage using bcrypt</Bullet>
                            <Bullet>Secure HTTPS connections</Bullet>
                            <Bullet>Regular security updates and patches</Bullet>
                            <Bullet>Access controls and authentication</Bullet>
                        </ul>
                    </section>

                    {/* Your Rights (GDPR) */}
                    <section>
                        <SectionTitle>Your Rights Under GDPR</SectionTitle>
                        <p className="mb-3">
                            If you are in the European Economic Area (EEA), you have the following data protection rights:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {[
                                { title: 'Right to Access', body: 'You can request a copy of your personal data at any time via the Settings page.' },
                                { title: 'Right to Rectification', body: 'You can update your personal information in your Profile settings.' },
                                { title: 'Right to Erasure', body: 'You can delete your account and all associated data via Settings → Delete Account.' },
                                { title: 'Right to Data Portability', body: 'You can export all your data in JSON format via Settings → Export Data.' },
                            ].map(right => (
                                <div key={right.title} className="p-3.5 rounded-xl bg-[#e8f6f9] border border-[#bfe0e6]">
                                    <h3 className="text-[13px] font-semibold text-[#0e4a58] mb-1">{right.title}</h3>
                                    <p className="text-[12px] text-slate-600">{right.body}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Cookies */}
                    <section>
                        <SectionTitle>Cookies</SectionTitle>
                        <p className="mb-3">
                            We use cookies and similar tracking technologies to track activity on our service. Cookies are files with a small amount of data.
                        </p>
                        <ul className="space-y-1.5">
                            <Bullet><span className="font-semibold text-slate-700">Essential Cookies:</span> Required for authentication and basic functionality</Bullet>
                            <Bullet><span className="font-semibold text-slate-700">Preference Cookies:</span> Remember your settings and preferences</Bullet>
                        </ul>
                    </section>

                    {/* Contact */}
                    <section>
                        <SectionTitle icon={Mail}>Contact Us</SectionTitle>
                        <p>
                            If you have any questions about this Privacy Policy or wish to exercise your data protection rights, please contact us at:
                        </p>
                        <div className="mt-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                            <p className="text-[13px] font-medium text-slate-700">Email: privacy@candivana.example.com</p>
                        </div>
                    </section>

                    {/* Changes to Policy */}
                    <section>
                        <SectionTitle icon={Calendar}>Changes to This Policy</SectionTitle>
                        <p>
                            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page
                            and updating the "Last updated" date. You are advised to review this Privacy Policy periodically for any changes.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
