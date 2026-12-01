import { asset } from "@/shared/asset";
import { useEffect } from "react";

export default function CursorTrailEffect() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = asset("/assets/scripts/cursor-trail.js");
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return null;
}
