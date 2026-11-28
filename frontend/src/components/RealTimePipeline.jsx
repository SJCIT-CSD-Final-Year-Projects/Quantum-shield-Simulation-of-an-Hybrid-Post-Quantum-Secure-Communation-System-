import React from 'react'
import { CheckCircle2, XCircle, Loader2, ShieldCheck, Terminal, Cpu, Lock, KeyRound, Database, Activity } from 'lucide-react'

export default function RealTimePipeline({ logs = [], status = 'idle' }) {
  // Ordered sequence of steps in our secure cryptographic pipeline
  const pipelineSteps = [
    { id: 1, name: 'User Authentication & MFA Check', desc: 'Validating cryptographic session signature' },
    { id: 2, name: 'Anti-CSRF & WAF Check', desc: 'Analyzing IP and blocking attack payloads' },
    { id: 3, name: 'Input & Media Scan (NLP / Stego / Malware)', desc: 'AI threat classification and heuristic checks' },
    { id: 4, name: 'QRNG Key Generation', desc: 'True random entropy seeding' },
    { id: 5, name: 'QKD BB84 Key Agreement', desc: 'Exchanging quantum states and measuring QBER' },
    { id: 6, name: 'Crystals-Kyber PQC Encapsulation', desc: 'LWE post-quantum symmetric key encryption' },
    { id: 7, name: 'Crystals-Dilithium Digital Signature', desc: 'Signing transmission to secure integrity' },
    { id: 8, name: 'AES-256-GCM Payload Cipher Seal', desc: 'Final hybrid key block cipher encryption' },
    { id: 9, name: 'Blockchain Immutable Audit Sync', desc: 'Sealing block hashes on decentralized node' }
  ]

  // Map backend logs to our pipeline checks
  const getStepStatus = (stepIndex) => {
    if (status === 'idle') return 'pending'
    
    const currentLogCount = logs.length
    let targetLogIndex = 0
    if (stepIndex === 0) targetLogIndex = 0 // Auth check
    else if (stepIndex === 1) targetLogIndex = 1 // CSRF / WAF
    else if (stepIndex === 2) targetLogIndex = 3 // NLP scan
    else if (stepIndex === 3) targetLogIndex = 5 // Checksum/QRNG
    else if (stepIndex === 4) targetLogIndex = 6 // QKD
    else if (stepIndex === 5) targetLogIndex = 7 // Kyber
    else if (stepIndex === 6) targetLogIndex = 8 // Dilithium
    else if (stepIndex === 7) targetLogIndex = 10 // SHA3/AES
    else if (stepIndex === 8) targetLogIndex = 13 // Blockchain

    if (currentLogCount > targetLogIndex) {
      const matchedLog = logs.find(l => l.step && l.step.includes(pipelineSteps[stepIndex].name.substring(0, 10)) || logs[targetLogIndex])
      if (matchedLog && matchedLog.status === 'FAILED') return 'failed'
      
      if (status === 'BLOCKED' && currentLogCount <= targetLogIndex + 2) {
        return 'failed'
      }
      return 'success'
    } else if (currentLogCount === targetLogIndex || (currentLogCount > 0 && currentLogCount < targetLogIndex)) {
      if (status === 'BLOCKED') return 'skipped'
      return 'running'
    }
    return 'pending'
  }

  return (
    <div className="hud-card-purple p-6 rounded-2xl font-mono-military relative overflow-hidden shadow-2xl">
      <div className="absolute inset-0 military-grid pointer-events-none opacity-20"></div>
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-purple-500/30 pb-3.5 mb-5 gap-2 relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-purple-950/60 border border-purple-400/50 flex items-center justify-center text-purple-300 shadow-[0_0_16px_rgba(168,85,247,0.3)]">
            <ShieldCheck className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h3 className="text-white text-sm font-black tracking-wider flex items-center gap-2">
              <span>REAL-TIME CRYPTOGRAPHIC SHIELD PIPELINE</span>
            </h3>
            <span className="text-[10px] text-purple-200/70">9-STAGE POST-QUANTUM DEFENSE VERIFICATION SEQUENCE</span>
          </div>
        </div>

        <span className={`text-[10px] px-3.5 py-1.5 rounded-full border font-bold flex items-center gap-1.5 self-start sm:self-auto ${
          status === 'DELIVERED' ? 'bg-emerald-950/60 border-emerald-400 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]' :
          status === 'BLOCKED' ? 'bg-rose-950/60 border-rose-500 text-rose-300 shadow-[0_0_15px_rgba(239,68,68,0.3)]' :
          status === 'running' ? 'bg-amber-950/60 border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.3)] animate-pulse' :
          'bg-slate-900 border-slate-700 text-slate-400'
        }`}>
          <span className={`w-2 h-2 rounded-full ${
            status === 'DELIVERED' ? 'bg-emerald-400 animate-ping' :
            status === 'BLOCKED' ? 'bg-rose-500 animate-pulse' :
            status === 'running' ? 'bg-amber-400 animate-ping' : 'bg-slate-500'
          }`}></span>
          PIPELINE: {status.toUpperCase()}
        </span>
      </div>

      {/* Grid of Checklist steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 mb-6 relative z-10">
        {pipelineSteps.map((step, idx) => {
          const stepStatus = getStepStatus(idx)
          
          return (
            <div 
              key={step.id} 
              className={`p-3 rounded-xl border flex items-start gap-3 transition-all ${
                stepStatus === 'success' ? 'bg-gradient-to-r from-emerald-950/40 to-slate-900 border-emerald-400/80 shadow-[0_0_14px_rgba(16,185,129,0.2)]' :
                stepStatus === 'failed' ? 'bg-gradient-to-r from-rose-950/50 to-slate-900 border-rose-500 shadow-[0_0_14px_rgba(239,68,68,0.3)]' :
                stepStatus === 'running' ? 'bg-gradient-to-r from-amber-950/40 to-slate-900 border-amber-400 shadow-[0_0_14px_rgba(245,158,11,0.25)] animate-pulse' :
                'bg-slate-950/40 border-slate-800/80 opacity-60'
              }`}
            >
              {/* Status Circle Indicator */}
              <div className="mt-0.5 shrink-0">
                {stepStatus === 'success' && (
                  <div className="w-5 h-5 rounded-full bg-emerald-400 text-black flex items-center justify-center text-[10px] font-bold shadow-[0_0_10px_#10B981]">
                    ✓
                  </div>
                )}
                {stepStatus === 'failed' && (
                  <div className="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center text-[10px] font-bold shadow-[0_0_10px_#F43F5E]">
                    ✗
                  </div>
                )}
                {stepStatus === 'running' && (
                  <div className="w-5 h-5 rounded-full border-2 border-amber-400 border-t-transparent animate-spin"></div>
                )}
                {stepStatus === 'pending' && (
                  <div className="w-5 h-5 rounded-full border border-slate-600 flex items-center justify-center text-[9px] text-slate-400 font-bold bg-slate-900">
                    {step.id}
                  </div>
                )}
                {stepStatus === 'skipped' && (
                  <div className="w-5 h-5 rounded-full bg-slate-800 text-slate-500 flex items-center justify-center text-[10px] font-bold">
                    -
                  </div>
                )}
              </div>

              {/* Text Info */}
              <div className="flex-1 min-w-0">
                <div className={`text-xs font-bold leading-tight ${
                  stepStatus === 'success' ? 'text-emerald-300' :
                  stepStatus === 'failed' ? 'text-rose-300' :
                  stepStatus === 'running' ? 'text-amber-300' : 'text-slate-300'
                }`}>
                  {step.name}
                </div>
                <div className="text-[10px] text-slate-400 truncate mt-0.5 font-sans">{step.desc}</div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Terminal log panel */}
      <div className="bg-black/90 rounded-xl border border-army-border p-3.5 h-[130px] overflow-y-auto text-[10px] font-mono flex flex-col gap-1.5 scroll-smooth relative z-10 shadow-inner">
        <div className="text-army-gold border-b border-army-border/60 pb-1.5 mb-1 font-bold flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-army-neonGreen" />
            SECURE SHELL TELEMETRY STDOUT LOG
          </span>
          <span className="text-[9px] text-slate-500">LIVE BUFFER</span>
        </div>
        {logs.length === 0 && (
          <div className="text-slate-500 italic py-2">PIPELINE IDLE // AWAITING SECURE PACKET DISPATCH INITIATION...</div>
        )}
        {logs.map((log, idx) => (
          <div key={idx} className="flex gap-2 items-start leading-4">
            <span className="text-army-gold font-bold">[{log.timestamp ? log.timestamp.substring(11, 19) : '00:00:00'}]</span>
            <span className={log.status === 'FAILED' ? 'text-red-400 font-bold' : log.status === 'SUCCESS' ? 'text-army-neonGreen' : 'text-slate-300'}>
              {log.step}: {log.details}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
