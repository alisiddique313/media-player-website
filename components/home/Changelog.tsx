import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { getLatestDownloads } from "@/lib/downloads";

const notes = [
  "First public release for Windows and Android",
  "Video and music playback",
  "Playlist and queue support",
  "Modern dark interface",
];

export default async function Changelog() {
  const releases = await getLatestDownloads();

  return (
    <section className="py-20">
      <Container>
        <SectionHeading title="What's new" />
        <Card className="mx-auto max-w-2xl p-8">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-xl font-semibold text-white">Latest releases</h3>
            <Badge>GitHub Releases</Badge>
          </div>
          <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-slate-400">Windows Desktop</p>
              <p className="mt-1 font-semibold text-white">{releases.windows?.version ?? "No release yet"}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-slate-400">Android</p>
              <p className="mt-1 font-semibold text-white">{releases.android?.version ?? "No release yet"}</p>
            </div>
          </div>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-slate-300 marker:text-indigo-400">
            {notes.map((note) => <li key={note}>{note}</li>)}
          </ul>
        </Card>
      </Container>
    </section>
  );
}
