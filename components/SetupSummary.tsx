"use client";

import { CalendarClock, Send, ShoppingBag } from "lucide-react";
import {
  accessoryOptions,
  chairOptions,
  deskOptions,
  formatPrice,
  monitorOptions,
  roomOptions
} from "@/lib/config-data";
import { useConfiguratorStore } from "@/lib/config-store";

type SetupSummaryProps = {
  onCheckout: () => void;
};

export function getSelectedSetup() {
  const state = useConfiguratorStore.getState();
  const room = roomOptions.find((item) => item.id === state.selectedRoomId) ?? roomOptions[0];
  const desk = deskOptions.find((item) => item.id === state.selectedDeskId) ?? deskOptions[0];
  const chair = chairOptions.find((item) => item.id === state.selectedChairId) ?? chairOptions[0];
  const monitor = monitorOptions.find((item) => item.id === state.selectedMonitorId) ?? monitorOptions[0];
  const accessories = accessoryOptions.filter((item) => state.selectedAccessories.includes(item.id));
  const total = [desk, chair, monitor, ...accessories].reduce((sum, item) => sum + item.price, 0);

  return { room, desk, chair, monitor, accessories, total };
}

export function SetupSummary({ onCheckout }: SetupSummaryProps) {
  const selectedRoomId = useConfiguratorStore((state) => state.selectedRoomId);
  const selectedDeskId = useConfiguratorStore((state) => state.selectedDeskId);
  const selectedChairId = useConfiguratorStore((state) => state.selectedChairId);
  const selectedMonitorId = useConfiguratorStore((state) => state.selectedMonitorId);
  const selectedAccessories = useConfiguratorStore((state) => state.selectedAccessories);

  const room = roomOptions.find((item) => item.id === selectedRoomId) ?? roomOptions[0];
  const desk = deskOptions.find((item) => item.id === selectedDeskId) ?? deskOptions[0];
  const chair = chairOptions.find((item) => item.id === selectedChairId) ?? chairOptions[0];
  const monitor = monitorOptions.find((item) => item.id === selectedMonitorId) ?? monitorOptions[0];
  const accessories = accessoryOptions.filter((item) => selectedAccessories.includes(item.id));
  const total = [desk, chair, monitor, ...accessories].reduce((sum, item) => sum + item.price, 0);

  return (
    <aside className="summary-card" aria-label="Selected setup summary">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="eyebrow">Rental setup</p>
          <h2 className="mt-2 font-serif text-3xl text-text-main">{formatPrice(total)}</h2>
          <p className="text-sm text-text-muted">per month, delivered in Bali</p>
        </div>
        <span className="grid h-12 w-12 place-items-center rounded-full border border-accent/35 bg-accent/15 text-accent-soft">
          <ShoppingBag size={21} />
        </span>
      </div>

      <dl className="mt-6 space-y-3">
        {[
          ["Room", room.name],
          ["Desk", desk.name],
          ["Chair", chair.name],
          ["Monitor", monitor.name],
          ["Accessories", accessories.length ? `${accessories.length} selected` : "None"]
        ].map(([label, value]) => (
          <div key={label} className="summary-row">
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 flex items-center gap-2 rounded-xl border border-line bg-surface-soft px-3 py-3 text-sm text-text-muted">
        <CalendarClock size={17} className="text-accent-soft" />
        Estimated delivery: 2-4 days in Bali
      </div>

      <button type="button" className="primary-button mt-5 w-full justify-center py-4" onClick={onCheckout}>
        Rent this setup
        <Send size={17} />
      </button>
    </aside>
  );
}
