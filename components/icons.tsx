import type { LightKind } from "@/lib/types";

export const TEMP_ICON = (kind: LightKind) => {
  const glow = "drop-shadow(0 0 10px rgba(255,190,120,.9))";
  switch (kind) {
    case "capsule":
      return <svg viewBox="0 0 40 80" className="h-3/4" style={{ filter: glow }}><rect x="12" y="6" width="16" height="68" rx="8" fill="#ffe2b8" /><rect x="11" y="34" width="18" height="12" rx="2" fill="#c8a97a" /></svg>;
    case "sconce":
      return <svg viewBox="0 0 60 60" className="h-1/2" style={{ filter: glow }}><circle cx="30" cy="30" r="22" fill="#b08d57" /><circle cx="30" cy="30" r="16" fill="#ffe2b8" /></svg>;
    case "backlight":
      return <svg viewBox="0 0 80 50" className="w-3/5" style={{ filter: glow }}><rect x="4" y="4" width="72" height="42" rx="3" fill="#ffd9a6" opacity=".6" /><rect x="10" y="9" width="60" height="32" rx="2" fill="#0b0b0c" /></svg>;
    default:
      return <svg viewBox="0 0 80 20" className="w-3/4" style={{ filter: glow }}><rect x="2" y="7" width="76" height="6" rx="3" fill="#ffe2b8" /></svg>;
  }
};

export const Icon = {
  rotate: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>,
  ruler: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4"><path d="M3 17 17 3l4 4L7 21z" /><path d="m7 13 2 2M10 10l2 2M13 7l2 2" /></svg>,
  grid: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>,
  sliders: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" /><circle cx="16" cy="6" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="18" cy="18" r="2" /></svg>,
  list: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path d="M8 6h13M8 12h13M8 18h13" /><circle cx="4" cy="6" r="1" /><circle cx="4" cy="12" r="1" /><circle cx="4" cy="18" r="1" /></svg>,
  close: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4"><path d="M6 6l12 12M18 6 6 18" /></svg>,
  trash: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></svg>,
  copy: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4"><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" /></svg>,
  arrow: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4"><path d="M5 12h14M13 6l6 6-6 6" /></svg>,
  menu: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5"><path d="M4 7h16M4 12h16M4 17h16" /></svg>,
};
