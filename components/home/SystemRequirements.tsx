import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import { getLatestDownloads, platformMeta } from "@/lib/downloads";

export default async function SystemRequirements() {
  const downloads = await getLatestDownloads();
  const items = (["windows", "android"] as const).map((platform) => ({
    name: platformMeta[platform].label,
    req: platformMeta[platform].short,
    size: downloads[platform]?.fileSize ?? "Download currently unavailable",
  }));

  return (
    <section className="py-20">
      <Container>
        <SectionHeading title="System requirements" />
        <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
          {items.map((item) => (
            <Card key={item.name} className="p-6">
              <h3 className="font-semibold text-white">{item.name}</h3>
              <p className="mt-2 text-slate-300">{item.req}</p>
              <p className="mt-1 text-sm text-slate-500">
                {item.size}{downloads[item.name === "Windows" ? "windows" : "android"] ? " download" : ""}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
