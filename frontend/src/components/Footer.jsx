import React from 'react'
import { Link } from 'react-router-dom'
import { Shield, Radio, CheckCircle2, Lock, Terminal, Cpu } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-army-darker/95 border-t border-army-border text-xs text-slate-400 font-mono-military mt-auto z-40 relative backdrop-blur-xl">
      {/* CLASSIFIED STRIP */}
      <div className="bg-black/90 border-b border-army-border/60 py-2.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2 text-[10px]">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-army-neonGreen animate-pulse shadow-[0_0_8px_#00F5A0]"></span>
            <span className="text-army-gold font-bold tracking-widest">DEFCON 1 // LEVEL 5 SECURITY:</span>
            <span className="text-slate-300">RESTRICTED MIL-STD POST-QUANTUM DEFENSE SHIELD</span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span className="hidden sm:inline text-slate-400">NIST FIPS 203 (ML-KEM) &amp; FIPS 204 (ML-DSA)</span>
            <span className="text-army-borderBright">|</span>
            <span className="text-army-neonGreen flex items-center gap-1.5 font-bold">
              <CheckCircle2 className="w-3.5 h-3.5 text-army-neonGreen inline" />
              CROSS-BORDER NODE LINK SECURE
            </span>
          </div>
        </div>
      </div>

      {/* MAIN FOOTER CONTENT */}
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* BRAND & MISSION */}
        <div className="md:col-span-2 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-army-panel border border-army-neonGreen/40 flex items-center justify-center text-army-neonGreen shadow-[0_0_15px_rgba(0,245,160,0.25)]">
              <Shield className="w-4 h-4 text-army-neonGreen" />
            </div>
            <div>
              <div className="tracking-widest font-black text-white text-sm flex items-center gap-2">
                SHIELD // POST-QUANTUM DEFENSE
                <span className="bg-army-neonGreen/10 border border-army-neonGreen/30 text-army-neonGreen text-[9px] px-1.5 py-0.5 rounded">
                  v2.5 PQC
                </span>
              </div>
              <div className="text-[10px] text-army-neonCyan">TACTICAL CRYPTOGRAPHIC COMMAND PORTAL</div>
            </div>
          </div>
          
          <p className="text-[11px] text-slate-400 leading-relaxed max-w-lg font-sans">
            Tactical secure defense communication architecture between cross-border command units (Node A &amp; Node B).
            Guarding classified payload integrity using lattice-based quantum-resistant cryptography, BB84 photon simulation, 
            and zero-tamper distributed ledger consensus.
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-2 text-[10px]">
            <span className="bg-army-panel/80 border border-army-neonGreen/30 px-2.5 py-1 rounded-md text-army-neonGreen font-semibold shadow-[0_0_10px_rgba(0,245,160,0.1)]">
              Crystals-Kyber-768
            </span>
            <span className="bg-army-panel/80 border border-army-gold/30 px-2.5 py-1 rounded-md text-army-gold font-semibold shadow-[0_0_10px_rgba(245,158,11,0.1)]">
              Crystals-Dilithium-IV
            </span>
            <span className="bg-army-panel/80 border border-army-purple/30 px-2.5 py-1 rounded-md text-purple-300 font-semibold shadow-[0_0_10px_rgba(168,85,247,0.1)]">
              BB84 Quantum QKD
            </span>
            <span className="bg-army-panel/80 border border-army-cyan/30 px-2.5 py-1 rounded-md text-cyan-300 font-semibold shadow-[0_0_10px_rgba(6,182,212,0.1)]">
              AES-256-GCM
            </span>
          </div>
        </div>

        {/* QUICK NAVIGATION */}
        <div className="flex flex-col gap-2.5">
          <span className="text-xs font-bold text-white tracking-widest flex items-center gap-1.5 border-b border-army-border pb-1.5">
            <Radio className="w-3.5 h-3.5 text-army-gold" /> TACTICAL C2 MODULES
          </span>
          <nav className="flex flex-col gap-2 text-[11px]">
            <Link to="/" className="text-slate-400 hover:text-army-neonGreen transition-colors flex items-center gap-1.5">
              <span className="text-army-neonGreen text-[10px]">▸</span> Overview Hub
            </Link>
            <Link to="/sender" className="text-slate-400 hover:text-army-neonGreen transition-colors flex items-center gap-1.5">
              <span className="text-army-neonGreen text-[10px]">▸</span> Comms Portal (Node A / B)
            </Link>
            <Link to="/quantum" className="text-slate-400 hover:text-army-neonGreen transition-colors flex items-center gap-1.5">
              <span className="text-army-neonGreen text-[10px]">▸</span> Quantum Physics Lab
            </Link>
            <Link to="/attacks" className="text-slate-400 hover:text-army-neonGreen transition-colors flex items-center gap-1.5">
              <span className="text-army-neonGreen text-[10px]">▸</span> Attack Defense Simulator
            </Link>
            <Link to="/blockchain" className="text-slate-400 hover:text-army-neonGreen transition-colors flex items-center gap-1.5">
              <span className="text-army-neonGreen text-[10px]">▸</span> Immutable Audit Ledger
            </Link>
            <Link to="/metrics" className="text-slate-400 hover:text-army-neonGreen transition-colors flex items-center gap-1.5">
              <span className="text-army-neonGreen text-[10px]">▸</span> Security Spectroscopy
            </Link>
          </nav>
        </div>

        {/* COMPLIANCE & SECURITY CLEARANCE */}
        <div className="flex flex-col gap-2.5">
          <span className="text-xs font-bold text-white tracking-widest flex items-center gap-1.5 border-b border-army-border pb-1.5">
            <Lock className="w-3.5 h-3.5 text-army-neonGreen" /> SECURITY COMPLIANCE
          </span>
          <div className="bg-army-card/80 border border-army-border p-3.5 rounded-lg text-[10px] leading-relaxed flex flex-col gap-2 shadow-inner">
            <div className="text-slate-200 font-bold flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-army-gold" />
              <span>NSA CNSA 2.0 PROTOCOL</span>
            </div>
            <p className="text-slate-400 font-sans text-[11px]">
              Authorized defense personnel only. Quantum optical fibers continuously monitored for unauthorized photon beam taps.
            </p>
            <div className="text-[9px] text-army-gold pt-2 border-t border-army-border flex justify-between items-center">
              <span>SHA-256 LEDGER AUDIT</span>
              <span className="text-army-neonGreen">VERIFIED 100%</span>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM COPYRIGHT BAR */}
      <div className="border-t border-army-border bg-black py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-[10px]">
          <div className="text-slate-500 text-center sm:text-left">
            © {currentYear} SHIELD // Post-Quantum Cryptographic Defense Consortium. All Rights Reserved.
          </div>
          <div className="flex items-center gap-3 text-slate-500">
            <span className="flex items-center gap-1">
              <Terminal className="w-3 h-3 text-army-neonGreen" />
              <span>TERMINAL ID: SHIELD-HQ-NODE-01</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
