import { Heart } from "lucide-react";
import { Monogram } from "@/components/Monogram";
import { Screen, Wordmark } from "@/components/Screen";
import type { Artist } from "@/lib/artists";
import { artistName, useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** How long the "we found a fan" moment stays before the chat opens. */
export const FOUND_SHOW_MS = 1800;

const COLORS = ["bg-primary", "bg-rose", "bg-gold", "bg-sky", "bg-mint"];
const SHAPES = ["h-3 w-1.5 rounded-xs", "size-2 rounded-full", "h-1.5 w-3 rounded-xs"];

/** Paper pieces spread across the screen, each with its own pace, fixed so every show matches. */
const CONFETTI = Array.from({ length: 26 }, (_, i) => ({
  left: (i * 37 + 5) % 100,
  delay: (i * 53) % 600,
  time: 1500 + ((i * 71) % 900),
  turn: i % 2 === 0 ? "" : "[--confetti-turn:-420deg]",
  color: COLORS[i % COLORS.length] ?? "bg-primary",
  shape: SHAPES[i % SHAPES.length] ?? "size-2 rounded-full",
}));

/** The short moment between the search ending and the chat opening. */
export function MatchFound({ artist }: { artist: Artist | undefined }) {
  const { lang, t } = useT();

  return (
    <Screen className="relative overflow-hidden px-6 pt-safe pb-safe">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="animate-drift absolute -start-20 top-10 size-72 rounded-full bg-sky/30 blur-3xl" />
        <span className="animate-drift absolute -end-24 top-56 size-80 rounded-full bg-rose/20 blur-3xl [animation-delay:-7s]" />
        <span className="animate-drift absolute start-6 bottom-10 size-64 rounded-full bg-primary/20 blur-3xl [animation-delay:-3s]" />
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {CONFETTI.map((piece) => (
          <span
            key={piece.left}
            className={cn("animate-confetti absolute top-0", piece.shape, piece.color, piece.turn)}
            style={{
              insetInlineStart: `${piece.left}%`,
              animationDelay: `${piece.delay}ms`,
              animationDuration: `${piece.time}ms`,
            }}
          />
        ))}
      </div>

      <header className="relative flex items-center justify-center">
        <Wordmark />
      </header>

      <main
        role="status"
        aria-live="polite"
        className="relative flex flex-1 flex-col items-center justify-center py-4 text-center"
      >
        <div aria-hidden="true" className="relative flex h-64 w-full items-center justify-center">
          <span className="animate-ripple absolute size-64 rounded-full border border-primary/30 [animation-duration:1.8s]" />
          <span className="animate-ripple absolute size-64 rounded-full border border-primary/20 [animation-delay:0.6s] [animation-duration:1.8s]" />

          {/* Two fans of the same artist, meeting in the middle. */}
          <span className="animate-meet-start relative z-10 -me-5 size-32 overflow-hidden rounded-full shadow-soft ring-4 ring-card">
            {artist ? (
              <Monogram artist={artist} priority className="flex size-full rounded-none text-5xl" />
            ) : null}
          </span>
          <span className="animate-meet-end relative size-32 overflow-hidden rounded-full shadow-soft ring-4 ring-card">
            {artist ? (
              <Monogram artist={artist} priority className="flex size-full rounded-none text-5xl" />
            ) : null}
          </span>
          <span className="animate-pop absolute z-20 flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-soft ring-4 ring-card">
            <Heart className="size-5 fill-current" strokeWidth={0} />
          </span>
        </div>

        <h1 className="animate-rise mt-8 font-display text-[2rem] font-extrabold leading-tight">
          {t.foundFan}
        </h1>
        {artist ? (
          <p className="animate-rise mt-3 rounded-full bg-tint px-4 py-2 text-sm text-secondary-foreground [animation-delay:0.12s]">
            {t.bothLove(artistName(artist, lang))}
          </p>
        ) : null}

        <p className="animate-rise mt-8 text-sm text-muted-foreground [animation-delay:0.2s]">
          {t.openingChat}
        </p>
        <span
          aria-hidden="true"
          className="mt-3 block h-1 w-40 overflow-hidden rounded-full bg-secondary"
        >
          <span
            className="animate-fill block h-full origin-left rounded-full bg-primary rtl:origin-right"
            style={{ animationDuration: `${FOUND_SHOW_MS}ms` }}
          />
        </span>
      </main>
    </Screen>
  );
}
