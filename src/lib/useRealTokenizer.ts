"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { approximateTokenize, type TokenPiece } from "./tokenizer";

type RealTokenizer = {
  encode: (text: string) => number[];
  decode: (tokens: number[]) => string;
};

let tokenizerPromise: Promise<RealTokenizer> | null = null;

function loadRealTokenizer(): Promise<RealTokenizer> {
  if (!tokenizerPromise) {
    tokenizerPromise = import("gpt-tokenizer/encoding/o200k_base").then(
      (module) => ({
        encode: (text) =>
          module.encode(text, { disallowedSpecial: new Set<string>() }),
        decode: module.decode,
      }),
    );
  }
  return tokenizerPromise;
}

export type TokenizerStatus = "loading" | "ready" | "fallback";

export function useNearViewport<T extends HTMLElement>(rootMargin = "600px 0px") {
  const ref = useRef<T | null>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (near) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [near, rootMargin]);

  return { ref, near };
}

export function useRealTokenizer(text: string, enabled = true) {
  const [tokenizer, setTokenizer] = useState<RealTokenizer | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!enabled || tokenizer) return;
    let active = true;
    loadRealTokenizer()
      .then((loaded) => {
        if (active) setTokenizer(() => loaded);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [enabled, tokenizer]);

  const tokens = useMemo<TokenPiece[] | null>(() => {
    if (!text) return [];
    if (tokenizer) {
      return tokenizer.encode(text).map((id) => {
        const decoded = tokenizer.decode([id]);
        return {
          id,
          // Some tokens are partial bytes of a multi-byte character (e.g. emoji).
          text: decoded.includes("\uFFFD") ? "" : decoded,
        };
      });
    }
    if (failed) {
      return approximateTokenize(text).map((piece) => ({ id: null, text: piece }));
    }
    return null;
  }, [text, tokenizer, failed]);

  const status: TokenizerStatus = tokenizer
    ? "ready"
    : failed
      ? "fallback"
      : "loading";

  return { tokens, status };
}
