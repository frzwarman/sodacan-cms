"use client";
import { Canvas } from "@react-three/fiber";
import { View } from "@react-three/drei";
import { Component, ReactNode, Suspense } from "react";

/** No WebGL, or a file of the scene did not arrive: the page stays, without the cans. */
class Page extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError = () => ({ failed: true });
  render = () => (this.state.failed ? null : this.props.children);
}

export default function ViewCanvas() {
  return (
    <Page>
      <Canvas
        style={{
          position: "fixed",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          overflow: "hidden",
          pointerEvents: "none",
          zIndex: 30,
        }}
        shadows
        dpr={[1, 1.5]}
        gl={{ antialias: true }}
        camera={{
          fov: 30,
        }}
      >
        <Suspense fallback={null}>
          <View.Port />
        </Suspense>
      </Canvas>
    </Page>
  );
}
