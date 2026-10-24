import { site } from "@/content/site";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-1 px-4 py-3 sm:px-6"
      >
        <a href="#top" className="font-semibold tracking-tight text-ink hover:text-accent">
          {site.name}
        </a>
        <div className="order-3 -mx-1.5 flex w-full flex-wrap gap-x-0.5 sm:order-2 sm:mx-0 sm:ml-auto sm:w-auto">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-md px-1.5 py-1 text-[13px] sm:px-2 sm:text-sm text-muted transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="order-2 ml-auto sm:order-3 sm:ml-0">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
