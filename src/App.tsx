import { useState } from "react";
import { Home } from "@/components/space/Home";
import { ChapterPlayer } from "@/components/space/ChapterPlayer";
import { MiniPlayer } from "@/components/space/MiniPlayer";
import { PlayerProvider } from "@/components/space/PlayerProvider";

export default function App() {
  // null = home. Playback itself lives in the provider, so leaving a chapter
  // screen does not stop the audio. Only The Sun is written for now, so a
  // chapter number is still enough to open it.
  const [chapter, setChapter] = useState<number | null>(null);

  return (
    <PlayerProvider>
      {chapter === null ? (
        <Home onOpen={setChapter} />
      ) : (
        <ChapterPlayer
          chapterNumber={chapter}
          onBack={() => setChapter(null)}
          onNavigate={setChapter}
        />
      )}
      <MiniPlayer visibleChapter={chapter} onOpen={setChapter} />
    </PlayerProvider>
  );
}
