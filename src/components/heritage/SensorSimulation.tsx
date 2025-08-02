import React, { useState, useRef, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, ContactShadows, Html } from '@react-three/drei';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Eye, 
  Thermometer, 
  Wifi, 
  MapPin, 
  Trash2, 
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import SensorRecommendationService, { SensorRecommendation } from './SensorRecommendationService';
import SensorPositionEditor from './SensorPositionEditor';

export interface SensorData {
  id: string;
  type: 'structural' | 'environmental' | 'visitor';
  position: [number, number, number];
  name: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  aiRecommended: boolean;
}

// Fixed sensor positions and data
const FIXED_SENSORS: SensorData[] = [
  {
    id: 'sensor-1',
    type: 'structural',
    position: [-3.5, 0.5, -2.5],
    name: 'Civil Structure Sensor',
    description: 'Monitors foundation stability',
    priority: 'high',
    aiRecommended: true
  },
  {
    id: 'sensor-2',
    type: 'structural',
    position: [3.5, 0.3, -2.0],
    name: 'Wall Integrity Sensor',
    description: 'Monitors wall integrity',
    priority: 'high',
    aiRecommended: true
  },
  {
    id: 'sensor-3',
    type: 'environmental',
    position: [0, 1.5, -3.5],
    name: 'Humidity Sensor',
    description: 'Monitors temperature and humidity',
    priority: 'medium',
    aiRecommended: true
  },
  {
    id: 'sensor-4',
    type: 'environmental',
    position: [-3.0, 0.4, 2.5],
    name: 'Air Quality Sensor',
    description: 'Monitors air quality',
    priority: 'medium',
    aiRecommended: true
  },
  {
    id: 'sensor-5',
    type: 'visitor',
    position: [3.0, 0.2, 3.0],
    name: 'Visitor Counter Sensor',
    description: 'Monitors visitor traffic',
    priority: 'low',
    aiRecommended: true
  },
  {
    id: 'sensor-6',
    type: 'visitor',
    position: [-1.5, 0.8, 1.5],
    name: 'Behavior Analysis Sensor',
    description: 'Monitors visitor behavior',
    priority: 'low',
    aiRecommended: true
  }
];


// Sensor marker component for 3D scene
function SensorMarker({ 
  sensor, 
  onRemove, 
  isSelected, 
  onClick 
}: { 
  sensor: SensorData; 
  onRemove: (id: string) => void;
  isSelected: boolean;
  onClick: () => void;
}) {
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

  return (
    <group position={sensor.position}>
      {/* Sensor sphere */}
      <mesh onClick={onClick}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial 
          color={getSensorColor(sensor.type)} 
          emissive={isSelected ? getSensorColor(sensor.type) : '#000000'}
          emissiveIntensity={isSelected ? 0.3 : 0}
        />
      </mesh>
      
      {/* Sensor label */}
      <Html position={[0, 0.2, 0]} center>
        <div className="bg-background/90 backdrop-blur-sm rounded-md px-2 py-1 text-xs border shadow-lg">
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-1">
              <span>{getSensorIcon(sensor.type)}</span>
              <Badge 
                variant={sensor.priority === 'high' ? 'destructive' : sensor.priority === 'medium' ? 'default' : 'secondary'}
                className="text-xs px-1 py-0"
              >
                {sensor.priority}
              </Badge>
            </div>
            <div className="text-xs font-medium text-center max-w-24">
              {sensor.name}
            </div>
          </div>
        </div>
      </Html>
      
      {/* Remove button */}
      {isSelected && (
        <Html position={[0.15, 0, 0]}>
          <Button
            size="sm"
            variant="destructive"
            onClick={(e) => {
              e.stopPropagation();
              onRemove(sensor.id);
            }}
            className="w-6 h-6 p-0"
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </Html>
      )}
    </group>
  );
}

// AI recommendation marker
function AIRecommendationMarker({ 
  recommendation, 
  onPlace 
}: { 
  recommendation: SensorRecommendation;
  onPlace: (recommendation: SensorRecommendation) => void;
}) {
  const getRecommendationColor = (type: string) => {
    switch (type) {
      case 'structural': return '#fca5a5';
      case 'environmental': return '#93c5fd';
      case 'visitor': return '#6ee7b7';
      default: return '#d1d5db';
    }
  };

  return (
    <group position={recommendation.position}>
      {/* Pulsing recommendation sphere */}
      <mesh onClick={() => onPlace(recommendation)}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial 
          color={getRecommendationColor(recommendation.type)}
          transparent
          opacity={0.7}
        />
      </mesh>
      
      {/* Recommendation label */}
      <Html position={[0, 0.15, 0]} center>
        <div className="bg-yellow-100/90 backdrop-blur-sm rounded-lg px-2 py-1 text-xs border shadow-lg">
          <div className="flex items-center gap-1">
            <span>🤖</span>
            <span className="font-medium">AI Suggested</span>
          </div>
          <div className="text-xs text-muted-foreground mt-1 max-w-32">
            {recommendation.reasoning}
          </div>
        </div>
      </Html>
    </group>
  );
}

