// What a chat and a message look like to the screens.

export type Message = {
  id: string;
  from: "me" | "them";
  text: string;
  at: number;
  /** The sender changed the words after sending. */
  edited: boolean;
  /** The sender removed it for both fans: no words left. */
  deleted: boolean;
};

export type Chat = {
  id: string;
  artistId: string;
  /** The other fan's number, e.g. "482". */
  alias: string;
  createdAt: number;
  blocked: boolean;
  reported: boolean;
  /** Latest message, for the inbox. */
  last: { text: string; mine: boolean; at: number; deleted: boolean } | null;
  /** When the other fan last had this chat open: my messages up to then are read. */
  peerReadAt: number | null;
  /** When the other fan was last in the app; null while unknown. */
  peerSeenAt: number | null;
  /** The other fan is writing right now. */
  typing: boolean;
  /** Full history once the chat has been opened. */
  messages: Message[];
  loaded: boolean;
};

/**
 * none: not signed in. guest: chatting without an account (gone when they leave).
 * saved: signed in with Google, so the chats stay.
 */
export type Account = "none" | "guest" | "saved";
