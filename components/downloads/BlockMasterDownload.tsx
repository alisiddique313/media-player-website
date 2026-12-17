import { Blocks, Gamepad2, Sparkles } from "lucide-react";
import Card from "@/components/ui/Card";
import DownloadButton from "./DownloadButton";
import { getBlockMasterRelease } from "@/lib/downloads";

export default async function BlockMasterDownload() {
  const release = await getBlockMasterRelease();

  return (
    <Card className="relative mt-8 overflow-hidden border border-violet-400/20 bg-gradient-to-br from-violet-500/[0.10] via-slate-900 to-fuchsia-500/[0.06] p-7 sm:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-violet-400/10 blur-3xl" />
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-violet-300/20 bg-violet-400/10 text-violet-200 shadow-lg shadow-violet-950/20">
            <Blocks className="h-7 w-7" aria-hidden="true" />
          </span>
          <div>
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <h2 className="text-2xl font-bold tracking-tight text-white">Block Master</h2>
              <span className="inline-flex items-center gap-1 rounded-full border border-violet-300/25 bg-violet-300/10 px-2.5 py-1 text-xs font-semibold text-violet-200">
                <Sparkles className="h-3 w-3" aria-hidden="true" /> New game
              </span>
            </div>
            <p className="max-w-2xl text-sm leading-6 text-slate-300">
              A relaxing block puzzle. Fit shapes onto the board, clear rows and columns,
              build combos, and beat your best score. Includes daily challenges and offline play.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
              <span>{release ? release.version : "Release coming soon"}</span>
              <span>Android</span>
              <span>{release?.fileSize ?? "APK not published yet"}</span>
              {release?.publishedAt ? (
                <span>Updated {new Date(release.publishedAt).toLocaleDateString("en", {
                  year: "numeric", month: "short", day: "numeric",
                })}</span>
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
            <a href={release.releaseUrl} target="_blank" rel="noreferrer"
              className="text-center text-xs font-medium text-violet-200/80 transition hover:text-violet-100">
              View release notes ↗
            </a>
          ) : (
            <a href="https://github.com/alisiddique313/Block-Master/releases"
              target="_blank" rel="noreferrer"
              className="text-center text-xs font-medium text-violet-200/80 transition hover:text-violet-100">
              Check GitHub releases ↗
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}
