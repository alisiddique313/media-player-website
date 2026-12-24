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

type GitHubActionsRun = {
  id: number;
  run_number: number;
  head_branch: string;
  html_url: string;
  created_at: string;
  status: string;
  conclusion: string | null;
};

type GitHubArtifact = {
  name: string;
  size_in_bytes: number;
  archive_download_url: string;
  expired: boolean;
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
 * Latest successful staging-branch CI artifacts for Instant Mirror.
 * GitHub Actions publishes each artifact as a ZIP archive.
 */
export async function getInstantMirrorStagingBuild(): Promise<InstantMirrorStagingBuild | null> {
  try {
    const headers = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    };
    const runsResponse = await fetch(
      "https://api.github.com/repos/alisiddique313/instant-mirror/actions/runs?branch=staging&status=success&per_page=10",
      { headers, next: { revalidate: 60 } },
    );
    if (!runsResponse.ok) return null;

    const runsData = (await runsResponse.json()) as { workflow_runs: GitHubActionsRun[] };
    const latestRun = runsData.workflow_runs.find(
      (run) => run.head_branch === "staging" && run.status === "completed" && run.conclusion === "success",
    );
    if (!latestRun) return null;

    const artifactsResponse = await fetch(
      `https://api.github.com/repos/alisiddique313/instant-mirror/actions/runs/${latestRun.id}/artifacts`,
      { headers, next: { revalidate: 60 } },
    );
    if (!artifactsResponse.ok) return null;

    const artifactsData = (await artifactsResponse.json()) as { artifacts: GitHubArtifact[] };
    const availableArtifacts = artifactsData.artifacts.filter((artifact) => !artifact.expired);
    const windows = availableArtifacts.find((artifact) => artifact.name === "instant-mirror-windows-build");
    const android = availableArtifacts.find((artifact) => artifact.name === "instant-mirror-android-apk");
    const toArtifact = (artifact: GitHubArtifact | undefined) =>
      artifact
        ? {
            fileName: artifact.name === "instant-mirror-windows-build" ? "Windows build (ZIP)" : "Android APK (ZIP)",
            fileSize: formatFileSize(artifact.size_in_bytes),
            url: artifact.archive_download_url,
          }
        : null;

    return {
      version: `Staging build #${latestRun.run_number}`,
      runUrl: latestRun.html_url,
      createdAt: latestRun.created_at,
      windows: toArtifact(windows),
      android: toArtifact(android),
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
