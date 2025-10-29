"use client";

import {
  DndContext,
  DragEndEvent,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  horizontalListSortingStrategy
} from "@dnd-kit/sortable";
import { useMemo, useState } from "react";
import clsx from "clsx";
import { SectionCard } from "@/components/SectionCard";
import {
  Scene,
  useStudioDispatch,
  useStudioState
} from "@/context/StudioContext";
import { SortableSceneCard } from "@/components/storyboard/SortableSceneCard";

export function StoryboardPanel() {
  const { scenes } = useStudioState();
  const dispatch = useStudioDispatch();
  const [selectedSceneId, setSelectedSceneId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8
      }
    })
  );

  const totalDuration = useMemo(
    () => scenes.reduce((total, scene) => total + scene.duration, 0),
    [scenes]
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const activeIndex = scenes.findIndex((scene) => scene.id === active.id);
    const overIndex = scenes.findIndex((scene) => scene.id === over.id);

    const reordered = arrayMove(scenes, activeIndex, overIndex);
    dispatch({ type: "UPDATE_SCENES", payload: reordered });
  };

  const addScene = () => {
    dispatch({ type: "ADD_SCENE" });
  };

  const timelineFraction = (duration: number) => {
    if (totalDuration === 0) return 0;
    return Math.round((duration / totalDuration) * 100);
  };

  return (
    <SectionCard
      title="Storyboard timeline"
      description="Arrange scenes and timing with drag-and-drop controls."
      actions={
        <button
          type="button"
          onClick={addScene}
          className="rounded-full bg-slate-800 px-3 py-1 text-sm font-semibold text-white transition hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
        >
          Add scene
        </button>
      }
    >
      <DndContext
        collisionDetection={closestCenter}
        sensors={sensors}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={scenes.map((scene) => scene.id)} strategy={horizontalListSortingStrategy}>
          <div
            className="flex flex-wrap gap-4"
            role="list"
            aria-label="Storyboard scenes"
          >
            {scenes.map((scene) => (
              <SortableSceneCard
                key={scene.id}
                scene={scene}
                isSelected={scene.id === selectedSceneId}
                onSelect={() => setSelectedSceneId(scene.id)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-4" role="region" aria-label="Scene durations">
        <h3 className="text-sm font-semibold text-slate-700">Timeline overview</h3>
        <p className="mt-1 text-xs text-slate-500">
          Total runtime: {totalDuration} seconds • each segment indicates its relative duration
        </p>
        <div className="mt-3 flex overflow-hidden rounded-full border border-slate-200">
          {scenes.map((scene) => (
            <div
              key={scene.id}
              className={clsx(
                "flex items-center justify-center bg-slate-200 text-[10px] font-semibold uppercase tracking-wider text-slate-600",
                scene.id === selectedSceneId && "bg-slate-300 text-slate-800"
              )}
              style={{ width: `${timelineFraction(scene.duration)}%` }}
            >
              <span className="px-2 py-1">{scene.title}</span>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}
