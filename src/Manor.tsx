import { floors, roomById } from "./story";
import { useSave } from "./save";
import type { Slip } from "./App";

export function Manor({ setSlip }: { setSlip: (slip: Slip) => void }) {
  const { save, enter } = useSave();

  return (
    <div className="plan-wrap">
      <svg className="roof" viewBox="0 0 1000 78" aria-hidden="true">
        <polygon points="30,76 500,6 970,76" />
      </svg>
      <div className="house">
        {floors.map((floor) => (
          <section className={`storey storey-${floor.id}`} key={floor.id}>
            <p className="storey-label">{floor.label}</p>
            <div className={`rooms cols-${floor.rooms.length}`}>
              {floor.rooms.map((id) => {
                const room = roomById(id);
                if (!room) return null;
                const seen = save.seen.includes(id);
                return (
                  <button
                    key={id}
                    className={`chamber ${room.locked ? "locked" : "open"} ${seen ? "seen" : ""}`}
                    data-id={id}
                    type="button"
                    onClick={() => {
                      if (room.locked) {
                        setSlip({ title: room.name, text: room.lockText || "Locked." });
                        return;
                      }
                      const first = !save.seen.includes(id);
                      enter(id);
                      if (first) setSlip({ title: room.name, text: room.intro });
                    }}
                  >
                    <span className="chamber-window" />
                    <span className="chamber-name">{room.name}</span>
                    {room.locked && <span className="chamber-state">Locked</span>}
                  </button>
                );
              })}
            </div>
          </section>
        ))}
        <footer className="house-foot">
          <span>Blackwood Manor</span>
          <span>Victim unknown</span>
          <span>A little before midnight</span>
        </footer>
      </div>
    </div>
  );
}
