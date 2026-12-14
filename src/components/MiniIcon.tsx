const paths: Record<string, string> = {
  "pin": "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  "cloud": "M7 18a5 5 0 0 1-1-10 7 7 0 0 1 13 2 4 4 0 0 1-1 8Z",
  "bell": "M4 18h16l-2-3V9a6 6 0 0 0-12 0v6ZM10 21h4",
  "compare": "M12 3v18M2 7h7v10H2zm13 0h7v10h-7z",
  "target": "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z",
  "grid": "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  "home": "M3 10 12 3l9 7v11h-6v-7H9v7H3Z",
  "book": "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  "search": "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
  "heart": "M12 21 3 12C-2 5 7 0 12 6c5-6 14-1 9 6Z",
  "bookmark": "M6 3h12v18l-6-4-6 4Z",
  "download": "M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5",
  "play": "M6 4v16l13-8Z",
  "pause": "M8 4v16m8-16v16",
  "stop": "M5 5h14v14H5Z",
  "next": "M5 5v14l11-7Zm14 0v14",
  "prev": "M19 5v14L8 12ZM5 5v14",
  "up": "M12 21V4m-7 7 7-7 7 7",
  "external": "M5 19 19 5M7 5h12v12",
  "repeat": "M3 11V6h17l-3-3m3 3-3 3m4 4v5H4l3 3m-3-3 3-3",
  "clock": "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 6v6l4 2",
  "sun": "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
  "moon": "M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z",
  "settings": "M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10M7 4h4v4H7zm6 6h4v4h-4zm-6 6h4v4H7z",
  "mic": "M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 11a7 7 0 0 0 14 0m-7 7v4",
  "audio": "M3 15v-3a9 9 0 1 1 18 0v3M3 13h4v7H3zm14 0h4v7h-4z",
  "trash": "M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7",
  "offline": "M3 3l18 18M3 9l2-1m4-3q6-1 12 4M6 13l3-2m6 0 3 2M9 17q3-3 6 0m-3 3h.1",
  "check": "M4 12l5 5L20 6",
  "close": "M5 5l14 14M19 5 5 19",
  "prayer": "M4 21v-9h16v9M3 21h18M6 12Q4 8 12 4q8 4 6 8M12 4V2m-2 19v-5h4v5",
  "beads": "M12 18a7 7 0 1 1 .01 0M12 18l-2 4m2-4 2 4M5 11h2m10 0h2M12 4v2",
  "spark": "M10 4q0 9 8 9-8 0-8 9 0-9-8-9 8 0 8-9ZM19 2v6m-3-3h6",
  "share": "M12 15V3L7 8m5-5 5 5M5 12H3v9h18v-9h-2",
  "copy": "M8 8h12v13H8ZM4 16V3h12",
  "note": "M4 20l1-5L17 3l4 4L9 19Zm10-14 4 4",
  "chart": "M4 20V10m8 10V4m8 16v-7",
  "calendar": "M3 5h18v16H3zM8 3v4m8-4v4M3 10h18",
  "globe": "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM3 12h18M12 3q-8 9 0 18 8-9 0-18Z",
  "device": "M3 4h18v13H3zM8 21h8m-4-4v4",
  "phone": "M6 2h12v20H6zM11 18h2",
  "alert": "M12 3 2 21h20ZM12 10v4m0 3h.1",
  "cup": "M3 6h14v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5ZM17 7h2a3 3 0 0 1 0 6h-2M3 22h15",
  "image": "M3 4h18v16H3ZM3 17l6-6 5 5 3-3 4 4M15 8h1",
  "lock": "M5 10h14v11H5zM8 10V6a4 4 0 0 1 8 0v4",
  "info": "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 11v6m0-10h.1"
};

export default function MiniIcon({ name, label }: { name: string; label?: string }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="inline-block shrink-0 align-middle" role={label ? "img" : undefined} aria-label={label} aria-hidden={!label}>
      <path d={paths[name] || paths.info} />
    </svg>
  );
}

