"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  accessoryOptions,
  chairOptions,
  deskOptions,
  formatPrice,
  monitorOptions,
  roomOptions
} from "@/lib/config-data";
import { useConfiguratorStore } from "@/lib/config-store";

type CheckoutModalProps = {
  open: boolean;
  onClose: () => void;
};

export function CheckoutModal({ open, onClose }: CheckoutModalProps) {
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
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-background/70 px-4 py-6 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-title"
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24 }}
          >
            <button type="button" className="modal-close" onClick={onClose} aria-label="Keep editing">
              <X size={18} />
            </button>
            <p className="eyebrow">Checkout preview</p>
            <h2 id="checkout-title" className="mt-3 font-serif text-4xl leading-tight text-text-main">
              Your {room.name} setup is ready
            </h2>
            <p className="mt-3 text-text-muted">
              We will prepare the furniture, confirm availability, and arrange a Bali delivery window.
            </p>

            <div className="mt-6 grid gap-3">
              {[room, desk, chair, monitor].map((item) => (
                <div className="modal-row" key={item.id}>
                  <span>{item.category}</span>
                  <strong>{item.name}</strong>
                  <em>{item.price > 0 ? `${formatPrice(item.price)}/mo` : "Included"}</em>
                </div>
              ))}
              <div className="modal-row">
                <span>accessories</span>
                <strong>{accessories.length ? accessories.map((item) => item.name).join(", ") : "None"}</strong>
                <em>{formatPrice(accessories.reduce((sum, item) => sum + item.price, 0))}/mo</em>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-accent/30 bg-accent/10 p-4">
              <div className="flex items-end justify-between gap-4">
                <span>
                  <span className="block text-sm uppercase tracking-[0.18em] text-text-muted">
                    Monthly rental
                  </span>
                  <strong className="mt-1 block font-serif text-3xl text-text-main">
                    {formatPrice(total)}
                  </strong>
                </span>
                <span className="text-right text-sm text-text-muted">Delivery estimate<br />2-4 days in Bali</span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button type="button" className="primary-button flex-1 justify-center py-4">
                Request this setup
              </button>
              <button type="button" className="secondary-button flex-1 justify-center py-4" onClick={onClose}>
                Keep editing
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
