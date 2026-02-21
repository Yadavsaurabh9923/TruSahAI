'use client';

import React, { useState, useEffect } from 'react';
import { 
  Database, Layers, Shield, Server, Globe, 
  FileText, Search, Maximize2, Minimize2, X,
  ChevronRight, CheckCircle2, FileCheck, FileClock, AlertCircle,
  Package, Box
} from 'lucide-react';

const AgentConsole: React.FC = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = "According to the Master Service Agreement (MSA), electronic items reported as damaged upon arrival must be processed within 30 days of receipt.\n\nPlease refer to section 4.2 regarding \"Defective Merchandise Claims\".";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      setTypedText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full mt-16 md:mt-24">
      {/* Dashboard Window - Height Reduced to 450px */}
      <div className="max-w-6xl mx-auto bg-inherit backdrop-blur-xl rounded-xl border border-white/40 dark:border-slate-700 shadow-2xl overflow-hidden flex flex-col h-auto md:h-[450px] ring-1 ring-black/5 dark:ring-white/10">
        
        {/* Window Header */}
        <div className="h-10 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-white/5 flex items-center justify-between px-4 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400 border border-red-500/20"></div>
            <div className="w-3 h-3 rounded-full bg-amber-400 border border-amber-500/20"></div>
            <div className="w-3 h-3 rounded-full bg-green-400 border border-green-500/20"></div>
          </div>
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400 tracking-wider">TruSahai Agent Console</div>
          <div className="flex gap-3 text-slate-400">
            <Minimize2 className="w-3 h-3" />
            <Maximize2 className="w-3 h-3" />
            <X className="w-3 h-3" />
          </div>
        </div>

        {/* Main Interface Grid - Stacked on Mobile, Side by Side Parallel on Tablet/Desktop */}
        <div className="flex-grow flex flex-col md:flex-row overflow-hidden">
          
          {/* Left Pane: Chat Interface (Stack on mobile, 50% on tablet+) */}
          <div className="w-full md:w-1/2 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-700 bg-inherit flex flex-col h-[400px] md:h-full">
            <div className="flex-grow p-6 space-y-6 overflow-y-auto">
              {/* User Message */}
              <div className="flex justify-end">
                <div className="bg-pasta-500 text-white px-4 py-3 rounded-2xl rounded-tr-none max-w-[90%] text-sm shadow-md">
                  What is the return policy for damaged electronic items?
                </div>
              </div>

              {/* Agent Message */}
              <div className="flex justify-start">
                <div className="bg-inherit border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 px-4 py-3 rounded-2xl rounded-tl-none max-w-[95%] shadow-md space-y-3">
                  <p className="text-sm leading-relaxed min-h-[40px] whitespace-pre-line">
                    {typedText}
                    <span className="animate-pulse ml-1">|</span>
                  </p>
                  
                  {/* Citation Chip */}
                  <div className="mt-2 flex items-center gap-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg p-2 border border-slate-200 dark:border-slate-700 hover:border-pasta-300 dark:hover:border-pasta-500 transition-colors cursor-pointer group">
                    <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded-md border border-red-100 dark:border-red-800/30">
                      <FileText className="w-4 h-4 text-red-500 dark:text-red-400" />
                    </div>
                    <div className="flex-grow">
                      <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 group-hover:text-pasta-600 dark:group-hover:text-pasta-400 transition-colors">MSA-2024-Returns.pdf</div>
                      <div className="text-[10px] text-slate-500">Page 12 • Section 4.2</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-pasta-500" />
                  </div>
                </div>
              </div>
            </div>

            {/* Input Area (Fake) */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-inherit">
              <div className="flex items-center gap-3 bg-inherit rounded-lg px-3 py-2 border border-slate-200 dark:border-slate-700">
                 <div className="p-1.5 bg-white dark:bg-slate-800 rounded text-slate-400 shadow-sm">
                   <Search className="w-4 h-4" />
                 </div>
                 <div className="flex-grow text-sm text-slate-400 font-mono">Type your follow-up...</div>
              </div>
            </div>
          </div>

          {/* Right Pane: Knowledge Graph (Stack on mobile, 50% on tablet+) */}
          <div className="w-full md:w-1/2 bg-inherit relative overflow-hidden h-[350px] md:h-full border-t md:border-t-0 border-slate-200 dark:border-slate-700">
            {/* Radial Gradient for focus */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.08),transparent_70%)] pointer-events-none"></div>
            
            {/* Grid Background */}
            <div className="absolute inset-0" style={{ 
              backgroundImage: 'radial-gradient(rgba(148, 163, 184, 0.2) 1px, transparent 1px)',
              backgroundSize: '30px 30px'
            }}></div>

            {/* Connections Layer (SVG) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--pasta-500)" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="var(--indigo-500)" stopOpacity="0.4" />
                </linearGradient>
              </defs>
              
              {/* 
                COORDINATES MAPPING (Updated for Extended Distance Side Layout):
                Center: 50% 50%

                Orders (Left Side):
                - Parent: 20% 55%
                - #401: 8% 45% (Up Left)
                - #402: 5% 55% (Far Left)
                - #403: 8% 65% (Down Left)

                Warehouse (Right Side):
                - Parent: 80% 55%
                - Wh A: 92% 45% (Up Right)
                - Wh B: 92% 65% (Down Right)

                MSA Bundle (Top Left): 
                - Parent: 30% 25%
                - Children fanned above

                Policy Set (Top Right): 
                - Parent: 70% 25%
                - Children fanned above
              */}

              {/* --- Main Lines: Center -> Parents (Dotted 4 4) --- */}
              {/* Center -> MSA */}
              <line x1="50%" y1="50%" x2="30%" y2="25%" stroke="url(#lineGrad)" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx="30%" cy="25%" r="2" fill="var(--pasta-500)" opacity="0.5" />
              
              {/* Center -> Policy */}
              <line x1="50%" y1="50%" x2="70%" y2="25%" stroke="url(#lineGrad)" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx="70%" cy="25%" r="2" fill="var(--pasta-500)" opacity="0.5" />

              {/* Center -> Orders (Left) */}
              <line x1="50%" y1="50%" x2="20%" y2="55%" stroke="url(#lineGrad)" strokeWidth="1" strokeDasharray="4 4" />
              <circle cx="20%" cy="55%" r="2" fill="var(--indigo-500)" opacity="0.5" />

              {/* Center -> Warehouse (Right) */}
              <line x1="50%" y1="50%" x2="80%" y2="55%" stroke="url(#lineGrad)" strokeWidth="1" strokeDasharray="4 4" />
              <circle cx="80%" cy="55%" r="2" fill="var(--indigo-500)" opacity="0.5" />

              {/* --- Sub Lines: Children (Dotted 2 2 for finesse) --- */}
              
              {/* MSA Children */}
              <line x1="30%" y1="25%" x2="22%" y2="15%" stroke="var(--emerald-500)" strokeWidth="1" opacity="0.4" strokeDasharray="2 2" />
              <line x1="30%" y1="25%" x2="30%" y2="10%" stroke="var(--emerald-500)" strokeWidth="1" opacity="0.4" strokeDasharray="2 2" />
              <line x1="30%" y1="25%" x2="38%" y2="15%" stroke="var(--emerald-500)" strokeWidth="1" opacity="0.4" strokeDasharray="2 2" />
              
              {/* Policy Children */}
              <line x1="70%" y1="25%" x2="64%" y2="15%" stroke="var(--amber-500)" strokeWidth="1" opacity="0.4" strokeDasharray="2 2" />
              <line x1="70%" y1="25%" x2="76%" y2="15%" stroke="var(--amber-500)" strokeWidth="1" opacity="0.4" strokeDasharray="2 2" />

              {/* Orders Children (Shifted Down-Left Diagonal) */}
              <line x1="20%" y1="55%" x2="8%" y2="68%" stroke="var(--blue-500)" strokeWidth="1" opacity="0.4" strokeDasharray="2 2" />
              <line x1="20%" y1="55%" x2="14.5%" y2="76%" stroke="var(--blue-500)" strokeWidth="1" opacity="0.4" strokeDasharray="2 2" />
              <line x1="20%" y1="55%" x2="23.5%" y2="70%" stroke="var(--blue-500)" strokeWidth="1" opacity="0.4" strokeDasharray="2 2" />

              {/* Warehouse Children (Shifted Down-Right Diagonal) */}
              <line x1="80%" y1="55%" x2="88%" y2="72%" stroke="var(--pink-500)" strokeWidth="1" opacity="0.4" strokeDasharray="2 2" />
              <line x1="80%" y1="56%" x2="76%" y2="72%" stroke="var(--pink-500)" strokeWidth="1" opacity="0.4" strokeDasharray="2 2" />
            </svg>

            {/* 1. CENTRAL NODE: Database (50%, 50%) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="relative group cursor-pointer">
                <div className="absolute -inset-4 bg-pasta-400/20 rounded-full blur-xl animate-pulse"></div>
                <div className="w-16 h-16 bg-gradient-to-br from-pasta-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-pasta-500/30 border-4 border-white">
                  <Database className="w-7 h-7 text-white" />
                </div>
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 text-center w-32">
                  <div className="text-xs font-bold text-slate-700 dark:text-white tracking-wide bg-white/50 dark:bg-slate-900/50 px-2 py-0.5 rounded-full">Knowledge Core</div>
                </div>
              </div>
            </div>

            {/* 2. PARENT NODE: MSA Bundle (30%, 25%) */}
            <div className="absolute top-[25%] left-[30%] -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="w-10 h-10 bg-white dark:bg-slate-800 border-2 border-emerald-400 dark:border-emerald-500/50 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/10 z-20 relative hover:scale-110 transition-transform">
                <Layers className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
              </div>
              <div className="absolute top-full mt-2 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 text-center w-28 -ml-9 bg-white/80 dark:bg-slate-900/80 px-2 py-0.5 rounded-full backdrop-blur-sm z-20 shadow-sm">MSA Bundle</div>
            </div>
            
            {/* MSA Children */}
            <div className="absolute top-[15%] left-[22%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
               <div className="w-8 h-8 bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-800 rounded-lg flex items-center justify-center shadow-sm">
                  <FileText className="w-3.5 h-3.5 text-emerald-600" />
               </div>
               <span className="text-[9px] text-emerald-600 font-medium bg-white/80 dark:bg-slate-900/80 px-1.5 py-0.5 rounded mt-1 shadow-sm">Master</span>
            </div>
            <div className="absolute top-[10%] left-[30%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
               <div className="w-8 h-8 bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-800 rounded-lg flex items-center justify-center shadow-sm">
                  <FileClock className="w-3.5 h-3.5 text-emerald-600" />
               </div>
               <span className="text-[9px] text-emerald-600 font-medium bg-white/80 dark:bg-slate-900/80 px-1.5 py-0.5 rounded mt-1 shadow-sm">Amend</span>
            </div>
            <div className="absolute top-[15%] left-[38%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
               <div className="w-8 h-8 bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-800 rounded-lg flex items-center justify-center shadow-sm">
                  <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
               </div>
               <span className="text-[9px] text-emerald-600 font-medium bg-white/80 dark:bg-slate-900/80 px-1.5 py-0.5 rounded mt-1 shadow-sm">SLA</span>
            </div>


            {/* 3. PARENT NODE: Policy Set (70%, 25%) */}
            <div className="absolute top-[25%] left-[70%] -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="w-10 h-10 bg-white dark:bg-slate-800 border-2 border-amber-400 dark:border-amber-500/50 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/10 z-20 relative hover:scale-110 transition-transform">
                <Shield className="w-5 h-5 text-amber-500 dark:text-amber-400" />
              </div>
              <div className="absolute top-full mt-2 text-[10px] font-bold text-amber-600 dark:text-amber-400 text-center w-28 -ml-9 bg-white/80 dark:bg-slate-900/80 px-2 py-0.5 rounded-full backdrop-blur-sm z-20 shadow-sm">Policy Set</div>
            </div>

            {/* Policy Children */}
            <div className="absolute top-[15%] left-[64%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
               <div className="w-8 h-8 bg-white dark:bg-slate-800 border border-amber-200 dark:border-amber-800 rounded-lg flex items-center justify-center shadow-sm">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
               </div>
               <span className="text-[9px] text-amber-600 font-medium bg-white/80 dark:bg-slate-900/80 px-1.5 py-0.5 rounded mt-1 shadow-sm">Damage</span>
            </div>
            <div className="absolute top-[15%] left-[76%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
               <div className="w-8 h-8 bg-white dark:bg-slate-800 border border-amber-200 dark:border-amber-800 rounded-lg flex items-center justify-center shadow-sm">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
               </div>
               <span className="text-[9px] text-amber-600 font-medium bg-white/80 dark:bg-slate-900/80 px-1.5 py-0.5 rounded mt-1 shadow-sm">Return</span>
            </div>


            {/* 4. PARENT NODE: Orders (Left Side: 20%, 55%) */}
            <div className="absolute top-[55%] left-[20%] -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="w-10 h-10 bg-white dark:bg-slate-800 border-2 border-blue-400 dark:border-blue-500/50 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/10 z-20 relative hover:scale-110 transition-transform">
                <Server className="w-5 h-5 text-blue-500 dark:text-blue-400" />
              </div>
               <div className="absolute top-full mt-2 text-[10px] font-bold text-blue-600 dark:text-blue-400 text-center w-28 -ml-9 bg-white/80 dark:bg-slate-900/80 px-2 py-0.5 rounded-full backdrop-blur-sm z-20 shadow-sm">Orders</div>
            </div>

            {/* Orders Children (Shifted Down-Left Diagonal) */}
            <div className="absolute top-[72%] left-[8%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
               <div className="w-8 h-8 bg-white dark:bg-slate-800 border border-blue-200 dark:border-blue-800 rounded-lg flex items-center justify-center shadow-sm">
                  <Package className="w-3.5 h-3.5 text-blue-600" />
               </div>
               <span className="text-[9px] text-blue-600 font-medium bg-white/80 dark:bg-slate-900/80 px-1.5 py-0.5 rounded mt-1 shadow-sm">#401</span>
            </div>
            <div className="absolute top-[76%] left-[24%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
               <div className="w-8 h-8 bg-white dark:bg-slate-800 border border-blue-200 dark:border-blue-800 rounded-lg flex items-center justify-center shadow-sm">
                  <Package className="w-3.5 h-3.5 text-blue-600" />
               </div>
               <span className="text-[9px] text-blue-600 font-medium bg-white/80 dark:bg-slate-900/80 px-1.5 py-0.5 rounded mt-1 shadow-sm">#402</span>
            </div>
            <div className="absolute top-[80%] left-[15%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
               <div className="w-8 h-8 bg-white dark:bg-slate-800 border border-blue-200 dark:border-blue-800 rounded-lg flex items-center justify-center shadow-sm">
                  <Package className="w-3.5 h-3.5 text-blue-600" />
               </div>
               <span className="text-[9px] text-blue-600 font-medium bg-white/80 dark:bg-slate-900/80 px-1.5 py-0.5 rounded mt-1 shadow-sm">#403</span>
            </div>


            {/* 5. PARENT NODE: Warehouse (Right Side: 80%, 55%) */}
            <div className="absolute top-[55%] left-[80%] -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="w-10 h-10 bg-white dark:bg-slate-800 border-2 border-pink-400 dark:border-pink-500/50 rounded-full flex items-center justify-center shadow-lg shadow-pink-500/10 z-20 relative hover:scale-110 transition-transform">
                <Globe className="w-5 h-5 text-pink-500 dark:text-pink-400" />
              </div>
              <div className="absolute top-full mt-2 text-[10px] font-bold text-pink-600 dark:text-pink-400 text-center w-28 -ml-9 bg-white/80 dark:bg-slate-900/80 px-2 py-0.5 rounded-full backdrop-blur-sm z-20 shadow-sm">Warehouse</div>
            </div>

            {/* Warehouse Children (Shifted Down-Right Diagonal) */}
            <div className="absolute top-[78%] left-[76%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
               <div className="w-8 h-8 bg-white dark:bg-slate-800 border border-pink-200 dark:border-pink-800 rounded-lg flex items-center justify-center shadow-sm">
                  <Box className="w-3.5 h-3.5 text-pink-600" />
               </div>
               <span className="text-[9px] text-pink-600 font-medium bg-white/80 dark:bg-slate-900/80 px-1.5 py-0.5 rounded mt-1 shadow-sm">Wh. A</span>
            </div>
            <div className="absolute top-[75%] left-[87%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
               <div className="w-8 h-8 bg-white dark:bg-slate-800 border border-pink-200 dark:border-pink-800 rounded-lg flex items-center justify-center shadow-sm">
                  <Box className="w-3.5 h-3.5 text-pink-600" />
               </div>
               <span className="text-[9px] text-pink-600 font-medium bg-white/80 dark:bg-slate-900/80 px-1.5 py-0.5 rounded mt-1 shadow-sm">Wh. B</span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentConsole;