import React, { useState } from 'react';
import { Mail, Phone, Github, Youtube, Instagram, Copy, Check, Send, Sparkles, MessageSquare } from 'lucide-react';

export const Contact: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    // Smooth reset
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 400);
  };

  const contactMethods = [
    {
      id: 'email',
      icon: <Mail className="w-5 h-5 text-cyan-400" />,
      label: 'Direct Email',
      value: 'mrviswakarmaengineer@gmail.com',
      actionLabel: 'Send Email',
      actionHref: 'mailto:mrviswakarmaengineer@gmail.com',
      copyValue: 'mrviswakarmaengineer@gmail.com',
    },
    {
      id: 'phone',
      icon: <Phone className="w-5 h-5 text-emerald-400" />,
      label: 'Phone / WhatsApp',
      value: '+91 94415 21459',
      actionLabel: 'Call / WhatsApp',
      actionHref: 'tel:+919441521459',
      copyValue: '+919441521459',
    },
    {
      id: 'github',
      icon: <Github className="w-5 h-5 text-slate-200" />,
      label: 'GitHub Repositories',
      value: 'mrviswakarmaengineer-code',
      actionLabel: 'Open GitHub',
      actionHref: 'https://github.com/mrviswakarmaengineer-code',
      copyValue: 'https://github.com/mrviswakarmaengineer-code',
    },
    {
      id: 'youtube',
      icon: <Youtube className="w-5 h-5 text-red-500" />,
      label: 'YouTube Channel',
      value: 'Mr MLP (@MrMLP786)',
      actionLabel: 'Watch Channel',
      actionHref: 'https://www.youtube.com/@MrMLP786',
      copyValue: 'https://www.youtube.com/@MrMLP786',
    },
    {
      id: 'instagram',
      icon: <Instagram className="w-5 h-5 text-pink-500" />,
      label: 'Instagram Tech Journey',
      value: '@tech_with_sree_akhil',
      actionLabel: 'View Profile',
      actionHref: 'https://www.instagram.com/tech_with_sree_akhil',
      copyValue: 'https://www.instagram.com/tech_with_sree_akhil',
    },
  ];

  return (
    <section id="contact" className="py-24 bg-slate-900/40 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-semibold text-cyan-400 tracking-wider uppercase mb-2">
            Let's Collaborate & Build
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Connect with L Sree Akhil
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Whether you want to discuss robotics, collaborate on Arduino builds, invite me for STEM events, or exchange ideas, feel free to reach out!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Cards (5 items) */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-cyan-400" />
              <span>Direct Channels & Profiles</span>
            </h3>

            {contactMethods.map((method) => {
              const isCopied = copiedField === method.id;
              return (
                <div
                  key={method.id}
                  className="p-4 sm:p-5 bg-slate-900/90 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      {method.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-slate-400 font-medium">{method.label}</div>
                      <div className="text-sm sm:text-base font-bold text-white truncate">
                        {method.value}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <button
                      onClick={() => copyToClipboard(method.copyValue, method.id)}
                      className="p-2 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                      title="Copy to clipboard"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400 font-medium">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>

                    <a
                      href={method.actionHref}
                      target={method.actionHref.startsWith('http') ? '_blank' : undefined}
                      rel={method.actionHref.startsWith('http') ? 'noreferrer' : undefined}
                      className="px-3 py-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 hover:text-cyan-200 border border-cyan-500/30 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer"
                    >
                      {method.actionLabel}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Send Message Interactive Card */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
            <h3 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <span>Send a Quick Message</span>
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Leave a note, project feedback, or inquiry. I'll get back to you promptly!
            </p>

            {formSubmitted ? (
              <div className="p-8 text-center bg-slate-950 rounded-2xl border border-emerald-500/30 space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-white">Message Dispatched!</h4>
                <p className="text-xs text-slate-300 max-w-sm mx-auto">
                  Thank you for getting in touch. Your message has been prepared for delivery to{' '}
                  <span className="text-cyan-300 font-medium">mrviswakarmaengineer@gmail.com</span>.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="mt-3 text-xs text-cyan-400 hover:underline cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Robotics Project Collaboration / Inquiry"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Hi Sree Akhil, loved your Waste Carrying Robot and RobLink app..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 font-bold rounded-xl shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 transition-all cursor-pointer text-xs"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message to Sree Akhil</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
