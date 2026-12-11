import GlassSurface from "./react-bits/GlassSurface";

export function LiquidGlass({ radius = 24, strong = false }: { radius?: number; strong?: boolean }) {
  return (
    <div className="liquid-glass-layer" aria-hidden="true">
      <GlassSurface
        width="100%"
        height="100%"
        borderRadius={radius}
        distortionScale={strong ? -180 : -108}
        displace={strong ? 1.6 : 1.25}
        backgroundOpacity={strong ? 0.1 : 0.18}
        greenOffset={5}
        blueOffset={10}
        borderWidth={0.07}
        blur={11}
        saturation={1}
        renderer="auto"
      />
    </div>
  );
}
