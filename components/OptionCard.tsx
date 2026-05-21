"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";
import type { ConfigItem } from "@/lib/types";
import { formatPrice } from "@/lib/config-data";
import { VisualAsset } from "@/components/VisualAsset";

type OptionCardProps = {
  item: ConfigItem;
  selected: boolean;
  onSelect: () => void;
  compact?: boolean;
};

export function OptionCard({ item, selected, onSelect, compact = false }: OptionCardProps) {
  return (
    <motion.button
      type="button"
      className={`option-card ${selected ? "is-selected" : ""}`}
      onClick={onSelect}
      whileHover={{ y: -5, rotateX: 2 }}
      whileTap={{ scale: 0.98 }}
      aria-pressed={selected}
    >
      <span className="option-visual">
        <VisualAsset item={item} compact={compact || item.category !== "room"} />
      </span>
      <span className="min-w-0 flex-1 text-left">
        <span className="flex items-start justify-between gap-3">
          <span className="block truncate font-serif text-lg leading-tight text-text-main">
            {item.name}
          </span>
          {selected ? (
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-background">
              <Check size={14} strokeWidth={3} />
            </span>
          ) : null}
        </span>
        <span className="mt-1 block text-xs uppercase tracking-[0.16em] text-accent-soft/80">
          {item.mood}
        </span>
        <span className="mt-2 block text-sm text-text-muted">
          {item.price > 0 ? `${formatPrice(item.price)}/mo` : "Included"}
        </span>
      </span>
    </motion.button>
  );
}
