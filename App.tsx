
import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import { ProjectileScene } from './components/Simulations/ProjectileScene';
import { OrbitScene } from './components/Simulations/OrbitScene';
import { PendulumScene } from './components/Simulations/PendulumScene';
import { SpringScene } from './components/Simulations/SpringScene';
import { CollisionScene } from './components/Simulations/CollisionScene';
import { BuoyancyScene } from './components/Simulations/BuoyancyScene';
import { WaveScene } from './components/Simulations/WaveScene';
import { ElectricFieldScene } from './components/Simulations/ElectricFieldScene';
import { OpticsScene } from './components/Simulations/OpticsScene';
import { RiemannScene } from './components/Simulations/RiemannScene';
import { DoublePendulumScene } from './components/Simulations/DoublePendulumScene';
import { IdealGasScene } from './components/Simulations/IdealGasScene';
import { GaltonBoardScene } from './components/Simulations/GaltonBoardScene';
import { UnitCircleScene } from './components/Simulations/UnitCircleScene';
import { VectorScene } from './components/Simulations/VectorScene';
import { InclinedPlaneScene } from './components/Simulations/InclinedPlaneScene';
import { CentripetalScene } from './components/Simulations/CentripetalScene';
import { LorentzForceScene } from './components/Simulations/LorentzForceScene';
import { SolidRevolutionScene } from './components/Simulations/SolidRevolutionScene';
// New Imports
import { DopplerScene } from './components/Simulations/DopplerScene';
import { RollingRaceScene } from './components/Simulations/RollingRaceScene';
import { FractalScene } from './components/Simulations/FractalScene';
import { LinearTransformScene } from './components/Simulations/LinearTransformScene';
import { OhmsLawScene } from './components/Simulations/OhmsLawScene';

