import { useState } from "react";
import { Home } from "@/components/space/Home";
import { SeriesPage } from "@/components/space/SeriesPage";
import { ChapterPlayer } from "@/components/space/ChapterPlayer";
import { MiniPlayer } from "@/components/space/MiniPlayer";
import { PlayerProvider } from "@/components/space/PlayerProvider";
import { SERIES_LIST } from "@/data/series";

type View =
  | { screen: "home" }
  | { screen: "series"; seriesId: string }
  | { screen: "chapter"; seriesId: string; chapter: number };

export default function App() {
  // Playback lives in the provider, so leaving a chapter screen never stops
  // the audio. The view is held in memory rather than in the URL: this app has
  // no deep links by design, and a reload opens Home with the player ready.
  const [view, setView] = useState<View>({ screen: "home" });

  const openSeries = (seriesId: string) => setView({ screen: "series", seriesId });
  const openChapter = (seriesId: string, chapter: number) =>
    setView({ screen: "chapter", seriesId, chapter });

  const seriesOf = (id: string) =>
    SERIES_LIST.find((s) => s.id === id) ?? SERIES_LIST[0];

  return (
    <PlayerProvider>
      {/* Home is a long list of cards. Without this, a keyboard has to walk
          every one of them before it reaches the player controls. */}
      <a
        href="#pause-main"
        className="sr-only rounded-full bg-white px-4 py-2 text-[12px] font-semibold text-[#0d1a29] focus:not-sr-only focus:absolute focus:left-4 focus:top-[max(1rem,env(safe-area-inset-top))] focus:z-[60]"
      >
        Skip to the main content
      </a>

      {view.screen === "home" && (
        <Home onOpenSeries={openSeries} onOpenChapter={openChapter} />
      )}

      {view.screen === "series" && (
        <SeriesPage
          series={seriesOf(view.seriesId)}
          onBack={() => setView({ screen: "home" })}
          onOpenChapter={(n) => openChapter(view.seriesId, n)}
        />
      )}

      {view.screen === "chapter" && (
        <ChapterPlayer
          seriesId={view.seriesId}
          chapterNumber={view.chapter}
          onBack={() => setView({ screen: "series", seriesId: view.seriesId })}
          onNavigate={(n) => openChapter(view.seriesId, n)}
        />
      )}

      <MiniPlayer
        visibleChapter={
          view.screen === "chapter" ? { seriesId: view.seriesId, chapter: view.chapter } : null
        }
        onOpen={(seriesId, n) => openChapter(seriesId, n)}
      />
    </PlayerProvider>
  );
}
