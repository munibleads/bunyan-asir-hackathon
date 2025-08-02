import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Stage, PerspectiveCamera } from '@react-three/drei';
import { Card } from '@/components/ui/card';

function Model() {
  const { scene } = useGLTF('/pembroke_castle.glb');
  return <primitive object={scene} />;
}

const ModelViewer: React.FC = () => {
  return (
    <Card className="w-full h-[400px] overflow-hidden">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[10, 10, 10]} />
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.6}>
            <Model />
          </Stage>
        </Suspense>
        <OrbitControls autoRotate />
      </Canvas>
    </Card>
  );
};

export default ModelViewer;