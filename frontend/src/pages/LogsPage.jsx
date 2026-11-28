import React, { useState, useEffect } from 'react'
import { ScrollText, Filter, RefreshCw, Trash2, Download, Terminal, Search } from 'lucide-react'
import axios from 'axios'

export default function LogsPage() {
  const [logs, setLogs] = useState([])
  const [filterType, setFilterType] = useState('ALL')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchLogs()
  }, [])

  const fetchLogs = async () => {
    setLoading(true)
    try {
      const res = await axios.get('/api/admin/system')
      setLogs(res.data.audit_logs || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const filteredLogs = logs.filter(log => {
    const matchesFilter = filterType === 'ALL' || (log.event && log.event.toUpperCase().includes(filterType))
    const matchesSearch = !searchTerm || 
      (log.event && log.event.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (log.details && log.details.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesFilter && matchesSearch
  })

  const exportLogsAsJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(filteredLogs, null, 2))
    const downloadAnchor = document.createElement('a')
    downloadAnchor.setAttribute("href", dataStr)
    downloadAnchor.setAttribute("download", `shield_audit_logs_${new Date().toISOString().substring(0, 10)}.json`)
    document.body.appendChild(downloadAnchor)
    downloadAnchor.click()
    downloadAnchor.remove()
  }

  return (
    <div className="font-mono-military flex flex-col gap-6 text-xs relative z-10">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 hud-card border border-army-borderBright p-5 rounded-2xl shadow-2xl">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-army-card border border-slate-600 flex items-center justify-center text-slate-300 shadow-md">
            <ScrollText className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-white tracking-widest">
                MILITARY GENERAL AUDIT LOGS
              </h2>
              <span className="bg-slate-800 text-slate-300 border border-slate-600 text-[9px] px-2 py-0.5 rounded font-bold">
                APPEND-ONLY
              </span>
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5 font-sans">
              STDOUT CRYPTOGRAPHIC LOG ARCHIVE // SESSION AUDITS, SIGNATURES &amp; PAYLOAD TRACES
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button 
            onClick={exportLogsAsJson}
            className="bg-army-card hover:bg-army-panelLight text-army-gold border border-army-gold/40 px-3.5 py-2.5 rounded-xl font-bold text-[10px] flex items-center gap-1.5 transition-all"
            title="Export filtered logs to JSON"
          >
            <Download className="w-3.5 h-3.5" /> EXPORT JSON
          </button>

          <button 
            onClick={fetchLogs}
            disabled={loading}
            className="bg-army-card hover:bg-army-panelLight text-army-neonGreen border border-army-neonGreen/40 px-3.5 py-2.5 rounded-xl font-bold text-[10px] flex items-center gap-1.5 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" /> REFRESH
          </button>

          <button 
            onClick={async () => {
              if (window.confirm("Are you sure you want to permanently clear all military audit logs?")) {
                setLoading(true)
                try {
                  await axios.delete('/api/admin/audit-logs')
                  setLogs([])
                } catch (err) { console.error(err) }
                finally { setLoading(false) }
              }
            }}
            disabled={loading}
            className="bg-red-950/40 text-red-400 border border-red-800/40 px-3.5 py-2.5 rounded-xl font-bold text-[10px] hover:bg-red-900/40 transition-all flex items-center gap-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" /> CLEAR ALL
          </button>
        </div>
      </div>

      {/* FILTER & SEARCH BAR */}
      <div className="hud-card p-4 rounded-xl border border-army-border flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-2 w-full sm:w-auto flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-500 shrink-0" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search log descriptions or event types..."
            className="bg-black/60 border border-army-border rounded-lg px-3 py-1.5 text-white text-xs w-full focus:outline-none focus:border-army-neonGreen font-sans"
          />
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <Filter className="w-3.5 h-3.5 text-army-gold" />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-black/80 border border-army-border rounded-lg px-3 py-1.5 text-white text-[10px] font-bold focus:outline-none focus:border-army-gold cursor-pointer"
          >
            <option value="ALL">ALL SECURITY EVENTS</option>
            <option value="LOGIN">LOGIN SESSIONS</option>
            <option value="TRANSMISSION">DATA PATHS</option>
            <option value="THREAT">BLOCKED THREATS</option>
            <option value="BLACKLIST">FIREWALL BLACKLISTS</option>
          </select>
        </div>
      </div>

      {/* LOGS TABLE DISPLAY */}
      <div className="hud-card p-5 rounded-2xl border border-army-borderBright flex-1 flex flex-col min-h-[340px] shadow-xl">
        {loading ? (
          <div className="text-center py-28 text-army-neonGreen animate-pulse text-sm font-bold flex flex-col items-center gap-3">
            <div className="w-8 h-8 rounded-full border-2 border-army-neonGreen border-t-transparent animate-spin"></div>
            <span>QUERYING AUDIT TELEMETRY DATABASE LOGS...</span>
          </div>
        ) : filteredLogs.length === 0 ? (
          <div className="text-center py-28 text-slate-500 italic">
            NO LOG RECORDS DETECTED MATCHING SEARCH/FILTER CRITERIA
          </div>
        ) : (
          <div className="flex flex-col gap-2 max-h-[520px] overflow-y-auto pr-1">
            {filteredLogs.map((log, idx) => {
              const typeLower = (log.event || '').toLowerCase()
              const isFail = typeLower.includes('fail') || typeLower.includes('block') || typeLower.includes('compromise')
              const isSuccess = typeLower.includes('success') || typeLower.includes('verify') || typeLower.includes('register')
              const isData = typeLower.includes('transmit') || typeLower.includes('send')

              return (
                <div 
                  key={log.id || idx} 
                  className={`p-3 rounded-xl border flex items-start justify-between gap-4 text-[10px] transition-all bg-black/50 hover:bg-army-panelLight/70 ${
                    isFail ? 'border-red-500/60 bg-red-950/20 shadow-[0_0_10px_rgba(239,68,68,0.1)]' : 
                    isSuccess ? 'border-army-neonGreen/40 bg-army-green/10' : 
                    isData ? 'border-army-gold/40' : 'border-army-border/60'
                  }`}
                >
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <span className="text-army-gold font-bold font-mono shrink-0">
                      [{log.timestamp ? log.timestamp.substring(0, 19).replace('T', ' ') : '00:00:00'}]
                    </span>
                    <div className="flex-1 min-w-0">
                      <span className={`font-bold tracking-wider mr-2 uppercase font-mono ${
                        isFail ? 'text-red-400' : 
                        isSuccess ? 'text-army-neonGreen' : 'text-army-gold'
                      }`}>
                        {(log.event || '').replace('_', ' ')}:
                      </span>
                      <span className="text-slate-300 font-sans">{log.details}</span>
                    </div>
                  </div>
                  <button
                    onClick={async () => {
                      if (log.id) {
                        try {
                          await axios.delete(`/api/admin/audit-logs/${log.id}`)
                          setLogs(prev => prev.filter(l => l.id !== log.id))
                        } catch (err) { console.error(err) }
                      }
                    }}
                    className="text-red-400 hover:text-red-300 font-bold p-1 shrink-0"
                    title="Delete log entry"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>

    </div>
  )
}
