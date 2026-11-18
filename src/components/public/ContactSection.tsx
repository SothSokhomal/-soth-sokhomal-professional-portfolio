import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { api } from '../../lib/api';
import { Mail, MessageSquare, User, AtSign, CheckCircle2, Loader2, Phone, MapPin, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon, FacebookIcon } from '../common/BrandIcons';
import confetti from 'canvas-confetti';

export const ContactSection: React.FC = () => {
  const { settings, addToast } = usePortfolio();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    telegram: '',
    message: '',
    honeypot: '',
    website: '',
    timestamp: Date.now(),
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      addToast('warning', 'Missing Fields', 'Please complete all required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      addToast('error', 'Invalid Email', 'Please provide a valid email format.');
      return;
    }

    setIsSubmitting(true);
    addToast('info', 'Sending Message', 'Transmitting your inquiry...', 2000);

    try {
      const res = await api.sendMessage(formData);

      if (res.success) {
        setIsSuccess(true);
        addToast('success', 'Message Dispatched', 'Thank you! I will respond promptly.');
        
        confetti({
          particleCount: 75,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#222840', '#E3A41B', '#10b981'],
        });

        setFormData({
          name: '',
          email: '',
          subject: '',
          telegram: '',
          message: '',
          honeypot: '',
          website: '',
          timestamp: Date.now(),
        });
      }
    } catch (err: any) {
      addToast('error', 'Notice', err.message || 'Error sending message. Please reach out directly via Email or LinkedIn.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative bg-[#E3D7C6] border-t-2 border-[#B5A993]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Strong Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F1EBDF] text-[#222840] font-mono text-xs font-bold uppercase tracking-wider mb-3 border border-[#B5A993]">
            <Mail className="w-4 h-4 text-[#222840]" />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#222840] tracking-tight leading-tight">
            Contact Me
          </h2>
          <p className="mt-2 text-base font-medium text-[#222840]">
            Have an internship opportunity, project collaboration, or question? Send a message or connect through direct channels below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Direct Channels Panel */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#F1EBDF] p-6 sm:p-7 border-2 border-[#B5A993] space-y-5">
              <h3 className="text-lg font-bold text-[#222840] tracking-tight border-b-2 border-[#B5A993] pb-3">
                Direct Channels
              </h3>

              <div className="space-y-3 text-sm">
                {/* Email Channel */}
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-3 p-3.5 bg-white hover:bg-[#E3D7C6] border-2 border-[#B5A993] hover:border-[#222840] text-[#222840] transition-colors"
                >
                  <div className="p-2.5 bg-[#222840] text-[#E3A41B] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-xs font-bold text-[#222840] uppercase tracking-wider">Email Address</div>
                    <div className="text-sm font-extrabold text-[#222840] truncate">{settings.email}</div>
                  </div>
                </a>

                {/* Phone & Telegram Channel */}
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 p-3.5 bg-white hover:bg-[#E3D7C6] border-2 border-[#B5A993] hover:border-[#222840] text-[#222840] transition-colors"
                >
                  <div className="p-2.5 bg-[#222840] text-[#E3A41B] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#222840] uppercase tracking-wider">Phone & Telegram</div>
                    <div className="text-sm font-extrabold text-[#222840]">{settings.phone}</div>
                  </div>
                </a>

                {/* Location Channel */}
                <div className="flex items-center gap-3 p-3.5 bg-white border-2 border-[#B5A993] text-[#222840]">
                  <div className="p-2.5 bg-[#222840] text-[#E3A41B] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#222840] uppercase tracking-wider">Location</div>
                    <div className="text-sm font-extrabold text-[#222840]">{settings.location}</div>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t-2 border-[#B5A993]">
                <div className="text-xs font-bold uppercase tracking-wider text-[#222840] mb-3">
                  Professional Profiles
                </div>
                <div className="flex items-center gap-2.5">
                  <a
                    href={settings.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white hover:bg-[#222840] text-[#222840] hover:text-[#E3A41B] border-2 border-[#B5A993] hover:border-[#222840] transition-colors"
                    title="GitHub"
                    aria-label="GitHub Profile"
                  >
                    <GithubIcon className="w-5 h-5" />
                  </a>
                  <a
                    href={settings.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white hover:bg-[#222840] text-[#222840] hover:text-[#E3A41B] border-2 border-[#B5A993] hover:border-[#222840] transition-colors"
                    title="LinkedIn"
                    aria-label="LinkedIn Profile"
                  >
                    <LinkedinIcon className="w-5 h-5" />
                  </a>
                  <a
                    href={settings.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white hover:bg-[#222840] text-[#222840] hover:text-[#E3A41B] border-2 border-[#B5A993] hover:border-[#222840] transition-colors"
                    title="Instagram"
                    aria-label="Instagram Profile"
                  >
                    <InstagramIcon className="w-5 h-5" />
                  </a>
                  <a
                    href={settings.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white hover:bg-[#222840] text-[#222840] hover:text-[#E3A41B] border-2 border-[#B5A993] hover:border-[#222840] transition-colors"
                    title="Facebook"
                    aria-label="Facebook Profile"
                  >
                    <FacebookIcon className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-[#F1EBDF] p-6 sm:p-8 border-2 border-[#B5A993]">
              <h3 className="text-lg font-bold text-[#222840] tracking-tight border-b-2 border-[#B5A993] pb-3 mb-5">
                Send a Message
              </h3>
              
              {isSuccess ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-14 h-14 bg-[#222840] text-[#E3A41B] border-2 border-[#222840] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#222840]">Message Sent Successfully</h3>
                  <p className="text-sm font-medium text-[#222840] max-w-sm mx-auto">
                    Thank you for reaching out. Rose has received your message and will respond promptly to your email.
                  </p>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="mt-4 px-6 py-2.5 text-sm font-bold text-white bg-[#222840] hover:bg-[#323A5C] border-2 border-[#222840] cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Invisible Honeypots for Anti-Spam */}
                  <div className="hidden" aria-hidden="true" style={{ display: 'none', visibility: 'hidden' }}>
                    <input
                      type="text"
                      name="honeypot"
                      value={formData.honeypot}
                      onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                    <input
                      type="url"
                      name="website"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name Field */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#222840] uppercase tracking-wider flex items-center gap-1.5">
                        <User className="w-4 h-4 text-[#222840]" />
                        <span>Your Name (Required)</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-white border-2 border-[#B5A993] focus:border-[#222840] px-3.5 py-2.5 text-sm font-semibold text-[#222840] placeholder:text-[#5d738a] focus:outline-none"
                      />
                    </div>

                    {/* Email Field */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#222840] uppercase tracking-wider flex items-center gap-1.5">
                        <AtSign className="w-4 h-4 text-[#222840]" />
                        <span>Your Email (Required)</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white border-2 border-[#B5A993] focus:border-[#222840] px-3.5 py-2.5 text-sm font-semibold text-[#222840] placeholder:text-[#5d738a] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Telegram Handle */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#222840] uppercase tracking-wider flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <Send className="w-4 h-4 text-[#222840]" />
                          <span>Telegram Handle</span>
                        </span>
                        <span className="text-[11px] font-semibold text-[#5d738a]">Optional</span>
                      </label>
                      <input
                        type="text"
                        placeholder="@username or phone"
                        value={formData.telegram}
                        onChange={(e) => setFormData({ ...formData, telegram: e.target.value })}
                        className="w-full bg-white border-2 border-[#B5A993] focus:border-[#222840] px-3.5 py-2.5 text-sm font-semibold text-[#222840] placeholder:text-[#5d738a] focus:outline-none"
                      />
                    </div>

                    {/* Subject Field */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#222840] uppercase tracking-wider flex items-center gap-1.5">
                        <MessageSquare className="w-4 h-4 text-[#222840]" />
                        <span>Subject (Required)</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Software Developer Opportunity"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full bg-white border-2 border-[#B5A993] focus:border-[#222840] px-3.5 py-2.5 text-sm font-semibold text-[#222840] placeholder:text-[#5d738a] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#222840] uppercase tracking-wider flex items-center gap-1.5">
                      <Send className="w-4 h-4 text-[#222840]" />
                      <span>Message (Required)</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Share project scope, opportunity details, or questions..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-white border-2 border-[#B5A993] focus:border-[#222840] p-3.5 text-sm font-semibold text-[#222840] placeholder:text-[#5d738a] focus:outline-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    id="contact-submit-btn"
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-extrabold text-white bg-[#222840] hover:bg-[#323A5C] border-2 border-[#222840] cursor-pointer transition-colors"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 text-[#E3A41B]" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
