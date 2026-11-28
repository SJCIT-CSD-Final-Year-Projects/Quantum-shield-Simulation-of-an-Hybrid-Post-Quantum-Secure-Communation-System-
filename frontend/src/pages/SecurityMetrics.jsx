import React, { useState, useEffect } from 'react'
import { Activity, ShieldAlert, Cpu, BarChart3, Database, KeySquare, ShieldCheck, Zap } from 'lucide-react'
import axios from 'axios'

export default function SecurityMetrics() {
  const [metrics, setMetrics] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchMetrics()
  }, [])

  const fetchMetrics = async () => {
    setLoading(true)
    try {
      const res = await axios.get('/api/metrics')
      setMetrics(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading || !metrics) {
    return (
      <div className="font-mono-military text-center py-28 text-army-neonGreen animate-pulse text-sm font-bold flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-army-neonGreen border-t-transparent animate-spin"></div>
        <span>RETRIEVING SECURITY SHIELD PERFORMANCE TELEMETRY...</span>
      </div>
    )
  }

  return (
    <div className="font-mono-military flex flex-col gap-6 text-xs relative z-10">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 hud-card border border-army-borderBright p-5 rounded-2xl shadow-2xl">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-army-green/40 border border-army-neonGreen/50 flex items-center justify-center text-army-neonGreen shadow-[0_0_20px_rgba(0,245,160,0.25)]">
            <Activity className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-white tracking-widest">
                SYSTEM CRYPTO &amp; THREAT SPECTROSCOPY
              </h2>
              <span className="bg-army-neonGreen/10 border border-army-neonGreen/30 text-army-neonGreen text-[9px] px-2 py-0.5 rounded font-bold">
                LIVE TELEMETRY
              </span>
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5 font-sans">
              PERFORMANCE GAUGES // ALGORITHM SPEED &amp; COMPROMISE PROBABILITY RATIOS
            </p>
          </div>
        </div>

        <button 
          onClick={fetchMetrics}
          className="bg-army-card hover:bg-army-panelLight text-army-neonGreen border border-army-neonGreen/40 px-3.5 py-2.5 rounded-xl font-bold text-[10px] flex items-center gap-2 self-start md:self-auto transition-all"
        >
          <Activity className="w-3.5 h-3.5" /> RE-CALCULATE TELEMETRY
        </button>
      </div>

      {/* CORE GAUGES GRID (4 MULTI-COLOR HUD CARDS) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "SHIELD SCORE", value: `${metrics.website_security_score}%`, desc: "Active WAF / NLP policies", color: "text-emerald-300", cardClass: "hud-card-emerald shadow-[0_0_20px_rgba(16,185,129,0.2)]" },
          { label: "QBER ERROR RATIO", value: `${metrics.qber}%`, desc: "BB84 photons sift baseline", color: "text-amber-300", cardClass: "hud-card-gold shadow-[0_0_20px_rgba(245,158,11,0.2)]" },
          { label: "KEY ENTROPY", value: `${metrics.key_entropy}`, desc: "QRNG generated density", color: "text-cyan-300", cardClass: "hud-card-cyan shadow-[0_0_20px_rgba(6,182,212,0.2)]" },
          { label: "DL FILTER ACCURACY", value: `${metrics.deep_learning_accuracy}%`, desc: "Heuristic isolation score", color: "text-purple-300", cardClass: "hud-card-purple shadow-[0_0_20px_rgba(168,85,247,0.2)]" }
        ].map((gauge, idx) => (
          <div key={idx} className={`${gauge.cardClass} p-5 rounded-2xl text-center shadow-xl`}>
            <span className="text-slate-400 block font-bold text-[9px] tracking-wider uppercase">{gauge.label}</span>
            <div className={`text-3xl font-black my-1.5 font-mono ${gauge.color}`}>{gauge.value}</div>
            <span className="text-[9px] text-slate-400 block font-sans">{gauge.desc}</span>
          </div>
        ))}
      </div>

      {/* CHARTS CONTAINER */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* CHART 1: ATTACKS OVER TIME */}
        <div className="hud-card p-6 rounded-2xl border border-army-borderBright shadow-xl">
          <h3 className="text-white font-bold mb-4 border-b border-army-border pb-2.5 flex items-center gap-2 text-sm">
            <ShieldAlert className="w-4 h-4 text-red-500" />
            <span>ATTACKS INTERCEPTED OVER TIME (SECTOR LOGS)</span>
          </h3>
          <div className="bg-black/80 rounded-xl border border-army-border p-4 h-[200px] flex items-end justify-center relative shadow-inner">
            <div className="absolute inset-x-4 top-10 border-t border-army-border/30"></div>
            <div className="absolute inset-x-4 top-24 border-t border-army-border/30"></div>
            <div className="absolute inset-x-4 top-36 border-t border-army-border/30"></div>

            <svg viewBox="0 0 400 150" className="w-full h-full absolute inset-0 z-10 p-2">
              <path 
                d="M 50 120 L 110 100 L 170 80 L 230 90 L 290 60 L 350 35" 
                fill="none" 
                stroke="#EF4444" 
                strokeWidth="3" 
                className="filter drop-shadow-[0_0_8px_#EF4444]"
              />
              {[
                {x: 50, y: 120, label: "T-5h"},
                {x: 110, y: 100, label: "T-4h"},
                {x: 170, y: 80, label: "T-3h"},
                {x: 230, y: 90, label: "T-2h"},
                {x: 290, y: 60, label: "T-1h"},
                {x: 350, y: 35, label: "NOW"}
              ].map((dot, dIdx) => (
                <g key={dIdx}>
                  <circle cx={dot.x} cy={dot.y} r="5" fill="#F59E0B" className="filter drop-shadow-[0_0_6px_#F59E0B]" />
                  <text x={dot.x - 12} y="145" fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="monospace">{dot.label}</text>
                </g>
              ))}
            </svg>
            <div className="absolute bottom-2 left-3 text-[9px] text-slate-500">Real-time attack frequency trend</div>
          </div>
        </div>

        {/* CHART 2: ENCRYPTION SPEEDS COMPARISON */}
        <div className="hud-card p-6 rounded-2xl border border-army-borderBright shadow-xl">
          <h3 className="text-white font-bold mb-4 border-b border-army-border pb-2.5 flex items-center gap-2 text-sm">
            <KeySquare className="w-4 h-4 text-army-gold" />
            <span>CRYPTOGRAPHIC LATENCY SPECTROSCOPY (MILLISECONDS)</span>
          </h3>
          <div className="bg-black/80 rounded-xl border border-army-border p-4 h-[200px] flex items-end justify-around font-mono relative shadow-inner">
            {[
              { name: "QRNG ENTROPY", ms: metrics.layer_performance_ms.qng, max: 20, fill: "bg-emerald-500 shadow-[0_0_10px_#10B981]" },
              { name: "BB84 QKD", ms: metrics.layer_performance_ms.qkd, max: 20, fill: "bg-purple-500 shadow-[0_0_10px_#A855F7]" },
              { name: "KYBER-768", ms: metrics.layer_performance_ms.kyber, max: 20, fill: "bg-amber-500 shadow-[0_0_10px_#F59E0B]" },
              { name: "DILITHIUM-IV", ms: metrics.layer_performance_ms.dilithium, max: 20, fill: "bg-cyan-500 shadow-[0_0_10px_#06B6D4]" },
              { name: "AES-256 GCM", ms: metrics.layer_performance_ms.aes_gcm, max: 20, fill: "bg-teal-400 shadow-[0_0_10px_#2DD4BF]" }
            ].map((bar, bIdx) => (
              <div key={bIdx} className="flex flex-col items-center w-14 text-center z-10">
                <span className="text-[9px] text-white font-bold mb-1 font-mono">{bar.ms}ms</span>
                <div 
                  className={`w-6 rounded-t-lg transition-all ${bar.fill}`}
                  style={{ height: `${Math.max(10, (bar.ms / bar.max) * 120)}px` }}
                ></div>
                <span className="text-[8px] text-slate-400 mt-2 truncate w-14 font-bold" title={bar.name}>{bar.name}</span>
              </div>
            ))}
            
            <div className="absolute inset-x-4 top-10 border-t border-army-border/30"></div>
            <div className="absolute inset-x-4 top-24 border-t border-army-border/30"></div>
            <div className="absolute inset-x-4 top-36 border-t border-army-border/30"></div>
          </div>
        </div>

      </div>

      {/* ALGORITHM COMPARISON LIST */}
      <div className="hud-card p-6 rounded-2xl border border-army-borderBright shadow-xl">
        <h3 className="text-white font-bold mb-4 border-b border-army-border pb-2.5 flex items-center gap-2 text-sm">
          <ShieldCheck className="w-4 h-4 text-army-neonGreen" />
          <span>CRYPTOGRAPHIC ALGORITHM DEFENSE MATRIX (NIST / NSA COMPLIANT)</span>
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-center bg-black/60 border border-army-border rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-army-card border-b border-army-border text-slate-400 font-bold text-[10px]">
                <th className="p-3 text-left">ALGORITHM FAMILY</th>
                <th className="p-3">KEY SIZE (BITS)</th>
                <th className="p-3">CLASSICAL HARDNESS</th>
                <th className="p-3">QUANTUM ATTACK RESISTANCE</th>
                <th className="p-3">LATENCY</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "RSA-2048", size: "2048", classical: "112 bits", quantum: "❌ CRACKED BY SHOR", delay: "0.2ms", color: "text-red-400" },
                { name: "ECDH-256", size: "256", classical: "128 bits", quantum: "❌ CRACKED BY SHOR", delay: "0.1ms", color: "text-red-400" },
                { name: "AES-256-GCM", size: "256", classical: "256 bits", quantum: "✅ IMMUNE (GROVER SAFE)", delay: "0.01ms", color: "text-army-neonGreen" },
                { name: "Crystals-Kyber-768", size: "768", classical: "192 bits", quantum: "✅ NIST FIPS 203 STANDARDIZED", delay: "8ms", color: "text-army-neonGreen" },
                { name: "Crystals-Dilithium-IV", size: "1160", classical: "128 bits", quantum: "✅ NIST FIPS 204 STANDARDIZED", delay: "12ms", color: "text-army-neonGreen" }
              ].map((alg, idx) => (
                <tr key={idx} className="border-b border-army-border/40 text-[11px] hover:bg-army-panelLight/40 transition-colors">
                  <td className="p-3 text-left font-bold text-white font-mono">{alg.name}</td>
                  <td className="p-3 text-slate-400 font-mono">{alg.size}</td>
                  <td className="p-3 text-slate-400 font-mono">{alg.classical}</td>
                  <td className={`p-3 font-bold font-mono ${alg.color}`}>{alg.quantum}</td>
                  <td className="p-3 text-slate-400 font-mono">{alg.delay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}
