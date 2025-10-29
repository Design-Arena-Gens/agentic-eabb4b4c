import type { StudioState } from "@/context/StudioContext";

export function computeProgress(state: StudioState) {
  const script = Math.min(100, Math.floor((state.script.length / 1200) * 100));
  const storyboard = Math.min(
    100,
    Math.floor(
      (state.scenes.filter((scene) => scene.description.trim().length > 0).length /
        Math.max(state.scenes.length, 1)) *
        100
    )
  );
  const assets = Math.min(100, Math.floor((state.assets.length / 8) * 100));
  const voiceover = Math.min(100, state.voiceovers.length > 0 ? 100 : 10);

  const total = Math.min(
    100,
    Math.round((script * 0.35 + storyboard * 0.3 + assets * 0.2 + voiceover * 0.15) / 1)
  );

  return {
    script,
    storyboard,
    assets,
    voiceover,
    total
  };
}
