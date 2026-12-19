import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { setMuted } from "./audio";

const KEY = "murder-at-midnight-v1";

export type Phase = "seal" | "letter" | "doors" | "phone" | "manor";

export type Item = { id: string; name: string; text: string };

export type Save = {
  phase: Phase;
  room: string | null;
  seen: string[];
  inventory: Item[];
  clicks: number;
  mute: boolean;
  hintsUsed: number;
  achievements: string[];
  welcomed: boolean;
};

const initial: Save = {
  phase: "seal",
  room: null,
  seen: [],
  inventory: [
    {
      id: "invitation",
      name: "The invitation",
      text: "Blackwood Manor. Attendance expected. Departure not guaranteed. Arrive before midnight.",
    },
  ],
  clicks: 0,
  mute: false,
  hintsUsed: 0,
  achievements: [],
  welcomed: false,
};

function load(): Save {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initial;
    const saved = JSON.parse(raw) as Partial<Save>;
    return {
      ...initial,
      ...saved,
      inventory: saved.inventory?.length ? saved.inventory : initial.inventory,
      seen: saved.seen || [],
      achievements: saved.achievements || [],
    };
  } catch {
    return initial;
  }
}

type Api = {
  save: Save;
  setPhase: (phase: Phase) => void;
  enter: (id: string) => void;
  leave: () => void;
  examine: () => number;
  toggleMute: () => void;
  takeHint: () => void;
  markWelcomed: () => void;
  achieve: (id: string) => void;
  reset: () => void;
};

const Ctx = createContext<Api | null>(null);

export function SaveProvider({ children }: { children: ReactNode }) {
  const [save, setSave] = useState<Save>(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(save));
    setMuted(save.mute);
  }, [save]);

  const api = useMemo<Api>(() => ({
    save,
    setPhase: (phase) => setSave((s) => ({ ...s, phase, room: phase === "manor" ? s.room : null })),
    enter: (id) => setSave((s) => ({
      ...s,
      room: id,
      seen: s.seen.includes(id) ? s.seen : [...s.seen, id],
    })),
    leave: () => setSave((s) => ({ ...s, room: null })),
    examine: () => {
      const next = save.clicks + 1;
      setSave((s) => {
        const clicks = s.clicks + 1;
        const achievements = clicks >= 50 && !s.achievements.includes("curious")
          ? [...s.achievements, "curious"]
          : s.achievements;
        return { ...s, clicks, achievements };
      });
      return next;
    },
    toggleMute: () => setSave((s) => ({ ...s, mute: !s.mute })),
    takeHint: () => setSave((s) => ({ ...s, hintsUsed: s.hintsUsed + 1 })),
    markWelcomed: () => setSave((s) => ({ ...s, welcomed: true })),
    achieve: (id) => setSave((s) => (
      s.achievements.includes(id) ? s : { ...s, achievements: [...s.achievements, id] }
    )),
    reset: () => {
      localStorage.removeItem(KEY);
      setSave(initial);
    },
  }), [save]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useSave() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("Save missing");
  return ctx;
}
