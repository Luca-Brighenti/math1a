"use client";

import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import * as React from "react";
import type { Vector3D } from "@/lib/widgets/calculations";

interface VectorSceneProps {
  a: Vector3D;
  b: Vector3D;
  crossVector: Vector3D;
  projectionVector: Vector3D;
}

export function VectorScene({ a, b, crossVector, projectionVector }: VectorSceneProps) {
  return (
    <Canvas
      camera={{ position: [4, 4, 6], fov: 45 }}
      className="rounded-md bg-slate-950"
    >
      <ambientLight intensity={1.1} />
      <pointLight position={[4, 5, 4]} intensity={1.8} />
      <Axes />
      <VectorArrow color="#31c48d" vector={a} />
      <VectorArrow color="#f59e0b" vector={b} />
      <VectorArrow color="#60a5fa" vector={crossVector} scale={0.45} />
      <VectorArrow color="#f472b6" vector={projectionVector} />
      <Parallelogram a={a} b={b} />
    </Canvas>
  );
}

function Axes() {
  return (
    <group>
      <VectorArrow color="#94a3b8" vector={{ x: 3, y: 0, z: 0 }} scale={1} />
      <VectorArrow color="#94a3b8" vector={{ x: 0, y: 3, z: 0 }} scale={1} />
      <VectorArrow color="#94a3b8" vector={{ x: 0, y: 0, z: 3 }} scale={1} />
      <gridHelper args={[6, 6, "#475569", "#334155"]} rotation={[Math.PI / 2, 0, 0]} />
    </group>
  );
}

function VectorArrow({
  color,
  scale = 1,
  vector
}: {
  color: string;
  scale?: number;
  vector: Vector3D;
}) {
  const end = React.useMemo(
    () => new THREE.Vector3(vector.x * scale, vector.y * scale, vector.z * scale),
    [scale, vector.x, vector.y, vector.z]
  );
  const lineObject = React.useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      end
    ]);
    const material = new THREE.LineBasicMaterial({ color, linewidth: 3 });
    return new THREE.Line(geometry, material);
  }, [color, end]);
  const quaternion = React.useMemo(() => {
    const direction = end.clone();
    if (direction.length() === 0) {
      return new THREE.Quaternion();
    }
    direction.normalize();
    return new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction
    );
  }, [end]);

  return (
    <group>
      <primitive object={lineObject} />
      {end.length() > 0 ? (
        <mesh position={end} quaternion={quaternion}>
          <coneGeometry args={[0.08, 0.22, 16]} />
          <meshStandardMaterial color={color} />
        </mesh>
      ) : null}
    </group>
  );
}

function Parallelogram({ a, b }: { a: Vector3D; b: Vector3D }) {
  const lineObject = React.useMemo(() => {
    const origin = new THREE.Vector3(0, 0, 0);
    const pointA = new THREE.Vector3(a.x, a.y, a.z);
    const pointB = new THREE.Vector3(b.x, b.y, b.z);
    const sum = pointA.clone().add(pointB);
    const geometry = new THREE.BufferGeometry().setFromPoints([
      origin,
      pointA,
      sum,
      pointB,
      origin
    ]);
    const material = new THREE.LineBasicMaterial({
      color: "#e2e8f0",
      linewidth: 2,
      transparent: true,
      opacity: 0.8
    });
    return new THREE.Line(geometry, material);
  }, [a.x, a.y, a.z, b.x, b.y, b.z]);

  return <primitive object={lineObject} />;
}
