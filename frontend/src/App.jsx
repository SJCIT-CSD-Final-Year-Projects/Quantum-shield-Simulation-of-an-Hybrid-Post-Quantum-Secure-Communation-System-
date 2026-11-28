import React, { createContext, useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useNavigate, useLocation } from 'react-router-dom'
import { 
  Shield, Radio, ShieldAlert, Cpu, Activity, Database, 
  KeyRound, ScrollText, Settings, LogOut, Terminal, 
  ChevronRight, Menu, X, Wifi, Lock, Zap
} from 'lucide-react'

// Import Pages
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import CommsDashboard from './pages/CommsDashboard'
import QuantumVisuals from './pages/QuantumVisuals'
import AttackSimulator from './pages/AttackSimulator'
import ThreatReport from './pages/ThreatReport'
import BlockchainTrail from './pages/BlockchainTrail'
import SecurityMetrics from './pages/SecurityMetrics'
import AdminDashboard from './pages/AdminDashboard'
import LogsPage from './pages/LogsPage'
import Footer from './components/Footer'

// Create Security Context
export const SecurityContext = createContext(null)

function Navigation() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, setUser } = React.useContext(SecurityContext)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [zuluTime, setZuluTime] = React.useState('')

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const hours = String(now.getUTCHours()).padStart(2, '0')
      const minutes = String(now.getUTCMinutes()).padStart(2, '0')
      const seconds = String(now.getUTCSeconds()).padStart(2, '0')
      setZuluTime(`${hours}:${minutes}:${seconds} ZULU`)
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('user')
    navigate('/')
  }

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true
    if (path !== '/' && location.pathname.startsWith(path)) return true
    return false
  }

  const navLinks = [
    { 
      name: 'OVERVIEW', 
      path: '/', 
      icon: Shield, 
      activeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50 shadow-[0_0_16px_rgba(16,185,129,0.25)]', 
      idleClass: 'text-slate-300 hover:text-emerald-300 hover:bg-emerald-500/10',
      iconColor: 'text-emerald-400' 
    },
    { 
      name: 'COMMS C2', 
      path: '/sender', 
      icon: Radio, 
      activeClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/50 shadow-[0_0_16px_rgba(6,182,212,0.25)]', 
      idleClass: 'text-slate-300 hover:text-cyan-300 hover:bg-cyan-500/10',
      iconColor: 'text-cyan-400' 
    },
    { 
      name: 'QUANTUM LAB', 
      path: '/quantum', 
      icon: Cpu, 
      activeClass: 'bg-purple-500/20 text-purple-300 border-purple-400/50 shadow-[0_0_16px_rgba(168,85,247,0.25)]', 
      idleClass: 'text-slate-300 hover:text-purple-300 hover:bg-purple-500/10',
      iconColor: 'text-purple-400' 
    },
    { 
      name: 'ATTACK ARENA', 
      path: '/attacks', 
      icon: ShieldAlert, 
      activeClass: 'bg-rose-500/20 text-rose-300 border-rose-400/50 shadow-[0_0_16px_rgba(244,63,94,0.25)]', 
      idleClass: 'text-slate-300 hover:text-rose-300 hover:bg-rose-500/10',
      iconColor: 'text-rose-400' 
    },
    { 
      name: 'LEDGER', 
      path: '/blockchain', 
      icon: Database, 
      activeClass: 'bg-sky-500/20 text-sky-300 border-sky-400/50 shadow-[0_0_16px_rgba(14,165,233,0.25)]', 
      idleClass: 'text-slate-300 hover:text-sky-300 hover:bg-sky-500/10',
      iconColor: 'text-sky-400' 
    },
    { 
      name: 'METRICS', 
      path: '/metrics', 
      icon: Activity, 
      activeClass: 'bg-amber-500/20 text-amber-300 border-amber-400/50 shadow-[0_0_16px_rgba(245,158,11,0.25)]', 
      idleClass: 'text-slate-300 hover:text-amber-300 hover:bg-amber-500/10',
      iconColor: 'text-amber-400' 
    },
  ]

  return (
    <header className="bg-army-darker/95 backdrop-blur-xl border-b border-army-border text-xs text-slate-300 font-mono-military sticky top-0 z-50 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-lg bg-gradient-to-br from-army-panelLight to-army-dark border border-army-neonGreen/40 flex items-center justify-center text-army-neonGreen shadow-[0_0_20px_rgba(0,245,160,0.25)] group-hover:border-army-neonGreen transition-all">
            <Shield className="w-5 h-5 text-army-neonGreen group-hover:scale-110 transition-transform duration-300" />
            <div className="absolute -inset-0.5 rounded-lg border border-army-neonGreen/20 animate-pulse pointer-events-none"></div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="tracking-widest font-black text-white text-sm">SHIELD</span>
              <span className="text-[10px] bg-army-neonGreen/10 border border-army-neonGreen/30 text-army-neonGreen px-1.5 py-0.2 rounded font-mono">
                PQC v2.5
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-army-neonGreen animate-ping"></span>
              QUANTUM DEFENSE GRID
            </span>
          </div>
        </Link>

        {/* DESKTOP LINKS */}
        <nav className="hidden lg:flex items-center gap-1.5 bg-slate-900/90 p-1.5 rounded-xl border border-slate-700/60 shadow-inner">
          {navLinks.map((link) => {
            const Icon = link.icon
            const active = isActive(link.path)
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-1.5 rounded-lg font-bold tracking-wider transition-all flex items-center gap-1.5 text-[11px] border ${
                  active 
                    ? link.activeClass 
                    : `border-transparent ${link.idleClass}`
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${link.iconColor}`} />
                <span>{link.name}</span>
              </Link>
            )
          })}

          {user && (
            <Link
              to="/logs"
              className={`px-3 py-1.5 rounded-lg font-bold tracking-wider transition-all flex items-center gap-1.5 text-[11px] border ${
                isActive('/logs')
                  ? 'bg-indigo-500/20 text-indigo-300 border-indigo-400/50 shadow-[0_0_12px_rgba(99,102,241,0.25)]'
                  : 'border-transparent text-slate-300 hover:text-indigo-300 hover:bg-indigo-500/10'
              }`}
            >
              <ScrollText className="w-3.5 h-3.5 text-indigo-400" />
              <span>AUDIT LOGS</span>
            </Link>
          )}

          {user && user.role === 'admin' && (
            <Link
              to="/admin"
              className={`px-3 py-1.5 rounded-lg font-bold tracking-wider transition-all flex items-center gap-1.5 text-[11px] border ${
                isActive('/admin')
                  ? 'bg-amber-500/20 text-amber-300 border-amber-400/60 shadow-[0_0_16px_rgba(245,158,11,0.25)]'
                  : 'border-transparent text-amber-300 hover:bg-amber-500/15'
              }`}
            >
              <Settings className="w-3.5 h-3.5 text-amber-400" />
              <span>ADMIN C2</span>
            </Link>
          )}
        </nav>

        {/* AUTH ACTION / USER PROFILE & ZULU CLOCK */}
        <div className="flex items-center gap-3">
          {/* Zulu Clock */}
          <div className="hidden xl:flex flex-col text-right pr-2 border-r border-army-border">
            <span className="text-[10px] text-army-neonCyan font-bold tracking-widest">{zuluTime}</span>
            <span className="text-[9px] text-slate-400">MILITARY SATELLITE</span>
          </div>

          {user ? (
            <div className="flex items-center gap-2.5">
              <div className="bg-army-panel border border-army-borderBright px-3 py-1.5 rounded-lg text-right shadow-sm flex items-center gap-2.5">
                <div className="w-2 h-2 rounded-full bg-army-neonGreen shadow-[0_0_8px_#00F5A0] animate-pulse"></div>
                <div>
                  <div className="text-white font-bold text-[11px] leading-tight">
                    {user.full_name}
                  </div>
                  <div className="text-[9px] text-army-neonGreen tracking-wider uppercase flex items-center gap-1">
                    <span>{user.country === 'Country A' ? '🇺🇸 NODE A' : user.country === 'Country B' ? '🇬🇧 NODE B' : '🛡️ HQ'}</span>
                    <span className="text-slate-500">•</span>
                    <span className="text-army-gold">{user.role}</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={handleLogout} 
                className="hover:bg-red-500/20 hover:text-red-400 p-2 text-slate-400 border border-army-border hover:border-red-500/50 rounded-lg transition-all"
                title="Log Out Security Session"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link 
              to="/login"
              className="relative group bg-gradient-to-r from-army-green to-emerald-600 hover:from-emerald-600 hover:to-teal-600 text-white border border-army-neonGreen/50 px-4 py-2 rounded-lg text-xs font-bold tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(0,245,160,0.25)] hover:shadow-[0_0_25px_rgba(0,245,160,0.45)] transition-all"
              id="header-login-btn"
            >
              <KeyRound className="w-3.5 h-3.5 text-army-gold group-hover:rotate-45 transition-transform" />
              <span>OFFICER ACCESS</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          )}

          {/* MOBILE MENU TOGGLE BUTTON */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="lg:hidden p-2 text-army-neonGreen border border-army-border rounded-lg bg-army-panel"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE EXPANDED MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-army-darker border-t border-army-border p-4 flex flex-col gap-2 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <div className="text-[10px] text-army-neonCyan font-bold py-1 border-b border-army-border">
            ZULU: {zuluTime} // SYSTEM ACTIVE
          </div>
          {navLinks.map((link) => {
            const Icon = link.icon
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 px-3 rounded-lg flex items-center gap-2 font-bold ${
                  isActive(link.path) ? 'bg-army-neonGreen/20 text-army-neonGreen border border-army-neonGreen/40' : 'hover:bg-army-panel text-slate-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.name}</span>
              </Link>
            )
          })}
          {user && (
            <Link 
              to="/logs" 
              onClick={() => setMobileMenuOpen(false)} 
              className="py-2 px-3 rounded-lg hover:bg-army-panel text-slate-300 flex items-center gap-2 font-bold"
            >
              <ScrollText className="w-4 h-4 text-slate-400" />
              <span>AUDIT LOGS</span>
            </Link>
          )}
          {user && user.role === 'admin' && (
            <Link 
              to="/admin" 
              onClick={() => setMobileMenuOpen(false)} 
              className="py-2 px-3 rounded-lg bg-army-gold/15 text-army-gold border border-army-gold/30 flex items-center gap-2 font-bold"
            >
              <Settings className="w-4 h-4" />
              <span>ADMIN DASHBOARD</span>
            </Link>
          )}
        </div>
      )}
    </header>
  )
}

function MainLayout({ children }) {
  const { user } = React.useContext(SecurityContext)
  return (
    <div className="flex-1 flex flex-col min-h-0 relative bg-army-dark text-slate-200">
      {/* Dynamic Military Grid Texture */}
      <div className="fixed inset-0 military-grid pointer-events-none opacity-40 z-0"></div>
      <div className="fixed inset-0 radial-ambient-glow pointer-events-none z-0"></div>

      {/* TELEMETRY TICKER SUB-BAR */}
      <div className="bg-slate-950/95 text-[10px] border-b border-cyan-500/20 py-2 px-4 flex flex-wrap justify-between items-center font-mono-military z-40 gap-2 backdrop-blur-md shadow-md">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_#10B981]"></span>
            <span className="text-slate-300 font-bold">CRYPTO ENGINE:</span>
            <span className="text-cyan-300 font-semibold bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30">
              CRYSTALS-KYBER-768 + DILITHIUM-IV + AES-256-GCM READY
            </span>
          </div>
          <span className="hidden md:inline text-slate-700">|</span>
          <div className="hidden md:flex items-center gap-1 text-purple-300 bg-purple-950/40 px-2 py-0.5 rounded border border-purple-500/30">
            <Lock className="w-3 h-3 text-purple-400 inline" />
            <span>NIST FIPS 203 / 204 COMPLIANT</span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-slate-300">
          <span className="bg-amber-950/40 border border-amber-500/30 px-2 py-0.5 rounded text-amber-300">
            QKD BB84: <strong className="font-bold text-amber-200">QBER &lt; 11% (SAFE)</strong>
          </span>
          <span className="bg-emerald-950/40 border border-emerald-500/30 px-2 py-0.5 rounded text-emerald-300 flex items-center gap-1">
            <Wifi className="w-3 h-3 text-emerald-400" />
            <span>NODE LINK: <strong className="font-bold text-emerald-200">SYNCHRONIZED</strong></span>
          </span>
        </div>
      </div>

      <main className="flex-1 overflow-y-auto flex flex-col z-10 relative">
        <div className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          {children}
        </div>
        <Footer />
      </main>
    </div>
  )
}

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  })
  const [socket, setSocket] = useState(null)
  const [activeTransmissionLogs, setActiveTransmissionLogs] = useState([])
  const [pipelineStatus, setPipelineStatus] = useState('idle')
  const [blockedReport, setBlockedReport] = useState(null)

  // Establish real-time WebSocket connection to backend
  useEffect(() => {
    if (!user) return
    
    const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
    const wsHost = window.location.port === '3000' ? 'localhost:8000' : window.location.host
    const wsUrl = `${wsProtocol}//${wsHost}/ws/transmission`
    let ws
    try {
      ws = new WebSocket(wsUrl)
      
      ws.onopen = () => {
        console.log("WebSocket connected to military pipeline.")
        setSocket(ws)
      }

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data)
          if (data.type === 'pipeline_update') {
            setActiveTransmissionLogs(data.logs)
            setPipelineStatus('running')
          } else if (data.type === 'transmission_complete') {
            if (data.status === 'DELIVERED') {
              setPipelineStatus('DELIVERED')
            } else if (data.status === 'BLOCKED') {
              setPipelineStatus('BLOCKED')
              setBlockedReport(data.threat_report)
            }
          }
        } catch (err) {
          console.error("WS parsing error:", err)
        }
      }

      ws.onclose = () => {
        console.log("WebSocket connection closed.")
        setSocket(null)
      }
    } catch (err) {
      console.warn("WebSocket init error:", err)
    }

    return () => {
      if (ws) ws.close()
    }
  }, [user])

  const triggerMockPipelineReset = () => {
    setActiveTransmissionLogs([])
    setPipelineStatus('idle')
    setBlockedReport(null)
  }

  return (
    <SecurityContext.Provider value={{ 
      user, 
      setUser, 
      activeTransmissionLogs, 
      setActiveTransmissionLogs,
      pipelineStatus, 
      setPipelineStatus,
      blockedReport,
      setBlockedReport,
      triggerMockPipelineReset
    }}>
      <Router>
        <Navigation />
        <MainLayout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route 
              path="/sender" 
              element={user ? <CommsDashboard /> : <Navigate to="/login?redirect=sender" />} 
            />
            <Route 
              path="/receiver" 
              element={user ? <CommsDashboard /> : <Navigate to="/login?redirect=receiver" />} 
            />
            <Route path="/quantum" element={<QuantumVisuals />} />
            <Route path="/attacks" element={<AttackSimulator />} />
            <Route path="/threat-report" element={<ThreatReport />} />
            <Route path="/blockchain" element={<BlockchainTrail />} />
            <Route path="/metrics" element={<SecurityMetrics />} />
            <Route path="/logs" element={user ? <LogsPage /> : <Navigate to="/login?redirect=logs" />} />
            <Route 
              path="/admin" 
              element={user && user.role === 'admin' ? <AdminDashboard /> : <Navigate to="/login?redirect=admin" />} 
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </MainLayout>
      </Router>
    </SecurityContext.Provider>
  )
}
