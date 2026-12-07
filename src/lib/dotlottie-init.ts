"use client";

import { setWasmUrl } from "@lottiefiles/dotlottie-react";
import { assetUrl } from "@/lib/asset-url";

let initialized = false;

/** Self-host WASM so dotlottie works under strict production CSP on Vercel. */
export function initDotLottieWasm() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  setWasmUrl(assetUrl("static/dotlottie-player.wasm"));
}

initDotLottieWasm();
