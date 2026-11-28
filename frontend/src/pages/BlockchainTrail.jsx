import React, { useState, useEffect } from 'react'
import { Database, ShieldCheck, CheckCircle2, AlertOctagon, HelpCircle, RefreshCw, Link as LinkIcon, Lock } from 'lucide-react'
import axios from 'axios'

export default function BlockchainTrail() {
  const [chain, setChain] = useState([])
  const [loading, setLoading] = useState(false)
  const [integrityStatus, setIntegrityStatus] = useState(null)
  const [verifying, setVerifying] = useState(false)

  useEffect(() => {
    fetchChain()
  }, [])

  const fetchChain = async () => {
    setLoading(true)
    try {
      const res = await axios.get('/api/blockchain/chain')
      setChain(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyIntegrity = async () => {
    setVerifying(true)
    setIntegrityStatus(null)
    
    try {
      const res = await axios.get('/api/blockchain/verify')
      setIntegrityStatus(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setVerifying(false)
    }
  }

  return (
    <div className="font-mono-military flex flex-col gap-6 text-xs relative z-10">
      
      {/* HEADER SECTION */}
      <div className="hud-card-cyan p-5 rounded-2xl shadow-2xl flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-cyan-950/60 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.35)]">
            <Database className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-white tracking-widest">
                IMMUTABLE DISTRIBUTED AUDIT LEDGER
              </h2>
              <span className="bg-cyan-950/70 border border-cyan-400/50 text-cyan-300 text-[9px] px-2.5 py-0.5 rounded font-bold">
                PROOF-OF-WORK
              </span>
            </div>
            <p className="text-[10px] text-cyan-200/70 mt-0.5 font-sans">
              TAMPER-EVIDENT CRYPTOGRAPHIC BLOCK EXPLORER // SHA-256 CONSENSUS CONSORTIUM
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button 
            onClick={handleVerifyIntegrity}
            disabled={verifying}
            className="bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white border border-emerald-400/50 px-4 py-2.5 rounded-xl font-bold tracking-wider text-[10px] shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all flex items-center gap-2 cursor-pointer"
            id="verify-chain-btn"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-200" />
            <span>{verifying ? 'COMPUTING HASHES...' : 'AUDIT CHAIN INTEGRITY'}</span>
          </button>
          
          <button 
            onClick={fetchChain}
            disabled={loading}
            className="bg-slate-900/80 hover:bg-slate-800 text-amber-300 border border-amber-500/40 px-3.5 py-2.5 rounded-xl font-bold text-[10px] flex items-center gap-1.5 transition-all shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5" /> REFRESH
          </button>

          <button 
            onClick={async () => {
              if (window.confirm("Are you sure you want to completely clear and reset the blockchain ledger? (Genesis block will remain)")) {
                setLoading(true)
                try {
                  await axios.delete('/api/blockchain/chain')
                  fetchChain()
                  setIntegrityStatus(null)
                } catch (err) { console.error(err) }
                finally { setLoading(false) }
              }
            }}
            disabled={loading}
            className="bg-red-950/40 hover:bg-red-900/60 text-red-400 border border-red-800/40 px-3 py-2.5 rounded-xl font-bold text-[10px] transition-all"
          >
            RESET
          </button>
        </div>
      </div>

      {/* INTEGRITY STATUS ALERT */}
      {integrityStatus && (
        <div className={`p-4 rounded-2xl border flex items-center justify-between font-mono shadow-xl animate-in fade-in duration-200 ${
          integrityStatus.is_valid 
            ? 'bg-army-green/20 border-army-neonGreen text-army-neonGreen shadow-[0_0_20px_rgba(0,245,160,0.2)]' 
            : 'bg-red-950/40 border-red-500 text-red-300 shadow-[0_0_20px_rgba(239,68,68,0.2)]'
        }`}>
          <span className="flex items-center gap-2 text-sm font-bold">
            {integrityStatus.is_valid ? <CheckCircle2 className="w-5 h-5 text-army-neonGreen" /> : <AlertOctagon className="w-5 h-5 text-red-500 animate-pulse" />}
            {integrityStatus.message}
          </span>
          <span className="text-[9px] bg-black/60 px-3 py-1 rounded-full border border-army-border font-bold">
            CRYPTOGRAPHIC CHAIN VERIFIED 100%
          </span>
        </div>
      )}

      {/* BLOCKS LOG DISPLAY */}
      <div className="flex flex-col gap-5">
        {loading ? (
          <div className="text-center py-24 text-army-neonGreen animate-pulse text-sm font-bold flex flex-col items-center gap-3">
            <div className="w-8 h-8 rounded-full border-2 border-army-neonGreen border-t-transparent animate-spin"></div>
            <span>TRAVERSING IMMUTABLE SHA-256 BLOCK CHAIN...</span>
          </div>
        ) : chain.length === 0 ? (
          <div className="text-center py-24 text-slate-500 italic hud-card p-6 rounded-2xl border border-army-border">
            NO BLOCKS LOGGED IN DISTRIBUTED SYSTEM NODE
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {chain.map((block, idx) => {
              const event = block.data.event || block.data.info || 'AUDIT EVENT'
              const isAttack = event.includes('ATTACK') || event.includes('THREAT')
              const isData = event.includes('TRANSMITTED')
              
              return (
                <div 
                  key={block.index}
                  className={`hud-card p-5 rounded-2xl border transition-all shadow-xl ${
                    isAttack ? 'border-red-500/60 bg-gradient-to-r from-red-950/20 to-army-card' : 
                    isData ? 'border-army-neonGreen/60 bg-gradient-to-r from-army-green/20 to-army-card' : 
                    'border-army-borderBright'
                  }`}
                >
                  {/* Block index and Event Name */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-army-border pb-3 mb-3.5 gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="bg-army-panel text-army-gold font-bold px-2.5 py-1 rounded-lg border border-army-gold/40 text-[10px]">
                        BLOCK #{block.index}
                      </span>
                      <span className={`font-bold text-xs ${
                        isAttack ? 'text-red-400' :
                        isData ? 'text-army-neonGreen' : 'text-slate-200'
                      }`}>
                        {event}
                      </span>
                    </div>
                    <span className="text-slate-400 text-[10px] font-mono">
                      TIMESTAMP: {new Date(parseFloat(block.timestamp) * 1000).toLocaleString()}
                    </span>
                  </div>

                  {/* Hash block telemetry */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-[10px] mb-3.5 font-mono">
                    <div className="bg-black/60 p-2.5 rounded-xl border border-army-border">
                      <span className="font-bold text-slate-500 block text-[8px] uppercase">PREVIOUS HASH LINK</span>
                      <span className="text-slate-400 truncate block mt-0.5" title={block.previous_hash}>{block.previous_hash}</span>
                    </div>
                    <div className="bg-black/60 p-2.5 rounded-xl border border-army-border">
                      <span className="font-bold text-slate-500 block text-[8px] uppercase">CURRENT BLOCK HASH</span>
                      <span className="text-army-gold font-bold truncate block mt-0.5" title={block.hash}>{block.hash}</span>
                    </div>
                    <div className="bg-black/60 p-2.5 rounded-xl border border-army-border">
                      <span className="font-bold text-slate-500 block text-[8px] uppercase">PROOF-OF-WORK NONCE</span>
                      <span className="text-army-neonGreen font-bold block mt-0.5">{block.nonce}</span>
                    </div>
                  </div>

                  {/* Data contents block */}
                  <div className="bg-black/70 rounded-xl border border-army-border p-3.5 text-[11px] text-slate-300">
                    <div className="text-army-gold mb-2 font-bold text-[10px] flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-army-gold" />
                      BLOCK TRANSACTION AUDIT PAYLOAD:
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {Object.keys(block.data).filter(key => key !== 'event').map((key) => (
                        <div key={key} className="bg-army-card/80 p-2 rounded-lg border border-army-border/60">
                          <span className="text-slate-500 font-bold uppercase block text-[8px]">{key.replace('_', ' ')}:</span>
                          <span className="text-white truncate block font-bold mt-0.5 text-[10px]">{
                            typeof block.data[key] === 'object' ? JSON.stringify(block.data[key]) : String(block.data[key])
                          }</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
