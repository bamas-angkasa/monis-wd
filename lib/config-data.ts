import type { ConfigItem } from "@/lib/types";

export const roomOptions: ConfigItem[] = [
  {
    id: "sunset-studio",
    name: "Workstation Room",
    category: "room",
    price: 0,
    image: "/assets/backgrounds/workstation_empty.png",
    composedImage: "/assets/backgrounds/01-workstation-room.png",
    mood: "Olive wall, amber work scene",
    description: "A warm Bali workspace with the final Monis workstation render.",
    visual: "sunset"
  },
  {
    id: "founder-loft",
    name: "Living Studio",
    category: "room",
    price: 0,
    image: "/assets/backgrounds/living_empty.png",
    composedImage: "/assets/backgrounds/02-living-room.png",
    mood: "Warm lounge, soft wood",
    description: "A relaxed studio scene for founders who work close to home.",
    visual: "loft"
  },
  {
    id: "garden-garage",
    name: "Garage Room",
    category: "room",
    price: 0,
    image: "/assets/backgrounds/garage_empty.png",
    composedImage: "/assets/backgrounds/03-garage-room.png",
    mood: "Industrial warm light",
    description: "A darker creator garage with polished concrete and track lighting.",
    visual: "garden"
  }
];

export const deskOptions: ConfigItem[] = [
  {
    id: "founder-table",
    name: "Founder Table",
    category: "desk",
    price: 450000,
    image: "/assets/workspace/desks/desk-1.png",
    mood: "Solid teak slab",
    description: "A grounded wood desk with generous room for deep work.",
    placement: { x: "29%", y: "55%", width: "45%", zIndex: 24 },
    visual: "desk-founder"
  },
  {
    id: "studio-desk",
    name: "Studio Desk",
    category: "desk",
    price: 520000,
    image: "/assets/workspace/desks/desk-2.png",
    mood: "Slim oak profile",
    description: "Minimal, bright, and made for compact creative studios.",
    placement: { x: "30%", y: "57%", width: "43%", zIndex: 24 },
    visual: "desk-studio"
  },
  {
    id: "executive-desk",
    name: "Executive Desk",
    category: "desk",
    price: 650000,
    image: "/assets/workspace/desks/desk-3.png",
    mood: "Executive walnut",
    description: "A broad premium surface for founder mode and investor calls.",
    placement: { x: "25%", y: "54%", width: "52%", zIndex: 24 },
    visual: "desk-executive"
  }
];

export const chairOptions: ConfigItem[] = [
  {
    id: "focus-mesh",
    name: "Focus Mesh",
    category: "chair",
    price: 350000,
    image: "/assets/workspace/chairs/chair-1.png",
    mood: "Breathable support",
    description: "A clean ergonomic chair tuned for tropical workdays.",
    placement: { x: "42%", y: "53%", width: "18%", zIndex: 30 },
    visual: "chair-mesh"
  },
  {
    id: "studio-ergo",
    name: "Studio Ergo",
    category: "chair",
    price: 420000,
    image: "/assets/workspace/chairs/chair-2.png",
    mood: "Soft sculpted form",
    description: "Curved comfort with a studio-friendly silhouette.",
    placement: { x: "41%", y: "52%", width: "20%", zIndex: 30 },
    visual: "chair-ergo"
  },
  {
    id: "founder-chair",
    name: "Founder Chair",
    category: "chair",
    price: 500000,
    image: "/assets/workspace/chairs/chair-3.png",
    mood: "Leather lounge focus",
    description: "A richer seat with warm leather and presence.",
    placement: { x: "40%", y: "51%", width: "21%", zIndex: 30 },
    visual: "chair-founder"
  }
];

export const monitorOptions: ConfigItem[] = [
  {
    id: "single-focus",
    name: "Single Focus",
    category: "monitor",
    price: 300000,
    image: "/assets/workspace/monitors/monitor-single.png",
    mood: "One crisp display",
    description: "A simple setup for writing, calls, and focused coding.",
    placement: { x: "43%", y: "39%", width: "15%", zIndex: 34 },
    visual: "monitor-single"
  },
  {
    id: "dual-flow",
    name: "Dual Flow",
    category: "monitor",
    price: 550000,
    image: "/assets/workspace/monitors/monitor-dual.png",
    mood: "Two-screen rhythm",
    description: "Balanced multitasking for builders, operators, and editors.",
    placement: { x: "37%", y: "38%", width: "27%", zIndex: 34 },
    visual: "monitor-dual"
  },
  {
    id: "creator-triple",
    name: "Creator Triple",
    category: "monitor",
    price: 780000,
    image: "/assets/workspace/monitors/monitor-triple.png",
    mood: "Creator command",
    description: "A cinematic triple display setup for serious creative flow.",
    placement: { x: "32%", y: "37%", width: "38%", zIndex: 34 },
    visual: "monitor-triple"
  }
];

export const accessoryOptions: ConfigItem[] = [
  {
    id: "lamp",
    name: "Warm Desk Lamp",
    category: "accessory",
    price: 90000,
    image: "/assets/workspace/accessories/lamp.png",
    mood: "Amber pool of light",
    placement: { x: "63%", y: "42%", width: "8%", zIndex: 36 },
    visual: "accessory-lamp"
  },
  {
    id: "plant",
    name: "Desk Plant",
    category: "accessory",
    price: 60000,
    image: "/assets/workspace/accessories/plant.png",
    mood: "Tropical softness",
    placement: { x: "31%", y: "45%", width: "8%", zIndex: 35 },
    visual: "accessory-plant"
  },
  {
    id: "laptop",
    name: "Laptop Stand",
    category: "accessory",
    price: 120000,
    image: "/assets/workspace/accessories/laptop.png",
    mood: "Nomad-ready",
    placement: { x: "52%", y: "48%", width: "12%", zIndex: 37 },
    visual: "accessory-laptop"
  },
  {
    id: "keyboard",
    name: "Keyboard Set",
    category: "accessory",
    price: 85000,
    image: "/assets/workspace/accessories/keyboard.png",
    mood: "Tactile rhythm",
    placement: { x: "43%", y: "52%", width: "16%", zIndex: 38 },
    visual: "accessory-keyboard"
  },
  {
    id: "mouse",
    name: "Mouse",
    category: "accessory",
    price: 45000,
    image: "/assets/workspace/accessories/mouse.png",
    mood: "Small precision",
    placement: { x: "60%", y: "53%", width: "5%", zIndex: 39 },
    visual: "accessory-mouse"
  },
  {
    id: "drawer",
    name: "Storage Drawer",
    category: "accessory",
    price: 160000,
    image: "/assets/workspace/accessories/drawer.png",
    mood: "Quiet order",
    placement: { x: "66%", y: "59%", width: "13%", zIndex: 25 },
    visual: "accessory-drawer"
  }
];

export const allItems = [
  ...roomOptions,
  ...deskOptions,
  ...chairOptions,
  ...monitorOptions,
  ...accessoryOptions
];

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  })
    .format(price)
    .replace("Rp", "IDR ");
