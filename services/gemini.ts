import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { SimulationType } from '../types';

let ai: GoogleGenAI | null = null;

// Initialize AI client safely
try {
  // Check if process is defined to avoid ReferenceError in some browser environments
  const apiKey = (typeof process !== 'undefined' && process.env) ? process.env.API_KEY : null;
  
  if (apiKey) {
    ai = new GoogleGenAI({ apiKey });
  } else {
    console.warn("API_KEY not found in environment.");
  }
} catch (error) {
  console.error("Failed to initialize GoogleGenAI", error);
}

const SYSTEM_INSTRUCTIONS = {
  [SimulationType.PROJECTILE]: "You are a physics tutor explaining Projectile Motion. Focus on concepts like initial velocity, launch angle, gravity, parabolic trajectory, and maximum height/range. Keep answers concise.",
  [SimulationType.ORBIT]: "You are an astronomy tutor explaining Orbital Mechanics. Focus on gravity, orbits, elliptical paths, and Kepler's laws. Keep answers concise.",
  [SimulationType.PENDULUM]: "You are a physics tutor explaining Pendulums. Focus on period, frequency, string length, and gravity. Keep answers concise.",
  [SimulationType.SPRING]: "You are a physics tutor explaining Hooke's Law and Simple Harmonic Motion. Focus on spring constant, damping, and energy. Keep answers concise.",
  [SimulationType.COLLISION]: "You are a physics tutor explaining Momentum and Collisions. Focus on conservation of momentum and energy. Keep answers concise.",
  [SimulationType.BUOYANCY]: "You are a physics tutor explaining Archimedes' Principle. Focus on density, displacement, and buoyant force. Keep answers concise.",
  [SimulationType.WAVE]: "You are a physics tutor explaining Wave Interference. Focus on superposition, constructive/destructive interference. Keep answers concise.",
  [SimulationType.ELECTRIC_FIELD]: "You are a physics tutor explaining Electric Fields. Focus on Coulomb's law, charges, and field lines. Keep answers concise.",
  [SimulationType.OPTICS]: "You are a physics tutor explaining Optics. Focus on refraction, Snell's Law, and index of refraction. Keep answers concise.",
  [SimulationType.RIEMANN_SUM]: "You are a math tutor explaining Integral Calculus. Focus on approximating area under a curve using rectangles (Riemann Sums) and how it leads to the definite integral.",
  [SimulationType.DOUBLE_PENDULUM]: "You are a physics tutor explaining Chaos Theory. Focus on how small changes in initial conditions lead to unpredictable outcomes (Butterfly Effect).",
  [SimulationType.IDEAL_GAS]: "You are a physics tutor explaining Thermodynamics. Focus on the Ideal Gas Law (PV=nRT), temperature as kinetic energy, and pressure.",
  [SimulationType.GALTON_BOARD]: "You are a statistics tutor explaining Probability. Focus on the Normal Distribution (Bell Curve) and how random events average out.",
  [SimulationType.UNIT_CIRCLE]: "You are a math tutor explaining Trigonometry. Focus on the relationship between the unit circle, sine, cosine, and periodic motion.",
  [SimulationType.VECTOR_ADDITION]: "You are a math tutor explaining Vectors. Focus on vector components, head-to-tail addition, and resultant vectors.",
  [SimulationType.INCLINED_PLANE]: "You are a physics tutor explaining Forces. Focus on gravity components, normal force, friction, and net force on a slope.",
  [SimulationType.CENTRIPETAL_FORCE]: "You are a physics tutor explaining Circular Motion. Focus on centripetal force, velocity, and why an inward force is needed to turn.",
  [SimulationType.LORENTZ_FORCE]: "You are a physics tutor explaining Electromagnetism. Focus on the magnetic force on moving charges (Right Hand Rule).",
  [SimulationType.SOLID_REVOLUTION]: "You are a math tutor explaining Calculus volumes. Focus on how rotating a 2D area creates a 3D volume.",
  [SimulationType.DOPPLER_EFFECT]: "You are a physics tutor explaining the Doppler Effect. Focus on how the observed frequency changes when a source moves relative to an observer.",
  [SimulationType.ROLLING_RACE]: "You are a physics tutor explaining Moment of Inertia. Focus on how mass distribution affects angular acceleration (Sphere vs Ring vs Cylinder).",
  [SimulationType.FRACTAL_GEOMETRY]: "You are a math tutor explaining Fractals. Focus on self-similarity, recursion, and how finite volumes can have infinite surface area (Menger Sponge).",
  [SimulationType.LINEAR_TRANSFORM]: "You are a math tutor explaining Linear Algebra. Focus on how matrices transform space (scaling, shearing, rotation) and basis vectors.",
  [SimulationType.OHMS_LAW]: "You are a physics tutor explaining Electricity. Focus on the relationship between Voltage, Current, and Resistance (V=IR) and Power.",
  [SimulationType.NONE]: "You are a helpful science tutor."
};

export const askAiTutor = async (
  prompt: string, 
  simulationType: SimulationType,
  contextData: string
): Promise<string> => {
  if (!ai) return "AI Assistant is not configured (Missing API Key).";

  try {
    const systemInstruction = SYSTEM_INSTRUCTIONS[simulationType];
    const fullPrompt = `Context: The student is currently interacting with a ${simulationType} simulation. 
    Current Simulation Data: ${contextData}.
    
    Student Question: ${prompt}`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "I couldn't generate an answer right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the physics lab network right now.";
  }
};