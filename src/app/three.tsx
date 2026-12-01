import { useEffect, useRef } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

function CameraControls() {
  const { camera, gl } = useThree();

  useEffect(() => {
    const controls = new OrbitControls(camera, gl.domElement);
    // controls.enableDamping = true;
    return () => console.log();
  }, []);

  return null;
}

function RotatingSphere() {
  return (
    <mesh rotation={[0.5, 0.5, 0]}>
      <meshStandardMaterial color="#7c5cff" roughness={0.35} metalness={0.15} />
      <sphereGeometry args={[1, 32, 32]} />
    </mesh>
  );
}
function RotatingSphere2() {
  return (
    <mesh position={[2, 0, 0]}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshLambertMaterial color="#aaa9b0" />
    </mesh>
  );
}

function Tree() {
  return (
    <group position={[-2.2, 0, 0]}>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.14, 0.2, 1, 12]} />
        <meshStandardMaterial color="#8b5a2b" />
      </mesh>
      <mesh position={[0, 1.05, 0]}>
        <coneGeometry args={[0.8, 1.4, 16]} />
        <meshStandardMaterial color="#2f9e62" />
      </mesh>
      <mesh position={[0, 1.7, 0]}>
        <coneGeometry args={[0.62, 1.2, 16]} />
        <meshStandardMaterial color="#248451" />
      </mesh>
      <mesh position={[0, 2.25, 0]}>
        <coneGeometry args={[0.43, 0.95, 16]} />
        <meshStandardMaterial color="#176b43" />
      </mesh>
    </group>
  );
}

function House() {
  return (
    <group position={[2.8, 0, 0]}>
      {/* 1. 土台 */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[2.2, 0.2, 2.6]} />
        <meshStandardMaterial color="#64748b" roughness={0.8} />
      </mesh>

      {/* 2. 家の本体（壁） */}
      <mesh position={[0, 0.95, 0]}>
        <boxGeometry args={[2.0, 1.5, 2.4]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.6} />
      </mesh>

      {/* 3. 三角屋根（三角柱を横倒しにして配置） */}
      <mesh position={[0, 2.2, 0]} rotation={[Math.PI / 2, Math.PI / 4, 0]}>
        <cylinderGeometry args={[1.55, 1.55, 2.6, 4]} />
        <meshStandardMaterial color="#b91c1c" roughness={0.5} />
      </mesh>

      {/* 4. 煙突 */}
      <group position={[0.6, 2.35, -0.5]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.32, 0.7, 0.32]} />
          <meshStandardMaterial color="#7f1d1d" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.38, 0]}>
          <boxGeometry args={[0.4, 0.08, 0.4]} />
          <meshStandardMaterial color="#475569" />
        </mesh>
      </group>

      {/* 5. 玄関ドア（正面: +Z側） */}
      <group position={[0, 0.7, 1.21]}>
        {/* ドア枠 */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.64, 1.05, 0.04]} />
          <meshStandardMaterial color="#451a03" />
        </mesh>
        {/* ドア本体 */}
        <mesh position={[0, -0.02, 0.02]}>
          <boxGeometry args={[0.54, 0.98, 0.04]} />
          <meshStandardMaterial color="#92400e" />
        </mesh>
        {/* ドアノブ */}
        <mesh position={[0.18, -0.05, 0.06]}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* 6. 正面の窓（2つ） */}
      {[-0.62, 0.62].map((xPos, i) => (
        <group key={`front-win-${i}`} position={[xPos, 1.0, 1.21]}>
          {/* 窓枠 */}
          <mesh>
            <boxGeometry args={[0.42, 0.48, 0.04]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          {/* ガラス（発光表現で温かみを追加） */}
          <mesh position={[0, 0, 0.015]}>
            <boxGeometry args={[0.34, 0.4, 0.03]} />
            <meshStandardMaterial color="#fef08a" emissive="#f59e0b" emissiveIntensity={0.35} />
          </mesh>
        </group>
      ))}

      {/* 7. 側面の窓（左壁: -X側 / 右壁: +X側） */}
      {[-1.01, 1.01].map((xPos, i) => (
        <group key={`side-win-${i}`} position={[xPos, 1.0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <mesh>
            <boxGeometry args={[0.7, 0.48, 0.04]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          <mesh position={[0, 0, 0.015]}>
            <boxGeometry args={[0.62, 0.4, 0.03]} />
            <meshStandardMaterial color="#fef08a" emissive="#f59e0b" emissiveIntensity={0.35} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
export default function Three() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#0b1120', color: '#e2e8f0', padding: 24, boxSizing: 'border-box' }}>
      <section style={{ width: 'min(900px, 100%)' }}>
        <h1 style={{ fontSize: 28, margin: '0 0 8px', color: 'inherit' }}>Three.js scene</h1>
        <p style={{ margin: '0 0 16px', color: '#94a3b8' }}>Canvas 上をドラッグするとカメラが動きます。木は円柱と円錐でできています。</p>
        <div style={{ height: 'min(65vh, 560px)', minHeight: 320, overflow: 'hidden', borderRadius: 16, boxShadow: '0 24px 80px #0008' }}>
          <Canvas camera={{ position: [3, 2.5, 5], fov: 45 }} >
            <CameraControls />
            <RotatingSphere />

            <Tree />
            <House />
            <color attach="background" args={['#101827']} />
            <hemisphereLight args={['#dbeafe', '#263047', 2]} />
            <directionalLight position={[3, 4, 5]} intensity={3} />
            <gridHelper args={[8, 16, '#64748b', '#334155']} position={[0, -1.15, 0]} />
          </Canvas>
        </div>
      </section>
    </main>
  );
}
