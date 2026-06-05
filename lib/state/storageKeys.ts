/**
 * Centralised `localStorage` key registry.
 *
 * Every browser-storage key the app reads or writes is derived from a single
 * namespace prefix here, so the `"math1a-study-quest:"` string literal is never
 * hand-typed across components.
 */

/** Prefix shared by every MATH1A Study Quest browser-storage key. */
export const STORAGE_NAMESPACE = "math1a-study-quest:";

/** Key holding the JSON array of locally known study profiles. */
export const PROFILE_LIST_KEY = `${STORAGE_NAMESPACE}profiles`;

/** Key holding the id of the currently active study profile. */
export const ACTIVE_PROFILE_KEY = `${STORAGE_NAMESPACE}active-profile`;

/**
 * Build the per-profile key that stores a profile's progress backup payload.
 *
 * @param profileId  Identifier of the profile whose backup is stored.
 * @returns The namespaced `localStorage` key for that profile's backup.
 */
export function makeProfileStorageKey(profileId: string): string {
  return `${STORAGE_NAMESPACE}profile:${profileId}`;
}
