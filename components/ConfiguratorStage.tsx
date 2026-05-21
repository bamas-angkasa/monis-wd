"use client";

/* eslint-disable @next/next/no-img-element */

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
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
        <img src={room.image} alt={`${room.name} empty room`} className="scene-image" draggable={false} />

        <AnimatePresence mode="popLayout">
          <motion.div
            key={desk.id}
            className="asset-layer"
            style={{
              left: desk.placement?.x,
              top: desk.placement?.y,
              width: desk.placement?.width,
              zIndex: desk.placement?.zIndex
            }}
            {...motionProps}
          >
            <img src={desk.image} alt={desk.name} draggable={false} />
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="popLayout">
          <motion.div
            key={chair.id}
            className="asset-layer"
            style={{
              left: chair.placement?.x,
              top: chair.placement?.y,
              width: chair.placement?.width,
              zIndex: chair.placement?.zIndex
            }}
            {...motionProps}
          >
            <img src={chair.image} alt={chair.name} draggable={false} />
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="popLayout">
          <motion.div
            key={monitor.id}
            className="asset-layer"
            style={{
              left: monitor.placement?.x,
              top: monitor.placement?.y,
              width: monitor.placement?.width,
              zIndex: monitor.placement?.zIndex
            }}
            {...motionProps}
          >
            <img src={monitor.image} alt={monitor.name} draggable={false} />
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {accessories.map((item, index) => (
            <motion.div
              key={item.id}
              className="asset-layer"
              style={{
                left: item.placement?.x,
                top: item.placement?.y,
                width: item.placement?.width,
                zIndex: item.placement?.zIndex
              }}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.86, y: 8 }}
              animate={reduceMotion ? {} : { opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? {} : { opacity: 0, scale: 0.86, y: -6 }}
              transition={{ delay: reduceMotion ? 0 : index * 0.035, duration: 0.24 }}
            >
              <img src={item.image} alt={item.name} draggable={false} />
            </motion.div>
          ))}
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
