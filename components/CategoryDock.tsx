"use client";

import { Armchair, Boxes, LampDesk, LayoutGrid, Monitor, RotateCcw, Table2 } from "lucide-react";
import type { ComponentType } from "react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { accessoryOptions, chairOptions, deskOptions, monitorOptions, roomOptions } from "@/lib/config-data";
import { useConfiguratorStore } from "@/lib/config-store";
import { OptionCard } from "@/components/OptionCard";

type CategoryId = "room" | "desk" | "chair" | "monitor" | "accessories";

const categories: { id: CategoryId; label: string; icon: ComponentType<{ size?: number }> }[] = [
  { id: "room", label: "Room", icon: LayoutGrid },
  { id: "desk", label: "Desk", icon: Table2 },
  { id: "chair", label: "Chair", icon: Armchair },
  { id: "monitor", label: "Monitor", icon: Monitor },
  { id: "accessories", label: "Accessories", icon: LampDesk }
];

export function CategoryDock() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("desk");
  const {
    selectedRoomId,
    selectedDeskId,
    selectedChairId,
    selectedMonitorId,
    selectedAccessories,
    selectRoom,
    selectDesk,
    selectChair,
    selectMonitor,
    toggleAccessory,
    resetConfiguration
  } = useConfiguratorStore();

  const options = {
    room: roomOptions,
    desk: deskOptions,
    chair: chairOptions,
    monitor: monitorOptions,
    accessories: accessoryOptions
  }[activeCategory];

  const isSelected = (id: string) => {
    if (activeCategory === "room") return selectedRoomId === id;
    if (activeCategory === "desk") return selectedDeskId === id;
    if (activeCategory === "chair") return selectedChairId === id;
    if (activeCategory === "monitor") return selectedMonitorId === id;
    return selectedAccessories.includes(id);
  };

  const selectOption = (id: string) => {
    if (activeCategory === "room") selectRoom(id);
    if (activeCategory === "desk") selectDesk(id);
    if (activeCategory === "chair") selectChair(id);
    if (activeCategory === "monitor") selectMonitor(id);
    if (activeCategory === "accessories") toggleAccessory(id);
  };

  return (
    <section className="bottom-dock" aria-label="Workspace configurator options">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-3 pb-3 sm:px-5">
        <div className="flex min-w-0 gap-2 overflow-x-auto pb-1">
          {categories.map((category) => {
            const Icon = category.icon;
            const active = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                className={`dock-tab ${active ? "is-active" : ""}`}
                onClick={() => setActiveCategory(category.id)}
              >
                <Icon size={16} />
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>
        <button type="button" className="ghost-button shrink-0" onClick={resetConfiguration}>
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          className="dock-options"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
        >
          {options.map((item) => (
            <OptionCard
              key={item.id}
              item={item}
              selected={isSelected(item.id)}
              onSelect={() => selectOption(item.id)}
              compact
            />
          ))}
        </motion.div>
      </AnimatePresence>
      <div className="pointer-events-none absolute right-5 top-5 hidden items-center gap-2 rounded-full border border-line bg-background/35 px-3 py-1 text-xs uppercase tracking-[0.18em] text-text-muted lg:flex">
        <Boxes size={14} />
        Fixed placement slots
      </div>
    </section>
  );
}
