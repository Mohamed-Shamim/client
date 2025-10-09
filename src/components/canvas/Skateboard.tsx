import * as THREE from "three";
import React, { useEffect, useMemo, useRef } from "react";
import { useGLTF, useTexture } from "@react-three/drei";
import { GLTF } from "three-stdlib";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { update } from "three/examples/jsm/libs/tween.module.js";

type skateboardProps = {
  wheelTextureURLs: string[];
  wheelTextureURL: string;
  deckTextureURLs: string[];
  deckTextureURL: string;
  truckColors: string;
  boltColor: string;
  constonWheelSpin?: boolean;
  pose?: "upright" | "side";
};

type GLTFResult = GLTF & {
  nodes: {
    GripTape: THREE.Mesh;
    Wheel1: THREE.Mesh;
    Wheel2: THREE.Mesh;
    Deck: THREE.Mesh;
    Wheel4: THREE.Mesh;
    Bolts: THREE.Mesh;
    Wheel3: THREE.Mesh;
    Baseplates: THREE.Mesh;
    Truck1: THREE.Mesh;
    Truck2: THREE.Mesh;
  };
  materials: { [name: string]: THREE.Material };
};

export function Skateboard({
  wheelTextureURL,
  wheelTextureURLs,
  deckTextureURLs,
  deckTextureURL,
  truckColors,
  boltColor,
  constonWheelSpin = false,
  pose = "upright",
}: skateboardProps) {
  const wheelRefs = useRef<THREE.Object3D[]>([]);

  const { nodes } = useGLTF("/skateboard.gltf") as unknown as GLTFResult;

  // wheelTexture
  const wheelTextures = useTexture(wheelTextureURLs);
  wheelTextures.forEach((texture) => {
    texture.flipY = false;
    texture.colorSpace = THREE.SRGBColorSpace;
  });
  const wheelTextureIndex = wheelTextureURLs.findIndex(
    (url) => url === wheelTextureURL
  );

  const wheelTexture = wheelTextures[wheelTextureIndex];

  //deckTexture

  const deckTextures = useTexture(deckTextureURLs);
  deckTextures.forEach((texture) => {
    texture.flipY = false;
    texture.colorSpace = THREE.SRGBColorSpace;
  });
  const deckTextureIndex = deckTextureURLs.findIndex(
    (url) => url === deckTextureURL
  );

  const deckTexture = deckTextures[deckTextureIndex];

  const gripTapeDiffuse = useTexture("/skateboard/griptape-diffuse.webp");
  const gripTapeRoughness = useTexture("/skateboard/griptape-roughness.webp");

  const griptapeMeterial = useMemo(() => {
    const merterial = new THREE.MeshStandardMaterial({
      map: gripTapeDiffuse,
      bumpMap: gripTapeRoughness,
      roughnessMap: gripTapeRoughness,
      bumpScale: 3.5,
      roughness: 0.8,
      color: "#555555",
    });
    if (gripTapeDiffuse) {
      gripTapeDiffuse.wrapS = THREE.RepeatWrapping;
      gripTapeDiffuse.wrapT = THREE.RepeatWrapping;

      gripTapeDiffuse.repeat.set(9, 9);
      gripTapeDiffuse.needsUpdate = true;

      gripTapeRoughness.wrapS = THREE.RepeatWrapping;
      gripTapeRoughness.wrapT = THREE.RepeatWrapping;

      gripTapeRoughness.repeat.set(9, 9);
      gripTapeRoughness.needsUpdate = true;

      gripTapeRoughness.anisotropy = 8;
    }

    return merterial;
  }, [gripTapeDiffuse, gripTapeRoughness]);

  const boltsColor = boltColor;

  const boltsMeterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: boltsColor,
        metalness: 0.5,
        roughness: 0.3,
      }),
    [boltsColor]
  );

  const metalNormal = useTexture("/skateboard/metal-normal.avif");
  metalNormal.wrapS = 1000;
  metalNormal.wrapT = 1000;
  metalNormal.anisotropy = 8;
  metalNormal.repeat.set(8, 8);

  const truckColor = truckColors;

  const truckMeterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: truckColor,
        normalMap: metalNormal,

        metalness: 0.8,
        roughness: 0.25,
      }),
    [truckColor, metalNormal]
  );

  const deckMeterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: deckTexture,
        roughness: 0.1,
      }),
    [deckTexture]
  );

  wheelTexture.flipY = false;

  const weelMeterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: wheelTexture,
        roughness: 0.3,
      }),
    [wheelTexture]
  );

  //add wheel refs
  const addToWheelRefs = (ref: THREE.Object3D | null) => {
    if (ref && !wheelRefs.current.includes(ref)) {
      wheelRefs.current.push(ref);
    }
  };

  useFrame(() => {
    if (!wheelRefs.current || !constonWheelSpin) return;
    for (const wheel of wheelRefs.current) {
      wheel.rotation.x += 0.15;
    }
  });

  useEffect(() => {
    if (!wheelRefs.current || constonWheelSpin) return;
    for (const wheel of wheelRefs.current) {
      gsap.to(wheel.rotation, {
        x: "+=30",
        duration: 2.5,
        ease: "circ.out",
      });
    }
  }, [constonWheelSpin]);

  const position = useMemo(
    () =>
      ({
        upright: {
          position: [0, 0, 0],
          rotation: [0, 0, 0],
        },
        side: {
          rotation: [0, 0, Math.PI / 2],
          position: [0, 0.295, 0],
        },
      } as const),
    []
  );

  return (
    <group
      dispose={null}
      rotation={position[pose].rotation}
      position={position[pose].position}
    >
      <group name="Scene">
        <mesh
          name="GripTape"
          castShadow
          receiveShadow
          geometry={nodes.GripTape.geometry}
          material={griptapeMeterial}
          position={[0, 0.286, -0.002]}
          userData={{ name: "GripTape" }}
        />
        <mesh
          name="Wheel1"
          castShadow
          receiveShadow
          geometry={nodes.Wheel1.geometry}
          material={weelMeterial}
          position={[0.238, 0.086, 0.635]}
          userData={{ name: "Wheel1" }}
          ref={addToWheelRefs}
        />
        <mesh
          name="Wheel2"
          castShadow
          receiveShadow
          geometry={nodes.Wheel2.geometry}
          material={weelMeterial}
          position={[-0.237, 0.086, 0.635]}
          userData={{ name: "Wheel2" }}
          ref={addToWheelRefs}
        />
        <mesh
          name="Deck"
          castShadow
          receiveShadow
          geometry={nodes.Deck.geometry}
          material={deckMeterial}
          position={[0, 0.271, -0.002]}
          userData={{ name: "Deck" }}
        />
        <mesh
          name="Wheel4"
          castShadow
          receiveShadow
          geometry={nodes.Wheel4.geometry}
          material={weelMeterial}
          position={[-0.238, 0.086, -0.635]}
          rotation={[Math.PI, 0, Math.PI]}
          userData={{ name: "Wheel4" }}
          ref={addToWheelRefs}
        />
        <mesh
          name="Bolts"
          castShadow
          receiveShadow
          geometry={nodes.Bolts.geometry}
          material={boltsMeterial}
          position={[0, 0.198, 0]}
          rotation={[Math.PI, 0, Math.PI]}
          userData={{ name: "Bolts" }}
        />
        <mesh
          name="Wheel3"
          castShadow
          receiveShadow
          geometry={nodes.Wheel3.geometry}
          material={weelMeterial}
          position={[0.237, 0.086, -0.635]}
          rotation={[Math.PI, 0, Math.PI]}
          userData={{ name: "Wheel3" }}
          ref={addToWheelRefs}
        />
        <mesh
          name="Baseplates"
          castShadow
          receiveShadow
          geometry={nodes.Baseplates.geometry}
          material={truckMeterial}
          position={[0, 0.211, 0]}
          userData={{ name: "Baseplates" }}
        />
        <mesh
          name="Truck1"
          castShadow
          receiveShadow
          geometry={nodes.Truck1.geometry}
          material={truckMeterial}
          position={[0, 0.101, -0.617]}
          userData={{ name: "Truck1" }}
        />
        <mesh
          name="Truck2"
          castShadow
          receiveShadow
          geometry={nodes.Truck2.geometry}
          material={truckMeterial}
          position={[0, 0.101, 0.617]}
          rotation={[Math.PI, 0, Math.PI]}
          userData={{ name: "Truck2" }}
        />
      </group>
    </group>
  );
}

useGLTF.preload("/skateboard.gltf");
