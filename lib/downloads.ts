export type Platform = "windows" | "android";

export type InstantMirrorRelease = {
  version: string;
  releaseUrl: string;
  publishedAt: string;
  windows: { fileName: string; fileSize: string; url: string } | null;
  android: { fileName: string; fileSize: string; url: string } | null;
};

export type ReleaseDownload = {
  version: string;
  fileName: string;
  fileSize: string;
  requirements: string;
  url: string;
  releaseUrl: string;
  publishedAt: string;
  releaseNotes: string;
};

type GitHubRelease = {
  tag_name: string;
  html_url: string;
  published_at: string | null;
  body: string | null;
  draft: boolean;
  prerelease: boolean;
  assets: Array<{
    name: string;
    size: number;
    browser_download_url: string;
  }>;
};

const repositories: Record<Platform, string> = {
  windows: "alisiddique313/playit-media-player",
  android: "alisiddique313/Playit-Mobile",
};

export const platformMeta = {
  windows: {
    label: "Windows",
    short: "Windows 10/11",
    ext: ".EXE",
    heroLabel: "Download for Windows",
    cardLabel: "Download for Windows",
  },
  android: {
    label: "Android",
    short: "Android 8+",
    ext: ".APK",
    heroLabel: "Download for Android",
    cardLabel: "Download APK",
  },
} satisfies Record<Platform, Record<string, string>>;

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

async function getPlatformRelease(platform: Platform): Promise<ReleaseDownload | null> {
  try {
    const response = await fetch(
      `https://api.github.com/repos/${repositories[platform]}/releases/latest`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
        },
        // Keep the shared server cache short so newly published releases and
        // their uploaded assets appear quickly without calling GitHub per visitor.
        next: { revalidate: 15 },
      },
    );

    if (!response.ok) return null;

    const release = (await response.json()) as GitHubRelease;
    if (release.draft || release.prerelease) return null;

    // Prefer the Windows installer; use the portable archive only if no EXE
    // has been uploaded to the release yet.
    const asset =
      platform === "windows"
        ? release.assets.find((item) => item.name.toLowerCase().endsWith(".exe")) ??
          release.assets.find((item) => item.name.toLowerCase().endsWith(".zip"))
        : release.assets.find((item) => item.name.toLowerCase().endsWith(".apk"));

    if (!asset) return null;

    return {
      version: release.tag_name,
      fileName: asset.name,
      fileSize: formatFileSize(asset.size),
      requirements: platformMeta[platform].short,
      url: asset.browser_download_url,
      releaseUrl: release.html_url,
      publishedAt: release.published_at ?? "",
      releaseNotes: release.body?.trim() ?? "",
    };
  } catch {
    return null;
  }
}

export async function getInstantMirrorRelease(): Promise<InstantMirrorRelease | null> {
  try {
    const response = await fetch(
      "https://api.github.com/repos/alisiddique313/instant-mirror/releases/latest",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
        },
        next: { revalidate: 15 },
      },
    );
    if (!response.ok) return null;
    const release = (await response.json()) as GitHubRelease;
    if (release.draft || release.prerelease) return null;

    const windows = release.assets.find((item) => item.name.toLowerCase().endsWith(".zip"));
    const android = release.assets.find((item) => item.name.toLowerCase().endsWith(".apk"));
    const toAsset = (asset: GitHubRelease["assets"][number] | undefined) =>
      asset
        ? { fileName: asset.name, fileSize: formatFileSize(asset.size), url: asset.browser_download_url }
        : null;

    return {
      version: release.tag_name,
      releaseUrl: release.html_url,
      publishedAt: release.published_at ?? "",
      windows: toAsset(windows),
      android: toAsset(android),
    };
  } catch {
    return null;
  }
}

export async function getLatestDownloads(): Promise<Record<Platform, ReleaseDownload | null>> {
  const [windows, android] = await Promise.all([
    getPlatformRelease("windows"),
    getPlatformRelease("android"),
  ]);

  return { windows, android };
}


export type PuzzleGameRelease = {
  version: string;
  releaseUrl: string;
  publishedAt: string;
  apk: { fileName: string; fileSize: string; url: string } | null;
};

export async function getPuzzleGameRelease(): Promise<PuzzleGameRelease | null> {
  try {
    const response = await fetch(
      "https://api.github.com/repos/alisiddique313/puzzle-game/releases/latest",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
        },
        next: { revalidate: 15 },
      },
    );

    if (!response.ok) return null;

    const release = (await response.json()) as GitHubRelease;
    if (release.draft || release.prerelease) return null;

    const asset = release.assets.find((item) =>
      item.name.toLowerCase().endsWith(".apk"),
    );

    return {
      version: release.tag_name,
      releaseUrl: release.html_url,
      publishedAt: release.published_at ?? "",
      apk: asset
        ? {
            fileName: asset.name,
            fileSize: formatFileSize(asset.size),
            url: asset.browser_download_url,
          }
        : null,
    };
  } catch {
    return null;
  }
}
