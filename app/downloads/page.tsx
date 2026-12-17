import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import PlatformDownload from "@/components/downloads/PlatformDownload";
import { siteConfig } from "@/config/site";
import ReleaseAutoRefresh from "@/components/downloads/ReleaseAutoRefresh";
import InstantMirrorDownload from "@/components/downloads/InstantMirrorDownload";
import PuzzleGameDownload from "@/components/downloads/PuzzleGameDownload";
import BlockMasterDownload from "@/components/downloads/BlockMasterDownload";
export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Downloads",
  description: "Download PLAYit and Instant Mirror for Windows and Android.",
  alternates: { canonical: "/downloads" },
};

export default function Page() {
  return (
    <section className="py-16 sm:py-24"><Container>
      <SectionHeading as="h1" title={`Download ${siteConfig.name}`} description="Choose your platform." />
      <PlatformDownload />
      <InstantMirrorDownload />
      <PuzzleGameDownload />
      <BlockMasterDownload />
      <ReleaseAutoRefresh />
    </Container></section>
  );
}
