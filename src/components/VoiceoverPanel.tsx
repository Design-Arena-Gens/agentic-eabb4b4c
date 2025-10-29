"use client";

import { useEffect, useRef, useState } from "react";
import { SectionCard } from "@/components/SectionCard";
import {
  VoiceoverClip,
  useStudioDispatch,
  useStudioState
} from "@/context/StudioContext";
import { nanoid } from "nanoid";

type RecorderStatus = "idle" | "recording" | "processing" | "unsupported";

export function VoiceoverPanel() {
  const { voiceovers } = useStudioState();
  const dispatch = useStudioDispatch();
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunks = useRef<Blob[]>([]);
  const [status, setStatus] = useState<RecorderStatus>("idle");
  const [recordingStart, setRecordingStart] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (status !== "recording") return;
    const interval = window.setInterval(() => {
      if (recordingStart) {
        setElapsed(Math.round((Date.now() - recordingStart) / 1000));
      }
    }, 500);

    return () => window.clearInterval(interval);
  }, [status, recordingStart]);

  const startRecording = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("unsupported");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      recordedChunks.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunks.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunks.current, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        const clip: VoiceoverClip = {
          id: nanoid(),
          name: `Voiceover-${new Date().toLocaleTimeString()}`,
          duration: elapsed || 1,
          source: "recorded",
          url
        };
        dispatch({ type: "ADD_VOICEOVER", payload: clip });
        setStatus("idle");
        setElapsed(0);
        setRecordingStart(null);
      };

      mediaRecorder.start();
      setRecordingStart(Date.now());
      setElapsed(0);
      setStatus("recording");
    } catch (error) {
      console.error(error);
      setStatus("unsupported");
    }
  };

  const stopRecording = () => {
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      setStatus("processing");
      recorder.stop();
    }
  };

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const clip: VoiceoverClip = {
      id: nanoid(),
      name: file.name,
      duration: Math.round(file.size / 96000),
      source: "uploaded"
    };

    dispatch({ type: "ADD_VOICEOVER", payload: clip });
    event.target.value = "";
  };

  const removeVoiceover = (id: string) => {
    dispatch({ type: "REMOVE_VOICEOVER", payload: id });
  };

  return (
    <SectionCard
      title="Voiceover studio"
      description="Record narration or import audio tracks to synchronize with scenes."
    >
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={status === "recording" ? stopRecording : startRecording}
            className="rounded-full bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
          >
            {status === "recording" ? "Stop recording" : "Start recording"}
          </button>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600 transition hover:border-slate-300 focus-within:border-slate-400 focus-within:ring-2 focus-within:ring-accent">
            <input
              type="file"
              accept="audio/*"
              className="sr-only"
              onChange={handleUpload}
            />
            Upload audio
          </label>
          <div className="flex items-center gap-2 text-sm text-slate-500" role="status">
            <span className="inline-flex size-3 rounded-full bg-emerald-400" aria-hidden />
            {status === "recording" ? (
              <span>Recording… {elapsed}s</span>
            ) : status === "processing" ? (
              <span>Processing recording…</span>
            ) : status === "unsupported" ? (
              <span>Recording unavailable. Upload audio instead.</span>
            ) : (
              <span>Ready to capture narration</span>
            )}
          </div>
        </div>

        <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="absolute inset-y-0 left-0 bg-slate-700 transition-all"
            style={{ width: `${Math.min(100, elapsed * 5)}%` }}
            aria-hidden
          />
        </div>
      </div>

      <div className="max-h-56 overflow-y-auto" role="region" aria-label="Voiceover clips">
        <table className="mt-4 w-full table-fixed text-left text-sm text-slate-600">
          <thead className="sticky top-0 bg-white text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="py-2">Clip</th>
              <th className="py-2">Duration</th>
              <th className="py-2">Source</th>
              <th className="py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {voiceovers.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-6 text-center text-sm text-slate-400">
                  No voiceovers yet. Record or upload to bring your script to life.
                </td>
              </tr>
            ) : (
              voiceovers.map((clip) => (
                <tr key={clip.id} className="border-t border-slate-100">
                  <td className="py-3 font-medium text-slate-700">{clip.name}</td>
                  <td className="py-3 text-slate-500">{clip.duration}s</td>
                  <td className="py-3 text-slate-500 capitalize">{clip.source}</td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      onClick={() => removeVoiceover(clip.id)}
                      className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-500 transition hover:border-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}
