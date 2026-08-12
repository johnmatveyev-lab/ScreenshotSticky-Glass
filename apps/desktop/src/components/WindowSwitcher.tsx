const links = [
  { id: "main", label: "Main", href: "/?window=main" },
  { id: "image", label: "Image Studio", href: "/?window=image-studio" },
  { id: "video", label: "Video Studio", href: "/?window=video-studio" },
] as const;

export function WindowSwitcher() {
  return (
    <nav className="glass absolute bottom-5 right-5 z-40 inline-flex w-auto items-center gap-0.5 rounded-full p-1 text-[11px] font-medium shadow-[0_8px_24px_rgba(40,50,90,0.12)]">
      {links.map((link) => (
        <a
          key={link.id}
          href={link.href}
          className="rounded-full px-3 py-1.5 text-ink-soft transition-colors hover:bg-black/5 hover:text-ink"
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
