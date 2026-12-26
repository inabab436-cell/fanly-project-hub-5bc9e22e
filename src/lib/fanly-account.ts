// Signing in and out. Screens reach these through fanly-store.
import { forgetSession, getSupabase } from "./supabase-browser";

/**
 * Save the guest by attaching their Google account: the fan stays the same
 * person, so their chats stay. The browser leaves for Google and returns to /save.
 */
export async function saveWithGoogle(): Promise<void> {
  const sb = await getSupabase();
  const { error } = await sb.auth.linkIdentity({
    provider: "google",
    options: { redirectTo: `${window.location.origin}/save` },
  });
  if (error) throw new Error("save_failed");
}

/** Open a saved account with Google. The browser leaves and returns to /auth. */
export async function signInWithGoogle(): Promise<void> {
  const sb = await getSupabase();
  const { error } = await sb.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${window.location.origin}/auth` },
  });
  if (error) throw new Error("sign_in_failed");
}

export async function signOut(): Promise<void> {
  const sb = await getSupabase();
  await sb.auth.signOut({ scope: "local" });
  forgetSession();
}
