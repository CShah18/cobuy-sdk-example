// import { store } from './store';

// const getBaseUrl = () => {
//   return store.config?.apiBaseUrl || 'https://api.cobuy.app/v1';
// };

// const getHeaders = () => {
//   return {
//     'Content-Type': 'application/json',
//     'x-merchant-key': store.config?.merchantKey || '',
//   };
// };

export interface GroupData {
  groupId: string;
  productId: string;
  currentMembers: number;
  requiredMembers: number;
  discount: string;
  expiresAt: number;
}

const PRODUCT_CONFIGS: Record<string, { discount: string; requiredMembers: number; image?: string }> = {
  'prod_headphones_001': { discount: '30%', requiredMembers: 3, image: '/examples/vanilla-js-app/headphones.jpg' },
  'other_product': { discount: '20%', requiredMembers: 3, image: '/examples/vanilla-js-app/other.jpg' }
};

// Simulated in-memory database
const SIMULATED_GROUPS: GroupData[] = [
  {
    groupId: 'group-demo-1',
    productId: 'prod_headphones_001',
    currentMembers: 2,
    requiredMembers: 3,
    discount: '30%',
    expiresAt: Date.now() + 1800000 // 30 mins
  },
  {
    groupId: 'group-demo-2',
    productId: 'prod_headphones_001',
    currentMembers: 1,
    requiredMembers: 3,
    discount: '30%',
    expiresAt: Date.now() + 7200000 // 2 hours
  },
  {
    groupId: 'group-demo-3',
    productId: 'other_product',
    currentMembers: 1,
    requiredMembers: 3,
    discount: '20%',
    expiresAt: Date.now() + 3600000
  }
];

export const api = {
  async getProductConfig(productId: string) {
    await new Promise(resolve => setTimeout(resolve, 200));
    return PRODUCT_CONFIGS[productId] || { discount: '10%', requiredMembers: 5 }; // Default
  },

  async getGroups(productId: string): Promise<GroupData[]> {
    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate network delay
    return SIMULATED_GROUPS.filter(g => g.productId === productId);
  },

  async getGroup(productId: string): Promise<GroupData | null> {
    // Deprecated or used for single-group logic, but let's keep it compatible
    // Returns the first available group or null
    const groups = await this.getGroups(productId);
    return groups.length > 0 ? groups[0] : null;
  },

  async createGroup(productId: string): Promise<GroupData> {
    await new Promise(resolve => setTimeout(resolve, 800));
    const config = PRODUCT_CONFIGS[productId] || { discount: '10%', requiredMembers: 5 };
    
    const newGroup: GroupData = {
      groupId: 'group-' + Math.random().toString(36).substr(2, 9),
      productId,
      currentMembers: 1,
      requiredMembers: config.requiredMembers,
      discount: config.discount,
      expiresAt: Date.now() + 3600000 // 1 hour
    };
    SIMULATED_GROUPS.push(newGroup);
    return newGroup;
  },

  async joinGroup(groupId: string): Promise<GroupData> {
    await new Promise(resolve => setTimeout(resolve, 800));
    const group = SIMULATED_GROUPS.find(g => g.groupId === groupId);
    if (!group) throw new Error('Group not found');
    
    // Simulate joining
    // In a real app, the backend would handle this and return the updated group
    // Here we just increment locally if not full
    if (group.currentMembers < group.requiredMembers) {
        group.currentMembers += 1;
    }
    
    return { ...group };
  },

  async leaveGroup(groupId: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 500));
    const group = SIMULATED_GROUPS.find(g => g.groupId === groupId);
    if (group && group.currentMembers > 0) {
      group.currentMembers -= 1;
    }
  }
};
