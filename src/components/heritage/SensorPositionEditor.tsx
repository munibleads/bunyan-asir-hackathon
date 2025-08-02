import React, { useState, useRef, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, ContactShadows, Html, TransformControls } from '@react-three/drei';
import * as THREE from 'three';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Move, 
  RotateCcw, 
  Save, 
  X,
  Check,
  Edit3
} from 'lucide-react';
import { SensorData } from './SensorSimulation';

interface SensorPositionEditorProps {
  sensors: SensorData[];
  onSensorsUpdate: (sensors: SensorData[]) => void;
  onClose: () => void;
}

// Draggable sensor component
function DraggableSensor({ 
  sensor, 
  onPositionChange,
  isEditing,
  onDragStart,
  onDragEnd
}: { 
  sensor: SensorData;
  onPositionChange: (id: string, position: [number, number, number]) => void;
  isEditing: boolean;
  onDragStart: () => void;
  onDragEnd: () => void;
}) {
  const [position, setPosition] = useState(sensor.position);
  const meshRef = useRef<THREE.Mesh>(null);

  const getSensorColor = (type: string) => {
    switch (type) {
      case 'structural': return '#ef4444';
      case 'environmental': return '#3b82f6';
      case 'visitor': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getSensorIcon = (type: string) => {
    switch (type) {
      case 'structural': return '🏗️';
      case 'environmental': return '🌡️';
      case 'visitor': return '👥';
      default: return '📡';
    }
  };

  const handleDrag = useCallback((event: any) => {
    if (meshRef.current) {
      const newPosition: [number, number, number] = [
        meshRef.current.position.x,
        meshRef.current.position.y,
        meshRef.current.position.z
      ];
      setPosition(newPosition);
      onPositionChange(sensor.id, newPosition);
    }
  }, [sensor.id, onPositionChange]);

  const handleDragStart = useCallback(() => {
    onDragStart();
  }, [onDragStart]);

  const handleDragEnd = useCallback(() => {
    onDragEnd();
  }, [onDragEnd]);

  return (
    <group position={position}>
             {/* Sensor sphere */}
       <mesh 
         ref={meshRef}
         onClick={(e) => e.stopPropagation()}
         onPointerDown={(e) => {
           e.stopPropagation();
           if (isEditing) {
             onDragStart();
           }
         }}
         onPointerUp={(e) => {
           e.stopPropagation();
           if (isEditing) {
             onDragEnd();
           }
         }}
       >
         <sphereGeometry args={[0.12, 16, 16]} />
         <meshStandardMaterial 
           color={getSensorColor(sensor.type)} 
           emissive={isEditing ? getSensorColor(sensor.type) : '#000000'}
           emissiveIntensity={isEditing ? 0.4 : 0}
         />
       </mesh>
      
      {/* Sensor label */}
      <Html position={[0, 0.25, 0]} center>
        <div className="bg-background/95 backdrop-blur-sm rounded-lg px-3 py-2 text-sm border shadow-lg">
          <div className="flex items-center gap-2">
            <span>{getSensorIcon(sensor.type)}</span>
            <span className="font-medium">{sensor.name}</span>
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            {sensor.description}
          </div>
          <Badge 
            variant={sensor.priority === 'high' ? 'destructive' : sensor.priority === 'medium' ? 'default' : 'secondary'}
            className="text-xs mt-2"
          >
            {sensor.priority}
          </Badge>
          {isEditing && (
            <div className="flex items-center gap-1 mt-2 text-xs text-blue-600">
              <Move className="h-3 w-3" />
              <span>Drag to reposition</span>
            </div>
          )}
        </div>
      </Html>
      
             {/* Transform controls for precise editing */}
       {isEditing && (
         <TransformControls
           object={meshRef.current!}
           mode="translate"
           onObjectChange={handleDrag}
         />
       )}
    </group>
  );
}

// Castle model for reference
function CastleModel() {
  const { scene } = useGLTF('/pembroke_castle.glb');
  return <primitive object={scene} scale={0.5} position={[0, -1, 0]} />;
}

// Custom OrbitControls with drag state management
function ControlledOrbitControls({ isDragging }: { isDragging: boolean }) {
  const controlsRef = useRef<any>(null);
  
  useFrame(() => {
    if (controlsRef.current) {
      controlsRef.current.enabled = !isDragging;
    }
  });

  return (
    <OrbitControls 
      ref={controlsRef}
      enablePan={!isDragging}
      enableZoom={!isDragging}
      enableRotate={!isDragging}
      minDistance={2}
      maxDistance={10}
    />
  );
}

const SensorPositionEditor: React.FC<SensorPositionEditorProps> = ({
  sensors,
  onSensorsUpdate,
  onClose
}) => {
  const [editingSensorId, setEditingSensorId] = useState<string | null>(null);
  const [editedSensors, setEditedSensors] = useState<SensorData[]>(sensors);
  const [isDragging, setIsDragging] = useState(false);

  const handlePositionChange = useCallback((id: string, position: [number, number, number]) => {
    setEditedSensors(prev => 
      prev.map(sensor => 
        sensor.id === id 
          ? { ...sensor, position } 
          : sensor
      )
    );
  }, []);

  const handleSave = useCallback(() => {
    onSensorsUpdate(editedSensors);
    onClose();
  }, [editedSensors, onSensorsUpdate, onClose]);

  const handleCancel = useCallback(() => {
    setEditedSensors(sensors);
    onClose();
  }, [sensors, onClose]);

  const handleResetPositions = useCallback(() => {
    // Reset to original positions
    setEditedSensors(sensors);
  }, [sensors]);

  const handleEditSensor = useCallback((id: string) => {
    setEditingSensorId(editingSensorId === id ? null : id);
  }, [editingSensorId]);

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-semibold text-foreground">
              3D Sensor Position Editor
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Drag sensors to reposition them on the castle model
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleResetPositions}
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCancel}
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleSave}
            >
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* 3D Editor */}
          <div className="lg:col-span-3">
            <div className="h-96 w-full rounded-lg overflow-hidden border">
              <Canvas
                camera={{ position: [0, 2, 5], fov: 50 }}
                style={{ background: '#ffffff' }}
              >
                <ambientLight intensity={0.6} />
                <directionalLight 
                  position={[10, 10, 5]} 
                  intensity={1}
                  castShadow
                />
                
                {/* Castle model */}
                <CastleModel />
                
                {/* Render sensors */}
                                 {editedSensors.map((sensor) => (
                   <DraggableSensor
                     key={sensor.id}
                     sensor={sensor}
                     onPositionChange={handlePositionChange}
                     isEditing={editingSensorId === sensor.id}
                     onDragStart={() => setIsDragging(true)}
                     onDragEnd={() => setIsDragging(false)}
                   />
                 ))}
                
                <Environment preset="sunset" />
                <ContactShadows 
                  position={[0, -1.4, 0]} 
                  opacity={0.4} 
                  scale={10} 
                  blur={1.5} 
                  far={4.5} 
                />
                                 <ControlledOrbitControls isDragging={isDragging} />
              </Canvas>
            </div>
          </div>

          {/* Control Panel */}
          <div className="space-y-4">
                         {/* Instructions */}
             <div>
               <h3 className="font-semibold mb-2">Instructions</h3>
               <div className="text-xs text-muted-foreground space-y-1">
                 <p>• Click on a sensor to enable editing</p>
                 <p>• Use the transform controls to drag sensors</p>
                 <p>• Use mouse to rotate, zoom, and pan camera</p>
                 <p>• Click "Edit" to toggle transform controls</p>
                 {isDragging && (
                   <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded text-blue-700">
                     <p className="font-medium">🔄 Dragging sensor...</p>
                     <p className="text-xs">Camera controls disabled</p>
                   </div>
                 )}
               </div>
             </div>

            {/* Sensor List */}
            <div>
              <h3 className="font-semibold mb-2">Sensors ({editedSensors.length})</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {editedSensors.map((sensor) => (
                  <div
                    key={sensor.id}
                    className={`p-2 rounded-lg border cursor-pointer transition-colors ${
                      editingSensorId === sensor.id 
                        ? 'bg-blue-50 border-blue-200' 
                        : 'bg-background border-border hover:bg-muted'
                    }`}
                    onClick={() => handleEditSensor(sensor.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">
                          {sensor.type === 'structural' ? '🏗️' : 
                           sensor.type === 'environmental' ? '🌡️' : '👥'}
                        </span>
                        <div>
                          <div className="font-medium text-sm">{sensor.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {sensor.type}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Badge 
                          variant={sensor.priority === 'high' ? 'destructive' : sensor.priority === 'medium' ? 'default' : 'secondary'}
                          className="text-xs"
                        >
                          {sensor.priority}
                        </Badge>
                        {editingSensorId === sensor.id && (
                          <Check className="h-4 w-4 text-blue-600" />
                        )}
                      </div>
                    </div>
                    {editingSensorId === sensor.id && (
                      <div className="mt-2 text-xs text-blue-600">
                        <div className="flex items-center gap-1">
                          <Edit3 className="h-3 w-3" />
                          <span>Editing - drag to reposition</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Position Info */}
            {editingSensorId && (
              <div>
                <h3 className="font-semibold mb-2">Position Info</h3>
                <div className="text-xs space-y-1">
                  {(() => {
                    const sensor = editedSensors.find(s => s.id === editingSensorId);
                    if (!sensor) return null;
                    return (
                      <>
                        <div className="flex justify-between">
                          <span>X:</span>
                          <span className="font-mono">{sensor.position[0].toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Y:</span>
                          <span className="font-mono">{sensor.position[1].toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Z:</span>
                          <span className="font-mono">{sensor.position[2].toFixed(2)}</span>
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Preload the model
useGLTF.preload('/pembroke_castle.glb');

export default SensorPositionEditor; 