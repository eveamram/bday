import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SaveProvider, useSave } from "./save";
import { unlockAudio } from "./audio";
import { welcomeSlip } from "./story";
import { Opening } from "./Opening";
import { Manor } from "./Manor";
import { Room } from "./Room";
import { Desk } from "./Desk";

export type Slip = { title: string; text: string } | null;

export function App() {
  return (
    <SaveProvider>
      <World />
    </SaveProvider>
  );
}

function World() {
  const { save, achieve, markWelcomed } = useSave();
  const [slip, setSlip] = useState<Slip>(null);
  const [flash, setFlash] = useState(false);
  const drops = useMemo(
    () => Array.from({ length: 42 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * -2,
      duration: 0.75 + Math.random() * 0.7,
    })),
    [],
  );

  useEffect(() => {
    const start = () => unlockAudio();
    window.addEventListener("pointerdown", start);
    return () => window.removeEventListener("pointerdown", start);
  }, []);

  const achieveRef = useRef(achieve);
  achieveRef.current = achieve;
  useEffect(() => {
    if (save.phase !== "manor" || save.achievements.includes("idle")) return;
    const timer = window.setTimeout(() => {
      achieveRef.current("idle");
      setSlip({
        title: "Professional Procrastinator",
        text: "Five minutes of perfect stillness. The manor respected it, briefly.",
      });
    }, 5 * 60 * 1000);
    return () => window.clearTimeout(timer);
  }, [save.phase, save.clicks, save.achievements]);

  useEffect(() => {
    if (save.phase !== "manor" || save.welcomed) return;
    setSlip(welcomeSlip);
    markWelcomed();
  }, [save.phase, save.welcomed, markWelcomed]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSlip(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const flashOnce = useCallback(() => {
    setFlash(true);
    window.setTimeout(() => setFlash(false), 450);
  }, []);

  const exploring = save.phase === "manor";

  return (
    <div className="world">
      <div className="rain" aria-hidden="true">
        {drops.map((drop) => (
          <i key={drop.id} style={{ left: `${drop.left}%`, animationDelay: `${drop.delay}s`, animationDuration: `${drop.duration}s` }} />
        ))}
      </div>
      <div className={`flash ${flash ? "on" : ""}`} />
      {exploring ? (
        <main className="explore">
          {save.room ? <Room setSlip={setSlip} /> : <Manor setSlip={setSlip} />}
          <Desk setSlip={setSlip} />
        </main>
      ) : (
        <Opening onFlash={flashOnce} />
      )}
      {slip && (
        <button className="slip" type="button" onClick={() => setSlip(null)}>
          <b>{slip.title}</b>
          <span>{slip.text}</span>
        </button>
      )}
    </div>
  );
}
