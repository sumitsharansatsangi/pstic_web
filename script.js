"use strict";

const platforms = {
  android: {
    label: "Android",
    url: "https://example.com/downloads/psticker-android.apk"
  },
  ios: {
    label: "iPhone / iPad (iOS)",
    url: "https://example.com/downloads/psticker-ios.ipa"
  },
  windows: {
    label: "Windows",
    url: "https://example.com/downloads/psticker-windows.exe"
  },
  macos: {
    label: "macOS",
    url: "https://example.com/downloads/psticker-macos.dmg"
  },
  linux: {
    label: "Linux",
    url: "https://example.com/downloads/psticker-linux.AppImage"
  }
};

function detectPlatform() {
  const ua = navigator.userAgent || "";
  const platform = navigator.userAgentData?.platform || navigator.platform || "";
  const isAppleTouch = platform === "MacIntel" && navigator.maxTouchPoints > 1;

  if (/android/i.test(ua) || /android/i.test(platform)) return "android";
  if (/iPhone|iPad|iPod/i.test(ua) || isAppleTouch) return "ios";
  if (/Windows/i.test(platform) || /Windows/i.test(ua)) return "windows";
  if (/Mac/i.test(platform) || /Mac OS/i.test(ua)) return "macos";
  if (/Linux/i.test(platform) || /Linux/i.test(ua)) return "linux";
  return null;
}

function updateDownloadPanel(platformKey) {
  const platform = platforms[platformKey];
  if (!platform) return;

  document.querySelector("#download-url").textContent = platform.url;
  document.querySelector("#download-status").textContent =
    `This is a demo ${platform.label} URL, not a live download. Official links will be added when available.`;
}

document.querySelector("#year").textContent = String(new Date().getFullYear());

const platformSelect = document.querySelector("#platform-select");
if (platformSelect) {
  const detectedCopy = document.querySelector("#detected-copy");
  const detectedPlatform = detectPlatform();

  if (detectedPlatform) {
    platformSelect.value = detectedPlatform;
    detectedCopy.textContent = `Detected ${platforms[detectedPlatform].label} — showing a demo URL`;
  } else {
    detectedCopy.textContent = "Could not identify your platform — choose one below";
  }

  updateDownloadPanel(platformSelect.value);
  platformSelect.addEventListener("change", (event) => updateDownloadPanel(event.target.value));
  document.querySelector("#copy-url").addEventListener("click", async (event) => {
    const button = event.currentTarget;
    const status = document.querySelector("#download-status");
    try {
      await navigator.clipboard.writeText(document.querySelector("#download-url").textContent);
      button.textContent = "Copied";
      status.textContent = "Demo URL copied. It is not a live app download.";
      window.setTimeout(() => { button.textContent = "Copy URL"; }, 1800);
    } catch (error) {
      status.textContent = "Could not copy automatically. Select and copy the demo URL above.";
    }
  });
}
