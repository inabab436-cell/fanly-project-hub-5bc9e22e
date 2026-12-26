import { useT } from "@/lib/i18n";
import type { Presence } from "@/lib/presence-rules";

/** Under the other fan's name: a green dot while they are here, a red one with their last visit. */
export function PeerStatus({ presence }: { presence: Presence }) {
  const { t } = useT();

  if (presence.kind === "online") {
    return (
      <p className="flex h-6 items-center gap-1.5 text-xs font-medium text-foreground">
        <span aria-hidden="true" className="relative flex size-2">
          <span className="animate-ripple absolute -inset-1 rounded-full bg-online/50" />
          <span className="relative size-2 rounded-full bg-online" />
        </span>
        {t.onlineNow}
      </p>
    );
  }

  const time = new Intl.DateTimeFormat(t.timeLocale, { hour: "numeric", minute: "2-digit" }).format(presence.at);
  const date = new Intl.DateTimeFormat(t.timeLocale, { day: "numeric", month: "long" }).format(presence.at);
  const text =
    presence.day === "today"
      ? t.lastSeenToday(time)
      : presence.day === "yesterday"
        ? t.lastSeenYesterday(time)
        : t.lastSeenEarlier(date);

  return (
    <p className="flex h-6 max-w-full items-center gap-1.5 text-xs text-muted-foreground">
      <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-destructive" />
      <span className="truncate">{text}</span>
    </p>
  );
}
