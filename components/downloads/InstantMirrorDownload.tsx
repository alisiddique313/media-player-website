import { Monitor, Smartphone, Radio, Wifi, ShieldCheck } from "lucide-react";
import Card from "@/components/ui/Card";
import DownloadButton from "./DownloadButton";
import { getInstantMirrorRelease, getInstantMirrorStagingBuild } from "@/lib/downloads";

export default async function InstantMirrorDownload() {
  const [release, staging] = await Promise.all([
    getInstantMirrorRelease(),
    getInstantMirrorStagingBuild(),
  ]);

  return (
    <Card className="relative mt-8 overflow-hidden p-6 sm:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="relative">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 text-cyan-200 shadow-lg shadow-cyan-950/20">
              <Radio className="h-7 w-7" aria-hidden="true" />
            </span>
            <div>
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-bold tracking-tight text-white">Instant Mirror</h2>
                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 text-xs font-semibold text-cyan-200">New app</span>
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-300">Local network</span>
              </div>
              <p className="max-w-2xl text-sm leading-6 text-slate-400">
                Mirror your Android screen to your Windows PC over the same Wi-Fi network or a phone hotspot.
                Your local connection works without internet access.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5"><Wifi className="h-3.5 w-3.5 text-cyan-300" /> Wi-Fi / hotspot</span>
                <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-cyan-300" /> Approve trusted devices</span>
                <span className="text-slate-500">
                  {release ? `Latest ${release.version}` : "Release information unavailable"}
                  {release?.publishedAt ? ` · ${new Date(release.publishedAt).toLocaleDateString("en", { year: "numeric", month: "short", day: "numeric" })}` : ""}
                </span>
              </div>
            </div>
          </div>
          {release ? (
            <a href={release.releaseUrl} target="_blank" rel="noreferrer" className="shrink-0 text-sm font-semibold text-cyan-300 transition hover:text-cyan-100">
              View release notes ↗
            </a>
          ) : null}
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-5 transition hover:border-cyan-300/30">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-white">
                <Monitor className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                <h3 className="font-semibold">Windows receiver</h3>
              </div>
              <span className={`rounded-full px-2 py-1 text-[11px] font-semibold ${release?.windows ? "bg-emerald-400/10 text-emerald-300" : "bg-amber-400/10 text-amber-300"}`}>
                {release?.windows ? "Ready to install" : "Coming soon"}
              </span>
            </div>
            <p className="mb-1 text-sm text-slate-300">Windows 10/11</p>
            <p className="mb-4 min-h-5 text-xs text-slate-500">
              {release?.windows ? `${release.windows.fileName} · ${release.windows.fileSize}` : "Windows setup installer is not attached to the latest release yet."}
            </p>
            <DownloadButton href={release?.windows?.url} label={release?.windows ? "Download for Windows" : "Download for Windows (coming soon)"} className="w-full" />
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-5 transition hover:border-cyan-300/30">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-white">
                <Smartphone className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                <h3 className="font-semibold">Android sender</h3>
              </div>
              <span className={`rounded-full px-2 py-1 text-[11px] font-semibold ${release?.android ? "bg-emerald-400/10 text-emerald-300" : "bg-amber-400/10 text-amber-300"}`}>
                {release?.android ? "APK available" : "Coming soon"}
              </span>
            </div>
            <p className="mb-1 text-sm text-slate-300">Android</p>
            <p className="mb-4 min-h-5 text-xs text-slate-500">
              {release?.android ? `${release.android.fileName} · ${release.android.fileSize}` : "Android APK is not attached to the latest release yet."}
            </p>
            <DownloadButton href={release?.android?.url} label="Download APK" className="w-full" />
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-7">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-bold text-white">Staging builds</h3>
                <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-xs font-semibold text-amber-200">Testing</span>
              </div>
              <p className="text-sm text-slate-400">Latest successful builds from the staging branch. For testing only.</p>
              {staging ? <p className="mt-1 text-xs text-slate-500">{staging.version} · Updated {new Date(staging.createdAt).toLocaleString("en", { dateStyle: "medium", timeStyle: "short" })}</p> : null}
            </div>
            {staging ? (
              <a href={staging.runUrl} target="_blank" rel="noreferrer" className="shrink-0 text-sm font-semibold text-amber-200 transition hover:text-amber-100">
                View staging build ↗
              </a>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-amber-300/20 bg-amber-950/10 p-5 transition hover:border-amber-300/40">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-white">
                  <Monitor className="h-5 w-5 text-amber-200" aria-hidden="true" />
                  <h4 className="font-semibold">Staging Windows</h4>
                </div>
                <span className={`rounded-full px-2 py-1 text-[11px] font-semibold ${staging?.windows ? "bg-emerald-400/10 text-emerald-300" : "bg-slate-700/60 text-slate-300"}`}>
                  {staging?.windows ? "Build ready" : "Not available"}
                </span>
              </div>
              <p className="mb-1 text-sm text-slate-300">Windows 10/11</p>
              <p className="mb-4 min-h-5 text-xs text-slate-500">
                {staging?.windows ? `${staging.windows.fileName} · ${staging.windows.fileSize}` : "No successful staging Windows artifact found."}
              </p>
              <DownloadButton href={staging?.windows?.url} label="Download staging Windows" className="w-full" />
            </div>

            <div className="rounded-2xl border border-amber-300/20 bg-amber-950/10 p-5 transition hover:border-amber-300/40">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-white">
                  <Smartphone className="h-5 w-5 text-amber-200" aria-hidden="true" />
                  <h4 className="font-semibold">Staging Android APK</h4>
                </div>
                <span className={`rounded-full px-2 py-1 text-[11px] font-semibold ${staging?.android ? "bg-emerald-400/10 text-emerald-300" : "bg-slate-700/60 text-slate-300"}`}>
                  {staging?.android ? "Build ready" : "Not available"}
                </span>
              </div>
              <p className="mb-1 text-sm text-slate-300">Android</p>
              <p className="mb-4 min-h-5 text-xs text-slate-500">
                {staging?.android ? `${staging.android.fileName} · ${staging.android.fileSize}` : "No successful staging Android artifact found."}
              </p>
              <DownloadButton href={staging?.android?.url} label="Download staging APK" className="w-full" />
            </div>
          </div>
          <p className="mt-3 text-center text-[11px] text-slate-500">
            Staging downloads use the public Windows installer (.exe) and Android APK (.apk) attached to the latest staging pre-release. They download directly and are separate from the stable release.
          </p>
        </div>

        <p className="mt-4 text-center text-[11px] text-slate-500">
          Stable release details and download links sync automatically from GitHub.
        </p>
      </div>
    </Card>
  );
}
