import React, { useState } from 'react'
import { ShieldAlert, Play, AlertTriangle, ShieldCheck, Download, ServerCrash, Terminal, Radio, Flame, Zap } from 'lucide-react'
import axios from 'axios'
import WorldMap from '../components/WorldMap'

export default function AttackSimulator() {
  const [loading, setLoading] = useState(false)
  const [activeAttack, setActiveAttack] = useState(null)
  const [result, setResult] = useState(null)
  const [categoryFilter, setCategoryFilter] = useState('ALL')

  const attacksList = [
    { id: 'MITM', name: 'Man-In-The-Middle (MITM) Intercept', category: 'CLASSICAL', severity: 'HIGH', desc: 'Sniffing fiber-optic packet headers to compromise transit session keys.' },
    { id: 'Replay', name: 'Replay Signature Injection', category: 'CLASSICAL', severity: 'HIGH', desc: 'Resending historical handshakes to hijack authenticated command sessions.' },
    { id: 'Malware', name: 'Binary Malware Trojan Injection', category: 'CLASSICAL', severity: 'CRITICAL', desc: 'Executing packaged Trojans or backdoors disguised within file payloads.' },
    { id: 'Steganography', name: 'LSB Steganographic Trailing Data', category: 'CLASSICAL', severity: 'MEDIUM', desc: 'Hiding command files inside image pixel boundaries.' },
    { id: 'XSS', name: 'Reflected XSS Chat Script Injection', category: 'WEBSITE', severity: 'HIGH', desc: 'Injecting cross-site scripting JavaScript into message inputs.' },
    { id: 'SQLi', name: 'SQL Query Bypass Parameter', category: 'WEBSITE', severity: 'CRITICAL', desc: 'Triggering raw query bypass strings like UNION SELECT * FROM users.' },
    { id: 'DDoS', name: 'Volumetric IP SYN Flood', category: 'WEBSITE', severity: 'HIGH', desc: 'Saturating gateway ports with high-frequency spoofed packet loops.' },
    { id: 'Eavesdrop', name: 'QKD BB84 Optical Fiber Sniffer', category: 'QUANTUM', severity: 'CRITICAL', desc: 'Interrogating quantum optical fibers to read photon polarization states.' },
    { id: 'Grover', name: 'Grover Qubit Cipher Brute Force', category: 'QUANTUM', severity: 'HIGH', desc: 'Quantum database amplitude search attempting to crack 128-bit keys.' },
    { id: 'Shor', name: 'Shor Qubit RSA Prime Factorizer', category: 'QUANTUM', severity: 'CRITICAL', desc: 'Solving modular prime periods to crack classical public-key cryptography.' }
  ]

  const filteredAttacks = categoryFilter === 'ALL'
    ? attacksList
    : attacksList.filter(a => a.category === categoryFilter)

  const handleTriggerAttack = async (attack) => {
    setLoading(true)
    setResult(null)
    setActiveAttack(attack)

    try {
      const formData = new FormData()
      formData.append('attack_type', attack.id)

      const res = await axios.post('/api/simulate-attack', formData)
      setResult(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadPdf = () => {
    if (!result) return
    
    const params = new URLSearchParams({
      threat_type: result.attack_type + " ATTACK VECTOR",
      severity: result.severity || 'CRITICAL',
      layer: result.layer || 'AI Multi-Modal Threat Inspection Shield',
      desc: result.desc || 'Malicious exploit intercepted and sanitized.',
      ip: result.ip || '185.220.101.5',
      coords: result.coords || '52.5200° N, 13.4050° E',
      block_index: result.blockchain_block || 24,
      block_hash: result.blockchain_hash || '0000a12e389bf449201837acbde091283',
      previous_hash: result.previous_hash || '0000f0192837bcba91823746aebdc1029',
      timestamp: result.timestamp || String(new Date())
    })

    window.open(`${axios.defaults.baseURL || ''}/api/threat-report/download?${params.toString()}`)
  }

  return (
    <div className="font-mono-military flex flex-col gap-6 text-xs relative z-10">
      
      {/* HEADER SECTION */}
      <div className="hud-card-rose p-5 rounded-2xl shadow-2xl flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-rose-950/60 border border-rose-500/50 flex items-center justify-center text-rose-400 shadow-[0_0_20px_rgba(239,68,68,0.35)]">
            <ShieldAlert className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-white tracking-widest">
                RED-TEAM PENETRATION &amp; ATTACK ARENA
              </h2>
              <span className="bg-rose-950/80 border border-rose-500/60 text-rose-300 text-[9px] px-2.5 py-0.5 rounded font-bold">
                10 THREAT MATRICES
              </span>
            </div>
            <p className="text-[10px] text-rose-200/70 mt-0.5 font-sans">
              AUDIT DEFENSE PIPELINE UNDER ACTIVE RED-TEAM PENETRATION // QUANTUM &amp; CLASSICAL VECTORS
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => handleTriggerAttack(attacksList[Math.floor(Math.random() * attacksList.length)])}
            disabled={loading}
            className="bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white px-4 py-2.5 rounded-xl font-bold tracking-wider text-[10px] flex items-center gap-2 shadow-[0_0_20px_rgba(239,68,68,0.35)] transition-all cursor-pointer"
          >
            <Flame className="w-3.5 h-3.5 text-amber-300" />
            <span>TRIGGER RANDOM ZERO-DAY</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: LIST OF ATTACKS */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="hud-card p-5 rounded-2xl border border-army-borderBright flex-1 flex flex-col min-h-[440px] shadow-xl">
            <div className="flex justify-between items-center border-b border-army-border pb-3 mb-3">
              <h3 className="text-white font-bold flex items-center gap-2">
                <Terminal className="w-4 h-4 text-red-400" />
                <span>INTRUSION ATTACK INJECTORS</span>
              </h3>
              <span className="text-[9px] text-slate-400 font-mono">SELECT TO INJECT</span>
            </div>

            {/* Filter Pills */}
            <div className="flex gap-1.5 mb-3">
              {['ALL', 'CLASSICAL', 'WEBSITE', 'QUANTUM'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`text-[9px] px-2.5 py-1 rounded-lg font-bold border transition-all ${
                    categoryFilter === cat
                      ? 'bg-red-950/60 border-red-500 text-red-300 shadow-sm'
                      : 'bg-black/40 border-army-border text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto max-h-[420px] flex flex-col gap-2.5 pr-1">
              {filteredAttacks.map((attack) => (
                <div 
                  key={attack.id}
                  className={`bg-black/50 border p-3 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all ${
                    activeAttack?.id === attack.id 
                      ? 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)] bg-red-950/20' 
                      : 'border-army-border hover:border-army-borderBright hover:bg-army-panelLight'
                  }`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-[8px] px-1.5 py-0.2 rounded font-bold border ${
                        attack.category === 'QUANTUM' ? 'bg-purple-950/40 border-purple-500 text-purple-300' :
                        attack.category === 'WEBSITE' ? 'bg-cyan-950/40 border-cyan-500 text-cyan-300' :
                        'bg-slate-800 border-slate-600 text-slate-300'
                      }`}>
                        {attack.category}
                      </span>
                      <span className="font-bold text-white text-xs">{attack.name}</span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1 font-sans leading-relaxed">{attack.desc}</p>
                  </div>
                  
                  <button
                    onClick={() => handleTriggerAttack(attack)}
                    disabled={loading}
                    className="bg-red-950/50 hover:bg-red-600 text-red-300 hover:text-white border border-red-500/60 px-3.5 py-2 rounded-xl font-bold tracking-wider text-[10px] flex items-center gap-1.5 shadow-sm transition-all self-start sm:self-center shrink-0 disabled:opacity-50"
                  >
                    <Play className="w-3 h-3 fill-current" /> LAUNCH
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: RADAR MAP & INTRUSION RESULT */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* RADAR MAP */}
          <div className="hud-card p-4 rounded-2xl border border-army-borderBright shadow-xl">
            <div className="flex justify-between items-center border-b border-army-border pb-2.5 mb-3">
              <span className="text-white font-bold flex items-center gap-2">
                <Radio className="w-4 h-4 text-red-500" />
                <span>REAL-TIME INTRUSION RADAR VECTOR</span>
              </span>
              <span className="text-red-400 text-[9px] bg-red-950/40 border border-red-500/40 px-2 py-0.5 rounded font-bold">
                RADAR MONITORING
              </span>
            </div>
            <div className="rounded-xl overflow-hidden border border-army-border">
              <WorldMap activeAttack={result} showHeatmap={result !== null} />
            </div>
          </div>

          {/* TELEMETRY ALERT RESULT */}
          <div className="hud-card p-5 rounded-2xl border border-army-borderBright flex-1 flex flex-col min-h-[190px] shadow-xl">
            <h3 className="text-white font-bold mb-3 border-b border-army-border pb-2 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-army-neonGreen" />
              <span>DEFENSE SHIELD INTERCEPTION TELEMETRY</span>
            </h3>

            {!result ? (
              <div className="text-slate-500 italic text-center my-auto flex flex-col items-center gap-3 py-6">
                <ServerCrash className="w-12 h-12 text-slate-600 animate-pulse" />
                <span className="font-sans">SELECT AND LAUNCH A RED-TEAM THREAT VECTOR TO TEST DEFENSE LAYERS</span>
              </div>
            ) : loading ? (
              <div className="text-red-400 italic text-center my-auto flex flex-col items-center gap-3 py-8">
                <div className="w-10 h-10 rounded-full border-2 border-red-500 border-t-transparent animate-spin"></div>
                <div className="animate-pulse tracking-wider">NEURAL ISOLATION FOREST &amp; WAF ANALYZING ATTACK PAYLOAD...</div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col gap-4">
                
                {/* Attack Block Seal */}
                <div className="bg-red-950/40 border border-red-500/80 p-3.5 rounded-xl flex items-center justify-between text-red-300 font-bold shadow-[0_0_15px_rgba(239,68,68,0.2)]">
                  <span className="flex items-center gap-2 text-xs">
                    <ShieldAlert className="w-4 h-4 text-red-400 animate-pulse" />
                    <span>STATUS: INTRUSION BLOCKED &amp; SOURCED IP QUARANTINED</span>
                  </span>
                  <span className="text-[9px] bg-red-900/60 px-2.5 py-0.5 rounded-full border border-red-500 font-bold">INTERCEPTED</span>
                </div>

                {/* Details list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-black/70 p-4 rounded-xl border border-army-border text-[11px]">
                  <div>
                    <div className="text-slate-400 font-bold text-[9px]">ATTACK CLASSIFICATION</div>
                    <div className="text-white font-bold mt-0.5 font-mono">{result.attack_type} EXPLOIT</div>
                  </div>
                  <div>
                    <div className="text-slate-400 font-bold text-[9px]">INTERCEPTING SHIELD LAYER</div>
                    <div className="text-army-gold font-bold mt-0.5 font-mono">{result.layer}</div>
                  </div>
                  <div>
                    <div className="text-slate-400 font-bold text-[9px]">ATTACKER IP TELEMETRY</div>
                    <div className="text-white mt-0.5 font-mono">{result.ip} ({result.coords})</div>
                  </div>
                  <div>
                    <div className="text-slate-400 font-bold text-[9px]">IMMUTABLE AUDIT RECORD</div>
                    <div className="text-army-neonGreen font-bold mt-0.5 font-mono">BLOCK #{result.blockchain_block} SEALED</div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 pt-1">
                  <button
                    onClick={handleDownloadPdf}
                    className="flex-1 bg-gradient-to-r from-army-gold to-yellow-500 hover:from-yellow-500 hover:to-amber-500 text-black font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 text-xs font-mono shadow-[0_0_15px_rgba(245,158,11,0.25)]"
                  >
                    <Download className="w-4 h-4 text-black" />
                    DOWNLOAD OFFICIAL CRYPTOGRAPHIC THREAT PDF REPORT
                  </button>
                </div>

              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}
