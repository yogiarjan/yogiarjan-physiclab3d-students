import React from 'react';
import { SimulationType, SimulationConfig } from '../types';
import { Rocket, Atom, Scale, Activity, Minimize2, Droplet, Waves, Zap, Eye, BarChart, GitBranch, Wind, Grid3x3, RefreshCcw, Move, TrendingUp, RotateCw, Magnet, Database, Radio, Disc, Hexagon, Maximize, Battery } from 'lucide-react';

const simulations: SimulationConfig[] = [
  {
    id: SimulationType.PROJECTILE,
    title: 'Projectile Motion',
    description: 'Launch cannonballs to learn about parabolic trajectories, velocity, and gravity.',
    icon: 'Rocket',
    color: 'bg-yellow-500'
  },
  {
    id: SimulationType.ORBIT,
    title: 'Orbital Mechanics',
    description: 'Explore the solar system and understand how gravity keeps planets in orbit.',
    icon: 'Atom',
    color: 'bg-blue-500'
  },
  {
    id: SimulationType.PENDULUM,
    title: 'Pendulum Lab',
    description: 'Swing the bob to discover the relationship between length, gravity, and period.',
    icon: 'Scale',
    color: 'bg-red-500'
  },
  {
    id: SimulationType.SPRING,
    title: 'Hooke\'s Law',
    description: 'Experiment with spring constants and damping in a harmonic oscillator.',
    icon: 'Activity',
    color: 'bg-green-500'
  },
  {
    id: SimulationType.COLLISION,
    title: 'Collision Lab',
    description: 'Crash objects together to study conservation of momentum and energy.',
    icon: 'Minimize2',
    color: 'bg-orange-500'
  },
  {
    id: SimulationType.BUOYANCY,
    title: 'Buoyancy Tank',
    description: 'Submerge objects to learn about Archimedes\' principle and fluid density.',
    icon: 'Droplet',
    color: 'bg-cyan-500'
  },
  {
    id: SimulationType.WAVE,
    title: 'Wave Machine',
    description: 'Visualize interference patterns created by two wave sources.',
    icon: 'Waves',
    color: 'bg-indigo-500'
  },
  {
    id: SimulationType.ELECTRIC_FIELD,
    title: 'Electric Fields',
    description: 'Map the invisible force lines between positive and negative charges.',
    icon: 'Zap',
    color: 'bg-purple-500'
  },
  {
    id: SimulationType.OPTICS,
    title: 'Optics Lab',
    description: 'Trace light rays as they refract through different materials.',
    icon: 'Eye',
    color: 'bg-pink-500'
  },
  {
    id: SimulationType.RIEMANN_SUM,
    title: 'Riemann Sums',
    description: 'Visualize the area under a curve using integral calculus approximation.',
    icon: 'BarChart',
    color: 'bg-emerald-500'
  },
  {
    id: SimulationType.DOUBLE_PENDULUM,
    title: 'Double Pendulum',
    description: 'Witness chaos theory in action with a sensitive physical system.',
    icon: 'GitBranch',
    color: 'bg-rose-500'
  },
  {
    id: SimulationType.IDEAL_GAS,
    title: 'Ideal Gas Law',
    description: 'Simulate particles in a box to understand Pressure, Volume, and Temperature.',
    icon: 'Wind',
    color: 'bg-amber-500'
  },
  {
    id: SimulationType.GALTON_BOARD,
    title: 'Galton Board',
    description: 'Drop balls through pegs to visualize Probability and Normal Distribution.',
    icon: 'Grid3x3',
    color: 'bg-teal-500'
  },
  {
    id: SimulationType.UNIT_CIRCLE,
    title: 'Unit Circle',
    description: 'Connect circular motion to Sine waves to understand Trigonometry.',
    icon: 'RefreshCcw',
    color: 'bg-violet-500'
  },
  {
    id: SimulationType.VECTOR_ADDITION,
    title: 'Vector Addition',
    description: 'Visualize 3D vectors and how they combine to form resultants.',
    icon: 'Move',
    color: 'bg-sky-500'
  },
  {
    id: SimulationType.INCLINED_PLANE,
    title: 'Inclined Plane',
    description: 'Study friction and gravitational components on a slope.',
    icon: 'TrendingUp',
    color: 'bg-lime-500'
  },
  {
    id: SimulationType.CENTRIPETAL_FORCE,
    title: 'Centripetal Force',
    description: 'Spin a mass to understand the forces required for circular motion.',
    icon: 'RotateCw',
    color: 'bg-fuchsia-500'
  },
  {
    id: SimulationType.LORENTZ_FORCE,
    title: 'Lorentz Force',
    description: 'See how magnetic fields affect moving charged particles.',
    icon: 'Magnet',
    color: 'bg-red-600'
  },
  {
    id: SimulationType.SOLID_REVOLUTION,
    title: 'Solids of Revolution',
    description: 'Rotate 2D functions to create 3D volumes (Calculus).',
    icon: 'Database', // Cylinder-ish
    color: 'bg-orange-600'
  },
  {
    id: SimulationType.DOPPLER_EFFECT,
    title: 'Doppler Effect',
    description: 'Observe frequency changes as a sound source moves past you.',
    icon: 'Radio',
    color: 'bg-indigo-600'
  },
  {
    id: SimulationType.ROLLING_RACE,
    title: 'Inertia Race',
    description: 'Race different shapes to see how Moment of Inertia affects acceleration.',
    icon: 'Disc',
    color: 'bg-teal-600'
  },
  {
    id: SimulationType.FRACTAL_GEOMETRY,
    title: 'Fractal Geometry',
    description: 'Dive into recursion and infinite complexity with the Menger Sponge.',
    icon: 'Hexagon',
    color: 'bg-pink-600'
  },
  {
    id: SimulationType.LINEAR_TRANSFORM,
    title: 'Linear Transforms',
    description: 'Manipulate matrices to shear, scale, and rotate 3D space.',
    icon: 'Maximize',
    color: 'bg-cyan-600'
  },
  {
    id: SimulationType.OHMS_LAW,
    title: "Ohm's Law",
    description: 'Build a simple circuit to balance Voltage, Current, and Resistance.',
    icon: 'Battery',
    color: 'bg-yellow-600'
  }
];