// Castle model component
function CastleModel() {
  const { scene } = useGLTF('/pembroke_castle.glb');
  return <primitive object={scene} scale={0.5} position={[0, -1, 0]} />;
}

// Sensor markers component
function SensorMarkers({ 
  sensors, 
  onSensorClick, 
  onRemoveSensor, 
  selectedSensorId 
}: {
  sensors: SensorData[];
  onSensorClick: (id: string) => void;
  onRemoveSensor: (id: string) => void;
  selectedSensorId: string | null;
}) {
  return (
    <>
      {sensors.map((sensor) => (
        <SensorMarker
          key={sensor.id}
          sensor={sensor}
          onRemove={onRemoveSensor}
          isSelected={selectedSensorId === sensor.id}
          onClick={() => onSensorClick(sensor.id)}
        />
      ))}
    </>
  );
}



const SensorSimulation: React.FC = () => {
  const { t, language } = useLanguage();
  const [sensors, setSensors] = useState<SensorData[]>(FIXED_SENSORS);
  const [recommendations, setRecommendations] = useState<SensorRecommendation[]>([]);
  const [selectedSensorId, setSelectedSensorId] = useState<string | null>(null);
  const [simulationMode, setSimulationMode] = useState<'placement' | 'analysis'>('analysis');
  const [selectedSensorType, setSelectedSensorType] = useState<'structural' | 'environmental' | 'visitor'>('structural');
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [costAnalysis, setCostAnalysis] = useState<any>(null);
  const [showPositionEditor, setShowPositionEditor] = useState(false);

  // Generate cost analysis on mount
  React.useEffect(() => {
    setCostAnalysis(SensorRecommendationService.getCostBenefitAnalysis([]));
  }, []);

  const handleSensorClick = useCallback((id: string) => {
    setSelectedSensorId(selectedSensorId === id ? null : id);
  }, [selectedSensorId]);

  const handleRemoveSensor = useCallback((id: string) => {
    setSensors(prev => prev.filter(s => s.id !== id));
    setSelectedSensorId(null);
  }, []);

  const handleSensorsUpdate = useCallback((updatedSensors: SensorData[]) => {
    setSensors(updatedSensors);
  }, []);

  const getSensorStats = () => {
    const total = sensors.length;
    const structural = sensors.filter(s => s.type === 'structural').length;
    const environmental = sensors.filter(s => s.type === 'environmental').length;
    const visitor = sensors.filter(s => s.type === 'visitor').length;
    const aiPlaced = sensors.filter(s => s.aiRecommended).length;

    return { total, structural, environmental, visitor, aiPlaced };
  };

  const stats = getSensorStats();

  return (
    <Card className="w-full">
      <CardHeader className="pb-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <CardTitle className="text-2xl font-bold text-foreground">
              {t('sensorSimulation') || 'Sensor Simulation'}
            </CardTitle>
            <p className="text-base text-muted-foreground leading-relaxed">
              {t('sensorSimulationDesc') || 'Place sensors and analyze coverage for optimal monitoring'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSensors(FIXED_SENSORS)}
              className="px-4 py-2"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              {language === 'ar' ? 'إعادة تعيين' : 'Reset'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowPositionEditor(true)}
              className="px-4 py-2"
            >
              <MapPin className="h-4 w-4 mr-2" />
              {language === 'ar' ? 'محرر المواقع' : 'Position Editor'}
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* 3D Viewer */}
          <div className="lg:col-span-3">
            <div className="h-[600px] w-full rounded-xl overflow-hidden border shadow-lg">
              <Canvas
                camera={{ position: [0, 8, 30], fov: 30 }}
                style={{ background: '#ffffff' }}
              >
                <ambientLight intensity={0.6} />
                <directionalLight 
                  position={[10, 10, 5]} 
                  intensity={1}
                  castShadow
                />
                <CastleModel />
                {!showPositionEditor && (
                  <SensorMarkers
                    sensors={sensors}
                    onSensorClick={handleSensorClick}
                    onRemoveSensor={handleRemoveSensor}
                    selectedSensorId={selectedSensorId}
                  />
                )}
                <Environment preset="sunset" />
                <ContactShadows 
                  position={[0, -1.4, 0]} 
                  opacity={0.4} 
                  scale={10} 
                  blur={1.5} 
                  far={4.5} 
                />
                <OrbitControls 
                  enablePan={true}
                  enableZoom={true}
                  enableRotate={true}
                  minDistance={5}
                  maxDistance={50}
                />
              </Canvas>
            </div>
          </div>

          {/* Control Panel */}
          <div className="space-y-6">
            {/* Fixed Sensor Configuration */}
            <Card className="p-4">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground">
                  {language === 'ar' ? 'تكوين المستشعرات' : 'Sensor Configuration'}
                </h3>
                <div className="text-sm text-muted-foreground leading-relaxed">
                  {language === 'ar' ? '6 مستشعرات' : '6 Sensors'}
                </div>
              </div>
            </Card>

            {/* Statistics */}
            <Card className="p-4">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">
                  {language === 'ar' ? 'الإحصائيات' : 'Statistics'}
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="font-medium">
                      {language === 'ar' ? 'إجمالي المستشعرات:' : 'Total Sensors:'}
                    </span>
                    <Badge variant="outline" className="px-2 py-1">
                      {stats.total}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="font-medium">
                      {language === 'ar' ? 'هيكلية:' : 'Structural:'}
                    </span>
                    <Badge variant="destructive" className="px-2 py-1">
                      {stats.structural}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="font-medium">
                      {language === 'ar' ? 'بيئية:' : 'Environmental:'}
                    </span>
                    <Badge variant="default" className="px-2 py-1">
                      {stats.environmental}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="font-medium">
                      {language === 'ar' ? 'زوار:' : 'Visitor:'}
                    </span>
                    <Badge variant="secondary" className="px-2 py-1">
                      {stats.visitor}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium">
                      {language === 'ar' ? 'موضوعة بالذكاء الاصطناعي:' : 'AI Placed:'}
                    </span>
                    <Badge variant="outline" className="px-2 py-1">
                      {stats.aiPlaced}
                    </Badge>
                  </div>
                </div>
              </div>
            </Card>

            {/* Cost Analysis */}
            {costAnalysis && (
              <Card className="p-4">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">
                    {language === 'ar' ? 'تحليل التكلفة' : 'Cost Analysis'}
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between items-center py-2 border-b border-border/50">
                      <span className="font-medium">
                        {language === 'ar' ? 'التكلفة الإجمالية:' : 'Total Cost:'}
                      </span>
                      <Badge variant="outline" className="px-2 py-1">
                        ${costAnalysis.totalCost.toLocaleString()}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border/50">
                      <span className="font-medium">
                        {language === 'ar' ? 'متوسط التغطية:' : 'Avg Coverage:'}
                      </span>
                      <Badge variant="default" className="px-2 py-1">
                        {(costAnalysis.avgCoverage * 100).toFixed(1)}%
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border/50">
                      <span className="font-medium">
                        {language === 'ar' ? 'أولوية عالية:' : 'High Priority:'}
                      </span>
                      <Badge variant="destructive" className="px-2 py-1">
                        {costAnalysis.highPriorityCount}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border/50">
                      <span className="font-medium">
                        {language === 'ar' ? 'العائد لكل 1K$:' : 'ROI per $1K:'}
                      </span>
                      <Badge variant="secondary" className="px-2 py-1">
                        {costAnalysis.roi.toFixed(1)}%
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="font-medium">
                        {language === 'ar' ? 'التوفير المتوقع:' : 'Est. Savings:'}
                      </span>
                      <Badge variant="outline" className="px-2 py-1">
                        ${costAnalysis.estimatedSavings.toLocaleString()}
                      </Badge>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Instructions */}
            <Card className="p-4 bg-muted/30">
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-foreground">
                  {language === 'ar' ? 'التعليمات' : 'Instructions'}
                </h4>
                <div className="text-xs text-muted-foreground space-y-2 leading-relaxed">
                  <p className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    {language === 'ar' ? '6 مستشعرات ثابتة في مواقع محددة مسبقاً' : '6 fixed sensors at predefined positions'}
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    {language === 'ar' ? 'انقر على المستشعرات لتحديدها' : 'Click on sensors to select them'}
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    {language === 'ar' ? 'استخدم الماوس للدوران والتكبير والتحريك' : 'Use mouse to rotate, zoom, and pan'}
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    {language === 'ar' ? 'استخدم محرر المواقع لتعديل بيانات المستشعرات' : 'Use Position Editor to modify sensor data'}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </CardContent>
      
      {/* Position Editor Modal */}
      {showPositionEditor && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-background rounded-lg shadow-lg w-full max-w-7xl mx-4 max-h-[90vh] overflow-hidden">
            <SensorPositionEditor
              sensors={sensors}
              onSensorsUpdate={handleSensorsUpdate}
              onClose={() => setShowPositionEditor(false)}
            />
          </div>
        </div>
      )}
    </Card>
  );
};

// Preload the model
useGLTF.preload('/pembroke_castle.glb');

export default SensorSimulation; 