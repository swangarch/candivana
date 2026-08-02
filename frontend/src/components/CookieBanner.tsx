import { useState, useEffect } from 'react';
import { X, Cookie, Shield } from 'lucide-react';

interface CookieBannerProps {
    onNavigateToPrivacy: () => void;
}

const BRAND = '#0e5a6e';

export function CookieBanner({ onNavigateToPrivacy }: CookieBannerProps) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Check if user has already made a choice
        const consent = localStorage.getItem('cookieConsent');
        if (!consent) {
            setIsVisible(true);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookieConsent', 'accepted');
        localStorage.setItem('cookieConsentDate', new Date().toISOString());
        setIsVisible(false);
    };

    const handleDecline = () => {
        localStorage.setItem('cookieConsent', 'declined');
        localStorage.setItem('cookieConsentDate', new Date().toISOString());
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-4 animate-fade-in">
            <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-sm rounded-2xl border border-slate-200/70 shadow-pop p-5">
                <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div
                        className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: BRAND }}
                    >
                        <Cookie className="w-[20px] h-[20px] text-white" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                        <h3 className="text-[15px] font-semibold text-slate-800 flex items-center gap-2 mb-1">
                            <Shield className="w-[17px] h-[17px]" style={{ color: BRAND }} />
                            We Value Your Privacy
                        </h3>
                        <p className="text-[12.5px] text-slate-500 leading-relaxed mb-4">
                            We use cookies to enhance your experience, analyze site usage, and remember your preferences.
                            By clicking "Accept", you consent to our use of cookies. You can manage your preferences anytime in settings.
                        </p>
                        <div className="flex flex-wrap items-center gap-2.5">
                            <button
                                onClick={handleAccept}
                                className="px-4 py-2 text-[12.5px] bg-[#0e5a6e] hover:bg-[#0c4c5d] text-white rounded-lg font-medium transition-colors"
                            >
                                Accept All
                            </button>
                            <button
                                onClick={handleDecline}
                                className="px-4 py-2 text-[12.5px] bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg font-medium transition-colors"
                            >
                                Decline Optional
                            </button>
                            <button
                                onClick={onNavigateToPrivacy}
                                className="px-2 py-2 text-[12.5px] font-medium hover:underline underline-offset-2 transition-colors"
                                style={{ color: BRAND }}
                            >
                                Privacy Policy
                            </button>
                        </div>
                    </div>

                    {/* Close button */}
                    <button
                        onClick={handleDecline}
                        className="flex-shrink-0 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                        aria-label="Close"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
