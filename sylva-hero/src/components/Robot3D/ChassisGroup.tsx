import React from 'react';
import * as THREE from 'three';
import { materials } from './materials';

interface ChassisGroupProps {
  selectedPart: string | null;
  onSelectPart: (partId: string) => void;
  explodeFactor: number;
  visibleChassis: boolean;
  visibleStandoffs: boolean;
}

export const ChassisGroup: React.FC<ChassisGroupProps> = ({
  selectedPart,
  onSelectPart,
  explodeFactor,
  visibleChassis,
  visibleStandoffs
}) => {
  const getMat = (partId: string, defaultMat: THREE.Material) => {
    return selectedPart === partId ? materials.highlightGlow : defaultMat;
  };

  const topPlateOffset = 1.0 * explodeFactor;
  const middlePlateOffset = 0.45 * explodeFactor;

  return (
    <>
      {visibleChassis && (
        <group onClick={(e) => { e.stopPropagation(); onSelectPart('chassis'); }}>
          {/* Bottom Plate */}
          <mesh position={[0, 0.85, 0]} castShadow receiveShadow material={getMat('chassis', materials.aluminumPlate)}>
            <boxGeometry args={[1.3, 0.04, 0.8]} />
          </mesh>

          {/* Middle Plate */}
          <mesh position={[0, 1.65 + middlePlateOffset, 0]} castShadow receiveShadow material={getMat('chassis', materials.aluminumPlate)}>
            <boxGeometry args={[1.3, 0.04, 0.8]} />
          </mesh>

          {/* Top Plate */}
          <mesh position={[0, 2.45 + topPlateOffset, 0]} castShadow receiveShadow material={getMat('chassis', materials.aluminumPlate)}>
            <boxGeometry args={[1.3, 0.04, 0.8]} />
          </mesh>

          {/* Chamfered decorative edges */}
          <mesh position={[0, 0.85, 0.41]} material={materials.aluminumEdge}>
            <boxGeometry args={[1.3, 0.042, 0.02]} />
          </mesh>
          <mesh position={[0, 1.65 + middlePlateOffset, 0.41]} material={materials.aluminumEdge}>
            <boxGeometry args={[1.3, 0.042, 0.02]} />
          </mesh>
          <mesh position={[0, 2.45 + topPlateOffset, 0.41]} material={materials.aluminumEdge}>
            <boxGeometry args={[1.3, 0.042, 0.02]} />
          </mesh>
        </group>
      )}

      {visibleStandoffs && (
        <group onClick={(e) => { e.stopPropagation(); onSelectPart('standoffs'); }}>
          {/* 4 Lower Standoffs */}
          {[[-0.55, -0.3], [0.55, -0.3], [-0.55, 0.3], [0.55, 0.3]].map(([x, z], i) => (
            <mesh key={`low-${i}`} position={[x, 1.25 + middlePlateOffset * 0.5, z]} material={getMat('standoffs', materials.brass)}>
              <cylinderGeometry args={[0.025, 0.025, 0.76 + middlePlateOffset, 6]} />
            </mesh>
          ))}

          {/* 4 Upper Standoffs */}
          {[[-0.55, -0.3], [0.55, -0.3], [-0.55, 0.3], [0.55, 0.3]].map(([x, z], i) => (
            <mesh key={`high-${i}`} position={[x, 2.05 + (topPlateOffset + middlePlateOffset) * 0.5, z]} material={getMat('standoffs', materials.brass)}>
              <cylinderGeometry args={[0.025, 0.025, 0.76 + (topPlateOffset - middlePlateOffset), 6]} />
            </mesh>
          ))}

          {/* M3 Screws on Top Plate */}
          {[[-0.55, -0.3], [0.55, -0.3], [-0.55, 0.3], [0.55, 0.3]].map(([x, z], i) => (
            <mesh key={`scr-${i}`} position={[x, 2.48 + topPlateOffset, z]} material={materials.steelScrew}>
              <cylinderGeometry args={[0.035, 0.035, 0.03, 12]} />
            </mesh>
          ))}
        </group>
      )}
    </>
  );
};
