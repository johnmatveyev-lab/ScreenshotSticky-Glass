import { useEffect, useState } from "react";
import { getActiveWindow, type AppWindow } from "@/lib/windows";
import { ImageStudio } from "@/windows/ImageStudio";
import { MainWindow } from "@/windows/MainWindow";
import { VideoStudio } from "@/windows/VideoStudio";

export default function App() {
  const [windowId, setWindowId] = useState<AppWindow>(() => getActiveWindow());

  useEffect(() => {
    const sync = () => setWindowId(getActiveWindow());
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  switch (windowId) {
    case "main":
      return <MainWindow />;
    case "image-studio":
      return <ImageStudio />;
    case "video-studio":
      return <VideoStudio />;
    default: {
      const _exhaustive: never = windowId;
      return _exhaustive;
    }
  }
}
