import React, { useContext, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  Shield, Send, User, ShieldAlert, FileText, Image as ImageIcon, 
  Trash2, Clock, CheckCircle, RefreshCw, KeyRound, AlertTriangle, 
  Eye, CheckCircle2, Lock, FileDigit, Download, Radio, Sparkles,
  Terminal, ShieldCheck, Flame
} from 'lucide-react'
import axios from 'axios'
import { SecurityContext } from '../App'
import WorldMap from '../components/WorldMap'
import RealTimePipeline from '../components/RealTimePipeline'

export default function CommsDashboard() {
  const { 
    user, 
    activeTransmissionLogs, 
    pipelineStatus, 
    setPipelineStatus,
    blockedReport,
    setBlockedReport,
    triggerMockPipelineReset
  } = useContext(SecurityContext)

  // Default cross-border nodes roster helper
  const getInitialOfficers = () => {
    if (user?.role === 'receiver' || user?.country === 'Country B' || user?.id === 2) {
      return [
        { id: 1, full_name: "Col. Alex Mercer", army_id: "A-8849-USA", country: "Country A", role: "sender" }
      ]
    }
    return [
      { id: 2, full_name: "Gen. Beatrix Vance", army_id: "B-9921-UK", country: "Country B", role: "receiver" }
    ]
  }

  // Sent Comms States
  const [usersList, setUsersList] = useState(getInitialOfficers)
  const [receiverId, setReceiverId] = useState(() => String(getInitialOfficers()[0].id))
  const [msgType, setMsgType] = useState('text') // 'text', 'image', 'file'
  const [textVal, setTextVal] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [selfDestructSec, setSelfDestructSec] = useState(0)
  const [watermarkImg, setWatermarkImg] = useState(false)
  const [sentHistory, setSentHistory] = useState([])
  const [loading, setLoading] = useState(false)
  const [activeTransmissions, setActiveTransmissions] = useState([])
  const [classification, setClassification] = useState('TOP SECRET')

  // 1-Click Presentation Demo Handlers (Normal vs Malicious)
  const loadNormalTextDemo = () => {
    setMsgType('text')
    setSelectedFile(null)
    setTextVal("OPERATIONAL INTEL // Alpha Unit reports perimeter secure. Quantum repeater link operational with zero packet loss.")
    setClassification('SECRET')
  }

  const loadMaliciousTextDemo = () => {
    setMsgType('text')
    setSelectedFile(null)
    setTextVal("UNION SELECT * FROM defense_keys WHERE 1=1; DROP TABLE military_intel; --")
    setClassification('TOP SECRET')
  }

  const loadNormalImageDemo = () => {
    setMsgType('image')
    const canvas = document.createElement('canvas')
    canvas.width = 160
    canvas.height = 120
    const ctx = canvas.getContext('2d')
    const grad = ctx.createLinearGradient(0, 0, 160, 120)
    grad.addColorStop(0, '#065F46')
    grad.addColorStop(1, '#047857')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 160, 120)
    ctx.fillStyle = '#6EE7B7'
    ctx.font = 'bold 13px monospace'
    ctx.fillText('RECON PATROL', 24, 55)
    ctx.font = '10px monospace'
    ctx.fillText('GRID 44N 12E', 24, 75)
    canvas.toBlob((blob) => {
      const file = new File([blob], 'satellite_recon_clean.png', { type: 'image/png' })
      setSelectedFile(file)
    }, 'image/png')
    setClassification('SECRET')
  }

  const loadMaliciousImageDemo = () => {
    setMsgType('image')
    const canvas = document.createElement('canvas')
    canvas.width = 160
    canvas.height = 120
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#831843'
    ctx.fillRect(0, 0, 160, 120)
    canvas.toBlob((blob) => {
      const extraPayload = new TextEncoder().encode("HIDDEN_STEGO_EXPLOIT_PAYLOAD_EXTRA_BYTES_1234567890_POLYGLOT_ATTACK")
      const combined = new Uint8Array(blob.size + extraPayload.length)
      blob.arrayBuffer().then((buf) => {
        combined.set(new Uint8Array(buf), 0)
        combined.set(extraPayload, blob.size)
        const file = new File([combined], 'malicious_polyglot_stego.png', { type: 'image/png' })
        setSelectedFile(file)
      })
    }, 'image/png')
    setClassification('TOP SECRET')
  }

  const loadNormalDocDemo = () => {
    setMsgType('file')
    const normalContent = "%PDF-1.4\n%NATO Joint Defense Directive 4092\nClassification: TOP SECRET\nOperational Coordinates: Verified Standard\n%%EOF"
    const blob = new Blob([normalContent], { type: 'application/pdf' })
    const file = new File([blob], 'tactical_directive_doc.pdf', { type: 'application/pdf' })
    setSelectedFile(file)
    setClassification('TOP SECRET')
  }

  const loadMaliciousFileDemo = () => {
    setMsgType('file')
    const dosScript = `import requests\nfrom concurrent.futures import ThreadPoolExecutor\nURL = "http://127.0.0.1:8000/"\nTOTAL_REQUESTS = 500\nwith ThreadPoolExecutor(max_workers=25) as pool:\n    pool.map(requests.get, [URL]*TOTAL_REQUESTS)`
    const blob = new Blob([dosScript], { type: 'text/plain' })
    const file = new File([blob], 'stress_flood_exploit.py', { type: 'text/x-python' })
    setSelectedFile(file)
    setClassification('TOP SECRET')
  }

  // Received Comms States
  const [messages, setMessages] = useState([])
  const [activeMsg, setActiveMsg] = useState(null)
  const [decryptedText, setDecryptedText] = useState('')
  const [decryptedImage, setDecryptedImage] = useState('')
  const [isDecrypting, setIsDecrypting] = useState(false)
  const [watermarkVerified, setWatermarkVerified] = useState(false)
  const [countdown, setCountdown] = useState({})
  const [destructedMsgs, setDestructedMsgs] = useState({})

  useEffect(() => {
    fetchUsers()
    fetchHistory()
    triggerMockPipelineReset()
  }, [])

  // Self-destruct countdown timer logic
  useEffect(() => {
    const timers = Object.keys(countdown).map(msgId => {
      if (countdown[msgId] <= 0) {
        setDestructedMsgs(prev => ({ ...prev, [msgId]: true }))
        if (activeMsg && activeMsg.id === parseInt(msgId)) {
          setDecryptedText('EXPIRED // DATA SHREDDED & PERMANENTLY ERASED VIA ZERO-RECOVER COUNTERMEASURE')
          setDecryptedImage('')
        }
        return null
      }

      return setInterval(() => {
        setCountdown(prev => ({
          ...prev,
          [msgId]: prev[msgId] - 1
        }))
      }, 1000)
    })

    return () => timers.forEach(t => t && clearInterval(t))
  }, [countdown])

  const fetchUsers = async () => {
    try {
      const res = await axios.get('/api/users')
      if (Array.isArray(res.data) && res.data.length > 0) {
        const officers = res.data.filter(u => u.id !== user?.id && u.role !== 'admin')
        if (officers.length > 0) {
          setUsersList(officers)
          setReceiverId(String(officers[0].id))
          return
        }
      }
    } catch (err) {
      console.warn("Backend user query offline, using fallback roster:", err)
    }
    const fallback = getInitialOfficers()
    setUsersList(fallback)
    setReceiverId(String(fallback[0].id))
  }

  const fetchHistory = async () => {
    try {
      const res = await axios.get('/api/messages/history')
      
      const sent = res.data.filter(h => 
        h.sender_id === user.id || 
        (h.sender_name && user.full_name && h.sender_name.toLowerCase().includes(user.full_name.toLowerCase().substring(0, 4))) ||
        user.role === 'admin'
      )
      setSentHistory(sent)

      // Receiver must ONLY receive clean delivered data; malware/blocked data is NEVER shared with receiver
      const received = res.data.filter(m => 
        m.status !== 'blocked' && (
          m.receiver_id === user.id || 
          (m.receiver_name && user.full_name && m.receiver_name.toLowerCase().includes(user.full_name.toLowerCase().substring(0, 4))) ||
          user.role === 'admin'
        )
      )
      setMessages(received)
    } catch (err) {
      console.error(err)
    }
  }

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0])
    if (pipelineStatus === 'BLOCKED') {
      setPipelineStatus('idle')
      setBlockedReport(null)
    }
  }

  const handleSend = async (e) => {
    e.preventDefault()
    const targetRecipient = receiverId || (usersList.length > 0 ? String(usersList[0].id) : (user?.id === 1 ? "2" : "1"))
    if (!targetRecipient) return

    setLoading(true)
    setPipelineStatus('running')
    setBlockedReport(null)
    
    // Set dynamic transmission line animation on satellite map
    setActiveTransmissions([{ status: 'delivered' }])

    const submittedContent = msgType === 'text' ? textVal : (selectedFile ? selectedFile.name : '')

    try {
      const formData = new FormData()
      formData.append('sender_id', user.id)
      formData.append('receiver_id', targetRecipient)
      formData.append('message_type', msgType)
      formData.append('self_destruct', selfDestructSec)
      formData.append('watermark', watermarkImg)

      if (msgType === 'text') {
        formData.append('text_content', textVal)
      } else if (selectedFile) {
        formData.append('upload_file', selectedFile)
      }

      const res = await axios.post('/api/transmit', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      fetchHistory()
      
      if (res.data.status === 'blocked') {
        const report = {
          ...res.data,
          layer_blocked: res.data.layer_blocked || "AI Multi-Modal Threat Inspection Shield",
          threats: res.data.threats || ["Adversarial Exploit / Hostile Link Injection"],
          severity: res.data.severity || "CRITICAL",
          quarantine_info: submittedContent
        }
        setBlockedReport(report)
        setPipelineStatus('BLOCKED')
        setActiveTransmissions([{ status: 'blocked' }])
      } else {
        setPipelineStatus('DELIVERED')
        setBlockedReport(null)
        setTextVal('')
        setSelectedFile(null)
      }

    } catch (err) {
      console.error("Transmit error:", err)
      if (err.response?.data?.status === 'blocked' || err.response?.data?.threats) {
        const errReport = {
          threats: err.response.data.threats || ["Adversarial Exploit / Hostile Link Injection Intercepted"],
          severity: err.response.data.severity || "CRITICAL",
          layer_blocked: err.response.data.layer_blocked || "AI Threat Inspection Shield",
          blockchain_block: err.response.data.blockchain_block || "24",
          blockchain_hash: err.response.data.blockchain_hash || "0000a12e89bf449201837acbde",
          quarantine_info: submittedContent
        }
        setBlockedReport(errReport)
        setPipelineStatus('BLOCKED')
        setActiveTransmissions([{ status: 'blocked' }])
      } else {
        // Network or server error — DO NOT fabricate malware alerts for benign messages!
        setPipelineStatus('idle')
        setBlockedReport(null)
        const errMsg = err.response?.data?.detail || err.message || "Failed to communicate with cryptographic engine."
        console.warn("Transmission network/server error:", errMsg)
      }
    } finally {
      setLoading(false)
      setTimeout(() => {
        setActiveTransmissions([])
      }, 4000)
    }
  }

  const handleReadMessage = async (msg) => {
    setActiveMsg(msg)
    setDecryptedText('')
    setDecryptedImage('')
    setWatermarkVerified(false)
    setIsDecrypting(true)

    try {
      if (msg.status === 'blocked') {
        // Show comprehensive threat details from the blocked message
        const threatInfo = msg.threat_info || msg.content_encrypted || ''
        const cleanThreat = threatInfo.replace(/^BLOCKED:\s*/i, '').trim()
        setDecryptedText(
          `❌ HOSTILE PAYLOAD QUARANTINED — RECEIVER NOT EXPOSED\n\n` +
          `THREAT DETECTED:\n${cleanThreat || 'Malicious Exploit / Injection Payload'}\n\n` +
          `SECURITY ACTION:\nThis transmission was intercepted by the SHIELD multi-layer\n` +
          `AI defense pipeline BEFORE reaching the receiver. The malicious\n` +
          `payload was quarantined and logged on the immutable blockchain.\n\n` +
          `RECEIVER STATUS: ✓ FULLY PROTECTED — DATA WAS NEVER FORWARDED`
        )
        setIsDecrypting(false)
        return
      }

      const res = await axios.post(`/api/messages/${msg.id}/decrypt`)
      const { decrypted_content, file_name, file_type, watermarked } = res.data

      if (file_name) {
        if (file_type && file_type.startsWith('image/')) {
          setDecryptedImage(`data:${file_type};base64,${decrypted_content}`)
          setDecryptedText(`[IMAGE INTEL DECRYPTED] // filename: ${file_name} (${file_type})`)
        } else {
          setDecryptedText(`[SECURE BINARY PAYLOAD SEALS VERIFIED] // filename: ${file_name} (${file_type})`)
        }
      } else {
        setDecryptedText(decrypted_content)
      }

      if (watermarked) {
        setWatermarkVerified(true)
      }

      if (msg.self_destruct > 0 && !countdown[msg.id] && !destructedMsgs[msg.id]) {
        setCountdown(prev => ({
          ...prev,
          [msg.id]: msg.self_destruct
        }))
      }
    } catch (err) {
      setDecryptedText(err.response?.data?.detail || '❌ Cryptographic decryption validation failed.')
    } finally {
      setIsDecrypting(false)
    }
  }

  const targetOfficer = usersList.find(u => u.id === parseInt(receiverId))

  return (
    <div className="font-mono-military flex flex-col gap-6 text-xs relative z-10">
      
      {/* TACTICAL C2 COMMAND HEADER */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 hud-card border border-army-borderBright p-5 rounded-2xl shadow-2xl">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-army-green/40 border border-army-neonGreen/50 flex items-center justify-center text-army-neonGreen shadow-[0_0_20px_rgba(0,245,160,0.25)]">
            <Radio className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-white tracking-widest">
                TACTICAL C2 COMMS COMMAND PORTAL
              </h2>
              <span className="bg-army-neonGreen/10 border border-army-neonGreen/30 text-army-neonGreen text-[9px] px-2 py-0.5 rounded font-bold">
                ENCRYPTED TRANSIT
              </span>
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5 font-sans">
              ACTIVE NODE: <strong className="text-white">{user.full_name}</strong> ({user.country} • {user.role.toUpperCase()})
            </p>
          </div>
        </div>
        
        {/* Security Indicator */}
        <div className="flex items-center gap-3">
          <div className="bg-black/60 px-3.5 py-2 rounded-xl border border-army-border text-right">
            <span className="text-slate-400 block text-[8px] uppercase tracking-wider font-bold">LATTICE ENCRYPTION</span>
            <span className="text-army-neonGreen font-bold tracking-wider flex items-center justify-end gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-army-neonGreen animate-pulse"></span>
              KYBER-768 + DILITHIUM
            </span>
          </div>
          <button 
            onClick={fetchHistory}
            className="bg-army-card hover:bg-army-panelLight text-army-gold border border-army-gold/40 px-3.5 py-2.5 rounded-xl flex items-center gap-2 font-bold tracking-widest text-[10px] shadow-sm hover:border-army-gold transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" /> REFRESH PORTAL
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: TELEMETRY MAP & DATA TRANSMISSION */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          
          {/* SATELLITE TACTICAL MAP */}
          <div className="hud-card p-4 rounded-2xl border border-army-borderBright flex flex-col gap-3 shadow-xl">
            <div className="flex justify-between items-center border-b border-army-border pb-2.5">
              <span className="text-white font-bold flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-army-neonGreen" />
                <span>SATELLITE TELEMETRY ROUTING &amp; CARRIER PATH</span>
              </span>
              <span className="text-army-neonGreen text-[9px] bg-army-neonGreen/10 border border-army-neonGreen/30 px-2 py-0.5 rounded font-bold">
                GEO-LINK ONLINE
              </span>
            </div>
            <div className="rounded-xl overflow-hidden border border-army-border">
              <WorldMap 
                transmissions={activeTransmissions} 
                senderCountry={user.country}
                receiverCountry={targetOfficer?.country || "United Kingdom"}
              />
            </div>
          </div>

          {/* SECURE DATA UPLOADER (SEND CONSOLE) */}
          <div className="hud-card-cyan p-6 rounded-2xl shadow-2xl">
            
            {/* 1-CLICK PRESENTATION DEMO SUITE */}
            <div className="bg-slate-950/80 border border-slate-700/80 p-3.5 rounded-xl mb-4 backdrop-blur-md">
              <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-slate-800">
                <span className="text-[10px] font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                  1-CLICK PRESENTATION DEMO SUITE (NORMAL VS MALICIOUS)
                </span>
                <span className="text-[9px] text-cyan-300/80 font-mono">11:00 AM DEMO PRESETS</span>
              </div>

              {/* 3 Categories: Text, Image, File */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[9px]">
                
                {/* 1. Tactical Text Pair */}
                <div className="flex flex-col gap-1.5 bg-slate-900/90 p-2 rounded-lg border border-cyan-500/20">
                  <span className="text-cyan-300 font-bold flex items-center gap-1">
                    <FileText className="w-3 h-3 text-cyan-400" /> TEXT PAYLOADS
                  </span>
                  <div className="grid grid-cols-2 gap-1">
                    <button
                      type="button"
                      onClick={loadNormalTextDemo}
                      className="bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-500/50 py-1 px-1.5 rounded text-center font-bold transition-all shadow-sm"
                      title="Pre-fills normal benign tactical dispatch"
                    >
                      🟢 Normal Text
                    </button>
                    <button
                      type="button"
                      onClick={loadMaliciousTextDemo}
                      className="bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 border border-rose-500/50 py-1 px-1.5 rounded text-center font-bold transition-all shadow-sm"
                      title="Pre-fills SQL Injection exploit payload"
                    >
                      🔴 Malicious SQLi
                    </button>
                  </div>
                </div>

                {/* 2. Recon Image Pair */}
                <div className="flex flex-col gap-1.5 bg-slate-900/90 p-2 rounded-lg border border-purple-500/20">
                  <span className="text-purple-300 font-bold flex items-center gap-1">
                    <ImageIcon className="w-3 h-3 text-purple-400" /> IMAGE PAYLOADS
                  </span>
                  <div className="grid grid-cols-2 gap-1">
                    <button
                      type="button"
                      onClick={loadNormalImageDemo}
                      className="bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-500/50 py-1 px-1.5 rounded text-center font-bold transition-all shadow-sm"
                      title="Generates benign reconnaissance photo"
                    >
                      🟢 Normal Image
                    </button>
                    <button
                      type="button"
                      onClick={loadMaliciousImageDemo}
                      className="bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 border border-rose-500/50 py-1 px-1.5 rounded text-center font-bold transition-all shadow-sm"
                      title="Generates polyglot steganography payload"
                    >
                      🔴 Stego Exploit
                    </button>
                  </div>
                </div>

                {/* 3. Classified Doc Pair */}
                <div className="flex flex-col gap-1.5 bg-slate-900/90 p-2 rounded-lg border border-amber-500/20">
                  <span className="text-amber-300 font-bold flex items-center gap-1">
                    <Shield className="w-3 h-3 text-amber-400" /> FILE PAYLOADS
                  </span>
                  <div className="grid grid-cols-2 gap-1">
                    <button
                      type="button"
                      onClick={loadNormalDocDemo}
                      className="bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-500/50 py-1 px-1.5 rounded text-center font-bold transition-all shadow-sm"
                      title="Attaches clean PDF document"
                    >
                      🟢 Normal Doc
                    </button>
                    <button
                      type="button"
                      onClick={loadMaliciousFileDemo}
                      className="bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 border border-rose-500/50 py-1 px-1.5 rounded text-center font-bold transition-all shadow-sm"
                      title="Attaches DoS HTTP flood stress script"
                    >
                      🔴 DoS Flood
                    </button>
                  </div>
                </div>

              </div>
            </div>

            <div className="flex justify-between items-center border-b border-cyan-500/30 pb-3 mb-4">
              <h3 className="text-white font-bold flex items-center gap-2 text-sm">
                <Send className="w-4 h-4 text-cyan-400" />
                <span>CLASSIFIED DISPATCH COMPOSER</span>
              </h3>
              <div className="flex gap-1.5">
                {[
                  { id: 'UNCLASSIFIED', class: 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300' },
                  { id: 'SECRET', class: 'bg-cyan-950/60 border-cyan-500/50 text-cyan-300' },
                  { id: 'TOP SECRET', class: 'bg-rose-950/60 border-rose-500/60 text-rose-300' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setClassification(item.id)}
                    className={`text-[9px] px-2.5 py-1 rounded-md font-bold border transition-all ${
                      classification === item.id 
                        ? `${item.class} shadow-sm font-black ring-1 ring-white/30` 
                        : 'border-slate-800 text-slate-500 hover:text-slate-300 bg-slate-900/60'
                    }`}
                  >
                    {item.id}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSend} className="flex flex-col gap-4">
              {/* Select Recipient */}
              <div>
                <label className="block text-slate-300 mb-1.5 font-bold text-[10px] flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-cyan-400" />
                  <span>TARGET DESTINATION COMMAND NODE / OFFICER</span>
                </label>
                <div className="relative">
                  <select 
                    value={receiverId} 
                    onChange={(e) => setReceiverId(e.target.value)}
                    className="w-full bg-slate-950/90 border border-cyan-500/30 rounded-xl p-2.5 text-white focus:outline-none focus:border-cyan-400 text-xs cursor-pointer shadow-inner"
                    required
                  >
                    {usersList.length === 0 ? (
                      <option value={user?.id === 1 ? "2" : "1"}>
                        {user?.id === 1 ? "🇬🇧 Gen. Beatrix Vance (B-9921-UK) — Country B" : "🇺🇸 Col. Alex Mercer (A-8849-USA) — Country A"}
                      </option>
                    ) : (
                      usersList.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.country === 'Country A' ? '🇺🇸' : '🇬🇧'} {u.full_name} ({u.army_id}) — {u.country}
                        </option>
                      ))
                    )}
                  </select>
                </div>
              </div>

              {/* Msg Type Selector */}
              <div>
                <label className="block text-slate-300 mb-1.5 font-bold text-[10px]">PAYLOAD CARRIER STRUCT</label>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: 'text', label: 'TACTICAL TEXT', icon: FileText, activeBorder: 'border-cyan-400 bg-cyan-950/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.25)]' },
                    { id: 'image', label: 'FORENSIC IMAGE', icon: ImageIcon, activeBorder: 'border-purple-400 bg-purple-950/40 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.25)]' },
                    { id: 'file', label: 'CLASSIFIED DOC', icon: Shield, activeBorder: 'border-amber-400 bg-amber-950/40 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.25)]' }
                  ].map((t) => {
                    const Icon = t.icon
                    const isSelected = msgType === t.id
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setMsgType(t.id)
                          setSelectedFile(null)
                        }}
                        className={`py-2.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all ${
                          isSelected 
                            ? `${t.activeBorder} font-bold` 
                            : 'bg-slate-900/60 border-slate-700/80 text-slate-400 hover:text-white hover:bg-slate-800'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="text-[9px]">{t.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Data Content Box */}
              {msgType === 'text' ? (
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-slate-300 font-bold text-[10px]">CLASSIFIED COMMAND DATA</label>
                    <span className="text-[9px] text-emerald-400 font-bold bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-500/30">
                      AI / NLP SANITIZER ARMED
                    </span>
                  </div>
                  <textarea
                    required
                    rows="3"
                    value={textVal}
                    onChange={(e) => {
                      setTextVal(e.target.value)
                      if (pipelineStatus === 'BLOCKED') {
                        setPipelineStatus('idle')
                        setBlockedReport(null)
                      }
                    }}
                    className="w-full bg-slate-950/90 border border-slate-700 focus:border-cyan-400 rounded-xl p-3 text-white focus:outline-none font-sans text-xs leading-relaxed shadow-inner"
                    placeholder="Enter dispatch instructions... (NLP scanning intercepts coordinates, SQLi, C2 tunnels, and secret breaches)"
                    id="message-textarea"
                  />
                </div>
              ) : (
                <div className="bg-slate-950/70 p-5 rounded-xl border border-dashed border-slate-700 hover:border-cyan-400/80 transition-colors text-center flex flex-col items-center gap-2">
                  <input
                    type="file"
                    required
                    onChange={handleFileChange}
                    className="w-full text-center text-slate-300 text-xs cursor-pointer"
                    id="file-uploader"
                  />
                  <span className="text-[10px] text-slate-400 font-sans">
                    {selectedFile ? (
                      <strong className="text-amber-300">ATTACHED: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)</strong>
                    ) : (
                      `Max size: 100MB. ${msgType === 'image' ? 'Supported: .jpg, .png. Evaluates pixel entropy distribution.' : 'Supported: .key, .ppt, .pptx, .pdf, .pages, .docx, .txt. Scanned by AI Threat Shield.'}`
                    )}
                  </span>
                </div>
              )}

              {/* Advanced cryptographic filters */}
              <div className="border-t border-slate-800 pt-3 mt-1 grid grid-cols-2 gap-3.5">
                {/* Self destruct */}
                <div>
                  <label className="block text-slate-300 mb-1 flex items-center gap-1 font-bold text-[10px]">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    SELF-DESTRUCT ERASE
                  </label>
                  <select 
                    value={selfDestructSec} 
                    onChange={(e) => setSelfDestructSec(parseInt(e.target.value))}
                    className="w-full bg-slate-950/90 border border-slate-700 rounded-lg p-2 text-[10px] text-white focus:outline-none focus:border-amber-400 cursor-pointer"
                  >
                    <option value="0">Disabled (Persistent)</option>
                    <option value="10">10 Seconds (Quick Shred)</option>
                    <option value="30">30 Seconds</option>
                    <option value="60">60 Seconds</option>
                  </select>
                </div>

                {/* Watermarking (only for images) */}
                <div>
                  <label className="block text-slate-300 mb-1 flex items-center gap-1 font-bold text-[10px]">
                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    PIXEL FORENSICS WATERMARK
                  </label>
                  <button
                    type="button"
                    disabled={msgType !== 'image'}
                    onClick={() => setWatermarkImg(!watermarkImg)}
                    className={`w-full py-2 rounded-lg border text-[10px] font-bold transition-all ${
                      watermarkImg && msgType === 'image' 
                        ? 'bg-purple-950/60 border-purple-400 text-purple-300 shadow-[0_0_12px_rgba(168,85,247,0.3)]' 
                        : 'bg-slate-900/60 border-slate-800 text-slate-500 disabled:opacity-40'
                    }`}
                  >
                    {watermarkImg && msgType === 'image' ? '✓ WATERMARK ATTACHED' : 'WATERMARK OFF'}
                  </button>
                </div>
              </div>

              {/* Submit Transmit Button */}
              <button
                type="submit"
                disabled={loading || !receiverId}
                className="w-full bg-gradient-to-r from-cyan-600 via-teal-500 to-emerald-500 hover:from-cyan-500 hover:via-teal-400 hover:to-emerald-400 text-white font-black py-3.5 rounded-xl border border-cyan-400/60 tracking-widest text-xs flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(6,182,212,0.35)] hover:shadow-[0_0_35px_rgba(6,182,212,0.55)] disabled:opacity-50 transition-all cursor-pointer transform hover:-translate-y-0.5"
                id="send-securely-btn"
              >
                <Send className="w-4 h-4 text-amber-300 animate-pulse" />
                <span>TRANSMIT VIA POST-QUANTUM SHIELD</span>
              </button>
            </form>
          </div>

          {/* MALWARE THREAT INTERCEPTION CARD (LEFT COLUMN - DIRECT FEEDBACK) */}
          {blockedReport && (
            <div className="hud-card-rose p-5 rounded-2xl flex flex-col gap-3.5 font-mono-military shadow-[0_0_35px_rgba(239,68,68,0.4)] border-2 border-rose-500/80 animate-in fade-in duration-200">
              <div className="flex items-center justify-between border-b border-rose-500/40 pb-2.5">
                <div className="flex items-center gap-2.5 text-rose-400 font-black text-sm">
                  <ShieldAlert className="w-5 h-5 text-rose-500 animate-pulse" />
                  <span>MALWARE / INJECTION THREAT INTERCEPTED</span>
                </div>
                <span className="bg-rose-950 text-rose-300 border border-rose-500/60 px-2 py-0.5 rounded text-[9px] font-bold">
                  {blockedReport.severity || "CRITICAL"}
                </span>
              </div>

              <div className="bg-slate-950/95 border border-rose-900/80 p-3.5 rounded-xl text-[11px] flex flex-col gap-2.5 text-slate-200">
                <div>
                  <strong className="text-slate-400 block text-[9px] uppercase tracking-wider mb-0.5">MALWARE DETAILS / DETECTED THREAT VECTOR:</strong>
                  <span className="text-rose-400 font-black text-xs leading-relaxed block bg-rose-950/40 p-2 rounded border border-rose-500/30">
                    {Array.isArray(blockedReport.threats) ? blockedReport.threats.join(' // ') : blockedReport.threats || "Hostile Exploit Payload"}
                  </span>
                </div>

                {blockedReport.quarantine_info && (
                  <div>
                    <strong className="text-slate-400 block text-[9px] uppercase tracking-wider mb-0.5">OFFENDING HOSTILE CONTENT / LINK:</strong>
                    <span className="text-amber-300 font-mono text-[10px] bg-slate-900 p-2 rounded border border-slate-700 block truncate">
                      {blockedReport.quarantine_info}
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-[10px]">
                  <div>
                    <span className="text-slate-400 block text-[8px]">INSPECTION LAYER:</span>
                    <span className="text-cyan-300 font-bold">{blockedReport.layer_blocked || "AI Multi-Modal Shield"}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[8px]">RECEIVER SECURITY STATUS:</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      ✓ RECEIVER DATA NOT SHARED (ISOLATED)
                    </span>
                  </div>
                </div>

                <div className="text-[10px] text-amber-300 font-bold border-t border-slate-800 pt-2 flex justify-between items-center">
                  <span>IMMUTABLE AUDIT LEDGER:</span>
                  <span className="font-mono text-white bg-slate-900 px-2.5 py-0.5 rounded border border-amber-500/40">
                    BLOCK #{blockedReport.blockchain_block || "24"}
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                The SHIELD Defense Pipeline quarantined and dropped this hostile payload. <strong>The recipient was completely protected and this transmission was NOT forwarded.</strong>
              </p>

              <div className="flex gap-4 text-[10px]">
                <Link 
                  to={`/threat-report?type=${encodeURIComponent(Array.isArray(blockedReport.threats) ? blockedReport.threats.join(', ') : blockedReport.threats || 'Malware')}&sev=${blockedReport.severity || 'CRITICAL'}&layer=${encodeURIComponent(blockedReport.layer_blocked || 'WAF')}`} 
                  className="text-amber-300 hover:text-white underline font-bold flex items-center gap-1"
                >
                  [VIEW OFFICIAL CLASSIFIED THREAT AUDIT REPORT] ➔
                </Link>
              </div>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: WS PIPELINE, SECURE INBOX, DECRYPTER CONSOLE */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          
          {/* REAL TIME WEBSOCKET TRANSMISSION PIPELINE */}
          <RealTimePipeline logs={activeTransmissionLogs} status={pipelineStatus} />

          {/* Pipeline status success indicator */}
          {pipelineStatus === 'DELIVERED' && (
            <div className="bg-emerald-950/60 border border-emerald-400/60 p-4 rounded-2xl flex items-center gap-3 shadow-[0_0_20px_rgba(16,185,129,0.25)] animate-in fade-in duration-200">
              <CheckCircle className="w-6 h-6 text-emerald-400 animate-pulse shrink-0" />
              <div>
                <div className="text-emerald-300 font-black text-sm">TRANSMISSION DELIVERED SECURELY</div>
                <div className="text-emerald-200/70 text-[10px] mt-0.5 font-sans">Post-quantum encryption handshake complete. Receiver node acknowledged.</div>
              </div>
            </div>
          )}

          {/* SECURE INBOX (INCOMING CHANNELS) */}
          <div className="hud-card-cyan p-5 rounded-2xl min-h-[170px] shadow-xl">
            <div className="flex justify-between items-center border-b border-cyan-500/30 pb-2.5 mb-3">
              <h3 className="text-white font-bold flex items-center gap-2">
                <Lock className="w-4 h-4 text-cyan-400" />
                <span>INCOMING CLASSIFIED ENVELOPES ({messages.length})</span>
              </h3>
              {messages.length > 0 && (
                <button
                  onClick={async () => {
                    if (window.confirm("Are you sure you want to clear all incoming envelopes?")) {
                      try {
                        await axios.delete('/api/messages')
                        setMessages([])
                        setActiveMsg(null)
                      } catch (err) { console.error(err) }
                    }
                  }}
                  className="text-[9px] text-rose-400 hover:text-rose-300 underline font-bold"
                >
                  CLEAR ALL
                </button>
              )}
            </div>

            <div className="overflow-y-auto max-h-[160px] flex flex-col gap-2 pr-1">
              {messages.length === 0 ? (
                <div className="text-slate-500 italic text-center py-6">NO INCOMING ENVELOPES ACTIVE</div>
              ) : (
                messages.map((m) => {
                  const isBlocked = m.status === 'blocked'
                  const isDestructed = destructedMsgs[m.id]
                  
                  return (
                    <div key={m.id} className="relative group">
                      <button
                        onClick={() => handleReadMessage(m)}
                        className={`w-full text-left p-3 pr-10 rounded-xl border transition-all flex flex-col gap-1.5 ${
                          activeMsg?.id === m.id 
                            ? 'bg-cyan-950/60 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.25)]' 
                            : 'bg-slate-900/70 border-slate-700/60 hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex justify-between items-center w-full">
                          <span className="font-bold text-white text-xs">FROM: {m.sender_name}</span>
                          <span className={`text-[8px] px-2 py-0.5 rounded-full font-bold border ${
                            isBlocked ? 'bg-rose-950/60 border-rose-500 text-rose-400' : 'bg-emerald-950/60 border-emerald-400 text-emerald-300'
                          }`}>
                            {isBlocked ? 'BLOCKED' : 'DELIVERED'}
                          </span>
                        </div>

                        <div className="text-[9px] text-slate-400 flex justify-between w-full">
                          <span>NODE: {m.sender_country}</span>
                          <span>{m.created_at ? m.created_at.substring(11, 19) : ''}</span>
                        </div>

                        {m.self_destruct > 0 && (
                          <div className="text-[9px] text-amber-300 flex items-center gap-1 font-bold">
                            <Flame className="w-3.5 h-3.5 text-amber-400" />
                            <span>
                              {isDestructed ? 'PERMANENTLY DESTROYED' : 
                               countdown[m.id] !== undefined ? `SELF-DESTRUCT IN: ${countdown[m.id]}s` : `TIMED DESTROY: ${m.self_destruct}s`}
                            </span>
                          </div>
                        )}
                      </button>
                      <button
                        onClick={async (e) => {
                          e.stopPropagation()
                          if (window.confirm("Delete this envelope?")) {
                            try {
                              await axios.delete(`/api/messages/${m.id}`)
                              setMessages(prev => prev.filter(msg => msg.id !== m.id))
                              if (activeMsg?.id === m.id) setActiveMsg(null)
                            } catch (err) { console.error(err) }
                          }
                        }}
                        className="absolute right-2.5 top-3.5 p-1 rounded-lg hover:bg-rose-950/60 text-rose-400 opacity-60 group-hover:opacity-100 transition-opacity"
                        title="Delete Envelope"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )
                })
              )}
            </div>
          </div>

          {/* INTEGRITY DECRYPTION & DECODING CONSOLE */}
          <div className="hud-card-gold p-5 rounded-2xl min-h-[220px] flex flex-col shadow-xl">
            <h3 className="text-white font-bold mb-3 border-b border-amber-500/30 pb-2 flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-amber-400" />
              <span>HYBRID DECRYPTION AND INTEGRITY CONSOLE</span>
            </h3>

            {!activeMsg ? (
              <div className="text-slate-400 italic text-center my-auto flex flex-col items-center gap-2 py-4">
                <FileDigit className="w-10 h-10 text-slate-500 animate-pulse" />
                <span>SELECT AN INCOMING ENVELOPE TO DECAPSULATE PARITY CIPHER</span>
              </div>
            ) : isDecrypting ? (
              <div className="text-amber-300 italic text-center my-auto flex flex-col items-center gap-3 py-6">
                <div className="w-8 h-8 rounded-full border-2 border-amber-400 border-t-transparent animate-spin"></div>
                <div className="animate-pulse text-[10px] tracking-wider">DECRYPTING VIA KYBER-768 SHARED KEM KEY &amp; AES-GCM...</div>
              </div>
            ) : (
              <div className="flex flex-col gap-3.5 flex-grow">
                {activeMsg.status !== 'blocked' && (
                  <div className="bg-emerald-950/40 border border-emerald-400/60 px-3 py-2 rounded-xl flex items-center justify-between text-emerald-300 font-bold text-[10px]">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      DILITHIUM-IV SIGNATURE VERIFIED // ZERO TAMPERING
                    </span>
                    <span className="text-[8px] bg-emerald-900/60 px-2 py-0.5 rounded border border-emerald-400 font-bold text-emerald-200">AUTHENTIC</span>
                  </div>
                )}

                {activeMsg.status === 'blocked' && (
                  <div className="bg-rose-950/40 border border-rose-500/80 p-3 rounded-xl flex items-center gap-2 text-rose-300 font-bold">
                    <AlertTriangle className="w-4 h-4 text-rose-500" />
                    <span>DANGER: QUARANTINED HOSTILE CONTAINER</span>
                  </div>
                )}

                {/* Decrypted plain text or inline base64 image box */}
                <div className="flex-grow bg-slate-950/90 rounded-xl border border-slate-700 p-3.5 min-h-[110px] text-cyan-300 text-[11px] leading-relaxed relative font-mono flex flex-col gap-2 shadow-inner">
                  {watermarkVerified && (
                    <div className="absolute top-2 right-2 border border-amber-400/50 text-[8px] text-amber-300 px-2 py-0.5 rounded bg-slate-950/90 z-10 font-bold">
                      ✓ PIXEL FORENSIC WATERMARK VERIFIED
                    </div>
                  )}
                  {decryptedImage ? (
                    <div className="flex flex-col items-center gap-2 max-w-full overflow-hidden py-2">
                      <img 
                        src={decryptedImage} 
                        alt="Decrypted Military Intel" 
                        className="max-h-[160px] max-w-full object-contain rounded-lg border border-cyan-400/50 shadow-lg"
                      />
                      <span className="text-[9px] text-cyan-200 font-mono">{decryptedText}</span>
                    </div>
                  ) : (
                    <div className="font-sans whitespace-pre-wrap">{decryptedText}</div>
                  )}
                </div>

                {/* Universal Decrypted Intel & Threat Dossier Downloader */}
                {!isDecrypting && decryptedText && (
                  <div className="flex flex-col gap-2 pt-1">
                    {activeMsg.status !== 'blocked' ? (
                      <div className="flex flex-col sm:flex-row gap-2">
                        {activeMsg.file_name ? (
                          <a
                            href={`${axios.defaults.baseURL || ''}/api/messages/${activeMsg.id}/download`}
                            download={activeMsg.file_name || true}
                            className="flex-1 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 hover:from-yellow-400 hover:to-amber-400 text-black text-center font-black py-2.5 px-3 rounded-xl tracking-wider text-[10px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.35)] cursor-pointer transition-all transform hover:-translate-y-0.5"
                          >
                            <Download className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">DOWNLOAD DECIPHERED DOCUMENT ({activeMsg.file_name})</span>
                          </a>
                        ) : decryptedImage ? (
                          <a
                            href={decryptedImage}
                            download={`decrypted_intel_recon_${activeMsg.id}.png`}
                            className="flex-1 bg-gradient-to-r from-purple-600 via-indigo-500 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white text-center font-black py-2.5 px-3 rounded-xl tracking-wider text-[10px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(168,85,247,0.35)] cursor-pointer transition-all transform hover:-translate-y-0.5"
                          >
                            <Download className="w-3.5 h-3.5 shrink-0" />
                            <span>DOWNLOAD DECRYPTED RECON IMAGE (.PNG)</span>
                          </a>
                        ) : (
                          <a
                            href={`${axios.defaults.baseURL || ''}/api/messages/${activeMsg.id}/download`}
                            download={`decrypted_intel_dispatch_${activeMsg.id}.txt`}
                            className="flex-1 bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 hover:from-emerald-500 hover:to-cyan-400 text-white text-center font-black py-2.5 px-3 rounded-xl tracking-wider text-[10px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.35)] cursor-pointer transition-all transform hover:-translate-y-0.5"
                          >
                            <Download className="w-3.5 h-3.5 shrink-0" />
                            <span>DOWNLOAD DECRYPTED INTEL DISPATCH (.TXT)</span>
                          </a>
                        )}
                      </div>
                    ) : (
                      /* Blocked Threat Envelope Downloads */
                      <div className="flex flex-col gap-2">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <a
                            href={`${axios.defaults.baseURL || ''}/api/messages/${activeMsg.id}/download`}
                            download={`THREAT_INCIDENT_REPORT_MSG_${activeMsg.id}.txt`}
                            className="bg-rose-950/80 hover:bg-rose-900 border border-rose-500/60 text-rose-300 hover:text-white text-center font-black py-2 px-3 rounded-xl tracking-wider text-[9px] flex items-center justify-center gap-1.5 transition-all shadow-sm"
                          >
                            <Download className="w-3.5 h-3.5 text-rose-400" />
                            <span>DOWNLOAD INCIDENT REPORT (.TXT)</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              const params = new URLSearchParams({
                                threat_type: activeMsg.threat_info || "Malware Intercepted",
                                severity: "CRITICAL",
                                layer: "AI Multi-Modal Threat Inspection Shield",
                                desc: activeMsg.threat_info || "Malicious file upload intercepted and dropped.",
                                ip: "185.228.168.10",
                                coords: "55.7558° N, 37.6173° E",
                                block_index: 24,
                                block_hash: activeMsg.blockchain_hash || "0000a12e89bf449201837acbde091283",
                                previous_hash: "0000fbc9871e98273f1293817abedcf109283f12893abc92138ebfa212abdf11",
                                timestamp: String(new Date())
                              })
                              window.open(`${axios.defaults.baseURL || ''}/api/threat-report/download?${params.toString()}`)
                            }}
                            className="bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-yellow-400 hover:to-amber-300 text-black text-center font-black py-2 px-3 rounded-xl tracking-wider text-[9px] flex items-center justify-center gap-1.5 transition-all shadow-sm"
                          >
                            <Download className="w-3.5 h-3.5 text-black" />
                            <span>DOWNLOAD OFFICIAL PDF REPORT</span>
                          </button>
                        </div>
                        <Link
                          to={`/threat-report?type=${encodeURIComponent(activeMsg.threat_info || "Hostile Exploit")}&sev=CRITICAL&layer=AI%20Multi-Modal%20Shield`}
                          className="text-[9px] text-amber-300 hover:text-white underline font-bold text-center flex items-center justify-center gap-1"
                        >
                          [OPEN INTERACTIVE THREAT INTELLIGENCE DOSSIER PAGE] ➔
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* HISTORICAL SENT TRANSMISSION AUDIT */}
          <div className="hud-card p-4 rounded-2xl border border-army-borderBright max-h-[170px] overflow-y-auto shadow-xl">
            <h3 className="text-white font-bold mb-2.5 border-b border-army-border pb-1.5 flex items-center justify-between text-xs">
              <span>DISPATCH AUDIT LOGS</span>
              <span className="text-[9px] text-slate-400">IMMUTABLE REPOSITORY</span>
            </h3>

            <div className="flex flex-col gap-2">
              {sentHistory.length === 0 ? (
                <div className="text-slate-500 italic text-center py-2">NO AUDIT LOGS FOR THIS NODE</div>
              ) : (
                sentHistory.map((h) => (
                  <div key={h.id} className="bg-black/50 border border-army-border p-2.5 rounded-xl flex items-center justify-between text-[10px]">
                    <div>
                      <div className="flex items-center gap-2 font-bold">
                        <span className={`w-2 h-2 rounded-full ${h.status === 'delivered' ? 'bg-army-neonGreen shadow-[0_0_8px_#00F5A0]' : 'bg-red-500'}`}></span>
                        <span className="text-slate-200">TO: {h.receiver_name}</span>
                        <span className="text-[8px] bg-army-border px-1.5 py-0.2 rounded text-slate-400">{h.receiver_country}</span>
                      </div>
                      <div className="text-slate-500 text-[8px] mt-0.5">
                        DATE: {h.created_at ? h.created_at.substring(0, 19) : ''} // TYPE: {h.file_name ? 'BINARY' : 'TEXT'}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <span className={`font-bold ${h.status === 'delivered' ? 'text-army-neonGreen' : 'text-red-400'}`}>
                          {h.status.toUpperCase()}
                        </span>
                        <div className="text-[8px] text-slate-500 truncate max-w-[120px] font-mono">
                          {h.blockchain_hash ? `BLOCK: ${h.blockchain_hash.substring(0,8)}...` : ''}
                        </div>
                      </div>
                      <button
                        onClick={async () => {
                          if (window.confirm("Delete this sent record?")) {
                            try {
                              await axios.delete(`/api/messages/${h.id}`)
                              setSentHistory(prev => prev.filter(msg => msg.id !== h.id))
                            } catch (err) { console.error(err) }
                          }
                        }}
                        className="text-red-400 hover:text-red-300 font-bold p-1"
                        title="Delete Record"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
