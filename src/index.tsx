import { createRoot } from 'react-dom/client';
import { store } from './lib/store';
import { Widget } from './components/Widget';
import { Modal } from './components/Modal';
import { injectStyles } from './inject-styles';

// Singleton to track initialization
let isInitialized = false;
let modalRoot: HTMLElement | null = null;

const CoBuy = {
  init: (config: { merchantKey: string; apiBaseUrl?: string; theme?: any }) => {
    if (isInitialized) {
      console.warn('CoBuy already initialized');
      return;
    }
    
    injectStyles();
    store.init(config);

    // Apply theme
    if (config.theme) {
      const root = document.documentElement;
      if (config.theme.primaryColor) root.style.setProperty('--cobuy-primary-color', config.theme.primaryColor);
      if (config.theme.primaryHoverColor) root.style.setProperty('--cobuy-primary-hover', config.theme.primaryHoverColor);
      if (config.theme.textColor) root.style.setProperty('--cobuy-text-color', config.theme.textColor);
      if (config.theme.borderRadius) root.style.setProperty('--cobuy-border-radius', config.theme.borderRadius);
    }
    
    // Create a container for the Modal (singleton)
    modalRoot = document.createElement('div');
    modalRoot.id = 'cobuy-modal-root';
    document.body.appendChild(modalRoot);
    
    const root = createRoot(modalRoot);
    root.render(<Modal />);
    
    isInitialized = true;
  },

  renderWidget: (config: { productId: string; container: string | HTMLElement; onCheckout?: (data: any) => void }) => {
    if (!isInitialized) {
      console.error('CoBuy.init() must be called before renderWidget');
      return;
    }

    let containerElement: HTMLElement | null = null;
    if (typeof config.container === 'string') {
      containerElement = document.querySelector(config.container);
    } else {
      containerElement = config.container;
    }

    if (!containerElement) {
      console.error('CoBuy widget container not found:', config.container);
      return;
    }

    // Store the widget config if needed, or just render
    store.addWidget(config);

    const root = createRoot(containerElement);
    root.render(<Widget productId={config.productId} />);
  }
};

// Expose to window for script tag usage
if (typeof window !== 'undefined') {
  (window as any).CoBuy = CoBuy;
}

export default CoBuy;
