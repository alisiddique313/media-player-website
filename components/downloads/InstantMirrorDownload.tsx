import { Monitor, Smartphone, Radio } from "lucide-react";
import Card from "@/components/ui/Card";
import DownloadButton from "./DownloadButton";
import { getInstantMirrorRelease } from "@/lib/downloads";

export default async function InstantMirrorDownload() {
  const release = await getInstantMirrorRelease();

  return (
    <Card className="mt-8 p-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400/25 to-blue-500/25 text-cyan-200">
            <Radio className="h-7 w-7" aria-hidden="true" />
          </span>
          <div>
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <h2 className="text-2xl font-bold text-white">Instant Mirror</h2>
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 text-xs font-semibold text-cyan-200">New app</span>
            </div>
            <p className="max-w-2xl text-sm leading-6 text-slate-400">
              Mirror your Android phone screen to your Windows PC over a local Wi-Fi or hotspot connection.
              No internet connection is required for local mirroring.
            </p>
            <p className="mt-2 text-xs text-slate-500">
              {release ? `Latest release ${release.version}` : "No published release available"}
              {release?.publishedAt ? ` · ${new Date(release.publishedAt).toLocaleDateString("en", { year: "numeric", month: "short", day: "numeric" })}` : ""}
            </p>
          </div>
        </div>
        {release ? (
          <a href={release.releaseUrl} target="_blank" rel="noreferrer" className="shrink-0 text-sm font-semibold text-cyan-300 hover:text-cyan-200">
            View release notes ↗
          </a>
        ) : null}
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-white/[0.025] p-5">
          <div className="mb-3 flex items-center gap-2 text-white">
            <Monitor className="h-5 w-5 text-cyan-300" aria-hidden="true" />
            <h3 className="font-semibold">Windows receiver</h3>
          </div>
          <p className="mb-4 text-sm text-slate-400">
            Windows 10/11 · {release?.windows ? `${release.windows.fileName} · ${release.windows.fileSize}` : "Download unavailable"}
          </p>
          <DownloadButton href={release?.windows?.url} label="Download for Windows" className="w-full" />
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.025] p-5">
          <div className="mb-3 flex items-center gap-2 text-white">
            <Smartphone className="h-5 w-5 text-cyan-300" aria-hidden="true" />
            <h3 className="font-semibold">Android sender</h3>
          </div>
          <p className="mb-4 text-sm text-slate-400">
            Android · {release?.android ? `${release.android.fileName} · ${release.android.fileSize}` : "Download unavailable"}
          </p>
          <DownloadButton href={release?.android?.url} label="Download APK" className="w-full" />
        </div>
      </div>
    </Card>
  );
}
