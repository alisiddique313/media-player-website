import { Monitor, Smartphone } from "lucide-react";
import Card from "@/components/ui/Card";
import DownloadButton from "./DownloadButton";
import {
  platformMeta,
  type Platform,
  type ReleaseDownload,
} from "@/lib/downloads";
import { siteConfig } from "@/config/site";

export default function DownloadCard({
  platform,
  release,
}: {
  platform: Platform;
  release: ReleaseDownload | null;
}) {
  const meta = platformMeta[platform];
  const Icon = platform === "windows" ? Monitor : Smartphone;
  const rows = [
    ["Latest version", release?.version ?? "Not released yet"],
    ["Requires", meta.short],
    ["File", release?.fileName ?? meta.ext],
    ["Size", release?.fileSize ?? "Unavailable"],
    [
      "Released",
      release?.publishedAt
        ? new Date(release.publishedAt).toLocaleDateString("en", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })
        : "—",
    ],
  ];

  return (
    <Card className="flex flex-col p-8">
      <div className="flex items-center gap-4">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-indigo-500/30 to-violet-500/30 text-indigo-200">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-xl font-semibold text-white">PLAYit {meta.label}</h3>
          <p className="text-sm text-slate-400">{siteConfig.name} for {meta.label}</p>
        </div>
      </div>

      <dl className="my-6 divide-y divide-white/10 text-sm">
        {rows.map(([key, value]) => (
          <div key={key} className="flex justify-between gap-4 py-2.5">
            <dt className="text-slate-400">{key}</dt>
            <dd className="text-right font-medium text-white">{value}</dd>
          </div>
        ))}
      </dl>

      {release?.releaseNotes ? (
        <div className="mb-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            What’s new
          </p>
          <p className="whitespace-pre-line text-sm leading-6 text-slate-300">
            {release.releaseNotes.length > 420
              ? `${release.releaseNotes.slice(0, 420).trim()}…`
              : release.releaseNotes}
          </p>
          <a
            href={release.releaseUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex text-sm font-semibold text-cyan-300 hover:text-cyan-200"
          >
            Full release notes
          </a>
        </div>
      ) : null}

      <DownloadButton
        href={release?.url}
        label={meta.cardLabel}
        className="mt-auto w-full"
      />
      {!release ? (
        <p className="mt-3 text-center text-xs text-slate-500">
          No published downloadable release was found.
        </p>
      ) : null}
    </Card>
  );
}
