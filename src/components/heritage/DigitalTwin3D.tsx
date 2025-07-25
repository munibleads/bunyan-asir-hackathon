import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Html } from '@react-three/drei';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Box,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Eye,
  AlertTriangle,
  Droplets,
  Thermometer,
  Activity
} from 'lucide-react';
import * as THREE from 'three';

// Heritage Building Component - Simulates a traditional mud building
const HeritageBuilding: React.FC<{ showAnnotations: boolean }> = ({ showAnnotations }) => {
  const buildingRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (buildingRef.current && !showAnnotations) {
      buildingRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group ref={buildingRef}>
      {/* Main Building Structure */}
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[2, 1, 2]} />
        <meshStandardMaterial color="#8B7355" roughness={0.8} />
      </mesh>
      
      {/* Upper Floor */}
      <mesh position={[0, 1.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 0.5, 1.8]} />
        <meshStandardMaterial color="#A0926B" roughness={0.8} />
      </mesh>
      
      {/* Roof */}
      <mesh position={[0, 1.8, 0]} castShadow>
        <coneGeometry args={[1.2, 0.6, 4]} />
        <meshStandardMaterial color="#6B5B47" roughness={0.9} />
      </mesh>
      
      {/* Door */}
      <mesh position={[0, 0.2, 1.01]} castShadow>
        <boxGeometry args={[0.3, 0.6, 0.02]} />
        <meshStandardMaterial color="#4A3B28" />
      </mesh>
      
      {/* Windows */}
      <mesh position={[-0.5, 0.7, 1.01]} castShadow>
        <boxGeometry args={[0.2, 0.2, 0.02]} />
        <meshStandardMaterial color="#2D4A3E" />
      </mesh>
      <mesh position={[0.5, 0.7, 1.01]} castShadow>
        <boxGeometry args={[0.2, 0.2, 0.02]} />
        <meshStandardMaterial color="#2D4A3E" />
      </mesh>
      
      {/* Foundation */}
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <boxGeometry args={[2.4, 0.2, 2.4]} />
        <meshStandardMaterial color="#6B5B47" roughness={0.9} />
      </mesh>
    </group>
  );
};

// Sensor Annotation Component
const SensorAnnotation: React.FC<{
  position: [number, number, number];
  type: 'humidity' | 'temperature' | 'damage';
  value: string;
  status: 'normal' | 'warning' | 'critical';
}> = ({ position, type, value, status }) => {
  const getColor = () => {
    switch (status) {
      case 'critical': return '#ef4444';
      case 'warning': return '#eab308';
      default: return '#22c55e';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'humidity': return '💧';
      case 'temperature': return '🌡️';
      case 'damage': return '⚠️';
      default: return '📊';
    }
  };

  return (
    <Html position={position} distanceFactor={10}>
      <div 
        className="bg-white/90 backdrop-blur-sm border rounded-lg px-2 py-1 text-xs shadow-lg pointer-events-none"
        style={{ borderColor: getColor() }}
      >
        <div className="flex items-center gap-1">
          <span>{getIcon()}</span>
          <span className="font-medium">{value}</span>
        </div>
      </div>
    </Html>
  );
};

// Damage Overlay Component
const DamageOverlay: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.15, 16, 16]} />
      <meshBasicMaterial color="#ef4444" transparent opacity={0.5} />
    </mesh>
  );
};

