"use client";

import { SectionCard } from "@/components/SectionCard";
import {
  Scene,
  useStudioDispatch,
  useStudioState
} from "@/context/StudioContext";

const transitions = [
  { id: "fade", label: "Fade" },
  { id: "slide", label: "Slide" },
  { id: "zoom", label: "Zoom" },
  { id: "glitch", label: "Glitch" },
  { id: "swipe", label: "Swipe" },
  { id: "flash", label: "Flash" }
];

export function TransitionsPanel() {
  const { scenes } = useStudioState();
  const dispatch = useStudioDispatch();

  const updateSceneTransition = (scene: Scene, transitionId: string) => {
    const updatedScenes = scenes.map((item) =>
      item.id === scene.id ? { ...item, transition: transitionId } : item
    );
    dispatch({ type: "UPDATE_SCENES", payload: updatedScenes });
  };

  return (
    <SectionCard
      title="Scene transitions"
      description="Fine-tune how scenes flow together with customizable transition presets."
    >
      <div className="flex flex-col gap-3" role="list" aria-label="Scene transitions">
        {scenes.map((scene) => (
          <div
            key={scene.id}
            role="listitem"
            className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white/70 px-4 py-3"
          >
            <div>
              <p className="text-sm font-semibold text-slate-700">{scene.title}</p>
              <p className="text-xs text-slate-500">{scene.description}</p>
            </div>
            <div className="flex items-center gap-3">
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Transition
              </label>
              <select
                value={scene.transition}
                onChange={(event) => updateSceneTransition(scene, event.target.value)}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-600 transition focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-accent"
              >
                {transitions.map((transition) => (
                  <option key={transition.id} value={transition.id}>
                    {transition.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-500 transition hover:border-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
                onClick={() => updateSceneTransition(scene, scene.transition)}
              >
                Preview
              </button>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
