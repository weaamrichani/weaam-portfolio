const HeroLights = () => (
  <>
    {/* lamp's light */}
    <spotLight
      position={[3, 5, 6]}
      angle={0.15}
      penumbra={0.3}
      intensity={100}
      color="yellow"
    />
    {/* overhead lamp */}
    <spotLight
      position={[4, 5, 4]}
      angle={0.3}
      penumbra={0.5}
      intensity={40}
      color="#e2f200"
    />
    {/* wall side fill */}
    <spotLight
      position={[-3, 5, 5]}
      angle={0.4}
      penumbra={1}
      intensity={40}
      color="#1a1a1a"
    />
    {/* subtle point light for atmospheric tone */}
    <pointLight position={[0, 1, 0]} intensity={4} color="#e1e4e6" />
    <pointLight position={[1, 2, -2]} intensity={2} color="#0d00a4" />
  </>
);

export default HeroLights;
