// A trial chat that lives only on this device: nothing is sent anywhere. It lets the
// owner see the chat screen (typing, ticks, online and last seen) without a second fan.
import type { Chat, Message } from "./fanly-types";

export const DEMO_CHAT_ID = "demo";

export type DemoScript = { opening: string[]; mine: string; replies: string[] };
type Write = (change: (chat: Chat) => Chat) => void;

const AWAY_AFTER_MS = 20_000;
const AWAY_FOR_MS = 7 * 60_000;

let count = 0;
let replies = 0;
let away: ReturnType<typeof setTimeout> | undefined;

function message(from: Message["from"], text: string, at: number): Message {
  count += 1;
  return { id: `demo-${count}`, from, text, at, edited: false, deleted: false };
}

export function isDemoMessage(id: string): boolean {
  return id.startsWith("demo-");
}

function lastOf(messages: Message[]): Chat["last"] {
  const newest = messages.at(-1);
  return newest
    ? { text: newest.text, mine: newest.from === "me", at: newest.at, deleted: newest.deleted }
    : null;
}

function put(write: Write, change: (messages: Message[]) => Message[]) {
  write((c) => {
    const messages = change(c.messages);
    return { ...c, messages, last: lastOf(messages) };
  });
}

/** The trial fan leaves a little after their last sign of life, so "last seen" shows too. */
function leaveSoon(write: Write) {
  clearTimeout(away);
  away = setTimeout(() => {
    write((c) => ({ ...c, typing: false, peerSeenAt: Date.now() - AWAY_FOR_MS }));
  }, AWAY_AFTER_MS);
}

export function demoChat(artistId: string, script: DemoScript, write: Write): Chat {
  const now = Date.now();
  const [first = "", ...rest] = script.opening;
  const messages = [
    message("them", first, now - 4 * 60_000),
    message("me", script.mine, now - 3 * 60_000),
    ...rest.map((text, i) => message("them", text, now - 2 * 60_000 + i * 20_000)),
  ];
  leaveSoon(write);
  return {
    id: DEMO_CHAT_ID,
    artistId,
    alias: "482",
    createdAt: now - 5 * 60_000,
    blocked: false,
    reported: false,
    last: lastOf(messages),
    peerReadAt: now,
    peerSeenAt: now,
    typing: false,
    messages,
    loaded: true,
  };
}

/** My message goes out; the trial fan comes online, reads it, writes, and answers. */
export function demoSend(write: Write, text: string, script: DemoScript) {
  put(write, (messages) => [...messages, message("me", text, Date.now())]);
  clearTimeout(away);
  setTimeout(() => write((c) => ({ ...c, peerSeenAt: Date.now(), peerReadAt: Date.now() })), 900);
  setTimeout(() => write((c) => ({ ...c, typing: true })), 1600);
  setTimeout(() => {
    const reply = script.replies[replies % script.replies.length] ?? "";
    replies += 1;
    write((c) => ({ ...c, typing: false, peerSeenAt: Date.now() }));
    put(write, (messages) => [...messages, message("them", reply, Date.now())]);
    leaveSoon(write);
  }, 3800);
}

export function demoEdit(write: Write, messageId: string, text: string) {
  put(write, (messages) =>
    messages.map((m) => (m.id === messageId ? { ...m, text, edited: true } : m)),
  );
}

export function demoDelete(write: Write, messageId: string, everyone: boolean) {
  put(write, (messages) =>
    everyone
      ? messages.map((m) => (m.id === messageId ? { ...m, text: "", deleted: true } : m))
      : messages.filter((m) => m.id !== messageId),
  );
}
