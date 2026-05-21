"use client";

import { roomOptions } from "@/lib/config-data";
import { useConfiguratorStore } from "@/lib/config-store";

export function RoomSelector() {
  const { selectedRoomId, selectRoom } = useConfiguratorStore();

  return (
    <aside className="room-rail" aria-label="Room vibe selector">
      <p className="eyebrow px-1">Room vibe</p>
      <div className="mt-4 grid gap-3">
        {roomOptions.map((room, index) => (
          <button
            type="button"
            key={room.id}
            className={`room-pill ${selectedRoomId === room.id ? "is-selected" : ""}`}
            onClick={() => selectRoom(room.id)}
          >
            <span className={`room-swatch room-swatch-${index + 1}`} />
            <span>
              <strong>{room.name}</strong>
              <small>{room.mood}</small>
            </span>
          </button>
        ))}
      </div>
    </aside>
  );
}