interface DashboardProps {
  onSelect: (type: SimulationType) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onSelect }) => {
  // Helper to render icon based on string name
  const renderIcon = (name: string) => {
    switch (name) {
      case 'Rocket': return <Rocket size={48} className="text-white mb-4" />;
      case 'Atom': return <Atom size={48} className="text-white mb-4" />;
      case 'Scale': return <Scale size={48} className="text-white mb-4" />;
      case 'Activity': return <Activity size={48} className="text-white mb-4" />;
      case 'Minimize2': return <Minimize2 size={48} className="text-white mb-4" />;
      case 'Droplet': return <Droplet size={48} className="text-white mb-4" />;
      case 'Waves': return <Waves size={48} className="text-white mb-4" />;
      case 'Zap': return <Zap size={48} className="text-white mb-4" />;
      case 'Eye': return <Eye size={48} className="text-white mb-4" />;
      case 'BarChart': return <BarChart size={48} className="text-white mb-4" />;
      case 'GitBranch': return <GitBranch size={48} className="text-white mb-4" />;
      case 'Wind': return <Wind size={48} className="text-white mb-4" />;
      case 'Grid3x3': return <Grid3x3 size={48} className="text-white mb-4" />;
      case 'RefreshCcw': return <RefreshCcw size={48} className="text-white mb-4" />;
      case 'Move': return <Move size={48} className="text-white mb-4" />;
      case 'TrendingUp': return <TrendingUp size={48} className="text-white mb-4" />;
      case 'RotateCw': return <RotateCw size={48} className="text-white mb-4" />;
      case 'Magnet': return <Magnet size={48} className="text-white mb-4" />;
      case 'Database': return <Database size={48} className="text-white mb-4" />;
      case 'Radio': return <Radio size={48} className="text-white mb-4" />;
      case 'Disc': return <Disc size={48} className="text-white mb-4" />;
      case 'Hexagon': return <Hexagon size={48} className="text-white mb-4" />;
      case 'Maximize': return <Maximize size={48} className="text-white mb-4" />;
      case 'Battery': return <Battery size={48} className="text-white mb-4" />;
      default: return null;
    }
  };

  return (
    <div className="h-screen w-full bg-slate-900 overflow-y-auto overflow-x-hidden relative">
      {/* Background Decor - Fixed so it doesn't scroll away */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
         <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
         <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
         <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center min-h-full p-8 md:p-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 mb-4">
            PhysiLab 3D
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Interactive physics simulations for students. Select a laboratory below to begin your experiments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl pb-16">
          {simulations.map((sim) => (
            <div 
              key={sim.id}
              onClick={() => onSelect(sim.id)}
              className="group relative bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-2xl p-8 cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-slate-800 hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]"
            >
              <div className={`absolute top-0 left-0 w-full h-1 ${sim.color} rounded-t-2xl opacity-80`} />
              <div className="flex flex-col items-center text-center">
                <div className={`p-4 rounded-full bg-slate-700/50 group-hover:bg-slate-700 transition-colors mb-4 border border-slate-600 group-hover:border-slate-500`}>
                  {renderIcon(sim.icon)}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{sim.title}</h3>
                <p className="text-slate-400 text-sm">{sim.description}</p>
                
                <div className="mt-6 px-4 py-2 bg-slate-700/50 rounded-lg text-blue-300 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                  Enter Lab &rarr;
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;