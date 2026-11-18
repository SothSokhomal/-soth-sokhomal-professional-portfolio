import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { X, ShieldCheck, FileText, CheckCircle2, Lock, Scale, HelpCircle } from 'lucide-react';

export const LegalModal: React.FC = () => {
  const { legalModal, setLegalModal } = usePortfolio();

  if (!legalModal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-ux-overlay"
      style={{ backgroundColor: 'rgba(34, 40, 64, 0.85)' }}
      onClick={() => setLegalModal(null)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div
        className="relative w-full max-w-2xl border overflow-hidden my-8 max-h-[90vh] flex flex-col animate-ux-modal"
        style={{
          backgroundColor: '#F1EBDF',
          borderColor: '#B5A993',
          borderWidth: '2px',
          borderRadius: '2px',
          color: '#222840',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div
          className="p-4 sm:p-5 border-b flex items-center justify-between"
          style={{
            backgroundColor: '#222840',
            borderColor: '#B5A993',
            color: '#FFFFFF',
          }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="p-1.5 border"
              style={{
                backgroundColor: '#323A5C',
                borderColor: '#3A4160',
                color: '#E3A41B',
                borderRadius: '2px',
              }}
            >
              {legalModal === 'privacy' ? (
                <ShieldCheck className="w-5 h-5" />
              ) : (
                <FileText className="w-5 h-5" />
              )}
            </div>
            <div>
              <h2
                id="legal-modal-title"
                className="text-lg sm:text-xl font-bold tracking-tight text-white"
                style={{ fontFamily: "'Besley', Georgia, serif" }}
              >
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h2>
              <p className="text-[11px] text-[#D6CCBA] font-medium">
                Plain words • Last updated November 2026
              </p>
            </div>
          </div>

          <button
            onClick={() => setLegalModal(null)}
            className="p-2 border transition-colors cursor-pointer"
            style={{
              backgroundColor: '#323A5C',
              borderColor: '#3A4160',
              color: '#FFFFFF',
              borderRadius: '2px',
            }}
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div
          className="flex border-b px-4 sm:px-6 pt-3 gap-2"
          style={{ backgroundColor: '#E3D7C6', borderColor: '#B5A993' }}
        >
          <button
            type="button"
            onClick={() => setLegalModal('privacy')}
            className="px-4 py-2 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer"
            style={{
              borderColor: legalModal === 'privacy' ? '#222840' : 'transparent',
              color: legalModal === 'privacy' ? '#222840' : '#5A637A',
              fontFamily: "'Atkinson Hyperlegible', sans-serif",
            }}
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => setLegalModal('terms')}
            className="px-4 py-2 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer"
            style={{
              borderColor: legalModal === 'terms' ? '#222840' : 'transparent',
              color: legalModal === 'terms' ? '#222840' : '#5A637A',
              fontFamily: "'Atkinson Hyperlegible', sans-serif",
            }}
          >
            Terms of Service
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div
          className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm leading-relaxed"
          style={{ fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
        >
          {legalModal === 'privacy' ? (
            /* PRIVACY POLICY CONTENT */
            <div className="space-y-6">
              <div
                className="p-4 border"
                style={{
                  backgroundColor: '#E3D7C6',
                  borderColor: '#B5A993',
                  borderRadius: '2px',
                }}
              >
                <p className="font-bold text-sm text-[#222840]">
                  Summary: I respect your privacy. I do not track you, sell your information, or use advertising cookies.
                </p>
              </div>

              {/* Section 1 */}
              <div className="space-y-2">
                <h3
                  className="text-base font-bold text-[#222840] flex items-center gap-2"
                  style={{ fontFamily: "'Besley', Georgia, serif" }}
                >
                  <Lock className="w-4 h-4 text-[#E3A41B]" />
                  <span>1. Information I Collect</span>
                </h3>
                <p className="text-[#3A4160]">
                  When you send a message through the contact form, I receive:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-[#222840]">
                  <li>Your name</li>
                  <li>Your email address</li>
                  <li>Your message content</li>
                  <li>Your optional Telegram handle (if provided)</li>
                </ul>
                <p className="text-[#3A4160]">
                  I collect this information only when you submit it directly.
                </p>
              </div>

              {/* Section 2 */}
              <div className="space-y-2">
                <h3
                  className="text-base font-bold text-[#222840] flex items-center gap-2"
                  style={{ fontFamily: "'Besley', Georgia, serif" }}
                >
                  <CheckCircle2 className="w-4 h-4 text-[#E3A41B]" />
                  <span>2. How I Use Your Information</span>
                </h3>
                <p className="text-[#222840]">
                  I use your details only to reply to your inquiry, discussion, or job opportunity.
                </p>
                <p className="text-[#3A4160]">
                  I will never sell, rent, or share your contact information with anyone.
                </p>
              </div>

              {/* Section 3 */}
              <div className="space-y-2">
                <h3
                  className="text-base font-bold text-[#222840] flex items-center gap-2"
                  style={{ fontFamily: "'Besley', Georgia, serif" }}
                >
                  <ShieldCheck className="w-4 h-4 text-[#E3A41B]" />
                  <span>3. Cookies and Tracking</span>
                </h3>
                <p className="text-[#222840]">
                  This website does not use tracking cookies, analytics pixels, or advertising trackers.
                </p>
                <p className="text-[#3A4160]">
                  Your browsing activity is not recorded or shared across the web.
                </p>
              </div>

              {/* Section 4 */}
              <div className="space-y-2">
                <h3
                  className="text-base font-bold text-[#222840] flex items-center gap-2"
                  style={{ fontFamily: "'Besley', Georgia, serif" }}
                >
                  <HelpCircle className="w-4 h-4 text-[#E3A41B]" />
                  <span>4. Your Rights &amp; Data Deletion</span>
                </h3>
                <p className="text-[#222840]">
                  You have the right to request a copy of the messages you sent, or ask me to delete them at any time.
                </p>
                <p className="text-[#3A4160]">
                  To delete your data, email me at{' '}
                  <a
                    href="mailto:soth.vannakrothchansokhomal@gmail.com"
                    className="font-bold underline text-[#222840] hover:text-[#E3A41B]"
                  >
                    soth.vannakrothchansokhomal@gmail.com
                  </a>
                  .
                </p>
              </div>
            </div>
          ) : (
            /* TERMS OF SERVICE CONTENT */
            <div className="space-y-6">
              <div
                className="p-4 border"
                style={{
                  backgroundColor: '#E3D7C6',
                  borderColor: '#B5A993',
                  borderRadius: '2px',
                }}
              >
                <p className="font-bold text-sm text-[#222840]">
                  Summary: This is my personal engineering portfolio. You are welcome to review my work and try the live project demos.
                </p>
              </div>

              {/* Section 1 */}
              <div className="space-y-2">
                <h3
                  className="text-base font-bold text-[#222840] flex items-center gap-2"
                  style={{ fontFamily: "'Besley', Georgia, serif" }}
                >
                  <Scale className="w-4 h-4 text-[#E3A41B]" />
                  <span>1. Purpose of This Website</span>
                </h3>
                <p className="text-[#222840]">
                  This website showcases my software engineering projects, academic coursework, and technical skills. It is created for recruiters, collaborators, and mentors.
                </p>
              </div>

              {/* Section 2 */}
              <div className="space-y-2">
                <h3
                  className="text-base font-bold text-[#222840] flex items-center gap-2"
                  style={{ fontFamily: "'Besley', Georgia, serif" }}
                >
                  <FileText className="w-4 h-4 text-[#E3A41B]" />
                  <span>2. Intellectual Property</span>
                </h3>
                <p className="text-[#222840]">
                  Open-source project code on my GitHub repository is shared under standard open licenses (such as MIT).
                </p>
                <p className="text-[#3A4160]">
                  The design of this portfolio, written case studies, and personal portraits are owned by Soth Vannak RothChansokhomal.
                </p>
              </div>

              {/* Section 3 */}
              <div className="space-y-2">
                <h3
                  className="text-base font-bold text-[#222840] flex items-center gap-2"
                  style={{ fontFamily: "'Besley', Georgia, serif" }}
                >
                  <CheckCircle2 className="w-4 h-4 text-[#E3A41B]" />
                  <span>3. Project Demos &amp; Accuracy</span>
                </h3>
                <p className="text-[#222840]">
                  I work to keep project details and demo links accurate. Project code and live demos are provided as-is for demonstration.
                </p>
              </div>

              {/* Section 4 */}
              <div className="space-y-2">
                <h3
                  className="text-base font-bold text-[#222840] flex items-center gap-2"
                  style={{ fontFamily: "'Besley', Georgia, serif" }}
                >
                  <HelpCircle className="w-4 h-4 text-[#E3A41B]" />
                  <span>4. Questions &amp; Contact</span>
                </h3>
                <p className="text-[#3A4160]">
                  If you have questions about these terms or want to discuss a project, email me at{' '}
                  <a
                    href="mailto:soth.vannakrothchansokhomal@gmail.com"
                    className="font-bold underline text-[#222840] hover:text-[#E3A41B]"
                  >
                    soth.vannakrothchansokhomal@gmail.com
                  </a>
                  .
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div
          className="p-4 border-t flex items-center justify-between"
          style={{
            backgroundColor: '#E3D7C6',
            borderColor: '#B5A993',
          }}
        >
          <span className="text-xs text-[#3A4160]">
            Soth Vannak RothChansokhomal • Phnom Penh, Cambodia
          </span>
          <button
            onClick={() => setLegalModal(null)}
            className="px-5 py-2 text-xs sm:text-sm font-bold border transition-colors cursor-pointer"
            style={{
              backgroundColor: '#222840',
              borderColor: '#222840',
              color: '#FFFFFF',
              borderRadius: '2px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#E3A41B';
              e.currentTarget.style.borderColor = '#E3A41B';
              e.currentTarget.style.color = '#222840';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#222840';
              e.currentTarget.style.borderColor = '#222840';
              e.currentTarget.style.color = '#FFFFFF';
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
