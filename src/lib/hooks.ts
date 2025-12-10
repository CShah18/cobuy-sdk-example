import { useState, useEffect } from 'react';
import { store } from './store';

export function useCoBuyStore() {
  const [state, setState] = useState({
    isModalOpen: store.isModalOpen,
    activeGroup: store.activeGroup,
    config: store.config,
    currentProductId: store.currentProductId,
    currentProductConfig: store.currentProductConfig,
    availableGroups: store.availableGroups
  });

  useEffect(() => {
    const update = () => {
      setState({
        isModalOpen: store.isModalOpen,
        activeGroup: store.activeGroup,
        config: store.config,
        currentProductId: store.currentProductId,
        currentProductConfig: store.currentProductConfig,
        availableGroups: store.availableGroups
      });
    };
    
    // Initial sync
    update();

    return store.subscribe(update);
  }, []);

  return state;
}
