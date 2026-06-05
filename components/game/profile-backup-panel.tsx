"use client";

import { Download, Plus, Upload } from "lucide-react";
import * as React from "react";
import {
  ACTIVE_PROFILE_KEY,
  PROFILE_LIST_KEY,
  createProgressBackup,
  makeProfileStorageKey,
  nowIso,
  parseProgressBackup,
  useGameStore,
  useProgressStore
} from "@/lib/state";
import { cn } from "@/lib/utils";

interface LocalProfile {
  id: string;
  name: string;
}

const BACKUP_FIELD =
  "min-h-11 w-full rounded-md border-2 border-rim bg-white px-3 py-2 text-sm";
const BACKUP_BUTTON =
  "btn-tactile inline-flex min-h-11 items-center justify-center gap-2 rounded-md border-2 border-rim bg-surface px-3 py-2 text-sm font-semibold text-foreground";
const BACKUP_LABEL =
  "font-mono text-[0.66rem] font-bold uppercase tracking-[0.12em] text-ink-muted";

export function ProfileBackupPanel() {
  const progress = useProgressStore((state) => state.progress);
  const attemptsById = useProgressStore((state) => state.attemptsById);
  const srsCardsById = useProgressStore((state) => state.srsCardsById);
  const applyProgress = useProgressStore((state) => state.applyProgress);
  const applySrsCards = useProgressStore((state) => state.applySrsCards);
  const upsertAttempt = useProgressStore((state) => state.upsertAttempt);
  const resetProgress = useProgressStore((state) => state.resetProgress);
  const xpEventsById = useGameStore((state) => state.xpEventsById);
  const bossFightAttemptsById = useGameStore((state) => state.bossFightAttemptsById);
  const attempts = React.useMemo(() => Object.values(attemptsById), [attemptsById]);
  const srsCards = React.useMemo(() => Object.values(srsCardsById), [srsCardsById]);
  const xpEvents = React.useMemo(() => Object.values(xpEventsById), [xpEventsById]);
  const bossFightAttempts = React.useMemo(
    () => Object.values(bossFightAttemptsById),
    [bossFightAttemptsById]
  );
  const [profiles, setProfiles] = React.useState<LocalProfile[]>(() => readProfiles());
  const [profileId, setProfileId] = React.useState(() => {
    if (typeof window === "undefined") {
      return "default";
    }

    return window.localStorage.getItem(ACTIVE_PROFILE_KEY) ?? "default";
  });
  const [newProfileName, setNewProfileName] = React.useState("");
  const [renameProfileName, setRenameProfileName] = React.useState("");
  const [backupText, setBackupText] = React.useState("");
  const [message, setMessage] = React.useState("");

  function buildBackup(activeProfileId = profileId) {
    return createProgressBackup({
      schemaVersion: 1,
      exportedAt: nowIso(),
      activeProfileId,
      progress,
      attempts,
      srsCards,
      xpEvents,
      bossFightAttempts
    });
  }

  function saveProfiles(nextProfiles: LocalProfile[]) {
    setProfiles(nextProfiles);
    window.localStorage.setItem(PROFILE_LIST_KEY, JSON.stringify(nextProfiles));
  }

  function createProfile() {
    const name = newProfileName.trim();
    if (!name) {
      setMessage("Enter a profile name first.");
      return;
    }

    const profile: LocalProfile = {
      id: `profile-${crypto.randomUUID()}`,
      name
    };
    saveProfiles([...profiles, profile]);
    setNewProfileName("");
    switchProfile(profile.id);
  }

  function renameProfile() {
    const name = renameProfileName.trim();
    if (!name) {
      setMessage("Enter a new profile name first.");
      return;
    }

    saveProfiles(
      profiles.map((profile) =>
        profile.id === profileId ? { ...profile, name } : profile
      )
    );
    setRenameProfileName("");
    setMessage("Profile renamed.");
  }

  function exportBackup() {
    const backup = buildBackup();
    setBackupText(backup);
    window.localStorage.setItem(makeProfileStorageKey(profileId), backup);
    downloadTextFile(`math1a-${profileId}-backup.json`, backup);
    setMessage("Progress exported, downloaded, and saved to this local profile.");
  }

  function importBackupText(value = backupText) {
    try {
      const parsed = parseProgressBackup(value);
      applyBackupPayload(parsed);
      ensureProfileExists(parsed.activeProfileId, parsed.activeProfileId);
      setProfileId(parsed.activeProfileId);
      window.localStorage.setItem(ACTIVE_PROFILE_KEY, parsed.activeProfileId);
      window.localStorage.setItem(makeProfileStorageKey(parsed.activeProfileId), value);
      setMessage("Progress backup imported.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? `Could not import this backup: ${error.message}`
          : "Could not import this backup."
      );
    }
  }

  async function importBackupFile(file: File) {
    const text = await file.text();
    setBackupText(text);
    importBackupText(text);
  }

  function applyBackupPayload(parsed: ReturnType<typeof parseProgressBackup>) {
    useProgressStore.setState({ attemptsById: {} });
    applyProgress(parsed.progress);
    applySrsCards(parsed.srsCards);
    parsed.attempts.forEach(upsertAttempt);
    // Route imported game state through the store action so it is also
    // written to IndexedDB; a raw setState would be lost on the next reload.
    useGameStore.getState().applyGameSnapshot({
      xpEventsById: Object.fromEntries(
        parsed.xpEvents.map((event) => [event.id, event])
      ),
      bossFightAttemptsById: Object.fromEntries(
        parsed.bossFightAttempts.map((attempt) => [attempt.id, attempt])
      )
    });
  }

  function ensureProfileExists(nextProfileId: string, fallbackName: string) {
    if (profiles.some((profile) => profile.id === nextProfileId)) {
      return;
    }

    saveProfiles([...profiles, { id: nextProfileId, name: fallbackName }]);
  }

  function switchProfile(nextProfileId: string) {
    const currentBackup = buildBackup(profileId);
    window.localStorage.setItem(makeProfileStorageKey(profileId), currentBackup);
    setProfileId(nextProfileId);
    window.localStorage.setItem(ACTIVE_PROFILE_KEY, nextProfileId);
    const stored = window.localStorage.getItem(makeProfileStorageKey(nextProfileId));
    if (stored) {
      setBackupText(stored);
      try {
        applyBackupPayload(parseProgressBackup(stored));
        setMessage(`Loaded local profile ${profileName(profiles, nextProfileId)}.`);
      } catch (error) {
        resetProgress();
        applySrsCards([]);
        useGameStore.getState().resetGameState();
        setMessage(
          error instanceof Error
            ? `Profile backup was corrupt: ${error.message}`
            : "Profile backup was corrupt. Started an empty local profile."
        );
      }
    } else {
      resetProgress();
      applySrsCards([]);
      useGameStore.getState().resetGameState();
      setBackupText("");
      setMessage(
        `Started empty local profile ${profileName(profiles, nextProfileId)}.`
      );
    }
  }

  return (
    <div className="space-y-4">
      <label className="grid gap-1.5">
        <span className={BACKUP_LABEL}>Active profile</span>
        <select
          className={BACKUP_FIELD}
          onChange={(event) => switchProfile(event.target.value)}
          value={profileId}
        >
          {profiles.map((profile) => (
            <option key={profile.id} value={profile.id}>
              {profile.name}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid content-start gap-2">
          <label className="grid gap-1.5">
            <span className={BACKUP_LABEL}>New profile</span>
            <input
              className={BACKUP_FIELD}
              onChange={(event) => setNewProfileName(event.target.value)}
              placeholder="Student name"
              value={newProfileName}
            />
          </label>
          <button className={BACKUP_BUTTON} onClick={createProfile} type="button">
            <Plus className="size-4" aria-hidden="true" />
            Create profile
          </button>
        </div>
        <div className="grid content-start gap-2">
          <label className="grid gap-1.5">
            <span className={BACKUP_LABEL}>Rename active profile</span>
            <input
              className={BACKUP_FIELD}
              onChange={(event) => setRenameProfileName(event.target.value)}
              placeholder={profileName(profiles, profileId)}
              value={renameProfileName}
            />
          </label>
          <button className={BACKUP_BUTTON} onClick={renameProfile} type="button">
            Rename
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button className={BACKUP_BUTTON} onClick={exportBackup} type="button">
          <Download className="size-4" aria-hidden="true" />
          Export JSON
        </button>
        <label className={cn(BACKUP_BUTTON, "cursor-pointer")}>
          <Upload className="size-4" aria-hidden="true" />
          Import file
          <input
            accept="application/json"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) {
                void importBackupFile(file);
              }
            }}
            type="file"
          />
        </label>
        <button
          className={BACKUP_BUTTON}
          onClick={() => importBackupText()}
          type="button"
        >
          Import text
        </button>
      </div>

      <label className="grid gap-1.5">
        <span className={BACKUP_LABEL}>Backup payload</span>
        <textarea
          aria-label="Progress backup JSON"
          className="min-h-24 w-full rounded-md border-2 border-rim bg-white px-3 py-2 font-mono text-xs"
          onChange={(event) => setBackupText(event.target.value)}
          placeholder="Exported progress JSON appears here for recovery."
          value={backupText}
        />
      </label>
      <p aria-live="polite" className="min-h-5 text-xs text-ink-muted">
        {message}
      </p>
    </div>
  );
}

function readProfiles(): LocalProfile[] {
  if (typeof window === "undefined") {
    return [{ id: "default", name: "Default" }];
  }

  try {
    const parsed = JSON.parse(
      window.localStorage.getItem(PROFILE_LIST_KEY) ?? "[]"
    ) as LocalProfile[];
    if (
      Array.isArray(parsed) &&
      parsed.every(
        (profile) => typeof profile.id === "string" && typeof profile.name === "string"
      ) &&
      parsed.length > 0
    ) {
      return parsed;
    }
  } catch {
    // A corrupt profile list should not block local study.
  }

  return [{ id: "default", name: "Default" }];
}

function profileName(profiles: LocalProfile[], profileId: string) {
  return profiles.find((profile) => profile.id === profileId)?.name ?? profileId;
}

function downloadTextFile(filename: string, text: string) {
  const blob = new Blob([text], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
