"use client";

import { createContext, useContext, useMemo, useReducer } from "react";
import type { Dispatch, ReactNode } from "react";
import { nanoid } from "nanoid";

export type AssetType = "image" | "video" | "audio";

export type ResolutionOption = "720p" | "1080p" | "4K";
export type ExportFormat = "mp4" | "mov";

export interface Scene {
  id: string;
  title: string;
  description: string;
  assetIds: string[];
  duration: number;
  transition: string;
}

export interface Asset {
  id: string;
  type: AssetType;
  name: string;
  url: string;
  duration?: number;
}

export interface VoiceoverClip {
  id: string;
  name: string;
  duration: number;
  source: "recorded" | "uploaded";
  url?: string;
}

export interface ExportSettings {
  resolution: ResolutionOption;
  format: ExportFormat;
  includeBranding: boolean;
  includeWatermark: boolean;
  watermarkText: string;
  brandColor: string;
}

export interface StudioState {
  script: string;
  scenes: Scene[];
  assets: Asset[];
  voiceovers: VoiceoverClip[];
  exportSettings: ExportSettings;
}

type StudioAction =
  | { type: "SET_SCRIPT"; payload: string }
  | { type: "ADD_SCENE"; payload?: Partial<Scene> }
  | { type: "UPDATE_SCENES"; payload: Scene[] }
  | { type: "ADD_ASSET"; payload: Asset }
  | { type: "REMOVE_ASSET"; payload: string }
  | { type: "LINK_ASSET_TO_SCENE"; payload: { assetId: string; sceneId: string } }
  | {
      type: "UNLINK_ASSET_FROM_SCENE";
      payload: { assetId: string; sceneId: string };
    }
  | { type: "ADD_VOICEOVER"; payload: VoiceoverClip }
  | { type: "REMOVE_VOICEOVER"; payload: string }
  | { type: "UPDATE_EXPORT_SETTINGS"; payload: Partial<ExportSettings> };

const DEFAULT_SCENES: Scene[] = [
  {
    id: nanoid(),
    title: "Hook",
    description: "Introduce the core idea to capture attention.",
    assetIds: [],
    duration: 10,
    transition: "fade"
  },
  {
    id: nanoid(),
    title: "Problem",
    description: "Define the challenge your audience is facing.",
    assetIds: [],
    duration: 15,
    transition: "slide"
  },
  {
    id: nanoid(),
    title: "Solution",
    description: "Show how your product or story solves the problem.",
    assetIds: [],
    duration: 20,
    transition: "zoom"
  },
  {
    id: nanoid(),
    title: "Call to Action",
    description: "Wrap up the story with a clear CTA.",
    assetIds: [],
    duration: 12,
    transition: "fade"
  }
];

const DEFAULT_STATE: StudioState = {
  script:
    "Scene 1: Introduce the story arc and highlight the key character motivations.\n" +
    "Scene 2: Present the main conflict with evocative visuals and narration.\n" +
    "Scene 3: Reveal the resolution and reinforce the desired action.",
  scenes: DEFAULT_SCENES,
  assets: [],
  voiceovers: [],
  exportSettings: {
    resolution: "1080p",
    format: "mp4",
    includeBranding: true,
    includeWatermark: false,
    watermarkText: "",
    brandColor: "#1f2937"
  }
};

const StudioStateContext = createContext<StudioState | undefined>(undefined);
const StudioDispatchContext = createContext<Dispatch<StudioAction> | undefined>(
  undefined
);

function studioReducer(state: StudioState, action: StudioAction): StudioState {
  switch (action.type) {
    case "SET_SCRIPT":
      return { ...state, script: action.payload };
    case "ADD_SCENE": {
      const newScene: Scene = {
        id: nanoid(),
        title: action.payload?.title ?? "New Scene",
        description:
          action.payload?.description ?? "Outline the key beats for this scene.",
        assetIds: action.payload?.assetIds ?? [],
        duration: action.payload?.duration ?? 12,
        transition: action.payload?.transition ?? "fade"
      };
      return { ...state, scenes: [...state.scenes, newScene] };
    }
    case "UPDATE_SCENES":
      return { ...state, scenes: action.payload };
    case "ADD_ASSET":
      return { ...state, assets: [...state.assets, action.payload] };
    case "REMOVE_ASSET":
      return {
        ...state,
        assets: state.assets.filter((asset) => asset.id !== action.payload),
        scenes: state.scenes.map((scene) => ({
          ...scene,
          assetIds: scene.assetIds.filter((id) => id !== action.payload)
        }))
      };
    case "ADD_VOICEOVER":
      return { ...state, voiceovers: [...state.voiceovers, action.payload] };
    case "REMOVE_VOICEOVER":
      return {
        ...state,
        voiceovers: state.voiceovers.filter(
          (voiceover) => voiceover.id !== action.payload
        )
      };
    case "LINK_ASSET_TO_SCENE":
      return {
        ...state,
        scenes: state.scenes.map((scene) =>
          scene.id === action.payload.sceneId
            ? {
                ...scene,
                assetIds: scene.assetIds.includes(action.payload.assetId)
                  ? scene.assetIds
                  : [...scene.assetIds, action.payload.assetId]
              }
            : scene
        )
      };
    case "UNLINK_ASSET_FROM_SCENE":
      return {
        ...state,
        scenes: state.scenes.map((scene) =>
          scene.id === action.payload.sceneId
            ? {
                ...scene,
                assetIds: scene.assetIds.filter((id) => id !== action.payload.assetId)
              }
            : scene
        )
      };
    case "UPDATE_EXPORT_SETTINGS":
      return {
        ...state,
        exportSettings: { ...state.exportSettings, ...action.payload }
      };
    default:
      return state;
  }
}

export function StudioProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(studioReducer, DEFAULT_STATE);

  const value = useMemo(() => state, [state]);

  return (
    <StudioStateContext.Provider value={value}>
      <StudioDispatchContext.Provider value={dispatch}>
        {children}
      </StudioDispatchContext.Provider>
    </StudioStateContext.Provider>
  );
}

export function useStudioState() {
  const context = useContext(StudioStateContext);
  if (context === undefined) {
    throw new Error("useStudioState must be used within a StudioProvider");
  }
  return context;
}

export function useStudioDispatch() {
  const context = useContext(StudioDispatchContext);
  if (context === undefined) {
    throw new Error("useStudioDispatch must be used within a StudioProvider");
  }
  return context;
}
