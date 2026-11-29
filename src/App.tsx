import { useState } from "react";
import { Home } from "@/components/space/Home";
import { ChapterPlayer } from "@/components/space/ChapterPlayer";

export default function App() {
  const [chapter, setChapter] = useState<number | null>(null);

  return chapter === null ? (
    <Home onOpen={setChapter} />
  ) : (
    <ChapterPlayer
      chapterNumber={chapter}
      onBack={() => setChapter(null)}
      onNavigate={setChapter}
    />
  );
}
