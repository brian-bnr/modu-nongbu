const STORAGE_KEY = "mdfarm_my_region";
const CHANGE_EVENT = "mdfarm:my-region";

export function getMyRegion(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** null을 넘기면 저장한 지역을 지운다. */
export function setMyRegion(region: string | null) {
  try {
    if (region) window.localStorage.setItem(STORAGE_KEY, region);
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // localStorage를 못 쓰는 환경에서는 기억만 못 할 뿐 이동은 그대로 된다.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribeMyRegion(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}
