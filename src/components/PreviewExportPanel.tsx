"use client";

import { useMemo, useState } from "react";
import { SectionCard } from "@/components/SectionCard";
import {
  ExportSettings,
  useStudioDispatch,
  useStudioState
} from "@/context/StudioContext";
import { Modal } from "@/components/ui/Modal";

const resolutions: ExportSettings["resolution"][] = ["720p", "1080p", "4K"];
const formats: ExportSettings["format"][] = ["mp4", "mov"];

export function PreviewExportPanel() {
  const { scenes, exportSettings } = useStudioState();
  const dispatch = useStudioDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  const totalRuntime = useMemo(
    () => scenes.reduce((sum, scene) => sum + scene.duration, 0),
    [scenes]
  );

  const handleExport = () => {
    setIsModalOpen(false);
    setIsExporting(true);
    setExportProgress(0);
    const start = Date.now();
    const interval = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const percentage = Math.min(100, Math.round((elapsed / 3000) * 100));
      setExportProgress(percentage);
      if (percentage >= 100) {
        window.clearInterval(interval);
        window.setTimeout(() => setIsExporting(false), 500);
      }
    }, 200);
  };

  const openConfirmation = () => setIsModalOpen(true);

  const updateSettings = (settings: Partial<ExportSettings>) => {
    dispatch({ type: "UPDATE_EXPORT_SETTINGS", payload: settings });
  };

  return (
    <SectionCard
      title="Preview & Export"
      description="Preview narrative flow, brand the visuals, and export in production-ready formats."
      actions={
        <button
          type="button"
          onClick={openConfirmation}
          className="rounded-full bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
        >
          Review export
        </button>
      }
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="flex flex-col gap-3">
          <div className="aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-100 to-slate-200 shadow-inner">
            <div className="flex h-full flex-col items-center justify-center gap-3 text-sm text-slate-500">
              <span className="text-3xl" aria-hidden>
                🎬
              </span>
              <p className="font-medium text-slate-700">Storyboard preview</p>
              <p className="text-xs text-slate-500">{scenes.length} scenes · {totalRuntime}s runtime</p>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Brand color</span>
            <input
              type="color"
              value={exportSettings.brandColor}
              aria-label="Brand accent color"
              onChange={(event) => updateSettings({ brandColor: event.target.value })}
              className="h-9 w-16 cursor-pointer rounded-md border border-slate-200"
            />
          </div>
        </div>

        <form className="grid gap-4" aria-label="Export settings">
          <fieldset className="grid gap-3 rounded-2xl border border-slate-200 bg-white/70 p-4">
            <legend className="text-sm font-semibold text-slate-700">Format</legend>
            <label className="text-xs text-slate-500">Resolution</label>
            <div className="flex flex-wrap gap-2">
              {resolutions.map((resolution) => (
                <button
                  key={resolution}
                  type="button"
                  onClick={() => updateSettings({ resolution })}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 ${
                    exportSettings.resolution === resolution
                      ? "bg-slate-800 text-white"
                      : "border border-slate-200 text-slate-600 hover:border-slate-300"
                  }`}
                >
                  {resolution}
                </button>
              ))}
            </div>
            <label className="text-xs text-slate-500">File type</label>
            <div className="flex gap-2">
              {formats.map((format) => (
                <button
                  key={format}
                  type="button"
                  onClick={() => updateSettings({ format })}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 ${
                    exportSettings.format === format
                      ? "bg-slate-800 text-white"
                      : "border border-slate-200 text-slate-600 hover:border-slate-300"
                  }`}
                >
                  {format.toUpperCase()}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="grid gap-3 rounded-2xl border border-slate-200 bg-white/70 p-4">
            <legend className="text-sm font-semibold text-slate-700">Branding</legend>
            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={exportSettings.includeBranding}
                onChange={(event) => updateSettings({ includeBranding: event.target.checked })}
                className="size-4 rounded border-slate-300 text-slate-800 focus:ring-slate-500"
              />
              Include branded overlays
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={exportSettings.includeWatermark}
                onChange={(event) => updateSettings({ includeWatermark: event.target.checked })}
                className="size-4 rounded border-slate-300 text-slate-800 focus:ring-slate-500"
              />
              Add watermark text
            </label>
            <label className="text-xs text-slate-500" htmlFor="watermark-text">
              Watermark text
            </label>
            <input
              id="watermark-text"
              type="text"
              value={exportSettings.watermarkText}
              onChange={(event) => updateSettings({ watermarkText: event.target.value })}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-accent"
              placeholder="Storyboard Studio"
              disabled={!exportSettings.includeWatermark}
            />
          </fieldset>

          <button
            type="button"
            onClick={openConfirmation}
            className="mt-2 rounded-full bg-slate-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
          >
            Export video
          </button>

          {isExporting ? (
            <div
              className="mt-2 space-y-2 rounded-2xl border border-slate-200 bg-slate-50/80 p-4"
              role="status"
              aria-live="polite"
            >
              <p className="text-sm font-semibold text-slate-700">Exporting…</p>
              <p className="text-xs text-slate-500">
                Rendering frames, applying transitions, and compiling to {exportSettings.format.toUpperCase()}.
              </p>
              <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="absolute inset-y-0 left-0 bg-slate-700 transition-all"
                  style={{ width: `${exportProgress}%` }}
                />
              </div>
            </div>
          ) : null}
        </form>
      </div>

      <Modal
        title="Confirm export"
        description="Review your selections before generating the final video file."
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        actions={
          <>
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:border-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="rounded-full bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
            >
              Start export
            </button>
          </>
        }
      >
        <dl className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400">Resolution</dt>
            <dd className="mt-1 font-medium text-slate-700">{exportSettings.resolution}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400">Format</dt>
            <dd className="mt-1 font-medium text-slate-700">{exportSettings.format.toUpperCase()}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400">Branding</dt>
            <dd className="mt-1 font-medium text-slate-700">
              {exportSettings.includeBranding ? "Enabled" : "Off"}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400">Watermark</dt>
            <dd className="mt-1 font-medium text-slate-700">
              {exportSettings.includeWatermark
                ? exportSettings.watermarkText || "Storyboard Studio"
                : "Disabled"}
            </dd>
          </div>
        </dl>
        <p className="text-xs text-slate-500">
          Exporting includes dynamic scene transitions, audio mixdown, and brand overlays configured above.
        </p>
      </Modal>
    </SectionCard>
  );
}
