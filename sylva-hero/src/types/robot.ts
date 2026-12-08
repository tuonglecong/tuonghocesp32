export interface RobotPartInfo {
  id: string;
  name: string;
  codeName: string;
  category: 'chassis' | 'electronics' | 'actuator' | 'power' | 'sensor';
  role: string;
  specs: { [key: string]: string };
  location: string;
  relatedSectionId: string;
  description: string;
}

export type CameraPreset = 'front' | 'back' | 'left' | 'right' | 'top' | 'perspective';

export interface PIDParameters {
  kp: number;
  ki: number;
  kd: number;
}

export interface SimulationState {
  isRunning: boolean;
  pitch: number; // in degrees (-45 to +45)
  pitchRate: number; // in deg/s (gyro reading)
  motorPwm: number; // in % (-100% to +100%)
  position: number; // displacement along track
  isFallen: boolean;
  integral: number;
  lastError: number;
}
