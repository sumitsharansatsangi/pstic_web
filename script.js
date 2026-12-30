"use strict";

const platforms = {
  android: {
    label: "Android",
    url: "https://play.google.com/store/apps/details?id=com.kumpali.psticker",
    live: true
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
  document.querySelector(".download-url-label").textContent =
    platform.live ? "GOOGLE PLAY LINK" : "DEMO DOWNLOAD URL — NOT A LIVE LINK";
  document.querySelector("#store-link").hidden = !platform.live;
  document.querySelector("#detected-copy").textContent = platformKey === detectedPlatform
    ? `Detected ${platform.label}${platform.live ? "" : " — showing a demo URL"}`
    : `Showing ${platform.label}${platform.live ? "" : " — demo URL"}`;
  document.querySelector("#download-status").textContent = platform.live
    ? "PSticker for Android is available on Google Play."
    : `This is a demo ${platform.label} URL, not a live download. Official links will be added when available.`;
}

document.querySelector("#year").textContent = String(new Date().getFullYear());

const platformSelect = document.querySelector("#platform-select");
const detectedPlatform = detectPlatform();
if (platformSelect) {
  if (detectedPlatform) {
    platformSelect.value = detectedPlatform;
  }

  updateDownloadPanel(platformSelect.value);
  if (!detectedPlatform) {
    document.querySelector("#detected-copy").textContent = "Could not identify your platform — choose one below";
  }
  platformSelect.addEventListener("change", (event) => updateDownloadPanel(event.target.value));
  document.querySelector("#copy-url").addEventListener("click", async (event) => {
    const button = event.currentTarget;
    const status = document.querySelector("#download-status");
    try {
      await navigator.clipboard.writeText(document.querySelector("#download-url").textContent);
      button.textContent = "Copied";
      status.textContent = platforms[platformSelect.value].live
        ? "Google Play link copied."
        : "Demo URL copied. It is not a live app download.";
      window.setTimeout(() => { button.textContent = "Copy URL"; }, 1800);
    } catch (error) {
      status.textContent = "Could not copy automatically. Select and copy the URL above.";
    }
  });
}
