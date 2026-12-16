import Link from "next/link";
import { ArrowRight, AudioLines, Captions, Clapperboard, MonitorPlay, Play, Sparkles, Subtitles, Volume2 } from "lucide-react";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import DownloadButton from "@/components/downloads/DownloadButton";
import { getLatestDownloads, platformMeta } from "@/lib/downloads";

const highlights = [
  { icon: MonitorPlay, label: "Smooth playback" },
  { icon: Captions, label: "Subtitle support" },
  { icon: AudioLines, label: "Video & music" },
];

export default async function Hero() {
  const releases = await getLatestDownloads();

  return (
    <section className="playit-hero relative isolate overflow-hidden border-b border-white/[0.06]">
      <div aria-hidden="true" className="hero-orb hero-orb-blue" />
      <div aria-hidden="true" className="hero-orb hero-orb-amber" />
      <Container className="relative z-10 grid min-h-[650px] items-center gap-12 py-16 lg:grid-cols-[0.88fr_1.12fr] lg:py-20">
        <div className="hero-copy max-w-xl">
          <Badge><Sparkles className="mr-1.5 h-3.5 w-3.5" /> Powerful · Customizable · Made for your media</Badge>
          <h1 className="mt-7 text-[3.25rem] font-black leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl xl:text-[4.65rem]">
            The player for <span className="hero-gradient-text">every moment.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-slate-300 sm:text-lg">
            Bring your videos, music and playlists together. Meet Playit — a clean, capable media experience designed to keep the focus on what you love to watch and hear.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <DownloadButton
              href={releases.windows?.url}
              label={platformMeta.windows.heroLabel}
              className="hero-download-primary w-full sm:w-auto"
            />
            <Link href="/features" className="hero-secondary inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10">
              <Play className="h-4 w-4 fill-current" /> Explore features <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-400">
            <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Windows 10 / 11</span>
            <span>Android support</span>
            <span>Desktop {releases.windows?.version ?? "—"} · Android {releases.android?.version ?? "—"}</span>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6">
            {highlights.map(({ icon: Icon, label }) => <div key={label} className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300"><Icon className="h-4 w-4 text-cyan-300" />{label}</div>)}
          </div>
        </div>

        <div className="hero-visual relative mx-auto w-full max-w-[720px] lg:ml-auto">
          <div className="hero-visual-glow" />
          <div className="hero-window relative overflow-hidden rounded-2xl border border-white/15 bg-[#080d18] shadow-[0_35px_100px_rgba(0,0,0,.65)]">
            <div className="flex h-11 items-center justify-between border-b border-white/10 bg-[#101827] px-4">
              <div className="flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-violet-500 to-cyan-400"><Play className="h-3 w-3 fill-white text-white" /></span><span className="text-[11px] font-bold tracking-wide text-slate-200">Playit Media Player</span></div>
              <div className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-slate-600"/><i className="h-2 w-2 rounded-full bg-slate-600"/><i className="h-2 w-2 rounded-full bg-rose-400"/></div>
            </div>
            <div className="player-stage relative flex aspect-[16/9] items-center justify-center overflow-hidden">
              <div className="stage-stars" />
              <div className="stage-planet" />
              <div className="stage-horizon" />
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-white/10 shadow-[0_0_45px_rgba(67,190,255,.3)] backdrop-blur"><Play className="ml-1 h-7 w-7 fill-white text-white" /></div>
                <span className="text-xs font-bold uppercase tracking-[.32em] text-white/80">Your next favorite</span>
                <span className="mt-1 text-2xl font-black tracking-tight text-white sm:text-3xl">starts here.</span>
              </div>
              <div className="absolute left-4 top-4 rounded-lg border border-white/15 bg-black/30 px-3 py-1.5 text-[10px] font-bold tracking-widest text-white/80 backdrop-blur">PLAYIT · NOW PLAYING</div>
              <div className="absolute right-4 top-4 flex gap-2"><span className="rounded-md border border-cyan-300/40 bg-cyan-300/10 px-2 py-1 text-[10px] font-black text-cyan-200">VIDEO</span><span className="rounded-md border border-violet-300/40 bg-violet-300/10 px-2 py-1 text-[10px] font-black text-violet-200">AUDIO</span></div>
            </div>
            <div className="bg-[#0b1220] px-4 pb-4 pt-3">
              <div className="mb-3 flex items-center justify-between text-[10px] text-slate-400"><span>Midnight journey.mp4</span><span>01:24 / 03:48</span></div>
              <div className="h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[38%] rounded-full bg-gradient-to-r from-cyan-300 to-blue-500" /></div>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-4 text-slate-300"><Volume2 className="h-4 w-4"/><Subtitles className="h-4 w-4"/><AudioLines className="h-4 w-4"/></div>
                <div className="flex items-center gap-5 text-white"><span className="text-xs text-slate-400">−10s</span><button aria-label="Play preview" className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan-300 to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/20"><Play className="ml-0.5 h-4 w-4 fill-current"/></button><span className="text-xs text-slate-400">+10s</span></div>
                <span className="text-[10px] font-bold tracking-widest text-slate-400">PLAYIT</span>
              </div>
            </div>
          </div>
          <div className="hero-float-card absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-xl border border-white/15 bg-[#111b2b]/95 p-3 shadow-2xl backdrop-blur sm:flex"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-300"><Clapperboard className="h-5 w-5"/></span><span><b className="block text-xs text-white">Your library, organized</b><small className="text-[10px] text-slate-400">Videos · Music · Playlists</small></span></div>
          <div className="hero-float-tag absolute -right-3 top-1/3 hidden rounded-lg border border-amber-300/25 bg-[#171522]/90 px-3 py-2 text-[10px] font-black tracking-widest text-amber-200 shadow-xl sm:block">BUILT TO PLAY</div>
        </div>
      </Container>
    </section>
  );
}
