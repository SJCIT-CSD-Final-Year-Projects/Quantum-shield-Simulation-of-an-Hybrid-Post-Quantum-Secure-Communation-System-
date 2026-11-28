import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { 
  Shield, Cpu, Globe2, ChevronRight, 
  ShieldAlert, KeyRound, Database, Activity,
  Lock, CheckCircle2, ArrowRight, Zap, Radio,
  Server, Sparkles, Terminal, FileCheck, Eye,
  RefreshCw, AlertTriangle, ShieldCheck, Layers
} from 'lucide-react'
import ParticleBackground from '../components/ParticleBackground'
import WorldMap from '../components/WorldMap'
import { SecurityContext } from '../App'

export default function LandingPage() {
  const { user, setUser } = useContext(SecurityContext)
  const navigate = useNavigate()
  const [activeTransmissions, setActiveTransmissions] = useState([])
  const [livePulseIndex, setLivePulseIndex] = useState(0)
  const [demoStep, setDemoStep] = useState(0)

  // Dynamic transmission line pulses on the tactical world map
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTransmissions([{ status: 'delivered' }])
      setLivePulseIndex((prev) => (prev + 1) % 4)
      setTimeout(() => setActiveTransmissions([]), 2800)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Auto-cycle demo steps for the pipeline display
  useEffect(() => {
    const timer = setInterval(() => {
      setDemoStep(prev => (prev + 1) % 5)
    }, 2000)
    return () => clearInterval(timer)
  }, [])

  // 1-Click Instant Persona Launcher
  const handleQuickLaunch = (officerRole) => {
    let demoUser = null
    if (officerRole === 'sender') {
      demoUser = { id: 1, email: "sender.countrya@mil.gov", full_name: "Col. Alex Mercer", army_id: "A-8849-USA", country: "Country A", role: "sender" }
    } else if (officerRole === 'receiver') {
      demoUser = { id: 2, email: "receiver.countryb@mil.gov", full_name: "Gen. Beatrix Vance", army_id: "B-9921-UK", country: "Country B", role: "receiver" }
    } else {
      demoUser = { id: 3, email: "admin.shield@mil.gov", full_name: "Director Vance Croft", army_id: "ADM-001-HQ", country: "Country A", role: "admin" }
    }
    localStorage.setItem('user', JSON.stringify(demoUser))
    setUser(demoUser)
    navigate(officerRole === 'admin' ? '/admin' : '/sender')
  }

  const pipelineSteps = [
    { label: "WAF Anti-CSRF + IP Scan", color: "text-cyan-300", border: "border-cyan-400/60", bg: "bg-cyan-950/40" },
    { label: "NLP Threat Sanitizer", color: "text-emerald-300", border: "border-emerald-400/60", bg: "bg-emerald-950/40" },
    { label: "Kyber-768 KEM Encryption", color: "text-purple-300", border: "border-purple-400/60", bg: "bg-purple-950/40" },
    { label: "Dilithium-IV Signature", color: "text-amber-300", border: "border-amber-400/60", bg: "bg-amber-950/40" },
    { label: "Blockchain Audit Sealed", color: "text-rose-300", border: "border-rose-400/60", bg: "bg-rose-950/40" }
  ]

  const features = [
    {
      title: "Crystals-Kyber-768 KEM",
      subtitle: "Module-Lattice Public Key Encryption",
      desc: "NIST FIPS 203 standardized post-quantum key encapsulation resisting quantum Shor/Grover factorization attacks.",
      icon: Lock, badge: "NIST LEVEL 3", 
      color: "from-cyan-950/50 to-slate-900", border: "border-cyan-400/60 shadow-[0_0_20px_rgba(6,182,212,0.2)]", accent: "text-cyan-300", glow: "shadow-[0_0_30px_rgba(6,182,212,0.15)]"
    },
    {
      title: "Crystals-Dilithium-IV",
      subtitle: "Post-Quantum Digital Signatures",
      desc: "High-security digital signatures derived from module lattice hardness, guaranteeing unforgeable military message origin.",
      icon: FileCheck, badge: "FIPS 204",
      color: "from-amber-950/50 to-slate-900", border: "border-amber-400/60 shadow-[0_0_20px_rgba(245,158,11,0.2)]", accent: "text-amber-300", glow: "shadow-[0_0_30px_rgba(245,158,11,0.15)]"
    },
    {
      title: "BB84 Quantum Key Distribution",
      subtitle: "Simulated Photon Polarization Exchange",
      desc: "Optical fiber quantum key exchange with automated QBER eavesdrop detection threshold (11% = compromise detected).",
      icon: Cpu, badge: "QBER < 11%",
      color: "from-purple-950/50 to-slate-900", border: "border-purple-400/60 shadow-[0_0_20px_rgba(168,85,247,0.2)]", accent: "text-purple-300", glow: "shadow-[0_0_30px_rgba(168,85,247,0.15)]"
    },
    {
      title: "Multi-Modal AI Threat Shield",
      subtitle: "Deep Learning & Forensic Heuristics",
      desc: "NLP SQLi/XSS sanitizer, image steganography entropy scanner, C2 tunnel detector, DoS pattern recognizer.",
      icon: ShieldAlert, badge: "AI ACTIVE",
      color: "from-rose-950/50 to-slate-900", border: "border-rose-400/60 shadow-[0_0_20px_rgba(239,68,68,0.2)]", accent: "text-rose-300", glow: "shadow-[0_0_30px_rgba(239,68,68,0.15)]"
    },
    {
      title: "Immutable PoW Blockchain",
      subtitle: "Tamper-Proof Audit Trail",
      desc: "SHA-256 decentralized ledger recording every cryptographic handshake and packet transit with zero tampering risk.",
      icon: Database, badge: "ZERO TAMPER",
      color: "from-sky-950/50 to-slate-900", border: "border-sky-400/60 shadow-[0_0_20px_rgba(14,165,233,0.2)]", accent: "text-sky-300", glow: "shadow-[0_0_30px_rgba(14,165,233,0.15)]"
    },
    {
      title: "Zero-Knowledge Biometrics",
      subtitle: "Fiat-Shamir ZKP + Keystroke Dynamics",
      desc: "Passwordless mathematical proof of identity coupled with real-time keystroke behavioral cadence verification.",
      icon: Activity, badge: "ZKP AUTH",
      color: "from-emerald-950/50 to-slate-900", border: "border-emerald-400/60 shadow-[0_0_20px_rgba(16,185,129,0.2)]", accent: "text-emerald-300", glow: "shadow-[0_0_30px_rgba(16,185,129,0.15)]"
    }
  ]

  const demoScenarios = [
    { icon: "🟢", label: "Normal Intel Text", result: "ENCRYPTED & DELIVERED", status: "delivered", color: "emerald", detail: "Normal operational message passes 9-layer PQC pipeline → receiver gets plaintext after Kyber KEM decapsulation" },
    { icon: "🔴", label: "SQL Injection Attack", result: "BLOCKED + QUARANTINED", status: "blocked", color: "rose", detail: "UNION SELECT / DROP TABLE intercepted by NLP WAF layer → receiver completely protected, threat sealed on blockchain" },
    { icon: "🟢", label: "Classified PDF Doc", result: "ENCRYPTED & DELIVERED", status: "delivered", color: "emerald", detail: "Clean PDF military document encrypted with AES-256-GCM → receiver downloads authenticated decrypted copy" },
    { icon: "🔴", label: "Stego Exploit Image", result: "BLOCKED + QUARANTINED", status: "blocked", color: "rose", detail: "Polyglot PNG with appended malware payload detected by EOF forensics → pixel entropy anomaly logged to audit trail" },
    { icon: "🔴", label: "C2 Tunnel Link", result: "BLOCKED + QUARANTINED", status: "blocked", color: "rose", detail: "trycloudflare.com / ngrok C2 reverse proxy URL intercepted → adversarial tunnel classified as CRITICAL threat" }
  ]

  return (
    <div className="relative flex flex-col gap-10 py-4 font-mono-military">
      <ParticleBackground />

      {/* ══════════════════════ HERO SECTION ══════════════════════ */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10 relative">
        
        {/* LEFT: Hero Text + Quick Launch */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          
          {/* Badge Row */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-400/50 text-emerald-300 text-[11px] py-1.5 px-4 rounded-full backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.2)]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="font-bold tracking-wider">NSA CNSA 2.0 · NIST FIPS 203/204 CERTIFIED</span>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 bg-rose-500/10 border border-rose-400/40 text-rose-300 text-[11px] py-1.5 px-3 rounded-full">
              <ShieldAlert className="w-3 h-3 text-rose-400" />
              <span>DEFCON 1 PROTOCOL</span>
            </div>
          </div>

          {/* Title */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-none font-sans">
              POST-QUANTUM<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-300 to-teal-400">
                DEFENSE GRID
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans max-w-xl">
              Defense-grade cross-border tactical communication between{' '}
              <strong className="text-cyan-300">Node A (US Command)</strong> and{' '}
              <strong className="text-purple-300">Node B (UK Command)</strong>.{' '}
              Powered by <strong className="text-emerald-300">Crystals-Kyber-768</strong>,{' '}
              <strong className="text-amber-300">Dilithium-IV</strong>,{' '}
              <strong className="text-purple-300">BB84 QKD</strong> and an{' '}
              <strong className="text-rose-300">AI Multi-Modal Threat Shield</strong>.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <Link 
              to="/sender" 
              className="group relative bg-gradient-to-r from-cyan-600 via-teal-500 to-emerald-500 hover:from-cyan-500 hover:to-emerald-400 text-white border border-cyan-400/60 px-6 py-3.5 rounded-xl text-xs font-black transition-all flex items-center gap-2.5 shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:shadow-[0_0_45px_rgba(6,182,212,0.6)] transform hover:-translate-y-0.5 tracking-wider"
            >
              <Radio className="w-4 h-4 text-amber-300 group-hover:animate-pulse" />
              <span>LAUNCH COMMS PORTAL</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link 
              to="/quantum" 
              className="bg-purple-950/60 hover:bg-purple-900/80 text-purple-300 border border-purple-400/50 hover:border-purple-300 px-5 py-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(168,85,247,0.2)] hover:shadow-[0_0_25px_rgba(168,85,247,0.4)]"
            >
              <Cpu className="w-4 h-4 text-purple-400" />
              <span>QUANTUM LAB</span>
            </Link>

            <Link 
              to="/attacks" 
              className="bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 border border-rose-400/50 hover:border-rose-300 px-5 py-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(239,68,68,0.2)] hover:shadow-[0_0_25px_rgba(239,68,68,0.4)]"
            >
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <span>RED-TEAM ARENA</span>
            </Link>
          </div>

          {/* Quick Persona Launchpad */}
          <div className="bg-slate-950/80 border border-slate-700/80 p-4 rounded-2xl backdrop-blur-md shadow-xl">
            <div className="text-[10px] text-amber-300 font-bold flex items-center justify-between pb-2 mb-3 border-b border-slate-800">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                1-CLICK INSTANT OFFICER LAUNCHPAD — ZERO CREDENTIALS REQUIRED
              </span>
              <span className="text-slate-500 text-[9px]">FOR DEMO</span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <button
                onClick={() => handleQuickLaunch('sender')}
                className="bg-gradient-to-b from-cyan-950/70 to-slate-900 hover:from-cyan-900/80 border border-cyan-400/50 hover:border-cyan-300 p-3 rounded-xl text-left transition-all shadow-[0_0_15px_rgba(6,182,212,0.15)] hover:shadow-[0_0_25px_rgba(6,182,212,0.3)] transform hover:-translate-y-0.5"
              >
                <div className="text-[11px] font-bold text-white flex items-center gap-1 mb-0.5">🇺🇸 Col. Mercer</div>
                <div className="text-[9px] text-cyan-300 font-mono">Node A · SENDER</div>
                <div className="text-[8px] text-slate-500 mt-1">Can transmit messages</div>
              </button>

              <button
                onClick={() => handleQuickLaunch('receiver')}
                className="bg-gradient-to-b from-purple-950/70 to-slate-900 hover:from-purple-900/80 border border-purple-400/50 hover:border-purple-300 p-3 rounded-xl text-left transition-all shadow-[0_0_15px_rgba(168,85,247,0.15)] hover:shadow-[0_0_25px_rgba(168,85,247,0.3)] transform hover:-translate-y-0.5"
              >
                <div className="text-[11px] font-bold text-white flex items-center gap-1 mb-0.5">🇬🇧 Gen. Vance</div>
                <div className="text-[9px] text-purple-300 font-mono">Node B · RECEIVER</div>
                <div className="text-[8px] text-slate-500 mt-1">Views incoming intel</div>
              </button>

              <button
                onClick={() => handleQuickLaunch('admin')}
                className="bg-gradient-to-b from-amber-950/70 to-slate-900 hover:from-amber-900/80 border border-amber-400/50 hover:border-amber-300 p-3 rounded-xl text-left transition-all shadow-[0_0_15px_rgba(245,158,11,0.15)] hover:shadow-[0_0_25px_rgba(245,158,11,0.3)] transform hover:-translate-y-0.5"
              >
                <div className="text-[11px] font-bold text-white flex items-center gap-1 mb-0.5">🛡️ Dir. Croft</div>
                <div className="text-[9px] text-amber-300 font-mono">SHIELD HQ · ADMIN</div>
                <div className="text-[8px] text-slate-500 mt-1">Full system control</div>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: Tactical World Map */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="hud-card p-4 rounded-2xl border border-slate-600/80 flex flex-col gap-3 shadow-2xl relative overflow-hidden">
            <div className="flex justify-between items-center border-b border-slate-700/80 pb-2.5">
              <span className="text-white font-bold flex items-center gap-2 text-xs">
                <Globe2 className="w-4 h-4 text-cyan-400" />
                CROSS-BORDER QUANTUM ENCRYPTED SATELLITE LINK
              </span>
              <span className="text-emerald-300 text-[10px] flex items-center gap-1.5 bg-emerald-950/60 border border-emerald-400/40 px-2 py-0.5 rounded-full font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                LIVE SYNC
              </span>
            </div>

            <div className="relative rounded-xl overflow-hidden border border-slate-700/80">
              <WorldMap transmissions={activeTransmissions} />
            </div>

            {/* Telemetry Status Row */}
            <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
              <div className="bg-cyan-950/40 border border-cyan-400/30 p-2.5 rounded-xl">
                <div className="text-slate-400 font-bold flex items-center justify-center gap-1 mb-0.5">🇺🇸 NODE A</div>
                <div className="text-cyan-300 font-bold">SENDER ONLINE</div>
                <div className="text-[8px] text-slate-500 mt-0.5">38.8951° N · 77.0369° W</div>
              </div>
              <div className="bg-purple-950/40 border border-purple-400/30 p-2.5 rounded-xl">
                <div className="text-slate-400 font-bold flex items-center justify-center gap-1 mb-0.5">🇬🇧 NODE B</div>
                <div className="text-purple-300 font-bold">RECEIVER READY</div>
                <div className="text-[8px] text-slate-500 mt-0.5">51.5074° N · 0.1278° W</div>
              </div>
              <div className="bg-amber-950/40 border border-amber-400/30 p-2.5 rounded-xl">
                <div className="text-slate-400 font-bold mb-0.5">QKD STATUS</div>
                <div className="text-amber-300 font-bold">QBER: 0.00%</div>
                <div className="text-[8px] text-slate-500 mt-0.5">KYBER-768 ACTIVE</div>
              </div>
            </div>
          </div>

          {/* Live Pipeline Ticker */}
          <div className="bg-slate-950/90 border border-slate-700/60 p-3.5 rounded-2xl backdrop-blur-md">
            <div className="text-[9px] text-slate-400 font-bold mb-2.5 flex items-center gap-1.5">
              <Terminal className="w-3 h-3 text-emerald-400" />
              LIVE ENCRYPTION PIPELINE — 9-STAGE POST-QUANTUM HANDSHAKE
            </div>
            <div className="flex flex-col gap-1.5">
              {pipelineSteps.map((step, i) => (
                <div key={i} className={`flex items-center gap-2.5 p-2 rounded-lg border transition-all duration-500 ${
                  i === demoStep 
                    ? `${step.bg} ${step.border} shadow-sm` 
                    : 'border-transparent opacity-40'
                }`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${i === demoStep ? 'bg-current animate-pulse' : 'bg-slate-600'} ${step.color}`}></div>
                  <span className={`text-[10px] font-bold ${i === demoStep ? step.color : 'text-slate-500'}`}>
                    STEP {i + 1}: {step.label}
                  </span>
                  {i === demoStep && <span className={`ml-auto text-[8px] font-bold ${step.color}`}>ACTIVE ▶</span>}
                  {i < demoStep && <CheckCircle2 className="ml-auto w-3 h-3 text-emerald-400" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════ HOW IT WORKS — DEMO SCENARIOS ══════════════════════ */}
      <div className="z-10 relative">
        <div className="text-center mb-6">
          <div className="text-[11px] text-cyan-300 font-bold tracking-widest flex items-center justify-center gap-2 mb-2">
            <Eye className="w-4 h-4 text-cyan-400" /> LIVE DEMO SCENARIOS
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white font-sans">
            Normal Data <span className="text-emerald-400">Passes Through</span> · Malware Gets <span className="text-rose-400">Blocked</span>
          </h2>
          <p className="text-sm text-slate-400 font-sans mt-2 max-w-2xl mx-auto">
            The SHIELD pipeline automatically distinguishes safe intel from hostile payloads.
            Click Comms C2 above to run these live during your presentation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {demoScenarios.map((s, i) => {
            const isBlocked = s.status === 'blocked'
            return (
              <div key={i} className={`p-4 rounded-2xl border flex flex-col gap-3 transition-all hover:scale-[1.02] ${
                isBlocked
                  ? 'bg-gradient-to-b from-rose-950/50 to-slate-900 border-rose-500/50 shadow-[0_0_20px_rgba(239,68,68,0.15)]'
                  : 'bg-gradient-to-b from-emerald-950/50 to-slate-900 border-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.15)]'
              }`}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">{s.icon}</span>
                      <span className="text-xs font-bold text-white">{s.label}</span>
                    </div>
                    <div className={`text-[10px] font-black px-2.5 py-1 rounded-lg inline-block ${
                      isBlocked 
                        ? 'bg-rose-950/80 text-rose-300 border border-rose-500/60' 
                        : 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/60'
                    }`}>
                      {s.result}
                    </div>
                  </div>
                  {isBlocked 
                    ? <AlertTriangle className="w-6 h-6 text-rose-400 animate-pulse shrink-0" />
                    : <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0" />
                  }
                </div>
                <p className="text-[10px] text-slate-400 font-sans leading-relaxed border-t border-slate-800 pt-2.5">
                  {s.detail}
                </p>
                {isBlocked && (
                  <div className="text-[9px] text-rose-300 bg-rose-950/60 border border-rose-500/40 px-2.5 py-1.5 rounded-lg font-bold">
                    ✓ RECEIVER DATA NOT SHARED — FULLY ISOLATED
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* ══════════════════════ FEATURES GRID ══════════════════════ */}
      <div className="z-10 relative">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-slate-700/60 gap-2">
          <div>
            <div className="text-[10px] text-cyan-300 font-bold tracking-widest flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              DEFENSE ARCHITECTURE SPECIFICATIONS
            </div>
            <h2 className="text-2xl font-black text-white font-sans mt-0.5">
              HYBRID POST-QUANTUM CRYPTOGRAPHIC MATRIX
            </h2>
          </div>
          <span className="text-[10px] text-slate-400 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-700 self-start sm:self-auto">
            NSA CNSA 2.0 · VERIFIED
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat, idx) => {
            const Icon = feat.icon
            return (
              <div 
                key={idx}
                className={`p-5 rounded-2xl border ${feat.border} flex flex-col justify-between gap-4 group hover:scale-[1.02] transition-all duration-300 bg-gradient-to-b ${feat.color} cursor-default`}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-11 h-11 rounded-xl bg-black/60 border ${feat.border} flex items-center justify-center ${feat.accent} group-hover:scale-110 transition-transform shadow-md`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`text-[9px] font-bold px-2.5 py-1 rounded-full border bg-black/70 ${feat.border} ${feat.accent}`}>
                      {feat.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className={`text-sm font-bold text-white group-hover:${feat.accent} transition-colors`}>
                      {feat.title}
                    </h3>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5">{feat.subtitle}</div>
                  </div>

                  <p className="text-[11px] text-slate-300 font-sans leading-relaxed">{feat.desc}</p>
                </div>

                <div className="pt-2 border-t border-slate-700/60 flex items-center justify-between text-[10px]">
                  <span className="text-slate-400 font-mono">STATUS: OPERATIONAL</span>
                  <span className={`${feat.accent} flex items-center gap-1 font-bold group-hover:translate-x-1 transition-transform`}>
                    ACTIVE <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* ══════════════════════ COMPARISON TICKER ══════════════════════ */}
      <div className="z-10 relative bg-gradient-to-r from-slate-900/90 via-slate-950/90 to-slate-900/90 border border-slate-700/60 p-6 rounded-2xl shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
          <div>
            <span className="text-[10px] text-amber-300 font-bold tracking-widest block">SECURITY BENCHMARK</span>
            <h4 className="text-lg font-black text-white font-sans mt-1">Quantum Resistance Grade</h4>
            <p className="text-[11px] text-slate-400 font-sans mt-2 leading-relaxed">
              Classical RSA/ECC vs post-quantum lattice primitives against Shor's polynomial factorizer running on 4096+ qubit QC.
            </p>
          </div>

          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-black/70 border border-rose-500/40 p-4 rounded-2xl">
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-slate-300 font-bold">RSA-2048 / ECC-256</span>
                <span className="text-rose-400 font-black bg-rose-950/60 px-2 py-0.5 rounded">BROKEN</span>
              </div>
              <div className="text-lg font-black text-rose-300 mt-2">Shor's: &lt; 8 hrs</div>
              <div className="text-[9px] text-slate-500 mt-1 font-sans leading-relaxed">Classical prime factorization cracked by 4096-qubit quantum computer in hours.</div>
              <div className="mt-2 w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-rose-500 rounded-full" style={{width: '5%'}}></div>
              </div>
            </div>

            <div className="bg-black/70 border border-emerald-400/50 p-4 rounded-2xl shadow-[0_0_20px_rgba(16,185,129,0.1)]">
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-slate-300 font-bold">Crystals-Kyber-768</span>
                <span className="text-emerald-400 font-black bg-emerald-950/60 px-2 py-0.5 rounded">IMMUNE</span>
              </div>
              <div className="text-lg font-black text-emerald-300 mt-2">Security: 192-bit</div>
              <div className="text-[9px] text-slate-500 mt-1 font-sans leading-relaxed">Module-LWE lattice hardness resists quantum sieving. NIST FIPS 203 standard.</div>
              <div className="mt-2 w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-400 rounded-full" style={{width: '100%'}}></div>
              </div>
            </div>

            <div className="bg-black/70 border border-amber-400/50 p-4 rounded-2xl shadow-[0_0_20px_rgba(245,158,11,0.1)]">
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-slate-300 font-bold">BB84 QKD Optical</span>
                <span className="text-amber-400 font-black bg-amber-950/60 px-2 py-0.5 rounded">PERFECT</span>
              </div>
              <div className="text-lg font-black text-amber-300 mt-2">Info-Theoretic Safe</div>
              <div className="text-[9px] text-slate-500 mt-1 font-sans leading-relaxed">No-Cloning Theorem. Photon state eavesdrop raises QBER &gt; 11% → auto abort.</div>
              <div className="mt-2 w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400 rounded-full" style={{width: '100%'}}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
