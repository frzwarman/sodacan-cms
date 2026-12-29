"use client";

import { useEnvironment, useGLTF, useTexture } from "@react-three/drei";
import * as THREE from "three";

// three's own copy of the decoder, so that no other host is needed
useGLTF.setDecoderPath("/draco/");
useGLTF.preload("/Soda-can.gltf");

const flavorTextures = {
  festival: "/labels/tame-impala.webp",
  tribune: "/labels/tame-impala1.webp",
  innerspeaker: "/labels/innerspeaker.webp",
  slowRush: "/labels/slow-rush.webp",
  lonerism: "/labels/lonerism.webp",
};

// all at once, not one after the other: the first cans are on screen sooner
useTexture.preload(Object.values(flavorTextures));
useEnvironment.preload({ files: "/hdr/lobby.hdr" });

const metalMaterial = new THREE.MeshStandardMaterial({
  roughness: 0.3,
  metalness: 1,
  color: "#bbbbbb",
});

export type SodaCanProps = {
  flavor?: keyof typeof flavorTextures;
  scale?: number;
};

export function SodaCan({
  flavor = "festival",
  scale = 2,
  ...props
}: SodaCanProps) {
  const { nodes } = useGLTF("/Soda-can.gltf");

  const labels = useTexture(flavorTextures);

  // Fixes upside down labels
  labels.festival.flipY = false;
  labels.tribune.flipY = false;
  labels.innerspeaker.flipY = false;
  labels.slowRush.flipY = false;
  labels.lonerism.flipY = false;

  const label = labels[flavor];

  return (
    <group {...props} dispose={null} scale={scale} rotation={[0, -Math.PI, 0]}>
      <mesh
        castShadow
        receiveShadow
        geometry={(nodes.cylinder as THREE.Mesh).geometry}
        material={metalMaterial}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={(nodes.cylinder_1 as THREE.Mesh).geometry}
      >
        <meshStandardMaterial roughness={0.15} metalness={0.7} map={label} />
      </mesh>
      <mesh
        castShadow
        receiveShadow
        geometry={(nodes.Tab as THREE.Mesh).geometry}
        material={metalMaterial}
      />
    </group>
  );
}
