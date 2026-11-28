import React from 'react'
import { useSearchParams, useNavigate, Link } from 'react-router-dom'
import { 
  ShieldAlert, AlertTriangle, ShieldCheck, Download, ChevronLeft, 
  MapPin, Terminal, Lock, FileText, Database, ShieldX, Eye
} from 'lucide-react'
import axios from 'axios'

export default function ThreatReport() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const type = searchParams.get('type') || 'Steganography Intrusion Anomaly'
  const severity = searchParams.get('sev') || 'CRITICAL'
  const layer = searchParams.get('layer') || 'AI Multi-Modal Threat Inspection Shield'
  const description = searchParams.get('desc') || 'Adversarial exploit signature intercepted by real-time defense heuristics. Malicious data was quarantined and receiver node was 100% isolated.'
  
  const mockIp = "185.228.168.10"
  const mockCoords = "55.7558° N, 37.6173° E (Hostile Node)"
  const blockIndex = searchParams.get('block') || 24
  const blockHash = searchParams.get('hash') || "0000abc1237e19273f1293817abedcf109283f12893abc92138ebfa212abdf3e"
  const prevHash = "0000fbc9871e98273f1293817abedcf109283f12893abc92138ebfa212abdf11"
  const timestamp = String(new Date())

  // Download 1: Official Signed PDF Report
  const handleDownloadPdf = () => {
    const params = new URLSearchParams({
      threat_type: type,
      severity: severity,
      layer: layer,
      desc: description,
      ip: mockIp,
      coords: mockCoords,
      block_index: blockIndex,
      block_hash: blockHash,
      previous_hash: prevHash,
      timestamp: timestamp
    })
    window.open(`${axios.defaults.baseURL || ''}/api/threat-report/download?${params.toString()}`)
  }

  // Download 2: Raw Forensic Audit Dossier (.txt)
  const handleDownloadTxt = () => {
    const reportText = `================================================================================
SHIELD // TOP SECRET CLASSIFIED THREAT INTELLIGENCE DOSSIER
AUTOMATED MULTI-MODAL AI QUARANTINE FORENSICS LOG
================================================================================
INCIDENT REFERENCE ID : SHIELD-IR-${Math.floor(Math.random() * 900000 + 100000)}
TIMESTAMP (ZULU)      : ${new Date().toISOString()}
SEVERITY LEVEL        : ${severity.toUpperCase()} // DEFCON 1 PROTOCOL
INTERCEPTION LAYER    : ${layer}
ACTION CODE EXECUTED  : [HOSTILE TRANSMISSION ABORTED & QUARANTINED]

DETECTED THREAT VECTOR(S):
--------------------------------------------------------------------------------
${type}

INCIDENT PAYLOAD SUMMARY & ANALYSIS:
--------------------------------------------------------------------------------
${description}

INTRUDER ROUTE TELEMETRY:
--------------------------------------------------------------------------------
ATTACK ORIGIN HOST IP : ${mockIp}
GEO-COORDINATES       : ${mockCoords}
TARGETED DESTINATION  : Node B (UK Command Gateway)

CRYPTOGRAPHIC IMMUTABLE PROOF:
--------------------------------------------------------------------------------
PROOF-OF-WORK BLOCK   : #${blockIndex}
MINED BLOCKCHAIN HASH : ${blockHash}
PREVIOUS BLOCK HASH   : ${prevHash}

SECURITY PROTOCOL OUTCOME:
--------------------------------------------------------------------------------
✓ Hostile payload was neutralized before hitting the receiver socket.
✓ Receiver node remained 100% isolated — ZERO data was forwarded.
✓ Hostile IP blacklisted in military WAF firewall tables.
✓ Cryptographic forensic audit permanently committed to SQLite PoW chain.

SIGNED AND SEALED:
SHIELD MULTI-LAYER DEFENSE GRID // AI CYBER COMMAND
================================================================================
`
    const blob = new Blob([reportText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `SHIELD_FORENSIC_DOSSIER_${Date.now()}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="font-mono-military flex flex-col gap-6 text-xs relative z-10 max-w-7xl mx-auto w-full">
      
      {/* HEADER WITH BACK BUTTON & MULTI-FORMAT DOWNLOADS */}
      <div className="flex flex-col md:flex-row md:items-center justify-between hud-card-rose p-5 rounded-2xl shadow-2xl gap-4 border-2 border-rose-500/80">
        <div className="flex items-center gap-3.5">
          <button 
            onClick={() => navigate('/sender')} 
            className="p-2.5 rounded-xl border border-rose-500/40 hover:bg-rose-900/60 text-amber-300 hover:text-white transition-colors"
            title="Return to Comms C2"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-white tracking-widest flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-500 animate-pulse" />
                <span>TOP SECRET // AUDIT SECURITY DIAGNOSTIC DOSSIER</span>
              </h2>
              <span className="bg-rose-950 text-rose-300 border border-rose-500/60 text-[9px] px-2 py-0.5 rounded font-black">
                {severity}
              </span>
            </div>
            <p className="text-[10px] text-slate-300 mt-0.5 font-sans">
              REPORT REF: <strong className="text-amber-300">SN-99824-SHIELD</strong> // AUTOMATED QUARANTINE LOCKDOWN
            </p>
          </div>
        </div>

        {/* Action Buttons: 2 Download Formats */}
        <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
          <button 
            onClick={handleDownloadTxt}
            className="bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700 hover:border-slate-500 font-bold px-4 py-2.5 rounded-xl flex items-center gap-2 tracking-wider text-[10px] transition-all shadow-sm"
            title="Download forensic text dossier"
          >
            <FileText className="w-4 h-4 text-cyan-400" />
            <span>DOWNLOAD .TXT DOSSIER</span>
          </button>

          <button 
            onClick={handleDownloadPdf}
            className="bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 hover:from-yellow-400 hover:to-amber-400 text-black font-black px-5 py-2.5 rounded-xl flex items-center gap-2 tracking-wider text-[10px] shadow-[0_0_20px_rgba(245,158,11,0.35)] transition-all transform hover:-translate-y-0.5"
            title="Download official PDF report"
          >
            <Download className="w-4 h-4 text-black" />
            <span>DOWNLOAD SIGNED PDF</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: CRITICAL THREAT TELEMETRY */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="hud-card p-6 rounded-2xl border border-slate-700/80 flex flex-col gap-5 shadow-2xl bg-slate-950/80">
            <h3 className="text-white font-bold text-sm border-b border-slate-800 pb-3 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-amber-400" />
                CLASSIFIED INCIDENT DIAGNOSTIC TELEMETRY
              </span>
              <span className="text-rose-400 font-mono text-[10px]">DEFCON 1 ACTIVE</span>
            </h3>

            {/* 4 Multi-Color Indicator Blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="bg-gradient-to-b from-rose-950/50 to-slate-900 p-4 rounded-xl border border-rose-500/40 shadow-sm">
                <span className="text-slate-400 block font-bold text-[9px] uppercase tracking-wider">THREAT VECTOR IDENTIFIED</span>
                <span className="text-rose-300 font-black text-sm tracking-wide block mt-1 font-mono break-words">{type}</span>
              </div>
              <div className="bg-gradient-to-b from-amber-950/50 to-slate-900 p-4 rounded-xl border border-amber-500/40 shadow-sm">
                <span className="text-slate-400 block font-bold text-[9px] uppercase tracking-wider">SEVERITY ASSESSED CODE</span>
                <span className="text-amber-300 font-black text-sm tracking-wider block mt-1 font-mono flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
                  {severity}
                </span>
              </div>
              <div className="bg-gradient-to-b from-cyan-950/50 to-slate-900 p-4 rounded-xl border border-cyan-500/40 shadow-sm">
                <span className="text-slate-400 block font-bold text-[9px] uppercase tracking-wider">INTERCEPTING SHIELD LAYER</span>
                <span className="text-cyan-300 font-bold text-xs block mt-1 font-mono">{layer}</span>
              </div>
              <div className="bg-gradient-to-b from-emerald-950/50 to-slate-900 p-4 rounded-xl border border-emerald-500/40 shadow-sm">
                <span className="text-slate-400 block font-bold text-[9px] uppercase tracking-wider">RECEIVER PROTECTION STATUS</span>
                <span className="text-emerald-300 font-black text-xs block mt-1 font-mono flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  DATA NOT SHARED (ISOLATED)
                </span>
              </div>
            </div>

            {/* Detailed Payload Breakdown */}
            <div>
              <h4 className="text-slate-300 font-bold uppercase mb-2 text-xs flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-cyan-400" />
                Detailed Forensic Signature Breakdown &amp; Analysis
              </h4>
              <div className="bg-black/90 rounded-xl border border-rose-900/60 p-4 text-xs leading-relaxed text-slate-200 font-mono shadow-inner whitespace-pre-wrap">
                {description}
              </div>
            </div>

            {/* Countermeasures Section */}
            <div className="bg-emerald-950/30 p-4 rounded-xl border border-emerald-500/40 flex flex-col gap-2.5">
              <span className="text-emerald-300 font-bold text-xs flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                AUTOMATED SYSTEM COUNTERMEASURES EXECUTED:
              </span>
              <ul className="list-disc pl-5 flex flex-col gap-1.5 text-slate-300 font-sans text-[11px] leading-relaxed">
                <li>Hardware firewall policy updated to automatically blacklist source IP subnet: <strong className="text-white font-mono">{mockIp}</strong>.</li>
                <li>Host isolation protocol verified; zero payload bytes reached the receiver command console.</li>
                <li>Audit record sealed with SHA-256 into Proof-of-Work distributed blockchain Block #{blockIndex}.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: ATTACKER ORIGIN COORDINATES & LEDGER PROOF */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Intruder Telemetry Card */}
          <div className="hud-card-rose p-6 rounded-2xl flex flex-col gap-4 shadow-xl border border-rose-500/50">
            <h3 className="text-white font-bold text-sm border-b border-rose-500/40 pb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-rose-500 animate-pulse" />
              <span>INTRUDER TELEMETRY</span>
            </h3>
            
            <div className="bg-black/80 p-3.5 rounded-xl border border-slate-700 text-center">
              <div className="text-[10px] text-slate-400 font-bold">ATTACK ORIGIN COORDINATE</div>
              <div className="text-rose-400 font-bold text-xs mt-1 font-mono">{mockCoords}</div>
            </div>

            <div className="bg-black/80 p-3.5 rounded-xl border border-slate-700 text-center">
              <div className="text-[10px] text-slate-400 font-bold">SOURCE ROUTE IP</div>
              <div className="text-rose-400 font-black text-sm mt-1 font-mono tracking-wider">{mockIp}</div>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 p-3.5 rounded-xl text-[11px] text-slate-300 font-sans leading-relaxed">
              <strong className="text-amber-300 font-mono">Edge Defense Sync:</strong> Malicious threat signatures automatically pushed to all border repeaters. Zero impact on genuine operational data.
            </div>
          </div>

          {/* Blockchain Seal Card */}
          <div className="hud-card-cyan p-5 rounded-2xl flex flex-col gap-3 shadow-xl">
            <h3 className="text-white font-bold text-xs border-b border-cyan-500/30 pb-2 flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-400" />
              <span>BLOCKCHAIN AUDIT PROOF</span>
            </h3>

            <div className="bg-black/80 p-3 rounded-xl border border-slate-800 flex flex-col gap-1.5 text-[10px]">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">LEDGER BLOCK:</span>
                <span className="text-amber-300 font-bold font-mono">BLOCK #{blockIndex}</span>
              </div>
              <div className="flex flex-col gap-0.5 pt-1 border-t border-slate-800">
                <span className="text-slate-400 text-[9px]">BLOCK HASH:</span>
                <span className="text-cyan-300 font-mono text-[9px] break-all">{blockHash}</span>
              </div>
            </div>

            <Link
              to="/blockchain"
              className="w-full bg-cyan-950/60 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-300 text-center font-bold py-2 rounded-xl text-[10px] transition-all"
            >
              INSPECT FULL BLOCKCHAIN TRAIL ➔
            </Link>
          </div>

        </div>

      </div>
    </div>
  )
}
