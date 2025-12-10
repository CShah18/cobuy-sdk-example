import React from 'react';
import { store } from '../lib/store';

interface WidgetProps {
  productId: string;
}

export const Widget: React.FC<WidgetProps> = ({ productId }) => {
  const handleOpenModal = async () => {
    // Set the active product context
    store.setCurrentProductId(productId);
    store.setModalOpen(true);
    
    // We don't automatically join/create anymore, the Modal handles that
  };

  return (
    <div className="cobuy-widget">
      <div className="cobuy-widget-text">
        Save up to <span className="cobuy-highlight">30%</span> with CoBuy
      </div>
      <button className="cobuy-widget-button" onClick={handleOpenModal}>
        Buy with CoBuy
      </button>
    </div>
  );
};
