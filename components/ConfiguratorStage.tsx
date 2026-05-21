"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Image from "next/image";
import {
  accessoryOptions,
  chairOptions,
  deskOptions,
  monitorOptions,
  roomOptions
} from "@/lib/config-data";
import { useConfiguratorStore } from "@/lib/config-store";

export function ConfiguratorStage() {
  const reduceMotion = useReducedMotion();
  const {
    selectedRoomId,
    selectedDeskId,
    selectedChairId,
    selectedMonitorId,
    selectedAccessories
  } = useConfiguratorStore();

  const room = roomOptions.find((item) => item.id === selectedRoomId) ?? roomOptions[0];
  const desk = deskOptions.find((item) => item.id === selectedDeskId) ?? deskOptions[0];
  const chair = chairOptions.find((item) => item.id === selectedChairId) ?? chairOptions[0];
  const monitor = monitorOptions.find((item) => item.id === selectedMonitorId) ?? monitorOptions[0];
  const accessories = accessoryOptions.filter((item) => selectedAccessories.includes(item.id));
  const sceneImage = room.composedImage ?? room.image;
  const sceneAlt = `${room.name} configured workspace preview`;

  const motionProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, scale: 0.96, y: 8 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.96, y: -6 },
        transition: { duration: 0.35, ease: "easeOut" }
      };

  return (
    <section className={`stage-shell room-${room.visual}`} aria-label="Live workspace preview">
      <div className="stage-toolbar">
        <span>
          <Sparkles size={15} />
          Live Bali studio preview
        </span>
        <strong>{room.name}</strong>
      </div>

      <div className="room-scene">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={`${room.id}-${desk.id}-${chair.id}-${monitor.id}-${selectedAccessories.join("-")}`}
            className="scene-image-layer"
            {...motionProps}
          >
            <Image
              src={sceneImage}
              alt={sceneAlt}
              fill
              priority
              sizes="(min-width: 1024px) 760px, 100vw"
              className="scene-image"
            />
          </motion.div>
        </AnimatePresence>

        <div className="scene-selection-chip">
          <span>{desk.name}</span>
          <span>{chair.name}</span>
          <span>{monitor.name}</span>
          {accessories.length ? <span>{accessories.length} accessories</span> : null}
        </div>
        <div className="ambient-vignette" />
        <div className="grain-overlay" />
      </div>
    </section>
  );
}
