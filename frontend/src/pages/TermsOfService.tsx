import { ArrowLeft, FileText, AlertCircle, Ban, Scale } from 'lucide-react';

interface TermsOfServiceProps {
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

export function TermsOfService({ onBack }: TermsOfServiceProps) {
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
                            <FileText className="w-[18px] h-[18px]" style={{ color: BRAND }} />
                            Terms of Service
                        </h1>
                        <p className="text-slate-500 text-[12.5px]">Last updated: December 4, 2025</p>
                    </div>
                </div>

                {/* Content */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/70 p-6 shadow-card space-y-7 text-[12.5px] text-slate-600 leading-relaxed">
                    {/* Acceptance */}
                    <section>
                        <SectionTitle>1. Acceptance of Terms</SectionTitle>
                        <p>
                            By accessing and using Candivana ("the Service"), you accept and agree to be bound by the terms and provisions of this agreement.
                            If you do not agree to these terms, please do not use the Service.
                        </p>
                    </section>

                    {/* Description */}
                    <section>
                        <SectionTitle>2. Description of Service</SectionTitle>
                        <p className="mb-3">
                            Candivana is a self-hosted job application tracking tool that helps you organize and manage your job search process.
                            The Service allows you to:
                        </p>
                        <ul className="space-y-1.5">
                            <Bullet>Track job applications across different stages</Bullet>
                            <Bullet>Store application-related documents</Bullet>
                            <Bullet>View analytics and statistics</Bullet>
                            <Bullet>Manage your job search timeline</Bullet>
                        </ul>
                    </section>

                    {/* User Accounts */}
                    <section>
                        <SectionTitle>3. User Accounts</SectionTitle>
                        <div className="space-y-3">
                            <p>When you create an account with us, you must provide accurate, complete, and current information.</p>
                            <p>You are responsible for:</p>
                            <ul className="space-y-1.5">
                                <Bullet>Safeguarding your password</Bullet>
                                <Bullet>All activities that occur under your account</Bullet>
                                <Bullet>Notifying us immediately of any unauthorized use</Bullet>
                            </ul>
                        </div>
                    </section>

                    {/* Acceptable Use */}
                    <section>
                        <SectionTitle icon={AlertCircle}>4. Acceptable Use</SectionTitle>
                        <p className="mb-3">You agree not to use the Service to:</p>
                        <div className="space-y-2">
                            {[
                                'Violate any applicable laws or regulations',
                                'Infringe upon the rights of others',
                                'Transmit any harmful code or malware',
                                'Attempt to gain unauthorized access to the Service',
                            ].map(rule => (
                                <div key={rule} className="p-3 rounded-xl bg-rose-50 border border-rose-100 flex items-start gap-2.5">
                                    <Ban className="w-4 h-4 text-rose-500 flex-shrink-0 mt-[1px]" />
                                    <span className="text-slate-700">{rule}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Intellectual Property */}
                    <section>
                        <SectionTitle>5. Intellectual Property</SectionTitle>
                        <p className="mb-3">
                            The Service and its original content, features, and functionality are owned by Candivana and are protected by international copyright,
                            trademark, patent, trade secret, and other intellectual property laws.
                        </p>
                        <p>
                            Your data and content remain yours. We claim no intellectual property rights over the material you provide to the Service.
                        </p>
                    </section>

                    {/* Termination */}
                    <section>
                        <SectionTitle>6. Termination</SectionTitle>
                        <p className="mb-3">
                            We may terminate or suspend your account immediately, without prior notice or liability, for any reason, including if you breach the Terms.
                        </p>
                        <p>
                            Upon termination, your right to use the Service will immediately cease. You may delete your account at any time through the Settings page.
                        </p>
                    </section>

                    {/* Limitation of Liability */}
                    <section>
                        <SectionTitle>7. Limitation of Liability</SectionTitle>
                        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200">
                            <p className="text-slate-700">
                                The Service is provided "as is" and "as available" without any warranties of any kind. We do not guarantee that the Service will be
                                uninterrupted, timely, secure, or error-free. In no event shall Candivana be liable for any indirect, incidental, special, consequential,
                                or punitive damages.
                            </p>
                        </div>
                    </section>

                    {/* Changes to Terms */}
                    <section>
                        <SectionTitle>8. Changes to Terms</SectionTitle>
                        <p>
                            We reserve the right to modify or replace these Terms at any time. We will provide notice of any material changes by posting the new Terms
                            on this page and updating the "Last updated" date. Your continued use of the Service after any changes constitutes acceptance of the new Terms.
                        </p>
                    </section>

                    {/* Governing Law */}
                    <section>
                        <SectionTitle icon={Scale}>9. Governing Law</SectionTitle>
                        <p>
                            These Terms shall be governed and construed in accordance with the laws of the European Union and applicable local laws,
                            without regard to its conflict of law provisions.
                        </p>
                    </section>

                    {/* Contact */}
                    <section>
                        <SectionTitle>10. Contact Information</SectionTitle>
                        <p className="mb-3">
                            If you have any questions about these Terms, please contact us:
                        </p>
                        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                            <p className="text-[13px] font-medium text-slate-700">Email: legal@candivana.example.com</p>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
