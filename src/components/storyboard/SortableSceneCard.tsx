"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import clsx from "clsx";
import type { Scene } from "@/context/StudioContext";

interface SortableSceneCardProps {
  scene: Scene;
  isSelected: boolean;
  onSelect: () => void;
}

export function SortableSceneCard({ scene, isSelected, onSelect }: SortableSceneCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: scene.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  };

  return (
    <article
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={style}
      tabIndex={0}
      role="listitem"
      aria-roledescription="Draggable scene"
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
      className={clsx(
        "w-full min-w-[220px] max-w-xs cursor-grab rounded-2xl border border-transparent bg-gradient-to-br from-white to-slate-100 p-4 text-left shadow-sm transition",
        isSelected && "border-slate-400 shadow-md",
        isDragging && "scale-105 opacity-80 shadow-lg"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-700">{scene.title}</h3>
          <p className="mt-1 text-xs text-slate-500">{scene.description}</p>
        </div>
        <span className="rounded-full bg-slate-200 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-600">
          {scene.duration}s
        </span>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Transition: <strong className="text-slate-700">{scene.transition}</strong>
      </p>
      <p className="mt-2 text-xs text-slate-400">
        {scene.assetIds.length} assets linked
      </p>
    </article>
  );
}
