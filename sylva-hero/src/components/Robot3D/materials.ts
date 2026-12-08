import * as THREE from 'three';

// Shared materials for realistic lab robot rendering
export const materials = {
  aluminumPlate: new THREE.MeshStandardMaterial({
    color: '#8a99a8',
    metalness: 0.85,
    roughness: 0.25,
    envMapIntensity: 1.2
  }),
  aluminumEdge: new THREE.MeshStandardMaterial({
    color: '#a0b0c0',
    metalness: 0.9,
    roughness: 0.2
  }),
  brass: new THREE.MeshStandardMaterial({
    color: '#d4af37',
    metalness: 0.88,
    roughness: 0.28
  }),
  steelScrew: new THREE.MeshStandardMaterial({
    color: '#d0d8e0',
    metalness: 0.95,
    roughness: 0.15
  }),
  rubberTire: new THREE.MeshStandardMaterial({
    color: '#1a1d20',
    roughness: 0.88,
    metalness: 0.08
  }),
  wheelRim: new THREE.MeshStandardMaterial({
    color: '#38bdf8',
    metalness: 0.75,
    roughness: 0.3
  }),
  motorBody: new THREE.MeshStandardMaterial({
    color: '#cbd5e1',
    metalness: 0.8,
    roughness: 0.3
  }),
  motorGearbox: new THREE.MeshStandardMaterial({
    color: '#94a3b8',
    metalness: 0.7,
    roughness: 0.35
  }),
  pcbBlack: new THREE.MeshStandardMaterial({
    color: '#14171f',
    roughness: 0.55,
    metalness: 0.15
  }),
  pcbBlue: new THREE.MeshStandardMaterial({
    color: '#1e40af',
    roughness: 0.5,
    metalness: 0.2
  }),
  pcbRed: new THREE.MeshStandardMaterial({
    color: '#b91c1c',
    roughness: 0.5,
    metalness: 0.2
  }),
  metalShield: new THREE.MeshStandardMaterial({
    color: '#e2e8f0',
    metalness: 0.95,
    roughness: 0.18
  }),
  chipBlack: new THREE.MeshStandardMaterial({
    color: '#0f172a',
    roughness: 0.4,
    metalness: 0.3
  }),
  goldPins: new THREE.MeshStandardMaterial({
    color: '#fbbf24',
    metalness: 0.9,
    roughness: 0.2
  }),
  batteryShrink: new THREE.MeshStandardMaterial({
    color: '#10b981',
    roughness: 0.45,
    metalness: 0.1
  }),
  switchBody: new THREE.MeshStandardMaterial({
    color: '#0f172a',
    roughness: 0.6,
    metalness: 0.1
  }),
  switchActuator: new THREE.MeshStandardMaterial({
    color: '#ef4444',
    roughness: 0.4,
    metalness: 0.1
  }),
  wireRed: new THREE.MeshStandardMaterial({
    color: '#ef4444',
    roughness: 0.5,
    metalness: 0.1
  }),
  wireBlack: new THREE.MeshStandardMaterial({
    color: '#1e293b',
    roughness: 0.5,
    metalness: 0.1
  }),
  wireYellow: new THREE.MeshStandardMaterial({
    color: '#facc15',
    roughness: 0.5,
    metalness: 0.1
  }),
  wireBlue: new THREE.MeshStandardMaterial({
    color: '#3b82f6',
    roughness: 0.5,
    metalness: 0.1
  }),
  highlightGlow: new THREE.MeshStandardMaterial({
    color: '#5eead4',
    emissive: '#2dd4bf',
    emissiveIntensity: 0.8,
    metalness: 0.5,
    roughness: 0.2
  })
};
