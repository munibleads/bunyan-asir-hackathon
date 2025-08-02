import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, ContactShadows } from '@react-three/drei';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

function CastleModel() {
  const { scene } = useGLTF('/pembroke_castle.glb');
  return <primitive object={scene} scale={0.5} position={[0, -1, 0]} />;
}

const CastleViewer: React.FC = () => {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-foreground">
          نموذج ثلاثي الأبعاد - قلعة بيمبروك
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          استكشف النموذج التراثي باستخدام الماوس للتدوير والتكبير
        </p>
      </CardHeader>
      <CardContent>
        <div className="h-96 w-full rounded-lg overflow-hidden">
          <Canvas
            camera={{ position: [0, 2, 5], fov: 50 }}
            style={{ background: 'linear-gradient(to bottom, #87CEEB, #98D8E8)' }}
          >
            <ambientLight intensity={0.6} />
            <directionalLight 
              position={[10, 10, 5]} 
              intensity={1}
              castShadow
              shadow-mapSize-width={2048}
              shadow-mapSize-height={2048}
            />
            <Suspense fallback={
              <div className="h-96 w-full flex items-center justify-center bg-gradient-to-b from-blue-200 to-blue-300">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-blue-800">جاري تحميل النموذج...</p>
                </div>
              </div>
            }>
              <CastleModel />
              <Environment preset="sunset" />
              <ContactShadows 
                position={[0, -1.4, 0]} 
                opacity={0.4} 
                scale={10} 
                blur={1.5} 
                far={4.5} 
              />
            </Suspense>
            <OrbitControls 
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              minDistance={2}
              maxDistance={10}
            />
          </Canvas>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
          <span>• اسحب للدوران</span>
          <span>• عجلة الماوس للتكبير</span>
          <span>• انقر بالزر الأيمن للسحب</span>
        </div>
      </CardContent>
    </Card>
  );
};

// Preload the model
useGLTF.preload('/pembroke_castle.glb');

export default CastleViewer; 