import { useEffect, useState } from "react";

/** True only in the browser after the first render. */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
