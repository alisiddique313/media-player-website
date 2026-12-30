export type Platform = "windows" | "android";

export type InstantMirrorRelease = {
  version: string;
  releaseUrl: string;
  publishedAt: string;
  windows: { fileName: string; fileSize: string; url: string } | null;
  android: { fileName: string; fileSize: string; url: string } | null;
};

export type InstantMirrorStagingBuild = {
  version: string;
  runUrl: string;
  createdAt: string;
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
  name: string | null;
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
        next: { revalidate: 15 },
      },
    );

    if (!response.ok) return null;

    const release = (await response.json()) as GitHubRelease;
    if (release.draft || release.prerelease) return null;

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

    // Instant Mirror publishes a Windows setup installer (.exe), not a ZIP.
    // Match the installer first so the Windows card never stays unavailable
    // just because the release no longer contains a portable archive.
    const windows = release.assets.find((item) => item.name.toLowerCase().endsWith(".exe"));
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

/**
 * Latest published Instant Mirror staging pre-release.
 *
 * Use the release's public browser_download_url assets rather than the
 * Actions artifact API. Actions artifact archive_download_url points to an
 * authenticated API endpoint and cannot be used as a public website download.
 */
export async function getInstantMirrorStagingBuild(): Promise<InstantMirrorStagingBuild | null> {
  try {
    const response = await fetch(
      "https://api.github.com/repos/alisiddique313/instant-mirror/releases?per_page=30",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
        },
        next: { revalidate: 60 },
      },
    );
    if (!response.ok) return null;

    const releases = (await response.json()) as GitHubRelease[];
    const stagingRelease = releases
      .filter(
        (release) =>
          !release.draft &&
          release.prerelease &&
          release.tag_name.startsWith("staging-"),
      )
      .sort(
        (a, b) =>
          new Date(b.published_at ?? 0).getTime() -
          new Date(a.published_at ?? 0).getTime(),
      )[0];

    if (!stagingRelease) return null;

    const windows = stagingRelease.assets.find((asset) =>
      asset.name.toLowerCase().endsWith(".exe"),
    );
    const android = stagingRelease.assets.find((asset) =>
      asset.name.toLowerCase().endsWith(".apk"),
    );
    const toAsset = (asset: GitHubRelease["assets"][number] | undefined) =>
      asset
        ? {
            fileName: asset.name,
            fileSize: formatFileSize(asset.size),
            // This is the public release asset URL, not /actions/artifacts/.../zip.
            url: asset.browser_download_url,
          }
        : null;

    return {
      version: stagingRelease.name || stagingRelease.tag_name,
      runUrl: stagingRelease.html_url,
      createdAt: stagingRelease.published_at ?? "",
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

/** Latest Android release for the standalone Block Master puzzle game. */
export async function getBlockMasterRelease(): Promise<ReleaseDownload | null> {
  try {
    const response = await fetch(
      "https://api.github.com/repos/alisiddique313/Block-Master/releases/latest",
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

    const asset = release.assets.find((item) => item.name.toLowerCase().endsWith(".apk"));
    if (!asset) return null;

    return {
      version: release.tag_name,
      fileName: asset.name,
      fileSize: formatFileSize(asset.size),
      requirements: "Android",
      url: asset.browser_download_url,
      releaseUrl: release.html_url,
      publishedAt: release.published_at ?? "",
      releaseNotes: release.body?.trim() ?? "",
    };
  } catch {
    return null;
  }
}

/** Latest installable Android build for the standalone 2048 Puzzle game. */
export async function getPuzzleGameRelease(): Promise<ReleaseDownload | null> {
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

    const asset = release.assets.find((item) => item.name.toLowerCase().endsWith(".apk"));
    if (!asset) return null;

    return {
      version: release.tag_name,
      fileName: asset.name,
      fileSize: formatFileSize(asset.size),
      requirements: "Android",
      url: asset.browser_download_url,
      releaseUrl: release.html_url,
      publishedAt: release.published_at ?? "",
      releaseNotes: release.body?.trim() ?? "",
    };
  } catch {
    return null;
  }
}

/** Latest published Android APK for the standalone Bus Master game. */
export async function getBusMasterRelease(): Promise<ReleaseDownload | null> {
  try {
    const response = await fetch(
      "https://api.github.com/repos/alisiddique313/Bus-Master/releases/latest",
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

    const asset = release.assets.find((item) => item.name.toLowerCase().endsWith(".apk"));
    if (!asset) return null;

    return {
      version: release.tag_name,
      fileName: asset.name,
      fileSize: formatFileSize(asset.size),
      requirements: "Android",
      url: asset.browser_download_url,
      releaseUrl: release.html_url,
      publishedAt: release.published_at ?? "",
      releaseNotes: release.body?.trim() ?? "",
    };
  } catch {
    return null;
  }
}
