"use client";

import { ChangeEvent, useRef } from "react";
import { SectionCard } from "@/components/SectionCard";
import {
  Asset,
  AssetType,
  useStudioDispatch,
  useStudioState
} from "@/context/StudioContext";
import { nanoid } from "nanoid";

const assetLabels: Record<AssetType, string> = {
  image: "Image",
  video: "Video",
  audio: "Audio"
};

export function AssetManager() {
  const { assets, scenes } = useStudioState();
  const dispatch = useStudioDispatch();
  const fileInputs = useRef<Record<AssetType, HTMLInputElement | null>>({
    image: null,
    video: null,
    audio: null
  });

  const handleFileUpload = (event: ChangeEvent<HTMLInputElement>, type: AssetType) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);

    const newAsset: Asset = {
      id: nanoid(),
      name: file.name,
      type,
      url: objectUrl,
      duration: type === "audio" ? Math.round(file.size / 100000) : undefined
    };

    dispatch({ type: "ADD_ASSET", payload: newAsset });

    window.setTimeout(() => {
      const input = fileInputs.current[type];
      if (input) {
        input.value = "";
      }
    }, 10);
  };

  const removeAsset = (id: string) => {
    dispatch({ type: "REMOVE_ASSET", payload: id });
  };

  const linkAsset = (assetId: string, sceneId: string) => {
    if (!sceneId) return;
    dispatch({ type: "LINK_ASSET_TO_SCENE", payload: { assetId, sceneId } });
  };

  const unlinkAsset = (assetId: string, sceneId: string) => {
    dispatch({ type: "UNLINK_ASSET_FROM_SCENE", payload: { assetId, sceneId } });
  };

  return (
    <SectionCard
      title="Media Library"
      description="Collect visuals, clips, and audio to pair with each scene."
    >
      <div className="grid gap-3 md:grid-cols-3">
        {(Object.keys(assetLabels) as AssetType[]).map((type) => (
          <label
            key={type}
            className="group flex cursor-pointer flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/70 p-4 text-center transition hover:border-slate-400 focus-within:border-slate-400 focus-within:ring-2 focus-within:ring-accent"
          >
            <input
              ref={(node) => {
                fileInputs.current[type] = node;
              }}
              type="file"
              accept={type === "image" ? "image/*" : type === "video" ? "video/*" : "audio/*"}
              className="sr-only"
              onChange={(event) => handleFileUpload(event, type)}
            />
            <span className="text-lg" aria-hidden>
              {type === "image" ? "🖼️" : type === "video" ? "🎞️" : "🎙️"}
            </span>
            <span className="text-sm font-semibold text-slate-700">
              Add {assetLabels[type]}
            </span>
            <span className="text-xs text-slate-500">
              Drag files or click to upload {assetLabels[type].toLowerCase()} assets.
            </span>
          </label>
        ))}
      </div>

      <div className="max-h-64 overflow-y-auto" role="region" aria-label="Uploaded assets">
        <ul className="mt-4 divide-y divide-slate-200 text-sm text-slate-600">
          {assets.length === 0 ? (
            <li className="py-6 text-center text-sm text-slate-400">
              No assets yet. Upload files to enrich your storyboard.
            </li>
          ) : (
            assets.map((asset) => (
              <li key={asset.id} className="flex flex-col gap-3 py-3">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-1 items-center gap-3">
                    <span aria-hidden>
                      {asset.type === "image"
                        ? "🖼️"
                        : asset.type === "video"
                        ? "🎞️"
                        : "🎙️"}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-700">{asset.name}</p>
                      <p className="text-xs text-slate-400">{asset.type.toUpperCase()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {asset.duration ? (
                      <span className="text-xs text-slate-400">{asset.duration}s</span>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => removeAsset(asset.id)}
                      className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-500 transition hover:border-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <label className="flex items-center gap-2">
                    <span className="text-[11px] uppercase tracking-wide text-slate-400">
                      Assign to scene
                    </span>
                    <select
                      onChange={(event) => linkAsset(asset.id, event.target.value)}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-accent"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select scene
                      </option>
                      {scenes.map((scene) => (
                        <option key={scene.id} value={scene.id}>
                          {scene.title}
                        </option>
                      ))}
                    </select>
                  </label>
                  {scenes
                    .filter((scene) => scene.assetIds.includes(asset.id))
                    .map((scene) => (
                      <span
                        key={scene.id}
                        className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600"
                      >
                        {scene.title}
                        <button
                          type="button"
                          className="text-slate-400 hover:text-slate-600"
                          aria-label={`Remove ${asset.name} from ${scene.title}`}
                          onClick={() => unlinkAsset(asset.id, scene.id)}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </SectionCard>
  );
}
