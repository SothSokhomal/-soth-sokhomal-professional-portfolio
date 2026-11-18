import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Shield, KeyRound, Mail, X, Loader2, Lock } from 'lucide-react';

export const AdminLoginModal: React.FC = () => {
  const { isLoginModalOpen, setIsLoginModalOpen, loginAdmin } = usePortfolio();
  
  const [email, setEmail] = useState('');
  const [pin, setPin] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isLoginModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await loginAdmin(email, pin);
    setIsSubmitting(false);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-ux-overlay"
      style={{ backgroundColor: 'rgba(34, 40, 64, 0.85)' }}
      onClick={() => setIsLoginModalOpen(false)}
    >
      <div
        className="relative w-full max-w-md border p-6 sm:p-8 animate-ux-modal"
        style={{
          backgroundColor: '#F1EBDF',
          borderColor: '#B5A993',
          borderWidth: '2px',
          borderRadius: '2px',
          color: '#222840'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setIsLoginModalOpen(false)}
          className="absolute top-4 right-4 p-2 transition-colors cursor-pointer border"
          style={{
            backgroundColor: '#FFFFFF',
            borderColor: '#B5A993',
            color: '#222840',
            borderRadius: '2px'
          }}
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Icon & Title */}
        <div className="text-center mb-6">
          <div 
            className="w-12 h-12 border flex items-center justify-center mx-auto mb-3"
            style={{
              backgroundColor: '#222840',
              borderColor: '#222840',
              color: '#E3A41B',
              borderRadius: '2px'
            }}
          >
            <Lock className="w-6 h-6" />
          </div>
          <h3 
            className="text-2xl font-bold tracking-tight"
            style={{ color: '#222840', fontFamily: "'Besley', Georgia, serif" }}
          >
            Admin Portal
          </h3>
          <p 
            className="text-xs mt-1"
            style={{ color: '#3A4160', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
          >
            Sign in to manage projects, review inquiries, and update settings.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label 
              className="text-xs font-bold flex items-center gap-1.5"
              style={{ color: '#222840' }}
            >
              <Mail className="w-3.5 h-3.5" style={{ color: '#E3A41B' }} />
              <span>Admin Email / Username</span>
            </label>
            <input
              type="text"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter admin email or username"
              autoComplete="username"
              className="w-full border px-4 py-2.5 text-xs sm:text-sm font-semibold focus:outline-none"
              style={{
                backgroundColor: '#FFFFFF',
                borderColor: '#B5A993',
                borderWidth: '2px',
                borderRadius: '2px',
                color: '#222840'
              }}
            />
          </div>

          <div className="space-y-1.5">
            <label 
              className="text-xs font-bold flex items-center gap-1.5"
              style={{ color: '#222840' }}
            >
              <KeyRound className="w-3.5 h-3.5" style={{ color: '#E3A41B' }} />
              <span>Security Password</span>
            </label>
            <input
              type="password"
              required
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Enter password"
              autoComplete="current-password"
              className="w-full border px-4 py-2.5 text-xs sm:text-sm font-semibold focus:outline-none font-mono"
              style={{
                backgroundColor: '#FFFFFF',
                borderColor: '#B5A993',
                borderWidth: '2px',
                borderRadius: '2px',
                color: '#222840'
              }}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 text-sm font-bold border mt-5 cursor-pointer transition-colors"
            style={{
              backgroundColor: '#222840',
              borderColor: '#222840',
              color: '#FFFFFF',
              borderRadius: '2px',
              borderWidth: '2px'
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
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Verifying Credentials...</span>
              </>
            ) : (
              <>
                <Shield className="w-4 h-4" />
                <span>Unlock Admin Dashboard</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
