import { Header } from "@/components/Header";
import { ScriptEditor } from "@/components/ScriptEditor";
import { StoryboardPanel } from "@/components/StoryboardPanel";
import { AssetManager } from "@/components/AssetManager";
import { VoiceoverPanel } from "@/components/VoiceoverPanel";
import { TransitionsPanel } from "@/components/TransitionsPanel";
import { PreviewExportPanel } from "@/components/PreviewExportPanel";
import { StudioProvider } from "@/context/StudioContext";

export default function HomePage() {
  return (
    <StudioProvider>
      <main
        id="main-content"
        className="mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-4 pb-20 pt-10 md:px-8 lg:px-12"
        tabIndex={-1}
      >
        <Header />

        <section className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="flex flex-col gap-6">
            <ScriptEditor />
            <VoiceoverPanel />
          </div>

          <div className="flex flex-col gap-6">
            <StoryboardPanel />
            <TransitionsPanel />
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <AssetManager />
          <PreviewExportPanel />
        </section>
      </main>
    </StudioProvider>
  );
}
