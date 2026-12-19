import { useState } from "react";
import { achievements, hints, recording, suspects } from "./story";
import { useSave } from "./save";
import type { Slip } from "./App";

type Tool = "notebook" | "inventory" | "board" | "phone" | "cake" | "hints" | "settings" | "legend";

export function Desk({ setSlip }: { setSlip: (slip: Slip) => void }) {
  const { save, leave, toggleMute, takeHint, reset } = useSave();
  const [tool, setTool] = useState<Tool | null>(null);
  const [page, setPage] = useState<"case" | "conduct">("case");
  const [burning, setBurning] = useState(false);

  function open(next: Tool) {
    setSlip(null);
    if (next === "legend" && save.room) {
      leave();
      setTool(null);
      return;
    }
    setTool(next);
  }

  const hintIndex = Math.min(save.hintsUsed, hints.length - 1);
  const hintText = save.hintsUsed === 0
    ? "The matchbook is unstruck."
    : hints[hintIndex];

  return (
    <>
      <footer className="desk">
        <ToolButton id="notebook" label="Detective notebook" onClick={() => open("notebook")} />
        <ToolButton id="inventory" label="Satchel" onClick={() => open("inventory")} />
        <ToolButton id="map" label="Mansion map" onClick={() => open("legend")} />
        <ToolButton id="board" label="Investigation board" onClick={() => open("board")} />
        <ToolButton id="cake" label="Birthday cake" onClick={() => open("cake")} />
        <ToolButton id="phone" label="Telephone" onClick={() => open("phone")} />
        <ToolButton id="hints" label="Matchbook" onClick={() => open("hints")} />
        <ToolButton id="settings" label="Settings" onClick={() => open("settings")} />
      </footer>
      {tool && (
        <div className="overlay" onClick={() => setTool(null)}>
          <div className={`sheet sheet-${tool}`} onClick={(e) => e.stopPropagation()} role="dialog" aria-label={tool}>
            {tool === "notebook" && (
              <>
                <header className="sheet-head">
                  <h2>Detective notebook</h2>
                  <nav>
                    <button className={page === "case" ? "on" : ""} type="button" onClick={() => setPage("case")}>Case</button>
                    <button className={page === "conduct" ? "on" : ""} type="button" onClick={() => setPage("conduct")}>Conduct</button>
                  </nav>
                </header>
                {page === "case" ? <CasePage /> : <ConductPage />}
              </>
            )}
            {tool === "inventory" && (
              <>
                <h2>Satchel</h2>
                <ul className="item-list">
                  {save.inventory.map((item) => (
                    <li key={item.id}><b>{item.name}</b><p>{item.text}</p></li>
                  ))}
                </ul>
              </>
            )}
            {tool === "board" && <Board />}
            {tool === "phone" && (
              <>
                <h2>The telephone</h2>
                <p className="letter-kicker">The call from the hall</p>
                <pre className="tape">{recording}</pre>
              </>
            )}
            {tool === "cake" && <Cake />}
            {tool === "hints" && (
              <>
                <h2>Matchbook</h2>
                <p className="hint-line">{hintText}</p>
                <button
                  className="enter"
                  type="button"
                  onClick={() => {
                    if (save.hintsUsed >= hints.length) return;
                    takeHint();
                  }}
                >
                  {save.hintsUsed >= hints.length ? "That was the last match" : "Strike a match"}
                </button>
              </>
            )}
            {tool === "settings" && (
              <>
                <h2>Inside the drawer</h2>
                <button className="enter" type="button" onClick={toggleMute}>{save.mute ? "Sound is off" : "Sound is on"}</button>
                {burning ? (
                  <p className="burn">
                    Burn the file and begin again?
                    <button type="button" onClick={reset}>Burn it</button>
                    <button type="button" onClick={() => setBurning(false)}>Keep it</button>
                  </p>
                ) : (
                  <button className="text-btn" type="button" onClick={() => setBurning(true)}>Burn the file</button>
                )}
              </>
            )}
            {tool === "legend" && (
              <>
                <h2>Pocket map</h2>
                <ul className="legend">
                  <li><i className="swatch open" /> A room you can enter</li>
                  <li><i className="swatch seen" /> A room you have entered</li>
                  <li><i className="swatch locked" /> Locked, and meaning it</li>
                </ul>
                <p>You are on the plan. The landing of any room returns you here.</p>
              </>
            )}
            <button className="text-btn close-sheet" type="button" onClick={() => setTool(null)}>Set it down</button>
          </div>
        </div>
      )}
    </>
  );
}

function ToolButton({ id, label, onClick }: { id: string; label: string; onClick: () => void }) {
  return (
    <button className={`tool tool-${id}`} type="button" onClick={onClick}>
      <i />
      <span>{label}</span>
    </button>
  );
}

function CasePage() {
  const { save } = useSave();
  const visited = save.seen.filter((id) => id !== "forbidden");
  return (
    <div className="notebook-page">
      <p>A murder has been reported. The victim has not been named. The birthday has been compromised. Twenty candles are missing.</p>
      <p>Eve called from outside the locked doors. He said he would call again. He did not say who is dead.</p>
      <p>{visited.length ? `You have walked through ${visited.length} room${visited.length === 1 ? "" : "s"}.` : "You have not properly entered a room."}</p>
      <p>The guest list is not in the satchel. The receptionist is sitting on it.</p>
    </div>
  );
}

function ConductPage() {
  const { save } = useSave();
  return (
    <ul className="conduct">
      {achievements.map((item) => {
        const got = save.achievements.includes(item.id);
        return (
          <li key={item.id} className={got ? "got" : ""}>
            <b>{got ? item.name : "Sealed"}</b>
            <p>{got ? item.text : "The manor has not caught you at this."}</p>
          </li>
        );
      })}
    </ul>
  );
}

function Board() {
  const left = suspects.slice(0, 3);
  const right = suspects.slice(3);
  return (
    <>
      <h2>Investigation board</h2>
      <p className="board-note">These names were already pinned when you arrived. You were not given them. The photographs have not been pasted in.</p>
      <div className="board-wrap">
        <div>{left.map((person) => <SuspectCard key={person.id} person={person} />)}</div>
        <article className="victim">
          <p>Victim</p>
          <b>Unknown</b>
          <p>Do not guess. The house is hoping you will.</p>
        </article>
        <div>{right.map((person) => <SuspectCard key={person.id} person={person} />)}</div>
      </div>
    </>
  );
}

function SuspectCard({ person }: { person: typeof suspects[number] }) {
  return (
    <article className="suspect">
      <div className="oval">{person.mark}</div>
      <b>{person.name}</b>
      <p>{person.line}</p>
    </article>
  );
}

function Cake() {
  return (
    <>
      <h2>The cake</h2>
      <div className="cake" aria-hidden="true">
        <div className="candles">
          {Array.from({ length: 20 }, (_, i) => <i key={i} />)}
        </div>
        <div className="sponge" />
      </div>
      <p>0 of 20 candles. The ones you find will stand here. None have been found.</p>
    </>
  );
}
