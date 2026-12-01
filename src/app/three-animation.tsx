'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

// 1. 回転・浮遊する球体（太陽やエネルギー球のイメージ）
function RotatingSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    // Y軸・X軸周りに回転
    meshRef.current.rotation.y += delta * 1.2;
    meshRef.current.rotation.x += delta * 0.4;
    // サイン波で上下にゆっくり浮遊させる
    meshRef.current.position.y = 1.4 + Math.sin(state.clock.elapsedTime * 2) * 0.18;
  });

  return (
    <mesh ref={meshRef} position={[-1.4, 1.4, -0.5]}>
      <icosahedronGeometry args={[0.45, 1]} />
      <meshStandardMaterial
        color="#38bdf8"
        emissive="#0284c7"
        emissiveIntensity={0.4}
        wireframe={false}
        roughness={0.2}
        metalness={0.6}
      />
    </mesh>
  );
}

// 2. 円柱（幹）と円錐（葉）でできた木（わずかに風で揺れるアニメーション付き）
function Tree({ position = [1.3, -1.15, 0.4] }: { position?: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    // 風でわずかに左右に揺れるアニメーション
    groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.5) * 0.04;
  });

  return (
    <group ref={groupRef} position={position}>
      {/* 幹（円柱） */}
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.14, 0.2, 0.9, 16]} />
        <meshStandardMaterial color="#78350f" roughness={0.8} />
      </mesh>
      {/* 葉・下段（円錐） */}
      <mesh position={[0, 1.15, 0]}>
        <coneGeometry args={[0.75, 1.1, 16]} />
        <meshStandardMaterial color="#15803d" roughness={0.6} />
      </mesh>
      {/* 葉・上段（円錐） */}
      <mesh position={[0, 1.65, 0]}>
        <coneGeometry args={[0.55, 0.9, 16]} />
        <meshStandardMaterial color="#22c55e" roughness={0.6} />
      </mesh>
    </group>
  );
}

// 3. シンプルな家（本体・三角屋根・ドア・窓）
function House({ position = [-0.2, -1.15, 0.2] }: { position?: [number, number, number] }) {
  return (
    <group position={position}>
      {/* 家の本体 */}
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[1.2, 1.1, 1.1]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.7} />
      </mesh>
      {/* 三角屋根（四角錐を45度回転させて配置） */}
      <mesh position={[0, 1.45, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[1.05, 0.75, 4]} />
        <meshStandardMaterial color="#e11d48" roughness={0.6} />
      </mesh>
      {/* ドア */}
      <mesh position={[0, 0.35, 0.56]}>
        <boxGeometry args={[0.32, 0.7, 0.04]} />
        <meshStandardMaterial color="#92400e" />
      </mesh>
      {/* 窓（光が灯っている表現） */}
      <mesh position={[0.35, 0.65, 0.56]}>
        <boxGeometry args={[0.24, 0.24, 0.04]} />
        <meshStandardMaterial color="#fef08a" emissive="#facc15" emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

// 4. ドラッグで視点を動かせるカメラコントロール
function CameraControls() {
  return (
    <OrbitControls
      enableDamping
      dampingFactor={0.05}
      minDistance={2.5}
      maxDistance={12}
      maxPolarAngle={Math.PI / 2 - 0.05} // 地面（グリッド）の下に潜り込まないように制限
    />
  );
}

export default function ThreeAnimation() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background: '#0b1120',
        color: '#e2e8f0',
        padding: 24,
        boxSizing: 'border-box',
      }}
    >
      <section style={{ width: 'min(900px, 100%)' }}>
        <h1 style={{ fontSize: 28, margin: '0 0 8px', color: 'inherit' }}>Three.js scene</h1>
        <p style={{ margin: '0 0 16px', color: '#94a3b8' }}>
          Canvas 上をドラッグするとカメラが動きます。木は円柱と円錐でできています。
        </p>
        <div
          style={{
            height: 'min(65vh, 560px)',
            minHeight: 320,
            overflow: 'hidden',
            borderRadius: 16,
            boxShadow: '0 24px 80px #0008',
          }}
        >
          <Canvas camera={{ position: [3, 2.5, 5], fov: 45 }}>
            <CameraControls />
            <RotatingSphere />

            <Tree position={[1.4, -1.15, 0.3]} />
            <Tree position={[-1.6, -1.15, -1.2]} />
            <House position={[-0.1, -1.15, 0.2]} />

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