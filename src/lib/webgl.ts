import { useSyncExternalStore } from "react";

let webgl: boolean | undefined;

function hasWebGL() {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

export const useMedia = (query: string) =>
  useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => false
  );

const never = () => () => {};
export const useWebGL = () => useSyncExternalStore(never, () => (webgl ??= hasWebGL()), () => false);
