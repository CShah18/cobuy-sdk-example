type CoBuyConfig = {
  merchantKey: string;
  apiBaseUrl?: string;
  theme?: {
    primaryColor?: string;
    primaryHoverColor?: string;
    textColor?: string;
    borderRadius?: string;
  };
};

type WidgetConfig = {
  productId: string;
  container: string | HTMLElement;
  onCheckout?: (data: any) => void;
};

type GroupData = {
  groupId: string;
  productId: string;
  currentMembers: number;
  requiredMembers: number;
  discount: string;
  expiresAt: number;
};

class CoBuyStore {
  config: CoBuyConfig | null = null;
  widgets: WidgetConfig[] = [];
  isModalOpen: boolean = false;
  activeGroup: GroupData | null = null;
  currentProductId: string | null = null;
  currentProductConfig: { discount: string; requiredMembers: number; image?: string } | null = null;
  availableGroups: GroupData[] = [];
  listeners: Set<() => void> = new Set();

  constructor() {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem('cobuy_active_group');
      if (saved) {
        try {
          this.activeGroup = JSON.parse(saved);
        } catch (e) {
          console.error('Failed to parse saved group', e);
        }
      }
    }
  }

  init(config: CoBuyConfig) {
    this.config = config;
    this.notify();
  }

  addWidget(config: WidgetConfig) {
    this.widgets.push(config);
    this.notify();
  }

  setModalOpen(isOpen: boolean) {
    this.isModalOpen = isOpen;
    this.notify();
  }

  setActiveGroup(group: GroupData | null) {
    this.activeGroup = group;
    if (typeof localStorage !== 'undefined') {
      if (group) {
        localStorage.setItem('cobuy_active_group', JSON.stringify(group));
      } else {
        localStorage.removeItem('cobuy_active_group');
      }
    }
    this.notify();
  }

  setCurrentProductId(id: string | null) {
    this.currentProductId = id;
    this.notify();
  }

  setCurrentProductConfig(config: { discount: string; requiredMembers: number; image?: string } | null) {
    this.currentProductConfig = config;
    this.notify();
  }

  setAvailableGroups(groups: GroupData[]) {
    this.availableGroups = groups;
    this.notify();
  }

  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  notify() {
    this.listeners.forEach((l) => l());
  }
}

export const store = new CoBuyStore();
