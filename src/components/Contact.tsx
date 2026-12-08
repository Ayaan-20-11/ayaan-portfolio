import React, { useState } from 'react';
import { 
  Mail, 
  Copy, 
  Check, 
  Send, 
  MessageSquare, 
  ArrowUpRight,
  MapPin
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const email = 'ayaankapoor2011@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDirectEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(
      subject || `Connecting from Portfolio: ${senderName || 'Inquiry'}`
    )}&body=${encodeURIComponent(
      `Hi Ayaan,\n\n${message}\n\nBest regards,\n${senderName}`
    )}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-zinc-200 dark:border-zinc-800 pb-8">
        <div>
          <div className="flex items-center space-x-2 text-amber-500 font-mono-code text-xs uppercase tracking-widest mb-3">
            <Mail className="w-3.5 h-3.5" />
            <span>08 // Get in Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-zinc-900 dark:text-white tracking-tight">
            Have an idea? <br />
            <span className="text-zinc-600 dark:text-zinc-300">Let's build something.</span>
          </h2>
        </div>
        <p className="text-sm text-zinc-600 dark:text-zinc-300 max-w-md mt-4 md:mt-0 font-normal leading-relaxed">
          Whether you're interested in open-source collaboration, AI research, quantitative modeling, or aviation technology — my inbox is always open.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* LEFT COLUMN: Channels & Direct Email Card */}
        <div className="lg:col-span-5 space-y-6 text-left">
          
          {/* Main Direct Email Card */}
          <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-zinc-200 dark:border-zinc-800 space-y-4">
            <span className="text-xs font-mono-code uppercase tracking-wider text-amber-500 block">
              Direct Contact Channel
            </span>
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-100/80 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
              <span className="text-xs sm:text-sm font-mono-code text-zinc-800 dark:text-zinc-200 truncate mr-2">
                {email}
              </span>
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold transition-all shrink-0 cursor-pointer"
                title="Copy email to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Fastest response via email. Feel free to reach out directly with project briefs, research inquiries, or collaboration opportunities.
            </p>
          </div>

          {/* Social Profiles Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* GitHub Card */}
            <a
              href="https://github.com/Ayaan-20-11"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl glass-panel group hover:border-amber-500/50 transition-all flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-zinc-200/60 dark:bg-zinc-800/80 flex items-center justify-center text-zinc-900 dark:text-zinc-100 group-hover:text-amber-500 transition-colors">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-zinc-900 dark:text-white block group-hover:text-amber-500 transition-colors">
                    GitHub
                  </span>
                  <span className="text-[11px] font-mono-code text-zinc-600 dark:text-zinc-300">
                    @Ayaan-20-11
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-600 dark:text-zinc-300 group-hover:text-amber-500 transition-colors" />
            </a>

            {/* LinkedIn Card */}
            <a
              href="https://www.linkedin.com/in/ayaan-kapoor/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl glass-panel group hover:border-amber-500/50 transition-all flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-400 group-hover:text-sky-300 transition-colors">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-zinc-900 dark:text-white block group-hover:text-sky-400 transition-colors">
                    LinkedIn
                  </span>
                  <span className="text-[11px] font-mono-code text-zinc-600 dark:text-zinc-300">
                    /in/ayaan-kapoor
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-600 dark:text-zinc-300 group-hover:text-sky-400 transition-colors" />
            </a>
          </div>

          {/* Location & Status badge */}
          <div className="p-4 rounded-2xl bg-zinc-100/50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs font-mono-code">
            <span className="flex items-center space-x-1.5 text-zinc-600 dark:text-zinc-400">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              <span>Bengaluru, Karnataka, India</span>
            </span>
            <span className="text-emerald-500 flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for projects</span>
            </span>
          </div>

        </div>

        {/* RIGHT COLUMN: Direct Email Dispatch Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleDirectEmailSubmit}
            className="p-6 sm:p-8 rounded-3xl glass-panel border border-zinc-200 dark:border-zinc-800 space-y-4 text-left"
          >
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center space-x-2">
                <MessageSquare className="w-4 h-4 text-amber-500" />
                <h3 className="text-base font-display font-bold text-zinc-900 dark:text-white">
                  Send a Direct Message
                </h3>
              </div>
              <span className="text-[11px] font-mono-code text-zinc-600 dark:text-zinc-300">
                Dispatches via your default mail client
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono-code text-zinc-600 dark:text-zinc-300">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. Alex Chen"
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-100/80 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono-code text-zinc-600 dark:text-zinc-300">
                  Topic / Purpose
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Open-source collaboration / AI project"
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-100/80 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono-code text-zinc-600 dark:text-zinc-300">
                Message Body
              </label>
              <textarea
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your note, idea, or questions here..."
                className="w-full px-4 py-3 rounded-xl bg-zinc-100/80 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-6 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 transition-all shadow-md shadow-amber-500/20 cursor-pointer hover:scale-[1.01]"
            >
              <span>Draft & Open Email in Client</span>
              <Send className="w-4 h-4" />
            </button>

            <p className="text-[11px] text-zinc-600 dark:text-zinc-300 text-center pt-1 font-mono-code">
              Zero fake form submissions. Pre-populates your client directly to ayaankapoor2011@gmail.com
            </p>
          </form>
        </div>

      </div>

    </section>
  );
};
