import { roomById } from "./story";
import type { Hotspot } from "./story";
import { useSave } from "./save";
import type { Slip } from "./App";

const frames = [2, 4, 8, 16, 32, 64, 128, 256, 512];

export function Room({ setSlip }: { setSlip: (slip: Slip) => void }) {
  const { save, leave, examine } = useSave();
  const room = roomById(save.room || "");
  if (!room) return null;

  function look(spot: Hotspot) {
    const count = examine();
    if (count === 50) {
      setSlip({
        title: "Suspiciously Curious",
        text: "Fifty things that did not need touching. The manor has started a file.",
      });
      return;
    }
    setSlip({ title: spot.title, text: spot.text });
  }

  return (
    <div className={`scene scene-${room.id}`}>
      <div className="flooring" />
      <p className="room-plate">{room.name}</p>
      <button className="hotspot exit-door" style={{ left: "1.5%", top: "22%", width: "8%", height: "56%" }} type="button" onClick={leave}>
        <i className="prop prop-door" />
        <span>The landing</span>
      </button>
      {room.hotspots.map((spot) => (
        <button
          key={spot.id}
          className="hotspot"
          style={{ left: `${spot.x}%`, top: `${spot.y}%`, width: `${spot.w}%`, height: `${spot.h}%` }}
          type="button"
          onClick={() => look(spot)}
        >
          {spot.prop === "frames" ? <FrameWall /> : <i className={`prop prop-${spot.prop}`}>{spot.marquee ? <b>{spot.marquee}</b> : null}</i>}
          <span>{spot.label}</span>
        </button>
      ))}
    </div>
  );
}

function FrameWall() {
  return (
    <span className="frame-wall">
      {frames.map((n) => <i key={n}>{n}</i>)}
    </span>
  );
}
