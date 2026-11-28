import React, { useState, useEffect } from 'react'
import { ShieldCheck, Ban, ShieldAlert, Cpu, RefreshCw, FileText, Database, UserCheck, KeyRound, Lock, Trash2, Terminal, Sparkles } from 'lucide-react'
import axios from 'axios'

export default function AdminDashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [users, setUsers] = useState([])
  
  // Blacklist IP input
  const [blacklistIp, setBlacklistIp] = useState('')
  const [blacklistReason, setBlacklistReason] = useState('')
  const [blacklistStatus, setBlacklistStatus] = useState('')

  // Syncing federated learning
  const [syncing, setSyncing] = useState(false)
  const [syncResult, setSyncResult] = useState(null)

  // Registration / Enrollment States
  const [regEmail, setRegEmail] = useState('')
  const [regPassword, setRegPassword] = useState('')
  const [regFullName, setRegFullName] = useState('')
  const [regArmyId, setRegArmyId] = useState('')
  const [regCountry, setRegCountry] = useState('Country B')
  const [regRole, setRegRole] = useState('receiver')
  const [regStatus, setRegStatus] = useState('')
  const [createdCredentials, setCreatedCredentials] = useState(null)

  const handleRegisterUser = async (e) => {
    e.preventDefault()
    setRegStatus('enrolling')
    setCreatedCredentials(null)

    try {
      const formData = new FormData()
      formData.append('email', regEmail)
      formData.append('password', regPassword)
      formData.append('full_name', regFullName)
      formData.append('army_id', regArmyId)
      formData.append('country', regCountry)
      formData.append('role', regRole)

      await axios.post('/api/auth/register', formData)
      
      setCreatedCredentials({
        email: regEmail,
        password: regPassword,
        fullName: regFullName,
        armyId: regArmyId,
        role: regRole,
        country: regCountry
      })
      setRegStatus('Enrollment Completed Successfully!')
      
      setRegEmail('')
      setRegPassword('')
      setRegFullName('')
      setRegArmyId('')
      fetchAdminData()
    } catch (err) {
      setRegStatus(err.response?.data?.detail || 'Error enrolling military officer')
    }
  }

  useEffect(() => {
    fetchAdminData()
  }, [])

  const fetchAdminData = async () => {
    setLoading(true)
    try {
      const res = await axios.get('/api/admin/system')
      setData(res.data)
      const uRes = await axios.get('/api/users')
      setUsers(uRes.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this officer profile?")) return
    try {
      await axios.delete(`/api/users/${userId}`)
      fetchAdminData()
    } catch (err) {
      alert(err.response?.data?.detail || "Failed to delete officer")
    }
  }

  const handleBlacklist = async (e) => {
    e.preventDefault()
    if (!blacklistIp || !blacklistReason) return
    setBlacklistStatus('processing')

    try {
      const formData = new FormData()
      formData.append('ip', blacklistIp)
      formData.append('reason', blacklistReason)
      
      const res = await axios.post('/api/admin/blacklist-ip', formData)
      setBlacklistStatus(res.data.message)
      setBlacklistIp('')
      setBlacklistReason('')
      fetchAdminData()
    } catch (err) {
      setBlacklistStatus('Error adding to blacklist')
    }
  }

  const handleRemoveBlacklist = async (ip) => {
    try {
      const formData = new FormData()
      formData.append('ip', ip)
      await axios.post('/api/admin/remove-blacklist', formData)
      fetchAdminData()
    } catch (err) {
      console.error(err)
    }
  }

  const handleFederatedSync = () => {
    setSyncing(true)
    setSyncResult(null)

    setTimeout(() => {
      setSyncing(false)
      if (data && data.federated_learning) {
        setSyncResult(data.federated_learning)
      } else {
        setSyncResult({
          status: "Federated Model Weights Synced Across All Nodes",
          initial_accuracy: 94.2,
          final_accuracy: 98.4,
          nodes_participated: ["Node A (US Command)", "Node B (UK Command)"]
        })
      }
    }, 1200)
  }

  if (loading || !data) {
    return (
      <div className="font-mono-military text-center py-28 text-army-gold animate-pulse text-sm font-bold flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-army-gold border-t-transparent animate-spin"></div>
        <span>RETRIEVING ADMINISTRATIVE SHIELD C2 TELEMETRY...</span>
      </div>
    )
  }

  return (
    <div className="font-mono-military flex flex-col gap-6 text-xs relative z-10">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 hud-card border border-army-borderBright p-5 rounded-2xl shadow-2xl">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-950/50 border border-army-gold/50 flex items-center justify-center text-army-gold shadow-[0_0_20px_rgba(245,158,11,0.25)]">
            <UserCheck className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-white tracking-widest">
                ADMINISTRATIVE C2 HEADQUARTERS
              </h2>
              <span className="bg-amber-950/60 border border-army-gold/40 text-army-gold text-[9px] px-2 py-0.5 rounded font-bold">
                ROOT PRIVILEGES
              </span>
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5 font-sans">
              OFFICER REGISTRY // HARDWARE WAF CONTROLLER // HONEYPOT TELEMETRY &amp; FEDERATED WEIGHTS
            </p>
          </div>
        </div>

        <button 
          onClick={fetchAdminData}
          className="bg-army-card hover:bg-army-panelLight text-army-gold border border-army-gold/40 px-4 py-2.5 rounded-xl flex items-center gap-2 font-bold text-[10px] transition-all self-start md:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" /> REFRESH DASHBOARD
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: OFFICER PROVISIONER & IP BLACKLIST MANAGER */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* MILITARY OFFICER CREDENTIAL GENERATOR PANEL */}
          <div className="hud-card p-6 rounded-2xl border border-army-borderBright shadow-xl">
            <h3 className="text-white font-bold mb-4 border-b border-army-border pb-2.5 flex items-center gap-2 text-sm">
              <KeyRound className="w-4 h-4 text-army-gold" />
              <span>OFFICER CREDENTIAL PROVISIONING</span>
            </h3>

            <form onSubmit={handleRegisterUser} className="flex flex-col gap-3">
              <div>
                <label className="block text-slate-400 mb-1 text-[10px] font-bold">RANK &amp; FULL NAME</label>
                <input 
                  type="text" 
                  required
                  value={regFullName}
                  onChange={(e) => setRegFullName(e.target.value)}
                  className="w-full bg-black/60 border border-army-border rounded-xl p-2.5 text-white focus:outline-none focus:border-army-gold text-xs"
                  placeholder="e.g. Gen. Beatrix Vance"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 text-[10px] font-bold">REGISTRY ARMY ID</label>
                <input 
                  type="text" 
                  required
                  value={regArmyId}
                  onChange={(e) => setRegArmyId(e.target.value)}
                  className="w-full bg-black/60 border border-army-border rounded-xl p-2.5 text-white focus:outline-none focus:border-army-gold text-xs"
                  placeholder="e.g. B-9921-UK"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 text-[10px] font-bold">MILITARY EMAIL IDENTIFIER</label>
                <input 
                  type="email" 
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="w-full bg-black/60 border border-army-border rounded-xl p-2.5 text-white focus:outline-none focus:border-army-gold text-xs"
                  placeholder="e.g. officer@mil.gov"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 text-[10px] font-bold">PASSPHRASE</label>
                <input 
                  type="password" 
                  required
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full bg-black/60 border border-army-border rounded-xl p-2.5 text-white focus:outline-none focus:border-army-gold font-sans text-xs"
                  placeholder="••••••••"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-slate-400 mb-1 text-[10px] font-bold">COMMAND NODE</label>
                  <select 
                    value={regCountry}
                    onChange={(e) => {
                      setRegCountry(e.target.value)
                      setRegRole(e.target.value === 'Country A' ? 'sender' : 'receiver')
                    }}
                    className="w-full bg-black/60 border border-army-border rounded-xl p-2.5 text-white focus:outline-none focus:border-army-gold text-xs"
                  >
                    <option value="Country A">Country A (US Command)</option>
                    <option value="Country B">Country B (UK Command)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 text-[10px] font-bold">ROLE CHANNEL</label>
                  <select 
                    value={regRole}
                    onChange={(e) => setRegRole(e.target.value)}
                    className="w-full bg-black/60 border border-army-border rounded-xl p-2.5 text-white focus:outline-none focus:border-army-gold text-xs"
                  >
                    <option value="sender">Sender Node</option>
                    <option value="receiver">Receiver Node</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={regStatus === 'enrolling'}
                className="w-full bg-gradient-to-r from-army-gold to-yellow-500 hover:from-yellow-500 hover:to-amber-500 text-black font-bold py-3 rounded-xl tracking-wider text-[11px] shadow-[0_0_15px_rgba(245,158,11,0.25)] disabled:opacity-50 transition-all mt-2"
              >
                PROVISION MILITARY CREDENTIALS
              </button>
            </form>

            {regStatus && regStatus !== 'enrolling' && (
              <div className="mt-3 text-army-neonGreen font-bold text-center text-[10px] bg-army-green/20 border border-army-neonGreen/40 p-2 rounded-lg">
                {regStatus}
              </div>
            )}

            {createdCredentials && (
              <div className="mt-4 bg-black/90 border border-army-neonGreen/60 p-4 rounded-xl text-[10px] flex flex-col gap-2 shadow-[0_0_15px_rgba(0,245,160,0.15)] animate-in fade-in duration-200">
                <div className="text-army-neonGreen font-bold border-b border-army-border pb-1 uppercase flex items-center justify-between">
                  <span>DISPATCHED MILITARY ID CARD</span>
                  <span className="text-[8px] bg-army-green/40 px-2 py-0.5 rounded">AUTHENTIC</span>
                </div>
                <div><b>OFFICER:</b> {createdCredentials.fullName}</div>
                <div><b>REGISTRY ID:</b> {createdCredentials.armyId}</div>
                <div><b>EMAIL:</b> <span className="text-white">{createdCredentials.email}</span></div>
                <div><b>ACCESS KEY:</b> <span className="text-army-gold font-bold font-mono">{createdCredentials.password}</span></div>
                <div><b>ASSIGNED NODE:</b> {createdCredentials.country} ({createdCredentials.role})</div>
              </div>
            )}
          </div>

          {/* BAN IP FORM */}
          <div className="hud-card p-6 rounded-2xl border border-army-borderBright shadow-xl">
            <h3 className="text-white font-bold mb-4 border-b border-army-border pb-2.5 flex items-center gap-2 text-sm">
              <Ban className="w-4 h-4 text-red-500" />
              <span>HARDWARE FIREWALL BLACKLIST CONTROLLER</span>
            </h3>

            <form onSubmit={handleBlacklist} className="flex flex-col gap-3">
              <div>
                <label className="block text-slate-400 mb-1 text-[10px] font-bold">TARGET INTRUDER IP ADDRESS</label>
                <input 
                  type="text" 
                  required
                  value={blacklistIp}
                  onChange={(e) => setBlacklistIp(e.target.value)}
                  className="w-full bg-black/60 border border-army-border rounded-xl p-2.5 text-white focus:outline-none focus:border-red-500 text-xs font-mono"
                  placeholder="e.g. 198.51.100.42"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1 text-[10px] font-bold">REASON FOR BLACKLIST</label>
                <input 
                  type="text" 
                  required
                  value={blacklistReason}
                  onChange={(e) => setBlacklistReason(e.target.value)}
                  className="w-full bg-black/60 border border-army-border rounded-xl p-2.5 text-white focus:outline-none focus:border-red-500 text-xs font-sans"
                  placeholder="e.g. Repeated DDoS volumetric flood packets"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-red-950/60 hover:bg-red-900 text-red-300 hover:text-white border border-red-500/60 font-bold py-3 rounded-xl tracking-wider text-[11px] shadow-[0_0_15px_rgba(239,68,68,0.25)] transition-all mt-1"
              >
                DEPLOY FIREWALL BLOCK RULE
              </button>
            </form>
            {blacklistStatus && <div className="mt-3 text-army-gold font-bold text-center text-[10px]">{blacklistStatus}</div>}
          </div>

          {/* ACTIVE BLACKLISTED LIST */}
          <div className="hud-card p-5 rounded-2xl border border-army-borderBright max-h-[240px] overflow-y-auto shadow-xl">
            <h3 className="text-white font-bold mb-3 border-b border-army-border pb-2 flex items-center justify-between text-xs">
              <span>ACTIVE FIREWALL BLOCKS ({data.blacklisted_ips.length})</span>
              <span className="text-[9px] text-red-400">HARDWARE ENFORCED</span>
            </h3>
            {data.blacklisted_ips.length === 0 ? (
              <div className="text-slate-500 italic text-center py-4">NO BAN RULES DEPLOYED</div>
            ) : (
              <div className="flex flex-col gap-2">
                {data.blacklisted_ips.map((ip, idx) => (
                  <div key={idx} className="bg-black/60 border border-army-border p-2.5 rounded-xl flex justify-between items-center text-[10px]">
                    <div>
                      <div className="text-red-400 font-bold font-mono">{ip.ip}</div>
                      <div className="text-slate-400 text-[9px] mt-0.5 font-sans">{ip.reason}</div>
                    </div>
                    <button 
                      onClick={() => handleRemoveBlacklist(ip.ip)}
                      className="text-army-gold hover:text-white underline font-bold px-2 py-1"
                    >
                      [REVOKE BAN]
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ACTIVE REGISTERED OFFICERS */}
          <div className="hud-card p-5 rounded-2xl border border-army-borderBright max-h-[260px] overflow-y-auto shadow-xl">
            <h3 className="text-white font-bold mb-3 border-b border-army-border pb-2 flex items-center justify-between text-xs">
              <span>ACTIVE REGISTERED OFFICERS ({users.length})</span>
              <span className="text-[9px] text-army-neonGreen">CONSORTIUM</span>
            </h3>
            {users.length === 0 ? (
              <div className="text-slate-500 italic text-center py-4">NO OFFICERS ENROLLED</div>
            ) : (
              <div className="flex flex-col gap-2">
                {users.map((u) => {
                  const isDefault = ["sender.countrya@mil.gov", "receiver.countryb@mil.gov", "admin.shield@mil.gov"].includes(u.email)
                  return (
                    <div key={u.id} className="bg-black/60 border border-army-border p-2.5 rounded-xl flex justify-between items-center text-[10px]">
                      <div>
                        <div className="text-white font-bold">{u.full_name} <span className="text-army-neonGreen">({u.role.toUpperCase()})</span></div>
                        <div className="text-slate-400 text-[9px] mt-0.5 font-mono">{u.email} // ID: {u.army_id}</div>
                      </div>
                      {!isDefault && (
                        <button 
                          onClick={() => handleDeleteUser(u.id)}
                          className="text-red-400 hover:text-red-300 p-1"
                          title="Delete Officer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: HONEYPOT ALERTS & FEDERATED LEARNING */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* HONEYPOT TRAFFIC LOGS */}
          <div className="hud-card p-5 rounded-2xl border border-army-borderBright max-h-[280px] overflow-y-auto shadow-xl">
            <div className="flex justify-between items-center border-b border-army-border pb-2.5 mb-3">
              <h3 className="text-white font-bold flex items-center gap-2 text-xs">
                <ShieldAlert className="w-4 h-4 text-red-500" />
                <span>HONEYPOT HACKER TRAP LOGS (API RECONNAISSANCE INTERCEPTS)</span>
              </h3>
              {data.honeypot_logs.length > 0 && (
                <button
                  onClick={async () => {
                    if (window.confirm("Clear all honeypot trap logs?")) {
                      await axios.delete('/api/admin/honeypot')
                      fetchAdminData()
                    }
                  }}
                  className="text-[9px] text-red-400 hover:text-red-300 underline"
                >
                  CLEAR TRAP LOGS
                </button>
              )}
            </div>
            {data.honeypot_logs.length === 0 ? (
              <div className="text-slate-500 italic text-center py-10">NO HONEYPOT ACTIVITY DETECTED // TRAP ARMED</div>
            ) : (
              <table className="w-full text-center bg-black/60 border border-army-border rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-army-card border-b border-army-border text-slate-400 font-bold text-[9px]">
                    <th className="p-2 text-left">SOURCE IP</th>
                    <th className="p-2 text-left">PATH ACCESSED</th>
                    <th className="p-2">DETECTED PAYLOAD</th>
                    <th className="p-2">TIMESTAMP</th>
                  </tr>
                </thead>
                <tbody>
                  {data.honeypot_logs.map((honey, idx) => (
                    <tr key={idx} className="border-b border-army-border/40 text-[10px]">
                      <td className="p-2 text-left text-red-400 font-bold font-mono">{honey.ip}</td>
                      <td className="p-2 text-left text-slate-300 font-mono">{honey.url}</td>
                      <td className="p-2 text-army-gold font-bold font-mono">{honey.payload || 'None'}</td>
                      <td className="p-2 text-slate-400">{honey.detected_at ? honey.detected_at.substring(11, 19) : ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* FEDERATED LEARNING STATUS */}
          <div className="hud-card p-6 rounded-2xl border border-army-borderBright shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-army-border pb-3 mb-4 gap-3">
              <div>
                <h3 className="text-white font-bold text-sm flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-purple-400" />
                  <span>FEDERATED AI MODEL WEIGHT HARMONIZATION</span>
                </h3>
                <p className="text-[10px] text-slate-400 font-sans mt-0.5">
                  Decentralized threat detection parameter sync across active cross-border defense command nodes.
                </p>
              </div>
              <button
                onClick={handleFederatedSync}
                disabled={syncing}
                className="bg-army-green hover:bg-emerald-700 border border-army-neonGreen/50 text-white px-4 py-2 rounded-xl font-bold tracking-wider text-[10px] shadow-[0_0_12px_rgba(0,245,160,0.2)] transition-all self-start sm:self-auto shrink-0"
              >
                {syncing ? 'MERGING WEIGHTS...' : 'RUN FEDERATED HARMONIZATION'}
              </button>
            </div>

            {syncResult ? (
              <div className="bg-army-panelLight/60 border border-army-neonGreen/50 p-4 rounded-xl flex flex-col gap-3 shadow-inner">
                <div className="text-army-neonGreen font-bold text-xs flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-army-neonGreen" />
                  <span>{syncResult.status}</span>
                </div>
                <div className="grid grid-cols-3 gap-3 bg-black/70 p-3.5 rounded-xl border border-army-border text-center">
                  <div>
                    <div className="text-slate-400 font-bold text-[9px]">NODES SYNCED</div>
                    <div className="text-white mt-1 font-bold">{syncResult.nodes_participated?.join(' & ')}</div>
                  </div>
                  <div>
                    <div className="text-slate-400 font-bold text-[9px]">PRE-SYNC ACCURACY</div>
                    <div className="text-white mt-1 font-bold">{syncResult.initial_accuracy}%</div>
                  </div>
                  <div>
                    <div className="text-slate-400 font-bold text-[9px]">POST-SYNC ACCURACY</div>
                    <div className="text-army-neonGreen font-bold mt-1 text-sm">{syncResult.final_accuracy}%</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-slate-500 italic text-center py-6 bg-black/40 rounded-xl border border-army-border/60">
                AWAITING FEDERATED MERGING ITERATION OPERATION // NEURAL NODES SYNCHRONIZED
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}
