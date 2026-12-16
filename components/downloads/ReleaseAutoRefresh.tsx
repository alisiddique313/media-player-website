"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Refresh the server-rendered release cards twice per minute. The server-side
// GitHub response cache is 15 seconds, so a new release is normally visible
// within about 45 seconds while avoiding a GitHub API request per page view.
const REFRESH_INTERVAL_MS = 30_000;

export default function ReleaseAutoRefresh() {
  const router = useRouter();

  useEffect(() => {
    const refresh = () => {
      if (document.visibilityState === "visible") {
        router.refresh();
      }
    };

    const interval = window.setInterval(refresh, REFRESH_INTERVAL_MS);
    window.addEventListener("focus", refresh);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", refresh);
    };
  }, [router]);

  return null;
}
