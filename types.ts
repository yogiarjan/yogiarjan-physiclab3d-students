
export enum SimulationType {
  PROJECTILE = 'PROJECTILE',
  ORBIT = 'ORBIT',
  PENDULUM = 'PENDULUM',
  SPRING = 'SPRING',
  COLLISION = 'COLLISION',
  BUOYANCY = 'BUOYANCY',
  WAVE = 'WAVE',
  ELECTRIC_FIELD = 'ELECTRIC_FIELD',
  OPTICS = 'OPTICS',
  RIEMANN_SUM = 'RIEMANN_SUM',
  DOUBLE_PENDULUM = 'DOUBLE_PENDULUM',
  IDEAL_GAS = 'IDEAL_GAS',
  GALTON_BOARD = 'GALTON_BOARD',
  UNIT_CIRCLE = 'UNIT_CIRCLE',
  VECTOR_ADDITION = 'VECTOR_ADDITION',
  INCLINED_PLANE = 'INCLINED_PLANE',
  CENTRIPETAL_FORCE = 'CENTRIPETAL_FORCE',
  LORENTZ_FORCE = 'LORENTZ_FORCE',
  SOLID_REVOLUTION = 'SOLID_REVOLUTION',
  DOPPLER_EFFECT = 'DOPPLER_EFFECT',
  ROLLING_RACE = 'ROLLING_RACE',
  FRACTAL_GEOMETRY = 'FRACTAL_GEOMETRY',
  LINEAR_TRANSFORM = 'LINEAR_TRANSFORM',
  OHMS_LAW = 'OHMS_LAW',
  NONE = 'NONE'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface SimulationConfig {
  id: SimulationType;
  title: string;
  description: string;
  icon: string; // Lucide icon name placeholder
  color: string;
}