import AIChat from './components/AIChat';
import FormulaPanel from './components/FormulaPanel';
import { SimulationType } from './types';
import { ArrowLeft, RefreshCw, Play } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<SimulationType>(SimulationType.NONE);
  const [simulationData, setSimulationData] = useState<string>("Simulation initialized.");
  
  // -- Simulation States --
  
  // Projectile
  const [projAngle, setProjAngle] = useState(45);
  const [projVelocity, setProjVelocity] = useState(15);
  const [gravity, setGravity] = useState(9.8);
  const [fireTrigger, setFireTrigger] = useState(0);

  // Orbit
  const [orbitSpeed, setOrbitSpeed] = useState(1);

  // Pendulum
  const [pendulumLength, setPendulumLength] = useState(3);

  // Spring
  const [springMass, setSpringMass] = useState(2);
  const [springK, setSpringK] = useState(50);
  const [springDamping, setSpringDamping] = useState(0.5);

  // Collision
  const [colM1, setColM1] = useState(2);
  const [colM2, setColM2] = useState(2);
  const [colV1, setColV1] = useState(5);
  const [colV2, setColV2] = useState(-5);
  const [restitution, setRestitution] = useState(1);
  const [colTrigger, setColTrigger] = useState(0);

  // Buoyancy
  const [densityObj, setDensityObj] = useState(800);
  const [densityFluid, setDensityFluid] = useState(1000);

  // Wave
  const [waveFreq1, setWaveFreq1] = useState(2);
  const [waveFreq2, setWaveFreq2] = useState(2);
  const [waveSep, setWaveSep] = useState(5);

  // Electric Field
  const [q1, setQ1] = useState(5);
  const [q2, setQ2] = useState(-5);
  const [qDist, setQDist] = useState(6);

  // Optics
  const [optAngle, setOptAngle] = useState(30);
  const [optN, setOptN] = useState(1.5);

  // Existing
  const [riemannN, setRiemannN] = useState(10);
  const [gasTemp, setGasTemp] = useState(100);
  const [gasVol, setGasVol] = useState(27);
  const [galtonCount, setGaltonCount] = useState(100);
  const [unitSpeed, setUnitSpeed] = useState(1);
  const [vecAx, setVecAx] = useState(2);
  const [vecAy, setVecAy] = useState(2);
  const [vecBx, setVecBx] = useState(2);
  const [vecBy, setVecBy] = useState(-1);
  const [incAngle, setIncAngle] = useState(30);
  const [incFric, setIncFric] = useState(0.5);
  const [centRadius, setCentRadius] = useState(3);
  const [centSpeed, setCentSpeed] = useState(2);
  const [lorB, setLorB] = useState(1);
  const [lorV, setLorV] = useState(5);
  const [lorQ, setLorQ] = useState(1);
  const [solidType, setSolidType] = useState<'parabola'|'line'>('parabola');

  // NEW STATES
  const [dopplerVel, setDopplerVel] = useState(2);
  const [dopplerFreq, setDopplerFreq] = useState(3);
  const [raceAngle, setRaceAngle] = useState(15);
  const [raceTrigger, setRaceTrigger] = useState(0);
  const [fractalIter, setFractalIter] = useState(1);
  const [matA, setMatA] = useState(1);
  const [matB, setMatB] = useState(0);
  const [matC, setMatC] = useState(0);
  const [matD, setMatD] = useState(1);
  const [ohmVolt, setOhmVolt] = useState(9);
  const [ohmRes, setOhmRes] = useState(10);

  const resetSimulation = () => {
    setFireTrigger(0);
    setColTrigger(p => p + 1);
    setRaceTrigger(p => p + 1);
    setSimulationData("Simulation reset.");
  };

  const renderSimulation = () => {
    switch (currentView) {
      case SimulationType.PROJECTILE: return <ProjectileScene angle={projAngle} velocity={projVelocity} gravity={gravity} trigger={fireTrigger} setSimData={setSimulationData} />;
      case SimulationType.ORBIT: return <OrbitScene speedMultiplier={orbitSpeed} setSimData={setSimulationData} />;
      case SimulationType.PENDULUM: return <PendulumScene length={pendulumLength} gravity={gravity} setSimData={setSimulationData} />;
      case SimulationType.SPRING: return <SpringScene mass={springMass} k={springK} damping={springDamping} setSimData={setSimulationData} />;
      case SimulationType.COLLISION: return <CollisionScene m1={colM1} v1={colV1} m2={colM2} v2={colV2} restitution={restitution} trigger={colTrigger} setSimData={setSimulationData} />;
      case SimulationType.BUOYANCY: return <BuoyancyScene densityObj={densityObj} densityFluid={densityFluid} setSimData={setSimulationData} />;
      case SimulationType.WAVE: return <WaveScene freq1={waveFreq1} freq2={waveFreq2} sep={waveSep} setSimData={setSimulationData} />;
      case SimulationType.ELECTRIC_FIELD: return <ElectricFieldScene q1={q1} q2={q2} dist={qDist} setSimData={setSimulationData} />;
      case SimulationType.OPTICS: return <OpticsScene angle={optAngle} n={optN} setSimData={setSimulationData} />;
      case SimulationType.RIEMANN_SUM: return <RiemannScene n={riemannN} setSimData={setSimulationData} />;
      case SimulationType.DOUBLE_PENDULUM: return <DoublePendulumScene setSimData={setSimulationData} />;
      case SimulationType.IDEAL_GAS: return <IdealGasScene temperature={gasTemp} volume={gasVol} setSimData={setSimulationData} />;
      case SimulationType.GALTON_BOARD: return <GaltonBoardScene count={galtonCount} setSimData={setSimulationData} />;
      case SimulationType.UNIT_CIRCLE: return <UnitCircleScene speed={unitSpeed} setSimData={setSimulationData} />;
      case SimulationType.VECTOR_ADDITION: return <VectorScene ax={vecAx} ay={vecAy} bx={vecBx} by={vecBy} setSimData={setSimulationData} />;
      case SimulationType.INCLINED_PLANE: return <InclinedPlaneScene angle={incAngle} friction={incFric} setSimData={setSimulationData} />;
      case SimulationType.CENTRIPETAL_FORCE: return <CentripetalScene radius={centRadius} speed={centSpeed} setSimData={setSimulationData} />;
      case SimulationType.LORENTZ_FORCE: return <LorentzForceScene bField={lorB} velocity={lorV} charge={lorQ} setSimData={setSimulationData} />;
      case SimulationType.SOLID_REVOLUTION: return <SolidRevolutionScene funcType={solidType} setSimData={setSimulationData} />;
      
      // New
      case SimulationType.DOPPLER_EFFECT: return <DopplerScene velocity={dopplerVel} freq={dopplerFreq} setSimData={setSimulationData} />;
      case SimulationType.ROLLING_RACE: return <RollingRaceScene angle={raceAngle} trigger={raceTrigger} setSimData={setSimulationData} />;
      case SimulationType.FRACTAL_GEOMETRY: return <FractalScene iteration={fractalIter} setSimData={setSimulationData} />;
      case SimulationType.LINEAR_TRANSFORM: return <LinearTransformScene matrixVals={{a:matA, b:matB, c:matC, d:matD}} setSimData={setSimulationData} />;
      case SimulationType.OHMS_LAW: return <OhmsLawScene voltage={ohmVolt} resistance={ohmRes} setSimData={setSimulationData} />;
      
      default: return null;
    }
  };

  const renderControls = () => {
    switch (currentView) {
      // ... existing controls ...
      case SimulationType.PROJECTILE:
        return (
          <div className="space-y-4">
            <div><label className="text-xs font-bold text-slate-400 uppercase">Angle ({projAngle}°)</label><input type="range" min="0" max="90" value={projAngle} onChange={(e) => setProjAngle(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" /></div>
            <div><label className="text-xs font-bold text-slate-400 uppercase">Velocity ({projVelocity} m/s)</label><input type="range" min="5" max="30" value={projVelocity} onChange={(e) => setProjVelocity(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" /></div>
            <div><label className="text-xs font-bold text-slate-400 uppercase">Gravity ({gravity} m/s²)</label><input type="range" min="1" max="20" step="0.1" value={gravity} onChange={(e) => setGravity(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" /></div>
            <button onClick={() => setFireTrigger(p => p + 1)} className="w-full mt-4 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"><Play size={18} /> Fire Cannon</button>
          </div>
        );
      case SimulationType.ORBIT:
        return (<div className="space-y-4"><div><label className="text-xs font-bold text-slate-400 uppercase">Simulation Speed (x{orbitSpeed})</label><input type="range" min="0.1" max="5" step="0.1" value={orbitSpeed} onChange={(e) => setOrbitSpeed(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" /></div></div>);
      case SimulationType.PENDULUM:
        return (
          <div className="space-y-4">
            <div><label className="text-xs font-bold text-slate-400 uppercase">String Length ({pendulumLength} m)</label><input type="range" min="1" max="8" step="0.5" value={pendulumLength} onChange={(e) => setPendulumLength(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" /></div>
            <div><label className="text-xs font-bold text-slate-400 uppercase">Gravity ({gravity} m/s²)</label><input type="range" min="1" max="20" step="0.1" value={gravity} onChange={(e) => setGravity(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" /></div>
          </div>
        );
      case SimulationType.SPRING:
        return (<div className="space-y-4"><div><label className="text-xs font-bold text-slate-400 uppercase">Mass ({springMass} kg)</label><input type="range" min="0.5" max="10" step="0.5" value={springMass} onChange={(e) => setSpringMass(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" /></div><div><label className="text-xs font-bold text-slate-400 uppercase">Spring Constant ({springK})</label><input type="range" min="10" max="200" step="10" value={springK} onChange={(e) => setSpringK(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" /></div></div>);
      case SimulationType.COLLISION:
        return (
          <div className="space-y-4">
            <div className="flex gap-2">
              <div className="w-1/2"><label className="text-xs font-bold text-blue-400 uppercase">M1 ({colM1}kg)</label><input type="range" min="1" max="10" value={colM1} onChange={(e) => setColM1(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" /></div>
              <div className="w-1/2"><label className="text-xs font-bold text-red-400 uppercase">M2 ({colM2}kg)</label><input type="range" min="1" max="10" value={colM2} onChange={(e) => setColM2(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-red-500" /></div>
            </div>
            <div className="flex gap-2">
              <div className="w-1/2"><label className="text-xs font-bold text-blue-400 uppercase">V1 ({colV1}m/s)</label><input type="range" min="-10" max="10" value={colV1} onChange={(e) => setColV1(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" /></div>
              <div className="w-1/2"><label className="text-xs font-bold text-red-400 uppercase">V2 ({colV2}m/s)</label><input type="range" min="-10" max="10" value={colV2} onChange={(e) => setColV2(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-red-500" /></div>
            </div>
            <div>
              <label className="text-xs font-bold text-purple-400 uppercase">Elasticity ({restitution})</label>
              <input type="range" min="0" max="1" step="0.1" value={restitution} onChange={(e) => setRestitution(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500" />
            </div>
            <button onClick={() => setColTrigger(p => p + 1)} className="w-full mt-4 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"><Play size={18} /> Launch</button>
          </div>
        );
      case SimulationType.BUOYANCY:
        return (<div className="space-y-4"><div><label className="text-xs font-bold text-yellow-400 uppercase">Density Obj ({densityObj})</label><input type="range" min="100" max="3000" step="50" value={densityObj} onChange={(e) => setDensityObj(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-yellow-500" /></div><div><label className="text-xs font-bold text-cyan-400 uppercase">Density Fluid ({densityFluid})</label><input type="range" min="500" max="1500" step="50" value={densityFluid} onChange={(e) => setDensityFluid(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500" /></div></div>);
      case SimulationType.WAVE:
        return (<div className="space-y-4"><div><label className="text-xs font-bold text-slate-400 uppercase">Freq 1 ({waveFreq1})</label><input type="range" min="0.5" max="5" step="0.1" value={waveFreq1} onChange={(e) => setWaveFreq1(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" /></div><div><label className="text-xs font-bold text-slate-400 uppercase">Freq 2 ({waveFreq2})</label><input type="range" min="0.5" max="5" step="0.1" value={waveFreq2} onChange={(e) => setWaveFreq2(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" /></div><div><label className="text-xs font-bold text-slate-400 uppercase">Sep ({waveSep})</label><input type="range" min="1" max="10" step="0.5" value={waveSep} onChange={(e) => setWaveSep(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" /></div></div>);
      case SimulationType.ELECTRIC_FIELD:
        return (<div className="space-y-4"><div><label className="text-xs font-bold text-blue-400 uppercase">Charge 1 ({q1}C)</label><input type="range" min="-10" max="10" step="1" value={q1} onChange={(e) => setQ1(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" /></div><div><label className="text-xs font-bold text-red-400 uppercase">Charge 2 ({q2}C)</label><input type="range" min="-10" max="10" step="1" value={q2} onChange={(e) => setQ2(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-red-500" /></div><div><label className="text-xs font-bold text-slate-400 uppercase">Distance ({qDist}m)</label><input type="range" min="3" max="10" step="0.5" value={qDist} onChange={(e) => setQDist(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" /></div></div>);
      case SimulationType.OPTICS:
        return (<div className="space-y-4"><div><label className="text-xs font-bold text-slate-400 uppercase">Incident Angle ({optAngle}°)</label><input type="range" min="10" max="80" step="1" value={optAngle} onChange={(e) => setOptAngle(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" /></div><div><label className="text-xs font-bold text-slate-400 uppercase">Refractive Index ({optN})</label><input type="range" min="1" max="3" step="0.1" value={optN} onChange={(e) => setOptN(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500" /></div></div>);
      case SimulationType.RIEMANN_SUM:
        return (<div><label className="text-xs font-bold text-slate-400 uppercase">Rectangles ({riemannN})</label><input type="range" min="2" max="50" step="1" value={riemannN} onChange={(e) => setRiemannN(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500" /></div>);
      case SimulationType.IDEAL_GAS:
        return (
          <div className="space-y-4">
             <div>
                <label className="text-xs font-bold text-slate-400 uppercase">Temperature ({gasTemp}K)</label>
                <input type="range" min="50" max="500" step="10" value={gasTemp} onChange={(e) => setGasTemp(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500" />
             </div>
             <div>
                <label className="text-xs font-bold text-slate-400 uppercase">Volume ({gasVol}m³)</label>
                <input type="range" min="8" max="64" step="1" value={gasVol} onChange={(e) => setGasVol(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500" />
             </div>
          </div>
        );
      case SimulationType.GALTON_BOARD:
        return (
            <div className="space-y-4">
                 <div>
                    <label className="text-xs font-bold text-slate-400 uppercase">Ball Count ({galtonCount})</label>
                    <input type="range" min="10" max="500" step="10" value={galtonCount} onChange={(e) => setGaltonCount(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-500" />
                 </div>
            </div>
        );
      case SimulationType.UNIT_CIRCLE:
         return (
             <div className="space-y-4">
                 <div>
                    <label className="text-xs font-bold text-slate-400 uppercase">Rotation Speed ({unitSpeed}x)</label>
                    <input type="range" min="0.1" max="5" step="0.1" value={unitSpeed} onChange={(e) => setUnitSpeed(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-violet-500" />
                 </div>
             </div>
         );
      case SimulationType.VECTOR_ADDITION:
         return (
             <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                    <div><label className="text-xs font-bold text-blue-400 uppercase">Ax</label><input type="number" value={vecAx} onChange={(e) => setVecAx(Number(e.target.value))} className="w-full bg-slate-900 border border-slate-700 rounded p-1 text-sm"/></div>
                    <div><label className="text-xs font-bold text-blue-400 uppercase">Ay</label><input type="number" value={vecAy} onChange={(e) => setVecAy(Number(e.target.value))} className="w-full bg-slate-900 border border-slate-700 rounded p-1 text-sm"/></div>
                    <div><label className="text-xs font-bold text-red-400 uppercase">Bx</label><input type="number" value={vecBx} onChange={(e) => setVecBx(Number(e.target.value))} className="w-full bg-slate-900 border border-slate-700 rounded p-1 text-sm"/></div>
                    <div><label className="text-xs font-bold text-red-400 uppercase">By</label><input type="number" value={vecBy} onChange={(e) => setVecBy(Number(e.target.value))} className="w-full bg-slate-900 border border-slate-700 rounded p-1 text-sm"/></div>
                </div>
             </div>
         );
      case SimulationType.INCLINED_PLANE:
         return (
             <div className="space-y-4">
                 <div><label className="text-xs font-bold text-slate-400 uppercase">Angle ({incAngle}°)</label><input type="range" min="0" max="60" value={incAngle} onChange={(e) => setIncAngle(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-lime-500" /></div>
                 <div><label className="text-xs font-bold text-slate-400 uppercase">Friction ({incFric})</label><input type="range" min="0" max="1" step="0.1" value={incFric} onChange={(e) => setIncFric(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-lime-500" /></div>
             </div>
         );
      case SimulationType.CENTRIPETAL_FORCE:
         return (
             <div className="space-y-4">
                 <div><label className="text-xs font-bold text-slate-400 uppercase">Radius ({centRadius}m)</label><input type="range" min="1" max="5" step="0.5" value={centRadius} onChange={(e) => setCentRadius(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-fuchsia-500" /></div>
                 <div><label className="text-xs font-bold text-slate-400 uppercase">Speed ({centSpeed} rad/s)</label><input type="range" min="0.5" max="5" step="0.5" value={centSpeed} onChange={(e) => setCentSpeed(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-fuchsia-500" /></div>
             </div>
         );
      case SimulationType.LORENTZ_FORCE:
         return (
             <div className="space-y-4">
                 <div><label className="text-xs font-bold text-slate-400 uppercase">Magnetic Field ({lorB}T)</label><input type="range" min="0.1" max="5" step="0.1" value={lorB} onChange={(e) => setLorB(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-red-600" /></div>
                 <div><label className="text-xs font-bold text-slate-400 uppercase">Velocity ({lorV}m/s)</label><input type="range" min="1" max="10" step="1" value={lorV} onChange={(e) => setLorV(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-red-600" /></div>
                 <div><label className="text-xs font-bold text-slate-400 uppercase">Charge ({lorQ}C)</label><input type="range" min="-2" max="2" step="0.5" value={lorQ} onChange={(e) => setLorQ(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-red-600" /></div>
             </div>
         );
      case SimulationType.SOLID_REVOLUTION:
         return (
             <div className="space-y-4">
                 <div className="flex gap-2">
                     <button onClick={() => setSolidType('parabola')} className={`flex-1 py-2 rounded ${solidType==='parabola' ? 'bg-orange-600 text-white' : 'bg-slate-700 text-slate-400'}`}>Parabola</button>
                     <button onClick={() => setSolidType('line')} className={`flex-1 py-2 rounded ${solidType==='line' ? 'bg-orange-600 text-white' : 'bg-slate-700 text-slate-400'}`}>Line</button>
                 </div>
             </div>
         );
      case SimulationType.DOPPLER_EFFECT:
         return (
             <div className="space-y-4">
                 <div><label className="text-xs font-bold text-slate-400 uppercase">Source Velocity ({dopplerVel}m/s)</label><input type="range" min="0" max="4.5" step="0.1" value={dopplerVel} onChange={(e) => setDopplerVel(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600" /></div>
                 <div><label className="text-xs font-bold text-slate-400 uppercase">Frequency ({dopplerFreq}Hz)</label><input type="range" min="1" max="10" step="1" value={dopplerFreq} onChange={(e) => setDopplerFreq(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600" /></div>
             </div>
         );
      case SimulationType.ROLLING_RACE:
         return (
             <div className="space-y-4">
                 <div><label className="text-xs font-bold text-slate-400 uppercase">Ramp Angle ({raceAngle}°)</label><input type="range" min="5" max="45" value={raceAngle} onChange={(e) => setRaceAngle(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-600" /></div>
                 <button onClick={() => setRaceTrigger(p => p + 1)} className="w-full mt-4 bg-teal-600 hover:bg-teal-500 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"><Play size={18} /> Start Race</button>
             </div>
         );
      case SimulationType.FRACTAL_GEOMETRY:
         return (
             <div className="space-y-4">
                 <div><label className="text-xs font-bold text-slate-400 uppercase">Iteration ({fractalIter})</label><input type="range" min="0" max="3" step="1" value={fractalIter} onChange={(e) => setFractalIter(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-pink-600" /></div>
             </div>
         );
      case SimulationType.LINEAR_TRANSFORM:
         return (
             <div className="space-y-4">
                 <div className="grid grid-cols-2 gap-2 text-sm">
                     <div><label className="text-slate-400">i-hat X (a)</label><input type="number" step="0.1" value={matA} onChange={(e) => setMatA(Number(e.target.value))} className="w-full bg-slate-800 border border-slate-700 rounded p-1"/></div>
                     <div><label className="text-slate-400">i-hat Y (b)</label><input type="number" step="0.1" value={matB} onChange={(e) => setMatB(Number(e.target.value))} className="w-full bg-slate-800 border border-slate-700 rounded p-1"/></div>
                     <div><label className="text-slate-400">j-hat X (c)</label><input type="number" step="0.1" value={matC} onChange={(e) => setMatC(Number(e.target.value))} className="w-full bg-slate-800 border border-slate-700 rounded p-1"/></div>
                     <div><label className="text-slate-400">j-hat Y (d)</label><input type="number" step="0.1" value={matD} onChange={(e) => setMatD(Number(e.target.value))} className="w-full bg-slate-800 border border-slate-700 rounded p-1"/></div>
                 </div>
             </div>
         );
      case SimulationType.OHMS_LAW:
         return (
             <div className="space-y-4">
                 <div><label className="text-xs font-bold text-slate-400 uppercase">Voltage ({ohmVolt}V)</label><input type="range" min="1" max="24" step="1" value={ohmVolt} onChange={(e) => setOhmVolt(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-yellow-600" /></div>
                 <div><label className="text-xs font-bold text-slate-400 uppercase">Resistance ({ohmRes}Ω)</label><input type="range" min="1" max="50" step="1" value={ohmRes} onChange={(e) => setOhmRes(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-yellow-600" /></div>
             </div>
         );
      default:
        return <div className="text-slate-500 text-sm">No controls available for this simulation.</div>;
    }
  };

  return (
    <div className="w-full h-screen bg-slate-900 text-white overflow-hidden flex flex-col">
      {currentView === SimulationType.NONE ? (
        <Dashboard onSelect={setCurrentView} />
      ) : (
        <div className="flex-1 relative flex flex-col md:flex-row h-full">
            {/* Sidebar Controls */}
            <div className="w-full md:w-80 bg-slate-800 border-r border-slate-700 p-6 flex flex-col gap-6 overflow-y-auto z-10 shadow-xl">
              <div className="flex items-center gap-4">
                <button onClick={() => setCurrentView(SimulationType.NONE)} className="p-2 hover:bg-slate-700 rounded-full transition-colors">
                  <ArrowLeft />
                </button>
                <h2 className="font-bold text-lg truncate">{currentView.replace(/_/g, ' ')}</h2>
              </div>
              
              <div className="flex-1">
                {renderControls()}
              </div>

              <FormulaPanel type={currentView} />

              <button onClick={resetSimulation} className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-slate-700 hover:bg-slate-600 transition-colors font-semibold text-sm">
                <RefreshCw size={16} /> Reset Simulation
              </button>
            </div>

            {/* Simulation Canvas */}
            <div className="flex-1 relative bg-slate-900">
               {renderSimulation()}
               <AIChat simulationType={currentView} simulationData={simulationData} />
            </div>
        </div>
      )}
    </div>
  );
};

export default App;
