import DownloadCard from "./DownloadCard";
import { getLatestDownloads } from "@/lib/downloads";

export default async function PlatformDownload() {
  const releases = await getLatestDownloads();

  return (
    <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
      <DownloadCard platform="windows" release={releases.windows} />
      <DownloadCard platform="android" release={releases.android} />
    </div>
  );
}
