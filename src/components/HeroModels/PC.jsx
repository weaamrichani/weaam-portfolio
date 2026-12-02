import { useGLTF } from "@react-three/drei";

// Compressed copy of the Sketchfab model (meshes merged, textures shrunk to
// WebP). Built with:
//   npx @gltf-transform/cli optimize scene.gltf desktop_pc.glb \
//     --compress meshopt --texture-compress webp --texture-size 1024
const MODEL_PATH = "/models/desktop_pc.glb";

const PC = ({ isMobile }) => {
  const computer = useGLTF(MODEL_PATH);

  return (
    <group>
      <hemisphereLight intensity={0.15} groundColor="black" />
      <spotLight
        position={[-20, 0, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1}
      />
      <pointLight intensity={1} />
      <primitive
        object={computer.scene}
        scale={isMobile ? 0.7 : 0.8}
        position={isMobile ? [0, 0, -2.2] : [0.5, 1.5, 0]}
        rotation={[0, -1.25, 0]}
      />
    </group>
  );
};

// Start downloading the model as soon as this file loads
useGLTF.preload(MODEL_PATH);

export { PC };
