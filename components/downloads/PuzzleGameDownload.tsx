import { Gamepad2, Sparkles } from "lucide-react";
import Card from "@/components/ui/Card";
import DownloadButton from "./DownloadButton";
import { getPuzzleGameRelease } from "@/lib/downloads";

export default async function PuzzleGameDownload() {
  const release = await getPuzzleGameRelease();

  return (
    <Card className="relative mt-8 overflow-hidden border border-amber-400/20 bg-gradient-to-br from-amber-500/[0.09] via-slate-900 to-orange-500/[0.06] p-7 sm:p-8">
      <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-amber-300/20 bg-amber-400/10 text-amber-200 shadow-lg shadow-amber-950/20">
            <Gamepad2 className="h-7 w-7" aria-hidden="true" />
          </span>
          <div>
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <h2 className="text-2xl font-bold text-white">2048 Puzzle Game</h2>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/25 bg-amber-300/10 px-2.5 py-1 text-xs font-semibold text-amber-200">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                New game
              </span>
            </div>
            <p className="max-w-2xl text-sm leading-6 text-slate-300">
              A clean, addictive number puzzle. Slide tiles, combine matching numbers,
              and reach 2048. Play offline and challenge your best score.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
              <span>{release ? release.version : "No release yet"}</span>
              <span>Android</span>
              <span>{release?.fileSize ?? "APK unavailable"}</span>
              {release?.publishedAt ? (
                <span>
                  Updated {new Date(release.publishedAt).toLocaleDateString("en", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              ) : null}
            </div>
          </div>
        </div>

        <div className="relative flex shrink-0 flex-col gap-2 sm:w-52">
          <DownloadButton
            href={release?.url}
            label="Download Android APK"
            className="w-full"
          />
          {release ? (
            <a
              href={release.releaseUrl}
              target="_blank"
              rel="noreferrer"
              className="text-center text-xs font-medium text-amber-200/80 transition hover:text-amber-100"
            >
              View release details
            </a>
          ) : (
            <p className="text-center text-xs text-slate-500">
              A published APK will appear here automatically.
            </p>
          )}
        </div>
      </div>
    </Card>
  );
}