// Main 3D Digital Twin Component
const DigitalTwin3D: React.FC = () => {
  const [showAnnotations, setShowAnnotations] = useState(true);
  const [selectedView, setSelectedView] = useState<'overview' | 'detail'>('overview');
  const controlsRef = useRef<any>(null);

  const resetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  const mockSensorData = [
    {
      position: [-0.8, 0.8, 1.2] as [number, number, number],
      type: 'humidity' as const,
      value: '85%',
      status: 'critical' as const
    },
    {
      position: [0.8, 0.6, 1.2] as [number, number, number],
      type: 'temperature' as const,
      value: '22°C',
      status: 'normal' as const
    },
    {
      position: [0, 1.0, 1.2] as [number, number, number],
      type: 'damage' as const,
      value: 'Crack',
      status: 'warning' as const
    }
  ];

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <Box className="h-5 w-5 text-primary" />
              3D Digital Twin Model
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Al-Yanfa Village - Traditional Mud Building Structure
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={showAnnotations ? "default" : "secondary"}>
              IoT Sensors: {showAnnotations ? 'ON' : 'OFF'}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant={showAnnotations ? "default" : "outline"}
              onClick={() => setShowAnnotations(!showAnnotations)}
            >
              <Eye className="h-4 w-4 mr-1" />
              {showAnnotations ? 'Hide' : 'Show'} Sensors
            </Button>
            <Button size="sm" variant="outline" onClick={resetCamera}>
              <RotateCcw className="h-4 w-4 mr-1" />
              Reset View
            </Button>
          </div>

          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <span>Click & drag to rotate • Scroll to zoom</span>
          </div>
        </div>

        {/* 3D Canvas */}
        <div className="relative w-full h-[500px] bg-gradient-to-b from-sky-100 to-heritage-sand/20 rounded-lg overflow-hidden border">
          <Canvas
            shadows
            camera={{ position: [4, 3, 4], fov: 50 }}
            className="w-full h-full"
          >
            {/* Lighting */}
            <ambientLight intensity={0.6} />
            <directionalLight
              position={[10, 10, 5]}
              intensity={1}
              castShadow
              shadow-mapSize-width={2048}
              shadow-mapSize-height={2048}
            />
            <directionalLight position={[-10, 5, -5]} intensity={0.3} />

            {/* Ground */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
              <planeGeometry args={[10, 10]} />
              <meshStandardMaterial color="#D2B48C" roughness={0.8} />
            </mesh>

            {/* Heritage Building */}
            <HeritageBuilding showAnnotations={showAnnotations} />

            {/* Sensor Annotations */}
            {showAnnotations && mockSensorData.map((sensor, index) => (
              <SensorAnnotation
                key={index}
                position={sensor.position}
                type={sensor.type}
                value={sensor.value}
                status={sensor.status}
              />
            ))}

            {/* Damage Overlays */}
            {showAnnotations && (
              <>
                <DamageOverlay position={[-0.8, 0.8, 1.1]} />
                <DamageOverlay position={[0.2, 1.1, 1.1]} />
              </>
            )}

            {/* Controls */}
            <OrbitControls
              ref={controlsRef}
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              minDistance={2}
              maxDistance={10}
              minPolarAngle={0}
              maxPolarAngle={Math.PI / 2.2}
            />
          </Canvas>

          {/* Overlay Status */}
          {showAnnotations && (
            <div className="absolute top-4 left-4 space-y-2">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                <h4 className="text-sm font-semibold mb-2">Live Sensor Data</h4>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <Droplets className="h-3 w-3 text-heritage-danger" />
                    <span>Humidity: </span>
                    <Badge variant="destructive" className="text-xs py-0">85% Critical</Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Thermometer className="h-3 w-3 text-heritage-success" />
                    <span>Temperature: </span>
                    <Badge variant="secondary" className="text-xs py-0">22°C Normal</Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <AlertTriangle className="h-3 w-3 text-heritage-warning" />
                    <span>Structural: </span>
                    <Badge variant="outline" className="text-heritage-warning border-heritage-warning text-xs py-0">
                      2 Issues
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Model Info */}
          <div className="absolute bottom-4 right-4">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
              <div className="text-xs text-muted-foreground">
                <div className="flex items-center gap-1 mb-1">
                  <Activity className="h-3 w-3" />
                  <span className="font-medium">Real-time 3D Model</span>
                </div>
                <div>Last Updated: 2 min ago</div>
              </div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Model Insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-heritage-danger/30 bg-heritage-danger/5">
            <CardContent className="p-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-heritage-danger" />
                <span className="text-sm font-medium">Critical Areas</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                2 structural issues detected requiring immediate attention
              </p>
            </CardContent>
          </Card>

          <Card className="border-heritage-warning/30 bg-heritage-warning/5">
            <CardContent className="p-3">
              <div className="flex items-center gap-2">
                <Droplets className="h-4 w-4 text-heritage-warning" />
                <span className="text-sm font-medium">Moisture Risk</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                High humidity levels affecting north wall integrity
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/30 bg-primary/5">
            <CardContent className="p-3">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">AI Analysis</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Predictive model shows 15% deterioration risk over 6 months
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            Download 3D Model
          </Button>
          <Button variant="outline" size="sm">
            Generate Report
          </Button>
          <Button variant="outline" size="sm">
            Schedule Inspection
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default DigitalTwin3D;