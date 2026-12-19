import { useEffect, useState } from "react";
import { invitation, recording, story } from "./story";
import { useSave } from "./save";
import { slam, startRing, stopRing, thunder, unlockAudio } from "./audio";

export function Opening({ onFlash }: { onFlash: () => void }) {
  const { save, setPhase } = useSave();
  const [beat, setBeat] = useState<"closed" | "open" | "shut">("closed");
  const [heard, setHeard] = useState(false);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (save.phase !== "doors") return;
    setBeat("closed");
    const openAt = window.setTimeout(() => setBeat("open"), 500);
    const shutAt = window.setTimeout(() => {
      setBeat("shut");
      slam();
      onFlash();
    }, 1500);
    const boom = window.setTimeout(() => {
      thunder();
      onFlash();
    }, 1900);
    const next = window.setTimeout(() => setPhase("phone"), 2800);
    return () => {
      window.clearTimeout(openAt);
      window.clearTimeout(shutAt);
      window.clearTimeout(boom);
      window.clearTimeout(next);
    };
  }, [save.phase, setPhase, onFlash]);

  useEffect(() => {
    if (save.phase !== "phone" || heard) {
      stopRing();
      return;
    }
    startRing();
    return () => stopRing();
  }, [save.phase, heard]);

  useEffect(() => {
    if (!heard) return;
    if (shown >= recording.length) return;
    const timer = window.setTimeout(() => setShown((n) => n + 1), 14);
    return () => window.clearTimeout(timer);
  }, [heard, shown]);

  if (save.phase === "seal" || save.phase === "letter") {
    return (
      <div className="title-card">
        <p className="eyebrow">{story.subtitle}</p>
        <h1>{story.title}</h1>
        {save.phase === "seal" ? (
          <div className="envelope">
            <div className="flap" />
            <button
              className="seal"
              type="button"
              aria-label="Break the seal"
              onClick={() => {
                unlockAudio();
                setPhase("letter");
              }}
            >
              B
            </button>
            <p className="addressee">{story.herName}</p>
          </div>
        ) : (
          <article className="letter">
            <p className="letter-kicker">{story.manor}</p>
            {invitation.map((line) => <p key={line}>{line}</p>)}
            <button className="enter" type="button" onClick={() => setPhase("doors")}>
              Enter the Manor
            </button>
          </article>
        )}
      </div>
    );
  }

  if (save.phase === "doors") {
    return (
      <div className={`door-scene doors ${beat}`}>
        <div className="beyond" />
        <div className="door left" />
        <div className="door right" />
      </div>
    );
  }

  const done = shown >= recording.length;
  return (
    <div className="hall">
      <p className="room-plate">The front hall</p>
      <button
        className={`hall-phone ${heard ? "" : "ringer"}`}
        type="button"
        onClick={() => {
          stopRing();
          setHeard(true);
        }}
      >
        <span className="prop prop-phone" />
        <span>{heard ? "Listening" : "Answer"}</span>
      </button>
      {heard && (
        <article className="transcript">
          <p className="letter-kicker">A recorded call</p>
          <pre>{recording.slice(0, shown)}{done ? "" : "▍"}</pre>
          {!done && (
            <button className="text-btn" type="button" onClick={() => setShown(recording.length)}>
              Skip to the end of the tape
            </button>
          )}
          {done && (
            <button className="enter" type="button" onClick={() => setPhase("manor")}>
              Set the receiver down
            </button>
          )}
        </article>
      )}
    </div>
  );
}
