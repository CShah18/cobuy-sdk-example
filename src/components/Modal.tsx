import React, { useState, useEffect } from 'react';
import { useCoBuyStore } from '../lib/hooks';
import { store } from '../lib/store';
import { api } from '../lib/api';

export const Modal: React.FC = () => {
  const { isModalOpen, activeGroup, currentProductId, availableGroups, currentProductConfig } = useCoBuyStore();
  const [joined, setJoined] = useState(false);
  const [loading, setLoading] = useState(false);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    if (isModalOpen && currentProductId && !activeGroup) {
      loadGroups();
    }
  }, [isModalOpen, currentProductId, activeGroup]);

  const loadGroups = async () => {
    if (!currentProductId) return;
    setLoading(true);
    try {
      const [groups, config] = await Promise.all([
        api.getGroups(currentProductId),
        api.getProductConfig(currentProductId)
      ]);
      store.setAvailableGroups(groups);
      store.setCurrentProductConfig(config);
    } catch (e) {
      console.error("Failed to load groups", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const handleCreateGroup = async () => {
    if (!currentProductId) return;
    setLoading(true);
    try {
      const newGroup = await api.createGroup(currentProductId);
      store.setActiveGroup(newGroup);
      setJoined(true); // Creator automatically joins
    } catch (e) {
      console.error("Failed to create group", e);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinGroup = async (groupId: string) => {
    setLoading(true);
    try {
      const updatedGroup = await api.joinGroup(groupId);
      store.setActiveGroup(updatedGroup);
      setJoined(true);
    } catch (e) {
      console.error("Failed to join group", e);
    } finally {
      setLoading(false);
    }
  };

  if (!isModalOpen) return null;

  const handleClose = () => {
    store.setModalOpen(false);
  };

  // If activeGroup is present, show the Lobby (existing UI)
  if (activeGroup) {
    const handleJoin = async () => {
      try {
        const updatedGroup = await api.joinGroup(activeGroup.groupId);
        setJoined(true);
        store.setActiveGroup(updatedGroup);
      } catch (error) {
        console.error('Failed to join group:', error);
      }
    };

    const handleLeave = async () => {
      try {
        await api.leaveGroup(activeGroup.groupId);
        store.setActiveGroup(null);
        setJoined(false);
      } catch (error) {
        console.error('Failed to leave group:', error);
      }
    };

    const handleCheckout = () => {
      // Find the widget config that matches the product to get the callback
      // In a real app, we'd probably pass the callback differently or have a global handler
      // For now, we'll just log it and try to find a callback in the store's widgets
      console.log('Proceeding to checkout', activeGroup);
      
      const widget = store.widgets.find(w => w.productId === activeGroup.productId);
      if (widget && widget.onCheckout) {
        widget.onCheckout({
          groupId: activeGroup.groupId,
          productId: activeGroup.productId
        });
      }
      
      handleClose();
    };

    const isComplete = activeGroup.currentMembers >= activeGroup.requiredMembers;
    const progress = (activeGroup.currentMembers / activeGroup.requiredMembers) * 100;

    return (
      <div className="cobuy-modal-overlay" onClick={handleClose}>
        <div className="cobuy-modal-content" onClick={e => e.stopPropagation()}>
          <button className="cobuy-modal-close" onClick={handleClose}>&times;</button>
          
          <div className="cobuy-modal-header">
            <h2>Group Buy Lobby</h2>
            <p>Save {activeGroup.discount} when the group fills up!</p>
          </div>

          <div className="cobuy-group-status">
            <div className="cobuy-progress-bar">
              <div className="cobuy-progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <div className="cobuy-progress-text">
              {activeGroup.currentMembers} / {activeGroup.requiredMembers} members joined
            </div>
          </div>

          <div className="cobuy-timer">
            <span>Expires in: </span>
            <strong>00:59:59</strong>
          </div>

          <div className="cobuy-actions">
            {!joined && !isComplete && (
              <button className="cobuy-btn-primary" onClick={handleJoin}>
                Join Group
              </button>
            )}
            
            {joined && !isComplete && (
              <div className="cobuy-waiting-msg">
                <p>You've joined! Waiting for more members...</p>
                <div className="cobuy-share-buttons">
                  <button>Share on WhatsApp</button>
                  <button>Copy Link</button>
                </div>
                <button className="cobuy-btn-text" onClick={handleLeave}>
                  Leave Group
                </button>
              </div>
            )}

            {isComplete && (
              <div className="cobuy-success-msg">
                <p>Group Complete! Discount Unlocked.</p>
                <button className="cobuy-btn-primary" onClick={handleCheckout}>
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // List View
  return (
    <div className="cobuy-modal-overlay" onClick={handleClose}>
      <div className="cobuy-modal-content" onClick={e => e.stopPropagation()}>
        <button className="cobuy-modal-close" onClick={handleClose}>&times;</button>
        
        <div className="cobuy-modal-header">
          <h2>Available Groups</h2>
          {currentProductConfig ? (
            <p>Save {currentProductConfig.discount}!</p>
          ) : (
            <p>Join an existing group or create a new one to save!</p>
          )}
        </div>

        {loading && <div className="cobuy-loading">Loading...</div>}

        {!loading && (
          <div className="cobuy-group-list">
            {availableGroups.length === 0 ? (
              <p className="cobuy-empty-state">No active groups found. Be the first!</p>
            ) : (
              availableGroups.map(group => {
                const progress = Math.min(100, (group.currentMembers / group.requiredMembers) * 100);
                const timeLeft = group.expiresAt - now;
                const formatRemaining = (ms: number) => {
                  if (ms <= 0) return 'Expired';
                  const total = Math.floor(ms / 1000);
                  const h = Math.floor(total / 3600);
                  const m = Math.floor((total % 3600) / 60);
                  const s = total % 60;
                  if (h > 0) return `${h}h ${m}m`;
                  if (m > 0) return `${m}m ${s}s`;
                  return `${s}s`;
                };

                return (
                  <div key={group.groupId} className="cobuy-group-item">
                    <img
                      className="cobuy-group-image"
                      src={currentProductConfig && currentProductConfig.image ? currentProductConfig.image : '/examples/vanilla-js-app/default.jpg'}
                      alt="group"
                    />
                    <div className="cobuy-group-info">
                      <div className="cobuy-group-meta">
                        <span className="cobuy-members-count">{group.currentMembers}/{group.requiredMembers} members</span>
                        <span className="cobuy-expiry">Expires in {formatRemaining(timeLeft)}</span>
                      </div>
                      <div className="cobuy-progress-bar small">
                        <div className="cobuy-progress-fill" style={{ width: `${progress}%` }}></div>
                      </div>
                    </div>
                    <button
                      className="cobuy-btn-secondary"
                      onClick={() => handleJoinGroup(group.groupId)}
                      disabled={group.currentMembers >= group.requiredMembers}
                    >
                      {group.currentMembers >= group.requiredMembers ? 'Full' : 'Join'}
                    </button>
                  </div>
                );
              })
            )}
          </div>
        )}

        <div className="cobuy-actions">
          <div className="cobuy-divider"><span>OR</span></div>
          <button className="cobuy-btn-primary" onClick={handleCreateGroup} disabled={loading}>
            Create New Group
          </button>
        </div>
      </div>
    </div>
  );
};
