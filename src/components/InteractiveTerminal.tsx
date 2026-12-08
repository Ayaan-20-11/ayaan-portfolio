import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Terminal, X, Minimize2, CornerDownLeft, Sparkles } from 'lucide-react';

interface InteractiveTerminalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject?: (id: string) => void;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({ isOpen, onClose }) => {
  const [history, setHistory] = useState<Array<{ cmd: string; output: string | React.ReactNode }>>([
    {
      cmd: 'welcome',
      output: (
        <div className="space-y-1 text-zinc-300">
          <p className="text-amber-400 font-bold">Ayaan Kapoor — Interactive Telemetry Console [v2.4.0]</p>
          <p className="text-zinc-400">Type <span className="text-amber-400">help</span> to list commands, or try <span className="text-amber-400">projects</span>, <span className="text-amber-400">quant</span>, <span className="text-amber-400">certs</span>, <span className="text-amber-400">aviation</span>.</p>
        </div>
      )
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    let output: string | React.ReactNode = '';

    switch (cmd) {
      case 'help':
        output = (
          <div className="space-y-1 text-xs">
            <p className="text-zinc-400">Available commands:</p>
            <p><span className="text-amber-400 font-semibold">whoami</span> — Display bio and current focus</p>
            <p><span className="text-amber-400 font-semibold">projects</span> — List featured projects (Scam Kavach, NETRA, Design Aura, etc.)</p>
            <p><span className="text-amber-400 font-semibold">skills</span> — Overview of technical arsenal</p>
            <p><span className="text-amber-400 font-semibold">quant</span> — WorldQuant BRAIN Gold details</p>
            <p><span className="text-amber-400 font-semibold">aviation</span> — Flight passion and aeronautical telemetry</p>
            <p><span className="text-amber-400 font-semibold">certs</span> — Verified credentials and honors</p>
            <p><span className="text-amber-400 font-semibold">contact</span> — Email, LinkedIn, and GitHub links</p>
            <p><span className="text-amber-400 font-semibold">clear</span> — Reset terminal history</p>
          </div>
        );
        break;

      case 'whoami':
        output = 'Ayaan Kapoor — Computer Science student at Newton School of Technology × S-VYASA University, Bengaluru. Full-stack developer, open source contributor, quant explorer, aviation enthusiast.';
        break;

      case 'projects':
        output = (
          <div className="space-y-1.5 text-xs">
            <p className="text-amber-400 font-bold">• Scam Kavach: Community-powered scam intelligence with Groq Llama 3.3 70B & Supabase.</p>
            <p className="text-sky-400 font-bold">• NETRA: AI-based virtual camera tracking simulation for ISRO FSOC coarse alignment (SIH26169).</p>
            <p className="text-zinc-300 font-bold">• Design Aura: Entrepreneurial digital transition experiment for local Indian bakeries & cafes.</p>
            <p className="text-emerald-400 font-bold">• Zentro: Open-source e-commerce community I maintain — 30 closed PRs (28 merged), 12 contributors &amp; 77 good first issues.</p>
            <p className="text-purple-400 font-bold">• Intervu AI: 48-hr hackathon prototype with Google Gemini API adaptive interview engine.</p>
            <p className="text-zinc-400 font-bold">• Snake & Ladders: Multiplayer desktop game in Python & Tkinter.</p>
          </div>
        );
        break;

      case 'skills':
        output = 'Languages: Python, C++, TypeScript, JavaScript, Java, HTML5, CSS3, SQL. Systems: React, Next.js, Node.js, Express, Tailwind, Vite. AI/ML: Groq API (Llama 3.3 70B), Gemini API, Scikit-learn, NumPy, Pandas. Cloud/Tools: Git, Supabase, Firebase, Docker, VS Code.';
        break;

      case 'quant':
        output = 'WorldQuant BRAIN Gold Certification achieved. Formulated and backtested alpha expressions using time-series operators, rank correlations, and volatility normalization across global equity universes with strict turnover constraints.';
        break;

      case 'aviation':
        output = 'FLIGHT TELEMETRY: Route BLR ✈ GLOBAL | Alt: 38,000 FT | Speed: Mach 0.84 | Status: Level Cruise. Dream: Building future engineering ventures in the aviation and aerospace industry.';
        break;

      case 'certs':
        output = '1. C-DAC Python (Grade A+, 100 hrs) | 2. C-DAC C++ (Grade A+, 72 hrs) | 3. Google AI Fundamentals (Coursera 01QWJWOVKKWY) | 4. WorldQuant BRAIN Gold | 5. Intervu AI Hackathon | 6. ABTalks 31-Day AI Cohort.';
        break;

      case 'contact':
        output = 'Email: ayaankapoor2011@gmail.com | GitHub: https://github.com/Ayaan-20-11 | LinkedIn: https://www.linkedin.com/in/ayaan-kapoor/';
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      default:
        output = `Command not recognized: "${cmd}". Type "help" for a list of valid commands.`;
    }

    setHistory((prev) => [...prev, { cmd: inputVal, output }]);
    setInputVal('');
  };

  return createPortal(
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6 bg-zinc-950/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-2xl h-[480px] rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl flex flex-col overflow-hidden text-left font-mono-code z-10">
        
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-zinc-900 border-b border-zinc-800">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="text-xs text-zinc-400 font-semibold ml-2">ayaan@dev-machine:~</span>
          </div>

          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Output Stream */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs leading-relaxed">
          {history.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-center space-x-2 text-zinc-400">
                <span className="text-amber-500">➜</span>
                <span className="text-sky-400">~</span>
                <span className="text-zinc-200 font-bold">{item.cmd}</span>
              </div>
              <div className="pl-4 text-zinc-300">
                {item.output}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input Bar */}
        <form onSubmit={handleCommand} className="flex items-center px-4 py-3 bg-zinc-900/80 border-t border-zinc-800">
          <span className="text-amber-500 mr-2 text-xs">➜</span>
          <span className="text-sky-400 mr-2 text-xs">~</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type a command (e.g. help, projects, quant, certs)..."
            className="flex-1 bg-transparent text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none"
          />
          <button type="submit" className="text-zinc-400 hover:text-amber-400 cursor-pointer">
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </form>

      </div>
    </div>,
    document.body
  );
};
