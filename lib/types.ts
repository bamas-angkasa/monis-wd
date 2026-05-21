export type Category = "room" | "desk" | "chair" | "monitor" | "accessory";

export type Placement = {
  x: string;
  y: string;
  width: string;
  zIndex: number;
};

export type ConfigItem = {
  id: string;
  name: string;
  category: Category;
  price: number;
  image: string;
  composedImage?: string;
  mood: string;
  description?: string;
  placement?: Placement;
  visual: string;
};

export type ConfiguratorState = {
  selectedRoomId: string;
  selectedDeskId: string;
  selectedChairId: string;
  selectedMonitorId: string;
  selectedAccessories: string[];
  selectRoom: (id: string) => void;
  selectDesk: (id: string) => void;
  selectChair: (id: string) => void;
  selectMonitor: (id: string) => void;
  toggleAccessory: (id: string) => void;
  resetConfiguration: () => void;
};
