"use client";

import { useSyncExternalStore } from "react";

// The clock is an external system: this page is statically prerendered, so a
// date rendered on the server would be frozen at build time. Reading it through
// useSyncExternalStore keeps hydration safe (the server snapshot is null) while
// giving every visitor their own current date and timezone.
const subscribe = () => () => {};

let cachedDate: string | null = null;

function getSnapshot() {
  // Cached so repeated renders get an identical value — a fresh string each
  // call would make React loop.
  cachedDate ??= new Date().toLocaleDateString(undefined, {
    dateStyle: "long",
  });
  return cachedDate;
}

const getServerSnapshot = () => null;

export default function TodayDate() {
  const today = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <p className="text-center text-lg text-zinc-700 dark:text-zinc-300">
      {/* Non-breaking space holds the line's height before the date arrives. */}
      {today ?? " "}
    </p>
  );
}
