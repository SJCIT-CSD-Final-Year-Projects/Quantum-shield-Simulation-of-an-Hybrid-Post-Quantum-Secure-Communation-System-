import React, { useState, useEffect } from 'react'
import { Sparkles, Compass, RotateCw } from 'lucide-react'

export default function BlochSphere() {
  const [theta, setTheta] = useState(45) // polar angle (0 to 180 deg)
  const [phi, setPhi] = useState(45)   // azimuthal angle (0 to 360 deg)
  const [coords, setCoords] = useState({ x: 0, y: 0, z: 0 })

  // Calculate cartesian coordinates from theta and phi
  useEffect(() => {
    const thetaRad = (theta * Math.PI) / 180
    const phiRad = (phi * Math.PI) / 180
    
    const x = Math.sin(thetaRad) * Math.cos(phiRad)
    const y = Math.sin(thetaRad) * Math.sin(phiRad)
    const z = Math.cos(thetaRad)
    
    setCoords({
      x: x.toFixed(4),
      y: y.toFixed(4),
      z: z.toFixed(4)
    })
  }, [theta, phi])

  // Presets
  const setPreset = (t, p) => {
    setTheta(t)
    setPhi(p)
  }

  // 3D projection parameters for the SVG
  const cx = 150
  const cy = 150
  const r = 100

  const getProjectedCoords = () => {
    const thetaRad = (theta * Math.PI) / 180
    const phiRad = (phi * Math.PI) / 180
    
    const x3d = Math.sin(thetaRad) * Math.cos(phiRad)
    const y3d = Math.sin(thetaRad) * Math.sin(phiRad)
    const z3d = Math.cos(thetaRad)
    
    const screenX = cx + r * (y3d * 0.9 - x3d * 0.4)
    const screenY = cy - r * (z3d * 0.95 - x3d * 0.25 - y3d * 0.1)
    
    return { x: screenX, y: screenY }
  }

  const vectorEnd = getProjectedCoords()

  return (
    <div className="hud-card p-6 rounded-2xl border border-army-borderBright font-mono-military flex flex-col items-center shadow-2xl relative overflow-hidden">
      <div className="flex justify-between items-center border-b border-army-border w-full pb-3 mb-5">
        <h3 className="text-white text-sm font-bold flex items-center gap-2">
          <Compass className="w-4 h-4 text-purple-400" />
          <span>3D BLOCH SPHERE QUBIT VISUALIZER</span>
        </h3>
        <span className="text-[9px] bg-purple-500/20 text-purple-300 border border-purple-500/40 px-2 py-0.5 rounded-full font-bold">
          2-LEVEL QUANTUM HILBERT SPACE
        </span>
      </div>

      {/* Preset State Buttons */}
      <div className="flex flex-wrap gap-1.5 justify-center mb-4 w-full">
        {[
          { label: '|0⟩ (+Z)', t: 0, p: 0 },
          { label: '|1⟩ (-Z)', t: 180, p: 0 },
          { label: '|+⟩ (+X)', t: 90, p: 0 },
          { label: '|-⟩ (-X)', t: 90, p: 180 },
          { label: '|+i⟩ (+Y)', t: 90, p: 90 },
          { label: '|-i⟩ (-Y)', t: 90, p: 270 }
        ].map((pr, i) => (
          <button
            key={i}
            onClick={() => setPreset(pr.t, pr.p)}
            className={`text-[9px] px-2 py-1 rounded-md border transition-all font-bold ${
              theta === pr.t && phi === pr.p
                ? 'bg-purple-600/40 border-purple-400 text-purple-200 shadow-[0_0_10px_rgba(168,85,247,0.3)]'
                : 'bg-black/40 border-army-border text-slate-400 hover:text-white hover:bg-army-panelLight'
            }`}
          >
            {pr.label}
          </button>
        ))}
      </div>
      
      {/* 3D Bloch SVG */}
      <div className="relative w-[300px] h-[300px] bg-black/60 rounded-2xl border border-army-border/70 overflow-hidden mb-6 shadow-inner flex items-center justify-center">
        <div className="absolute inset-0 military-grid opacity-25"></div>
        <svg className="w-full h-full relative z-10" viewBox="0 0 300 300">
          <defs>
            <radialGradient id="sphereGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(139, 92, 246, 0.08)" />
              <stop offset="100%" stopColor="rgba(6, 182, 212, 0.02)" />
            </radialGradient>
            <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#00F5A0" />
            </marker>
          </defs>

          {/* Background fill */}
          <circle cx={cx} cy={cy} r={r} fill="url(#sphereGrad)" stroke="rgba(139, 92, 246, 0.35)" strokeWidth="1.5" />
          
          {/* Sphere equator ellipse (projection) */}
          <ellipse cx={cx} cy={cy} rx={r} ry={25} fill="none" stroke="rgba(6, 182, 212, 0.35)" strokeWidth="1" strokeDasharray="3,3" />
          
          {/* Sphere vertical longitudinal axis */}
          <ellipse cx={cx} cy={cy} rx={25} ry={r} fill="none" stroke="rgba(0, 245, 160, 0.25)" strokeWidth="1" strokeDasharray="3,3" />

          {/* Coordinate axes */}
          {/* Z Axis (Vertical) */}
          <line x1={cx} y1={cy - r - 10} x2={cx} y2={cy + r + 10} stroke="rgba(245, 158, 11, 0.45)" strokeWidth="1.5" />
          <text x={cx - 15} y={cy - r - 2} fill="#F59E0B" fontSize="10" fontWeight="bold">|0⟩ (+Z)</text>
          <text x={cx - 15} y={cy + r + 20} fill="#F59E0B" fontSize="10" fontWeight="bold">|1⟩ (-Z)</text>

          {/* Y Axis */}
          <line x1={cx - r * 0.9} y1={cy + 10} x2={cx + r * 0.9} y2={cy - 10} stroke="rgba(6, 182, 212, 0.4)" strokeWidth="1" />
          <text x={cx + r * 0.9 - 15} y={cy - 15} fill="#06B6D4" fontSize="9">|+i⟩ (+Y)</text>

          {/* X Axis */}
          <line x1={cx - r * 0.5} y1={cy - r * 0.3} x2={cx + r * 0.5} y2={cy + r * 0.3} stroke="rgba(0, 245, 160, 0.4)" strokeWidth="1" />
          <text x={cx - r * 0.5 - 20} y={cy - r * 0.3 - 5} fill="#00F5A0" fontSize="9">|+⟩ (+X)</text>

          {/* State Vector Line (The Qubit vector) */}
          <line 
            x1={cx} 
            y1={cy} 
            x2={vectorEnd.x} 
            y2={vectorEnd.y} 
            stroke="#00F5A0" 
            strokeWidth="3.5" 
            markerEnd="url(#arrow)" 
            className="filter drop-shadow-[0_0_8px_#00F5A0]"
          />
          {/* Vector End glow dot */}
          <circle cx={vectorEnd.x} cy={vectorEnd.y} r="5" fill="#F59E0B" className="filter drop-shadow-[0_0_6px_#F59E0B]" />
        </svg>
      </div>

      {/* Interactive Sliders */}
      <div className="w-full flex flex-col gap-4 text-xs">
        <div>
          <div className="flex justify-between text-slate-300 mb-1.5 font-bold text-[11px]">
            <span>POLAR ANGLE (&theta;): <strong className="text-army-neonGreen">{theta}&deg;</strong></span>
            <span className="text-army-neonGreen">cos(&theta;/2) State Weight</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="180" 
            value={theta} 
            onChange={(e) => setTheta(parseInt(e.target.value))}
            className="w-full h-1.5 bg-black rounded-lg appearance-none cursor-pointer accent-army-neonGreen" 
            id="theta-slider"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1.5 font-bold text-[11px]">
            <span>AZIMUTHAL ANGLE (&phi;): <strong className="text-army-gold">{phi}&deg;</strong></span>
            <span className="text-army-gold">Phase Rotation e^(i&phi;)</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="360" 
            value={phi} 
            onChange={(e) => setPhi(parseInt(e.target.value))}
            className="w-full h-1.5 bg-black rounded-lg appearance-none cursor-pointer accent-army-gold" 
            id="phi-slider"
          />
        </div>

        {/* Calculated state values */}
        <div className="bg-black/70 p-3.5 rounded-xl border border-army-border text-[11px] grid grid-cols-3 gap-2 text-center mt-2">
          <div>
            <div className="text-slate-400 font-bold text-[9px]">⟨X⟩ PROJECTION</div>
            <div className="text-army-neonGreen font-bold font-mono text-xs">{coords.x}</div>
          </div>
          <div>
            <div className="text-slate-400 font-bold text-[9px]">⟨Y⟩ PROJECTION</div>
            <div className="text-army-cyan font-bold font-mono text-xs">{coords.y}</div>
          </div>
          <div>
            <div className="text-slate-400 font-bold text-[9px]">⟨Z⟩ PROJECTION</div>
            <div className="text-army-gold font-bold font-mono text-xs">{coords.z}</div>
          </div>
        </div>

        {/* Mathematical Qubit state bra-ket display */}
        <div className="bg-army-card p-3 rounded-xl border border-purple-500/30 text-center text-purple-200 text-xs font-mono shadow-sm">
          |&psi;⟩ = {Math.cos((theta * Math.PI) / 360).toFixed(3)}|0⟩ + {Math.sin((theta * Math.PI) / 360) === 0 ? "0" : `${Math.sin((theta * Math.PI) / 360).toFixed(3)}·e^(i·${phi}&deg;)`}|1⟩
        </div>
      </div>
    </div>
  )
}
